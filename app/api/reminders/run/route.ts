import { sendDueReminders } from "@/lib/reminders";
import { sendCourtesyEmails } from "@/lib/waitlist-courtesy";

// GET /api/reminders/run: Vercel Cron calls this once a day (vercel.json).
//
// It takes no input and returns no names. Calling it by hand is harmless: the
// database hands out each person's reminder once, so an extra call sends
// nothing that wasn't due anyway. With CRON_SECRET set in Vercel, only Vercel
// can call it.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response(null, { status: 401 });
  }
  const result = await sendDueReminders();
  await sendCourtesyEmails(); // one time only, see the file
  return Response.json({ ok: result !== null }, { status: result ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}
