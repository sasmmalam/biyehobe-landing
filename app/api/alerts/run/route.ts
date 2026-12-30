import { sendDueReportAlerts } from "@/lib/report-alerts";
import { sendSupportTickets } from "@/lib/support";

// POST /api/alerts/run: the database calls this when a member report or a
// "Report a problem" message comes in, and every 10 minutes while one is due. It takes no input and says nothing
// about reports; a call from anyone else only sends what was already due.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const reports = await sendDueReportAlerts();
  const tickets = await sendSupportTickets();
  return new Response(null, { status: reports?.ok && tickets ? 204 : 503, headers: { "Cache-Control": "no-store" } });
}
