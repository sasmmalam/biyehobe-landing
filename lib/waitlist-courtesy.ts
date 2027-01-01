import { getWaitlistDb, newConfirmToken, ROW_COLUMNS, sendWaitlistEmail, sha256, type WaitlistRow } from "./waitlist";
import { SITE_URL } from "./site";

// ONE courtesy email to people who joined the waitlist and never confirmed.
// Text approved by Shah on 2026-12-31. It promises "we won't email you again",
// so it only ever picks rows whose last confirm email is older than CUTOFF;
// sending moves that date past CUTOFF, and the person is never picked twice.
// Nobody who joins later is picked. Safe to delete once it has run.
const CUTOFF = "2027-01-01T00:00:00Z";

export async function sendCourtesyEmails(): Promise<{ sent: number; failed: number } | null> {
  const db = getWaitlistDb();
  if (!db) return null;
  const { data, error } = await db
    .from("waitlist")
    .select(ROW_COLUMNS)
    .eq("status", "pending")
    .lt("created_at", CUTOFF)
    .lt("confirm_sent_at", CUTOFF)
    .limit(10)
    .returns<WaitlistRow[]>();
  if (error) {
    console.error(`[courtesy] lookup failed: ${error.code}`);
    return null;
  }

  let sent = 0;
  let failed = 0;
  for (const row of data) {
    const token = newConfirmToken();
    // Claim first: a second run at the same moment finds nothing to send.
    const { data: claimed, error: claimError } = await db
      .from("waitlist")
      .update({ confirm_token_hash: sha256(token), confirm_sent_at: new Date().toISOString() })
      .eq("id", row.id)
      .eq("status", "pending")
      .lt("confirm_sent_at", CUTOFF)
      .select("id");
    if (claimError || !claimed?.length) continue;

    if (await sendCourtesyEmail(row, token)) {
      sent++;
    } else {
      failed++;
      // Hand it back for the next daily run.
      await db.from("waitlist").update({ confirm_sent_at: row.confirm_sent_at }).eq("id", row.id);
    }
  }
  if (sent || failed) console.log(`[courtesy] sent ${sent}, failed ${failed}`);
  return { sent, failed };
}

function sendCourtesyEmail(row: WaitlistRow, token: string): Promise<boolean> {
  const url = `${SITE_URL}/waitlist/confirm?t=${token}`;
  const greeting = "Assalamu alaikum / Nomoshkar,";
  const before = [
    "You asked to join the BiyeHobe waitlist, but your email was never confirmed. Maybe our first message got lost.",
    "BiyeHobe is now open in Canada, and we hope to open in more countries. If you'd like to know when it reaches yours, please confirm here:",
  ];
  const after = "This link works for 7 days. If you've changed your mind, do nothing. We won't email you again.";
  const sign = "Shah, founder of BiyeHobe";
  const p = (text: string) => `<tr><td style="font-size:16px;line-height:1.6;padding-bottom:18px;">${text}</td></tr>`;
  const db = getWaitlistDb();
  if (!db) return Promise.resolve(false);
  return sendWaitlistEmail(db, row, {
    subject: "Still want to hear from BiyeHobe?",
    text: [greeting, ...before, url, after, sign].join("\n\n"),
    bodyHtml: `${[greeting, ...before].map(p).join("")}
            <tr>
              <td style="padding:6px 0 24px;">
                <a href="${url}" style="display:inline-block;padding:14px 28px;border-radius:999px;background-color:#1B4D3E;color:#FFFFFF;font-size:15px;font-weight:bold;text-decoration:none;">Confirm my email</a>
              </td>
            </tr>
            ${p(after)}${p(sign)}`,
  });
}
