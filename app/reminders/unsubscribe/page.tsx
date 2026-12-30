import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { optOutOfReminders } from "@/lib/reminders";
import { CONTACT_EMAIL } from "@/lib/site";

// /reminders/unsubscribe?u=ID&t=TOKEN: the link at the bottom of every
// profile reminder. Opening it stops the reminders. It reads the same whether
// or not the link belongs to anyone.

export const metadata = {
  title: "Unsubscribe — BiyeHobe",
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};

type Props = { searchParams: Promise<{ [key: string]: string | string[] | undefined }> };

export default async function UnsubscribeReminders({ searchParams }: Props) {
  const { u, t } = await searchParams;
  const complete = typeof u === "string" && typeof t === "string" && u !== "" && t !== "";
  const view = !complete ? "missing" : (await optOutOfReminders(u, t)) === "ok" ? "done" : "error";

  const contact = (
    <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4" style={{ color: "var(--gold-ink)" }}>
      {CONTACT_EMAIL}
    </a>
  );

  return (
    <>
      <Navbar alwaysWhite />
      <main className="flex-1" style={{ backgroundColor: "var(--cream)" }}>
        <div className="max-w-xl mx-auto px-5 sm:px-8 pt-36 pb-24 text-center">
          <h1
            className="text-5xl sm:text-6xl mb-6"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--dark)", lineHeight: 1.08 }}
          >
            {{ done: "No more reminders.", missing: "This link is incomplete.", error: "Something went wrong." }[view]}
          </h1>
          <p className="text-lg" style={{ color: "rgba(13,31,26,0.72)", fontFamily: "var(--font-sans)" }}>
            {view === "done" && (
              <>
                We won&apos;t send you any more reminders about finishing your profile. Your account
                stays open, and you can finish it in the app at any time.
              </>
            )}
            {view === "missing" && (
              <>Use the Unsubscribe link at the bottom of the email, or write to {contact} and we&apos;ll do it for you.</>
            )}
            {view === "error" && (
              <>We couldn&apos;t save that just now. Please try the link again in a few minutes, or write to {contact}.</>
            )}
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
