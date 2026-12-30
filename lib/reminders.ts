import { createHmac, timingSafeEqual } from "node:crypto";
import { CONTACT_EMAIL, SITE_URL } from "./site";
import { BUSINESS_LINE, emailHtml, getWaitlistDb, sendEmail } from "./waitlist";

// Server only. Reminder emails for people who confirmed their email in the app
// but didn't finish their profile: at most four, 1 / 3 / 7 / 14 days after
// signing up. WHO is due is decided in SQL (claim_profile_reminders, app repo
// migration 20261230000000_s78), which also records the send before it happens,
// so running this twice can't email anyone twice.

/** What to call the step someone stopped at. Keys come from the SQL function. */
export const STEP_LABELS: Record<string, string> = {
  dob: "Date of birth",
  marital: "Marital status",
  location: "Where you live",
  religion: "Religion",
  practising: "Your practice",
  height: "Height",
  education: "Education & profession",
  timeline: "When you hope to marry",
  bio: "A few words about you",
  photos: "Your photo",
  preferences: "Who you're looking for",
  selfie: "Your live selfie check",
};

export interface Reminder {
  user_id: string;
  email: string;
  first_name: string | null;
  stage: number;
  step: string;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Content = { subject: string; paragraphs: string[] };

/** The words. `**…**` marks bold. Shah approves any change here before it goes live. */
export function reminderContent({ first_name, stage, step }: Pick<Reminder, "first_name" | "stage" | "step">): Content {
  const hello = first_name ? `Hello ${first_name},` : "Hello,";
  const label = STEP_LABELS[step] ?? "Your profile";
  if (stage === 1) {
    return {
      subject: "Your BiyeHobe profile is waiting",
      paragraphs: [
        hello,
        "Thank you for joining BiyeHobe. Your account is ready, and everything you entered is saved.",
        `Next step: **${label}**. ${step === "selfie" ? "It's the last one, and takes about a minute." : "The rest takes a few minutes."}`,
      ],
    };
  }
  if (stage === 2) {
    return {
      subject: "Pick up where you left off",
      paragraphs: [
        hello,
        `You stopped at **${label}**. Open the app and you'll go straight back to it.`,
        "If you'd rather not show your photos to everyone, you can blur them until you both like each other.",
      ],
    };
  }
  if (stage === 3) {
    return {
      subject: "Did something get in your way?",
      paragraphs: [
        hello,
        "If something didn't work or felt unclear, just reply to this email. I read every message.",
        "Shah, founder of BiyeHobe",
      ],
    };
  }
  return {
    subject: "Our last reminder",
    paragraphs: [
      hello,
      "This is our last reminder. Your account stays open, and you can finish whenever you're ready.",
    ],
  };
}

// ── Unsubscribe ──────────────────────────────────────────────────────────────

/** HMAC of the account id, so the link needs no stored token. Keyed with WAITLIST_SALT: don't rotate it. */
function optOutToken(userId: string): string | null {
  const salt = process.env.WAITLIST_SALT;
  return salt ? createHmac("sha256", salt).update(`reminder:${userId}`).digest("base64url") : null;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** "ok" also for a link that belongs to nobody, so it says nothing about who has an account. */
export async function optOutOfReminders(userId: string, token: string): Promise<"ok" | "error"> {
  const db = getWaitlistDb();
  if (!db) return "error";
  if (!UUID.test(userId)) return "ok";
  const expected = optOutToken(userId);
  if (!expected) return "error";
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return "ok";
  const { error } = await db
    .from("profile_reminder_opt_outs")
    .upsert({ user_id: userId }, { onConflict: "user_id", ignoreDuplicates: true });
  // 23503: the account has been deleted since. Nothing left to email.
  if (error && error.code !== "23503") {
    console.error(`[reminders] opt-out failed: ${error.code}`);
    return "error";
  }
  return "ok";
}

// ── Sending ──────────────────────────────────────────────────────────────────

export function buildReminder(r: Reminder) {
  const token = optOutToken(r.user_id);
  if (!token) return null;
  const query = `u=${r.user_id}&t=${token}`;
  const pageUrl = `${SITE_URL}/reminders/unsubscribe?${query}`;
  const { subject, paragraphs } = reminderContent(r);
  const openUrl = `${SITE_URL}/get`;
  const rows = paragraphs
    .map((p) => `<tr>
              <td style="font-size:16px;line-height:1.6;padding-bottom:20px;">${escapeHtml(p).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</td>
            </tr>`)
    .join("\n            ");
  return {
    to: r.email,
    subject,
    headers: {
      "List-Unsubscribe": `<${SITE_URL}/api/reminders/unsubscribe?${query}>, <mailto:${CONTACT_EMAIL}?subject=unsubscribe>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
    text: `${paragraphs.join("\n\n").replace(/\*\*/g, "")}\n\nOpen BiyeHobe: ${openUrl}\n\n--\nUnsubscribe from reminders: ${pageUrl}\n${BUSINESS_LINE}`,
    html: emailHtml(
      `${rows}
            <tr>
              <td style="padding:8px 0 28px;">
                <a href="${openUrl}" style="display:inline-block;padding:14px 28px;border-radius:999px;background-color:#1B4D3E;color:#FFFFFF;font-size:15px;font-weight:bold;text-decoration:none;">Open BiyeHobe</a>
              </td>
            </tr>`,
      pageUrl,
    ),
  };
}

/** Sends everything due today. Null when the database or its function isn't ready. */
export async function sendDueReminders(): Promise<{ sent: number; failed: number } | null> {
  const db = getWaitlistDb();
  // Check what sending needs BEFORE claiming: a claim marks the person as emailed.
  if (!db || !process.env.WAITLIST_SALT || !process.env.RESEND_API_KEY) return null;
  const { data, error } = await db.rpc("claim_profile_reminders", { p_limit: 50 });
  if (error) {
    console.error(`[reminders] claim failed: ${error.code}`);
    return null;
  }
  let sent = 0;
  let failed = 0;
  for (const r of (data ?? []) as Reminder[]) {
    const message = buildReminder(r);
    if (message && (await sendEmail(message))) {
      sent++;
    } else {
      failed++;
      // Not sent: hand it back so tomorrow's run tries again.
      const { error: undo } = await db.from("profile_reminders").delete().eq("user_id", r.user_id).eq("stage", r.stage);
      if (undo) console.error(`[reminders] could not hand back a failed send: ${undo.code}`);
    }
    // Resend accepts a few requests a second.
    await new Promise((done) => setTimeout(done, 600));
  }
  if (sent || failed) console.log(`[reminders] sent ${sent}, failed ${failed}`);
  return { sent, failed };
}
