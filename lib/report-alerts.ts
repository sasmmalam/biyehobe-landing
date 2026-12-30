import { CONTACT_EMAIL } from "./site";
import { getWaitlistDb, sendEmail } from "./waitlist";

// Server only. Emails hello@ about member reports, and again until each one is
// actioned or dismissed. WHAT is due and how often is decided in SQL
// (claim_report_alerts, app repo migration 20261230000001_s79).
//
// The email names the reported member and the reason only: never who reported
// them, their note or the chat. Those stay in the admin portal.

const QUEUE_URL = "https://biyehobe-admin.vercel.app/reports";

const REASONS: Record<string, { label: string; urgent: boolean }> = {
  fake_profile: { label: "Fake profile", urgent: true },
  scam_or_spam: { label: "Scam or spam", urgent: true },
  underage: { label: "Underage user", urgent: true },
  harassment: { label: "Harassment or abuse", urgent: false },
  inappropriate_photos: { label: "Inappropriate photos", urgent: false },
  other: { label: "Something else", urgent: false },
};

export interface ReportAlert {
  report_id: string;
  reason: string;
  created_at: string;
  reported_name: string | null;
  is_test: boolean;
  times: number;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-CA", { timeZone: "America/Toronto", dateStyle: "medium", timeStyle: "short" });

export function buildReportAlert(alerts: ReportAlert[]) {
  const rows = alerts.map((a) => {
    const r = REASONS[a.reason] ?? { label: a.reason.replace(/_/g, " "), urgent: false };
    return { ...a, ...r, urgent: r.urgent && !a.is_test, name: a.reported_name ?? "a deleted account" };
  });
  const urgent = rows.some((r) => r.urgent);
  const repeat = rows.every((r) => r.times > 1);
  const allTest = rows.every((r) => r.is_test);
  const what = rows.length === 1 ? `${rows[0].label} (${rows[0].name})` : `${rows.length} reports`;
  // Names are typed by members: keep line breaks out of the subject.
  const subject = `${allTest ? "[Test account] " : urgent ? "URGENT: " : ""}${repeat ? "Still open" : "Member report"}: ${what}`
    .replace(/\s+/g, " ")
    .slice(0, 150);
  const line = (r: (typeof rows)[number]) =>
    `${r.label}: ${r.name}${r.is_test ? " [test account]" : ""}, reported ${when(r.created_at)}${r.times > 1 ? `, reminder ${r.times - 1}` : ""}`;
  const footer = "You'll keep getting this email until each report is actioned or dismissed in the portal.";
  return {
    to: CONTACT_EMAIL,
    subject,
    text: `${rows.map((r) => `- ${line(r)}`).join("\n")}\n\nOpen the reports: ${QUEUE_URL}\n\n${allTest ? "" : footer}`.trim(),
    html: `<!doctype html><html lang="en"><body style="margin:0;padding:28px 20px;background-color:#FAF8F5;font-family:Arial,Helvetica,sans-serif;color:#0D1F1A;">
<p style="margin:0 0 16px;font-size:18px;font-weight:bold;">${repeat ? "Still waiting for you" : "New member report"}</p>
${rows.map((r) => `<p style="margin:0 0 12px;font-size:16px;line-height:1.5;">${escapeHtml(line(r))}</p>`).join("\n")}
<p style="margin:20px 0;"><a href="${QUEUE_URL}" style="display:inline-block;padding:14px 28px;border-radius:999px;background-color:#1B4D3E;color:#FFFFFF;font-size:15px;font-weight:bold;text-decoration:none;">Open the reports</a></p>
${allTest ? "" : `<p style="margin:0;font-size:13px;line-height:1.5;">${footer}</p>`}
</body></html>`,
  };
}

/** Null when the database or its function isn't ready. */
export async function sendDueReportAlerts(): Promise<{ sent: number; ok: boolean } | null> {
  const db = getWaitlistDb();
  if (!db || !process.env.RESEND_API_KEY) return null;
  const { data, error } = await db.rpc("claim_report_alerts");
  if (error) {
    console.error(`[report-alerts] claim failed: ${error.code}`);
    return null;
  }
  const alerts = (data ?? []) as ReportAlert[];
  if (!alerts.length) return { sent: 0, ok: true };
  if (await sendEmail(buildReportAlert(alerts))) return { sent: alerts.length, ok: true };
  const { error: undo } = await db.rpc("release_report_alerts", { p_ids: alerts.map((a) => a.report_id) });
  if (undo) console.error(`[report-alerts] could not hand back ${alerts.length}: ${undo.code}`);
  return { sent: 0, ok: false };
}
