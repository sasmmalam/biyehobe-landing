import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CONTACT_EMAIL, pageMetadata } from "@/lib/site";

// S73 (2026-12-22) Founding members page. Linked from the store listings, the
// welcome email and the app's empty Discover screen. Every perk here must match
// /terms#founding-members — change both together. What Gold includes and
// costs is only on /gold; link there.

export const metadata: Metadata = pageMetadata({
  title: "Founding members | BiyeHobe",
  description:
    "Be one of BiyeHobe's founding members: 1 year of BiyeHobe Gold free, a permanent Founding Member badge, early access to new features, and invitations to our first community events.",
  path: "/founding-members",
});

const ink = "rgba(13,31,26,0.72)";
const ANDROID_STORE_URL = "https://play.google.com/store/apps/details?id=com.biyehobe.app";

function Perk({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-6"
      style={{ backgroundColor: "white", border: "1px solid rgba(13,31,26,0.1)" }}
    >
      <div className="text-2xl mb-2" aria-hidden>{icon}</div>
      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, color: "var(--dark)" }}>
        {title}
      </h3>
      <p className="mt-2 leading-relaxed" style={{ color: ink }}>{children}</p>
    </div>
  );
}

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

export default function FoundingMembersPage() {
  return (
    <>
      <Navbar alwaysWhite />
      <main style={{ backgroundColor: "var(--cream)" }}>
        <section className="pt-28 pb-12 text-center">
          <div className="max-w-2xl mx-auto px-5">
            <p className="text-xs uppercase tracking-widest mb-4" style={{ color: "var(--gold-ink)", fontWeight: 500 }}>
              Founding members · early access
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
              You&apos;re early. That&apos;s the point.
            </h1>
            <p className="mt-5 leading-relaxed text-lg" style={{ color: ink }}>
              Every community needed someone to go first. BiyeHobe&apos;s founding members are the
              people who build a serious, private place for Bangladeshis abroad to find a spouse,
              starting in the Greater Toronto Area. We&apos;re growing step by step, and the ones who
              come first are thanked for it.
            </p>
          </div>
        </section>

        <section className="pb-14">
          <div className="max-w-3xl mx-auto px-5">
            <H2>What founding members get</H2>
            <div className="grid sm:grid-cols-2 gap-5">
              <Perk icon="✨" title="1 year of BiyeHobe Gold, free">
                For the First 200 founding members (100 women and 100 men). BiyeHobe Gold is our
                premium membership. Your year starts when Gold opens and ends on its own; no card
                needed.{" "}
                <Link href="/gold" style={{ color: "var(--gold-ink)", textDecoration: "underline" }}>See what Gold includes</Link>
              </Perk>
              <Perk icon="🏅" title="A permanent Founding Member badge">
                On your profile for good, so people know you were here from the start.
              </Perk>
              <Perk icon="🚀" title="Early access to new features">
                Try new premium features before everyone else and tell us what to improve. Your
                feedback shapes what we build next.
              </Perk>
              <Perk icon="🤝" title="Invitations to our first events">
                Including the first GTA Founding Members meetup (early 2027), plus other BiyeHobe
                events and promotions.
              </Perk>
              <Perk icon="🎁" title="More free months when you invite friends">
                Until BiyeHobe Gold opens, each friend you refer who joins adds a free month of BiyeHobe
                Gold membership (up to 6). After that, when a friend you referred becomes a paying
                Gold member, you get another month.
              </Perk>
              <Perk icon="💍" title="A wedding gift for our first success stories">
                If you meet your spouse on BiyeHobe and share your story, we may send a wedding gift
                worth up to $200 CAD.
              </Perk>
            </div>
            <p className="mt-5 text-sm leading-relaxed" style={{ color: ink }}>
              Members 201–500 get 3 months of BiyeHobe Gold free plus 50% off the first year. Full
              details and conditions:{" "}
              <Link href="/terms#founding-members" style={{ color: "var(--gold-ink)", textDecoration: "underline" }}>
                Terms → Founding Members
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="pb-14">
          <div className="max-w-3xl mx-auto px-5">
            <H2>What to expect right now</H2>
            <ul className="flex flex-col gap-3 leading-relaxed" style={{ color: ink }}>
              <li>• <strong style={{ color: "var(--dark)", fontWeight: 500 }}>We&apos;re growing, starting in the GTA.</strong>{" "}Discover may be quiet at first. That&apos;s normal for a new community, and it fills up week by week.</li>
              <li>• <strong style={{ color: "var(--dark)", fontWeight: 500 }}>Everyone is verified.</strong>{" "}Every member completes a live selfie check before they can browse, like or message. Quality over numbers.</li>
              <li>• <strong style={{ color: "var(--dark)", fontWeight: 500 }}>No messages from strangers.</strong>{" "}Chat opens only when you both like each other.</li>
              <li>• <strong style={{ color: "var(--dark)", fontWeight: 500 }}>You can help it grow.</strong>{" "}Share BiyeHobe with a friend, a sibling or a parent who is looking for someone for their son or daughter.</li>
              <li>• <strong style={{ color: "var(--dark)", fontWeight: 500 }}>We read everything.</strong>{" "}Tell us what you&apos;d like to see: {CONTACT_EMAIL}.</li>
            </ul>
          </div>
        </section>

        <section className="pb-20">
          <div
            className="max-w-3xl mx-auto px-5 py-10 rounded-3xl text-center"
            style={{ backgroundColor: "var(--green)" }}
          >
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 32, color: "white" }}>
              Become a founding member
            </h2>
            <p className="mt-3 mb-6 leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>
              Download BiyeHobe, complete your profile and the selfie check.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href={ANDROID_STORE_URL}
                className="inline-block rounded-full px-6 py-3 text-sm"
                style={{ backgroundColor: "var(--gold)", color: "var(--dark)", fontWeight: 500 }}
              >
                Get it on Google Play
              </a>
              <Link
                href="/get"
                className="inline-block rounded-full px-6 py-3 text-sm"
                style={{ backgroundColor: "white", color: "var(--dark)", fontWeight: 500 }}
              >
                iPhone
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
