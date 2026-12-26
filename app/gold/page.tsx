import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ANDROID_STORE_URL, IOS_STORE_URL, pageMetadata } from "@/lib/site";

// BiyeHobe Gold: planned features and prices (Shah, 2026-12-26). Gold is NOT
// open yet and nothing is limited or charged today, so every price here says
// "planned" and the page never uses "worth $X" / "was $X" (nothing has been
// sold at these prices). Offer terms: /terms#founding-members. Source of
// truth: claude/BiyeHobe_Monetization_and_Gating_Model.md.

export const metadata: Metadata = pageMetadata({
  title: "BiyeHobe Gold: planned prices and features",
  description:
    "What BiyeHobe Gold will include and cost. BiyeHobe is free for everyone today, and our first 200 founding members get a full year of Gold free.",
  path: "/gold",
});

const ink = "rgba(13,31,26,0.72)";
const line = "1px solid rgba(13,31,26,0.1)";

const PLANS = [
  { name: "7-day pass", price: "$9.99", note: "Ends by itself. Never renews." },
  { name: "Monthly", price: "$24.99", note: "Renews each month until you cancel." },
  { name: "3 months", price: "$59.99", note: "About $20 a month." },
  { name: "Yearly", price: "$179.99", note: "About $15 a month.", best: true },
];

const ROWS: [string, string, string][] = [
  ["Selfie check, photo blur, block and report", "Yes", "Yes"],
  ["Browse, like and match", "Yes", "Yes"],
  ["Likes with a note", "5 a month", "Unlimited"],
  ["Chat after you match", "Ready-made messages, in Bangla and English", "Write your own, no limit"],
  ["See who liked you", "A hint for each like, plus one full profile a week", "Everyone, any time"],
  ["Exchange phone numbers", "No", "When you both have Gold and both agree"],
  ["Audio calls with a match", "No", "Coming later, when you both have Gold"],
];

const FAQ = [
  {
    q: "Do I pay anything now?",
    a: "No. BiyeHobe is free for everyone today, with no limits on chatting with your matches. We'll tell you clearly before Gold opens, and nothing is charged unless you choose to buy it.",
  },
  {
    q: "I'm a founding member. When does my free Gold start?",
    a: "On the day Gold opens in your country, or the day you join if that's later. None of your free time is used up before then. It ends by itself, and you don't need to give a card.",
  },
  {
    q: "Is safety something I have to pay for?",
    a: "Never. The selfie check, photo blur, blocking and reporting are free for every member, always.",
  },
  {
    q: "Is the price the same for men and women?",
    a: "Yes. The same features, limits and prices apply to everyone.",
  },
];

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="mb-4"
      style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(28px, 4vw, 36px)", color: "var(--dark)" }}
    >
      {children}
    </h2>
  );
}

export default function GoldPage() {
  return (
    <>
      <Navbar alwaysWhite />
      <main style={{ backgroundColor: "var(--cream)" }}>
        <section className="pt-28 pb-12 text-center">
          <div className="max-w-2xl mx-auto px-5">
            <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--gold-ink)", fontWeight: 500 }}>
              BiyeHobe Gold · opening later
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(38px, 6vw, 56px)",
                lineHeight: 1.08,
                color: "var(--dark)",
              }}
            >
              For people who are serious about marriage.
            </h1>
            <p className="mt-5 leading-relaxed text-lg" style={{ color: ink }}>
              BiyeHobe is free for everyone today. Later we&apos;ll open BiyeHobe Gold, our premium
              membership. Our first 200 founding members get a full year of it free.
            </p>
          </div>
        </section>

        <section className="pb-14">
          <div className="max-w-5xl mx-auto px-5">
            <H2>Planned prices</H2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PLANS.map((p) => (
                <div
                  key={p.name}
                  className="rounded-2xl p-6"
                  style={{ backgroundColor: "white", border: p.best ? "2px solid var(--gold)" : line }}
                >
                  <h3 style={{ color: "var(--dark)", fontWeight: 500 }}>{p.name}</h3>
                  <p
                    className="mt-2"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 40, lineHeight: 1.1, color: "var(--green)" }}
                  >
                    {p.price}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: ink }}>{p.note}</p>
                  {p.best && (
                    <p className="mt-3 text-sm" style={{ color: "var(--gold-ink)", fontWeight: 500 }}>
                      Free for our first 200 founding members
                    </p>
                  )}
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed" style={{ color: ink }}>
              Canadian dollars, before tax. The 3-month and yearly plans renew until you cancel. Gold
              isn&apos;t on sale yet, and features and prices may change before it opens.
            </p>
          </div>
        </section>

        <section className="pb-14">
          <div className="max-w-5xl mx-auto px-5">
            <H2>Free and Gold, side by side</H2>
            <p className="mb-5 leading-relaxed" style={{ color: ink }}>
              This is how it will work once Gold opens. Until then, there are no Free limits.
            </p>
            <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "white", border: line }}>
              <table className="w-full text-left text-sm sm:text-base" style={{ borderCollapse: "collapse", tableLayout: "fixed" }}>
                <thead>
                  <tr style={{ backgroundColor: "var(--green)", color: "white" }}>
                    <th scope="col" className="p-3 sm:p-4" style={{ fontWeight: 500, width: "36%" }}>
                      <span className="sr-only">Feature</span>
                    </th>
                    <th scope="col" className="p-3 sm:p-4" style={{ fontWeight: 500 }}>Free</th>
                    <th scope="col" className="p-3 sm:p-4" style={{ fontWeight: 500, color: "var(--gold-light)" }}>Gold</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map(([feature, free, gold]) => (
                    <tr key={feature} style={{ borderTop: line }}>
                      <th scope="row" className="p-3 sm:p-4 align-top" style={{ color: "var(--dark)", fontWeight: 500 }}>{feature}</th>
                      <td className="p-3 sm:p-4 align-top" style={{ color: ink }}>{free}</td>
                      <td className="p-3 sm:p-4 align-top" style={{ color: "var(--dark)" }}>{gold}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="pb-14">
          <div className="max-w-5xl mx-auto px-5">
            <div className="rounded-3xl px-5 py-10 text-center" style={{ backgroundColor: "var(--green)" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 32, color: "white" }}>
                Join early, get Gold free
              </h2>
              <p className="mt-3 mb-6 leading-relaxed max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.85)" }}>
                The first 200 founding members (100 women and 100 men) get 1 year free. Members 201–500
                get 3 months free, plus 50% off the first year.{" "}
                <Link href="/founding-members" className="underline underline-offset-4" style={{ color: "var(--gold-light)" }}>
                  See all the perks
                </Link>
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href={ANDROID_STORE_URL}
                  className="inline-block rounded-full px-6 py-3 text-sm"
                  style={{ backgroundColor: "var(--gold)", color: "var(--dark)", fontWeight: 500 }}
                >
                  Get it on Google Play
                </a>
                <a
                  href={IOS_STORE_URL}
                  className="inline-block rounded-full px-6 py-3 text-sm"
                  style={{ backgroundColor: "white", color: "var(--dark)", fontWeight: 500 }}
                >
                  Download on the App Store
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className="max-w-3xl mx-auto px-5">
            <H2>Questions</H2>
            {FAQ.map((f) => (
              <div key={f.q} className="py-5" style={{ borderTop: line }}>
                <h3 style={{ color: "var(--dark)", fontWeight: 500 }}>{f.q}</h3>
                <p className="mt-2 leading-relaxed" style={{ color: ink }}>{f.a}</p>
              </div>
            ))}
            <p className="pt-5 text-sm" style={{ borderTop: line, color: ink }}>
              Full offer details:{" "}
              <Link href="/terms#founding-members" style={{ color: "var(--gold-ink)", textDecoration: "underline" }}>
                Terms → Founding Members
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
