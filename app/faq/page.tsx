"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GoldOfferLine from "../components/GoldOffer";

interface FaqItem {
  q: string;
  a: string;
  bullets?: string[];
  link?: { href: string; label: string };
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Who is BiyeHobe for?",
    a: "BiyeHobe is built for the Bangladeshi diaspora — NRBs living abroad, Bangladeshis open to relocating, and anyone seeking a meaningful, intentional match within the community.",
  },
  {
    q: "How does verification work?",
    a: "Verification is two checks. First, a live selfie check, run by our partner Didit, confirms a real person is holding the phone. Then we match your main photo against that selfie. The ✓ shows on your profile only when both pass, so someone using another person's photos can't get it. If your main photo doesn't match, the ✓ comes off and the photo is flagged for review. There's no ID check, but verifying is required before you can use Discover, send likes or send messages — it keeps members safe and stops anyone using someone else's photos. Details like education and job are shown as self-reported.",
    link: { href: "/safety#verified", label: "More on verification" },
  },
  {
    q: "Who can see my photos?",
    a: "Other signed-in BiyeHobe members can see the photos on your profile. You choose which photos to add — up to six — and you can remove any of them at any time. If you turn on \"Blur my photos until we match\" in Profile, other members see them blurred until you both like each other. It's off unless you turn it on, and it doesn't stop someone you match with from taking a screenshot.",
    link: { href: "/safety#photos", label: "More on photo blur" },
  },
  {
    q: "Who can see my profile?",
    a: "Other signed-in members can see your profile — that's how the right person finds you. They see your city, never your email, phone number or exact location. Nobody can message you unless you both like each other. You can block anyone, which hides you from each other, report or unmatch anyone, and delete your account at any time from the app.",
  },
  {
    q: "Is the app available now?",
    a: "Yes, in Canada. BiyeHobe is on Google Play and the App Store in Canada: get it at biyehobe.com/get. We're starting in the Greater Toronto Area. Outside Canada? Join the waitlist and we'll tell you when it opens where you live.",
  },
  {
    q: "What do I get for joining the waitlist?",
    a: "Everyone who joins the waitlist before it closes gets at least 3 months of BiyeHobe Gold, our premium membership, free. The first 500 people who join (on the waitlist, or in the app with the selfie check done) are Founding Members. Your free Gold time starts when Gold opens in your country, so none of it is used up before then. See biyehobe.com/gold for the planned features and prices.",
    bullets: [
      "First 200 (100 women + 100 men): 1 year of BiyeHobe Gold free, a permanent Founding Member badge, early access to new premium features, and invites to BiyeHobe events, including the first GTA Founding Members meetup (early 2027).",
      "Members 201–500: 3 months of BiyeHobe Gold free + 50% off the first year.",
      "Referrals: +1 free month for each friend who joins (up to 6). 3 friends move you into the First 200. After Gold opens, you get another free month when a friend you referred becomes a paying Gold member.",
      "Free Gold ends on its own: no card needed, and it never turns into a paid plan unless you choose one.",
    ],
    link: { href: "/terms#founding-members", label: "Full offer terms" },
  },
  {
    q: "Can I use BiyeHobe if I live outside Bangladesh?",
    a: "Yes — BiyeHobe is built with the global Bangladeshi community in mind. Whether you are in the UK, USA, Canada, Australia, or the Middle East, BiyeHobe is for you.",
  },
  {
    q: "How are matches suggested?",
    a: "The people you see are filtered by the preferences you set — age, height, religion, practising level, marital status, education, country and distance. Verified profiles are shown first, and you won't see the same person again once you've liked or passed on them.",
  },
  {
    q: "What happens if I report a bad actor?",
    a: "You can report anyone from their profile or from your chat, and for 30 days after an unmatch. The report comes to us with the reason you chose, your note, and a copy of your recent messages with that person. Every report is reviewed by a person, and a report alone never removes anyone. Fake profiles, scams, anyone under 18, sexual harassment and threats mean removal straight away; other problems get a suspension or a warning first. The person is never told who reported them. You can also block them, which hides you from each other straight away.",
    link: { href: "/safety#policy", label: "Our full report policy" },
  },
  {
    q: "How do I contact BiyeHobe?",
    a: "Email hello@biyehobe.com — a real person reads it.",
  },
];

function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div style={{ borderTop: "1px solid rgba(13,31,26,0.1)" }}>
      {FAQ_ITEMS.map((item, i) => (
        <div key={i} style={{ borderBottom: "1px solid rgba(13,31,26,0.1)" }}>
          <button
            className="w-full text-left py-5 flex items-center justify-between gap-4"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span
              className="text-base font-medium"
              style={{ color: "var(--dark)", fontFamily: "var(--font-sans)" }}
            >
              {item.q}
            </span>
            <ChevronDown
              size={18}
              style={{
                color: "var(--gold-ink)",
                flexShrink: 0,
                transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.22s ease",
              }}
            />
          </button>
          {open === i && (
            <div
              className="pb-5 text-sm leading-relaxed"
              style={{
                color: "rgba(13,31,26,0.62)",
                fontFamily: "var(--font-sans)",
              }}
            >
              <p>{item.a}</p>
              {item.bullets && (
                <ul className="list-disc pl-5 mt-3 flex flex-col gap-2">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {item.link && (
                <Link
                  href={item.link.href}
                  className="inline-block mt-3 underline underline-offset-4"
                  style={{ color: "var(--gold-ink)" }}
                >
                  {item.link.label}
                </Link>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: [item.a, ...(item.bullets ?? [])].join(" "),
    },
  })),
};

export default function FAQ() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      <Navbar alwaysWhite />

      {/* Header */}
      <section
        className="pt-28 pb-16 text-center"
        style={{ backgroundColor: "var(--cream)" }}
      >
        <p
          className="text-xs uppercase tracking-widest mb-4"
          style={{ color: "var(--gold-ink)", fontFamily: "var(--font-sans)" }}
        >
          Help Center
        </p>
        <h1
          className="text-6xl sm:text-7xl leading-none"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 400,
            color: "var(--dark)",
          }}
        >
          Frequently Asked Questions
        </h1>
      </section>

      {/* FAQ */}
      <section style={{ backgroundColor: "white" }}>
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-20">
          <FAQAccordion />
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "var(--green)" }}>
        <div className="max-w-2xl mx-auto px-5 sm:px-8 py-20 text-center">
          <h2
            className="text-4xl sm:text-5xl text-white mb-5"
            style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
          >
            Still have questions?
          </h2>
          <p
            className="text-sm mb-2"
            style={{
              color: "rgba(255,255,255,0.70)",
              fontFamily: "var(--font-sans)",
            }}
          >
            BiyeHobe is on Google Play and the App Store in Canada. Get it in
            two minutes.
          </p>
          <a
            href="/get"
            className="inline-block mt-6 px-9 py-4 rounded-full text-dark text-sm font-medium transition-opacity hover:opacity-85"
            style={{
              backgroundColor: "var(--gold)",
              fontFamily: "var(--font-sans)",
            }}
          >
            Get the app
          </a>
          <GoldOfferLine app onDark introduce className="mt-5" />
        </div>
      </section>

      <Footer />
    </>
  );
}
