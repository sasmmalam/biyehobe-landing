import { CONTACT_EMAIL } from "./site";
import { getWaitlistDb, sendEmail } from "./waitlist";

// Server only. "Report a problem" messages from the app, emailed to hello@ one
// by one. Reply-To is the member, so answering the email answers them. The
// messages wait in support_tickets (app repo migration 20261230000002_s80).

const TOPICS: Record<string, string> = {
  signup: "Signing up",
  photo_selfie: "Photo or selfie check",
  not_working: "Something isn't working",
  question: "Question or idea",
};

export interface SupportTicket {
  ticket_id: string;
  email: string;
  first_name: string | null;
  topic: string;
  message: string;
  context: { screen?: string | null; app?: string | null; system?: string | null; phone?: string | null };
  created_at: string;
}

export function buildTicketEmail(t: SupportTicket) {
  const name = t.first_name ?? "a member";
  const topic = TOPICS[t.topic] ?? t.topic;
  const c = t.context;
  // Plain text only: the message is whatever someone typed.
  return {
    to: CONTACT_EMAIL,
    reply_to: t.email,
    subject: `Help: ${topic} (${name})`.replace(/\s+/g, " ").slice(0, 150),
    text: [
      t.message,
      "--",
      [
        `From: ${name}, ${t.email}`,
        `Screen: ${c.screen ?? "-"}`,
        `Phone: ${c.phone ?? "-"}, ${c.system ?? "-"}, app ${c.app ?? "-"}`,
      ].join("\n"),
      "Reply to this email and it goes straight to them. Mark it done: https://biyehobe-admin.vercel.app/support",
    ].join("\n\n"),
  };
}

/** False when something still has to be sent; the database asks again in 10 minutes. */
export async function sendSupportTickets(): Promise<boolean> {
  const db = getWaitlistDb();
  if (!db || !process.env.RESEND_API_KEY) return false;
  const { data, error } = await db.rpc("claim_support_tickets");
  if (error) {
    // PGRST202: the tickets migration isn't applied yet, so there are none.
    if (error.code === "PGRST202") return true;
    console.error(`[support] claim failed: ${error.code}`);
    return false;
  }
  let ok = true;
  for (const t of (data ?? []) as SupportTicket[]) {
    if (await sendEmail(buildTicketEmail(t))) continue;
    ok = false;
    const { error: undo } = await db.from("support_tickets").update({ emailed_at: null }).eq("id", t.ticket_id);
    if (undo) console.error(`[support] could not hand back a ticket: ${undo.code}`);
  }
  return ok;
}
