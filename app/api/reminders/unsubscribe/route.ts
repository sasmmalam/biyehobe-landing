import { optOutOfReminders } from "@/lib/reminders";

// The one-click unsubscribe that mail apps POST from the List-Unsubscribe
// header (RFC 8058). A browser that opens the same address gets the page.

export const runtime = "nodejs";

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const result = await optOutOfReminders(searchParams.get("u") ?? "", searchParams.get("t") ?? "");
  return new Response(null, { status: result === "ok" ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}

export function GET(request: Request) {
  const url = new URL(request.url);
  return Response.redirect(new URL(`/reminders/unsubscribe${url.search}`, url), 303);
}
