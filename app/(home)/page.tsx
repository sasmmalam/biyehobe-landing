"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Logo from "../components/Logo";
import BuiltDifferently from "../components/BuiltDifferently";
import ComingSoon from "../components/ComingSoon";
import WaitlistForm from "../components/WaitlistForm";
import PhoneScreen, { ScreensCaption } from "../components/PhoneScreen";
import SwipeRow from "../components/SwipeRow";
import FollowUs from "../components/SocialLinks";
import { ANDROID_STORE_URL, IOS_STORE_URL } from "@/lib/site";

// ── Fade-up animation wrapper ─────────────────────────────────────────────────

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`fade-up ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ── FAQ accordion ─────────────────────────────────────────────────────────────

const SAFETY_LINK = { href: "/safety", label: "How we keep BiyeHobe safe →" };

const FAQ_ITEMS: { q: string; a: string; link?: { href: string; label: string } }[] = [
  {
    q: "Who is BiyeHobe for?",
    a: "BiyeHobe is built for the Bangladeshi diaspora — NRBs and locals alike — who are ready for a serious, intentional relationship and want a dignified, private platform to find their match.",
  },
  {
    q: "How does verification work?",
    a: "Verification is two checks. First, a live selfie check, run by our partner Didit, confirms a real person is holding the phone. Then we match your main photo against that selfie. The ✓ shows on your profile only when both pass, so someone using another person's photos can't get it. If your main photo doesn't match, the ✓ comes off and the photo is flagged for review. There's no ID check, but verifying is required before you can use Discover, send likes or send messages — it keeps members safe and stops anyone using someone else's photos. Details like education and job are shown as self-reported.",
    link: SAFETY_LINK,
  },
  {
    q: "Is BiyeHobe only for Muslims?",
    a: "No. BiyeHobe is for all Bangladeshis who are serious about marriage, whatever their religion. We ask everyone their religion and how practising they are, and \"Prefer not to say\" is always an answer. If it matters to you, you can filter your matches by either.",
  },
  {
    q: "Who can see my profile?",
    a: "Other signed-in members can see your profile — that's how the right person finds you. They see your city, never your email, phone number or exact location. If you like, your photos can stay blurred until you both like each other, and nobody can message you until then. You can report, block or unmatch anyone, and delete your account at any time from the app.",
    link: SAFETY_LINK,
  },
  {
    q: "Is the app available now?",
    a: "Yes, in Canada. BiyeHobe is on Google Play and the App Store in Canada: get it at biyehobe.com/get. We're starting in the Greater Toronto Area. Outside Canada? Join the waitlist and we'll tell you when it opens where you live.",
  },
];

function FAQAccordion({ items = FAQ_ITEMS }: { items?: typeof FAQ_ITEMS }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div style={{ borderTop: "1px solid rgba(13,31,26,0.1)" }}>
      {items.map((item, i) => (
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
              style={{ color: "rgba(13,31,26,0.65)", fontFamily: "var(--font-sans)" }}
            >
              <p>{item.a}</p>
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

// ── People imagery ────────────────────────────────────────────────────────────
// AI-generated lifestyle photos in public/images/people. They are not members:
// every section that shows them carries <IllustrativeNote />.

function peopleImg(name: string, widths: number[]) {
  return {
    src: `/images/people/${name}-${widths[0]}.webp`,
    srcSet: widths
      .map((w) => `/images/people/${name}-${w}.webp ${w}w`)
      .join(", "),
  };
}

const CITIES = [
  { name: "Toronto", img: "city-toronto", alt: "A woman with a coffee at a café window in Toronto" },
  { name: "New York", img: "city-newyork", alt: "A woman in a hijab holding a coffee on a New York pier, the Brooklyn Bridge behind her" },
  { name: "London", img: "city-london", alt: "A man by the Thames with the Houses of Parliament behind him" },
  { name: "Sydney", img: "city-sydney", alt: "A woman sitting by Sydney Harbour with the Opera House behind her" },
  { name: "Montreal", img: "city-montreal", alt: "A man in a knitted hat holding a hot coffee on a Montreal street" },
  { name: "Calgary", img: "city-calgary", alt: "A man sitting on a car with the Calgary skyline and the Rockies behind him" },
  { name: "Dubai", img: "city-dubai", alt: "A woman in a salwar kameez on a Dubai promenade at night" },
];

const PROFESSIONALS = [
  { role: "Doctor", img: "pro-doctor", alt: "A doctor in a hijab and white coat, smiling in a hospital corridor" },
  { role: "Dentist", img: "pro-dentist", alt: "A dentist in navy scrubs, arms folded, in a dental clinic" },
  { role: "Engineer", img: "pro-engineer", alt: "An engineer with a coffee at a desk of monitors" },
  { role: "Teacher", img: "pro-teacher", alt: "A teacher holding a tablet beside a whiteboard of equations" },
  { role: "Accountant", img: "pro-office", alt: "An accountant in a blazer at an office desk overlooking the city" },
];

const JOURNEY = [
  {
    img: "journey-1-coffee",
    alt: "A couple talking over coffee in a café",
    title: "The first coffee",
    text: "Chat only when you both like each other.",
  },
  {
    img: "journey-2-nikah",
    alt: "A bride and groom signing their marriage papers at their wedding",
    title: "The biye",
    text: "Families involved at your pace.",
  },
  {
    img: "journey-3-family",
    alt: "A mother photographing her husband and toddler under cherry blossoms",
    title: "A family of your own",
    text: "Wherever home is.",
  },
];

function IllustrativeNote({
  onDark = false,
  className = "",
}: {
  onDark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={className}
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: "13px",
        color: onDark ? "rgba(255,255,255,0.8)" : "rgba(13,31,26,0.65)",
      }}
    >
      Illustrative images.
    </p>
  );
}

function SectionHeading({ title, line }: { title: string; line: string }) {
  return (
    <>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: "clamp(40px, 6vw, 60px)",
          color: "var(--dark)",
          lineHeight: 1.1,
        }}
      >
        {title}
      </h2>
      <p
        className="mt-4 text-base leading-relaxed max-w-xl"
        style={{ color: "rgba(13,31,26,0.65)", fontFamily: "var(--font-sans)" }}
      >
        {line}
      </p>
    </>
  );
}

// ── Real app screens ──────────────────────────────────────────────────────────
// Screenshots from the app with fictional profiles: every block that shows
// them carries <ScreensCaption />.

type ScreenCard = { src: string; alt: string; title: string; text: string };

const HOW_STEPS: ScreenCard[] = [
  {
    src: "/images/app/01-discover-woman-verified.webp",
    alt: "The Discover screen showing a verified profile: Farhana Akter, 32, CPA accountant in New York, with Pass, Like and Send Note buttons",
    title: "Discover",
    text: "Browse profiles that fit what you're looking for. Verified people come first.",
  },
  {
    src: "/images/app/03-profile-note-like-back.webp",
    alt: "A profile with a short note sent with a like: I liked that you put family first in your profile. Would be happy to talk.",
    title: "Like, with a note",
    text: "Like someone, and add one short note if you want to say why.",
  },
  {
    src: "/images/app/05-match.webp",
    alt: "The It's a match screen: two profile photos side by side, the words You and Farhana liked each other, and a Send a message button",
    title: "It's a match",
    text: "When they like you back, you're matched.",
  },
  {
    src: "/images/app/06-chat-families.webp",
    alt: "A chat between two matched members, talking about work and about bringing in their families when they are ready",
    title: "Chat",
    text: "Now you can talk, and bring your families in when you're ready.",
  },
];

const SAFETY_CARDS: ScreenCard[] = [
  {
    src: "/images/app/04-likes-blur.webp",
    alt: "The Likes screen: one person's photo shows clearly, another is blurred with a lock until you both like each other",
    title: "Photos stay private until you match",
    text: "Turn on photo blur and your photos stay blurred until you both like each other.",
  },
  {
    src: "/images/app/15-say-salam.webp",
    alt: "A new chat between two matched members, which opens only after both liked each other, suggesting a first message: Say salam to Farhana",
    title: "No messages from strangers",
    text: "Chat opens only after you both like each other.",
  },
  {
    src: "/images/app/02-discover-man-verified.webp",
    alt: "What a woman sees in Discover: a verified man's profile card with a gold tick next to the name Sabbir Rahman, 34",
    title: "Verified means a real, live person",
    text: "The ✓ shows only after a live selfie check and a match of the main photo to that selfie.",
  },
  {
    src: "/images/app/07-safety-sheet.webp",
    alt: "The menu in a chat with Unmatch, Report this profile and Block, and the line: Reporting is private, Lamiya is not told",
    title: "Report, block or unmatch in two taps",
    text: "From any profile or chat. The person is never told who reported them.",
  },
];

// Phone + title + one line, four in a row. Below lg: a swipeable row (two whole
// phones at a time, three on tablets, so none is cut off at the edge) that
// scrolls inside itself (no page overflow). From lg: a 4-column grid.
function ScreenCards({
  cards,
  numbered = false,
}: {
  cards: ScreenCard[];
  numbered?: boolean;
}) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className="strip -mx-5 sm:-mx-8 px-5 sm:px-8 scroll-px-5 sm:scroll-px-8 pt-2 pb-8 flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory lg:mx-0 lg:px-0 lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible">
      {cards.map((card, i) => (
        <li key={card.title} className="snap-start shrink-0 w-[calc((100vw-60px)/2)] sm:w-[calc((100vw-112px)/3)] lg:w-auto">
          <PhoneScreen
            src={card.src}
            alt={card.alt}
            className="w-full lg:max-w-[260px] lg:mx-auto"
            sizes="(min-width: 1152px) 250px, (min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw"
          />
          <h3
            className="mt-6"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "22px",
              lineHeight: 1.2,
              color: "var(--dark)",
            }}
          >
            {numbered && (
              <span aria-hidden="true" style={{ color: "var(--gold-ink)" }}>
                {i + 1}.{" "}
              </span>
            )}
            {card.title}
          </h3>
          <p
            className="mt-2 text-sm leading-relaxed"
            style={{ color: "rgba(13,31,26,0.72)", fontFamily: "var(--font-sans)" }}
          >
            {card.text}
          </p>
        </li>
      ))}
    </List>
  );
}

function CityStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: dir * el.clientWidth * 0.8,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const arrow = (dir: 1 | -1, disabled: boolean) => (
    <button
      type="button"
      onClick={() => scroll(dir)}
      disabled={disabled}
      aria-label={dir === 1 ? "Scroll to more cities" : "Scroll back to earlier cities"}
      className="w-11 h-11 rounded-full flex items-center justify-center transition-opacity hover:opacity-75 disabled:opacity-30 disabled:cursor-default"
      style={{ border: "1px solid var(--gold)", color: "var(--dark)" }}
    >
      {dir === 1 ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
    </button>
  );

  return (
    <>
      <div className="hidden sm:flex justify-end gap-3 mb-5">
        {arrow(-1, atStart)}
        {arrow(1, atEnd)}
      </div>
      <div
        ref={ref}
        onScroll={update}
        role="region"
        aria-label="Cities"
        tabIndex={0}
        className="strip overflow-x-auto snap-x snap-mandatory"
      >
        <ul className="flex gap-4">
          {CITIES.map((city) => (
            <li
              key={city.name}
              className="snap-start shrink-0 w-[calc((100%-16px)/2)] sm:w-[220px]"
            >
              <figure
                className="relative overflow-hidden rounded-2xl"
                style={{ aspectRatio: "4 / 5" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/people/${city.img}-600.webp`}
                  alt={city.alt}
                  width={600}
                  height={750}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(13,31,26,0.8) 0%, rgba(13,31,26,0) 45%)",
                  }}
                />
                <figcaption
                  className="absolute left-4 bottom-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "24px",
                    color: "white",
                  }}
                >
                  {city.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ── Hero ── */}
      <section
        className="relative flex items-center justify-center text-center"
        style={{ minHeight: "100vh" }}
      >
        {/* Background image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/Hero.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center" }}
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.65) 100%)",
          }}
        />

        <div
          className="relative z-10 px-5 max-w-4xl mx-auto"
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: "0px",
          }}
        >
          {/* Logo mark */}
          <div style={{ marginBottom: "16px" }}>
            <Logo size={88} color="white" />
          </div>

          {/* Brand wordmark */}
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(40px, 7vw + 16px, 88px)",
              lineHeight: 1,
              color: "white",
              letterSpacing: "0.04em",
              textShadow: "0 2px 12px rgba(0,0,0,0.45)",
            }}
          >
            Biye Hobe.
          </h1>

          {/* Tagline */}
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "24px",
              color: "rgba(255,255,255,0.90)",
              marginTop: "20px",
              letterSpacing: "0.02em",
              textShadow: "0 2px 12px rgba(0,0,0,0.45)",
            }}
          >
            Connecting souls, wherever home is.
          </p>

          {/* Sub-tagline */}
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 400,
              fontSize: "16px",
              color: "rgba(255,255,255,0.75)",
              marginTop: "16px",
              maxWidth: "480px",
              marginLeft: "auto",
              marginRight: "auto",
              lineHeight: 1.6,
              textShadow: "0 2px 12px rgba(0,0,0,0.45)",
            }}
          >
            Verified means a live selfie and a photo that matches it. Built
            by one of us, in Toronto.
          </p>

          {/* CTAs (12-24: the app is live, so download, not waitlist) */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <div className="flex flex-col items-center gap-3">
              <a
                href={ANDROID_STORE_URL}
                className="w-64 px-6 py-3.5 rounded-full text-base font-semibold text-dark text-center transition-opacity hover:opacity-85"
                style={{ backgroundColor: "var(--gold)", fontFamily: "var(--font-sans)" }}
              >
                Get it on Google Play
              </a>
              <a
                href={IOS_STORE_URL}
                className="w-64 px-6 py-3.5 rounded-full text-base font-semibold text-center transition-opacity hover:opacity-85"
                style={{ backgroundColor: "white", color: "var(--green)", fontFamily: "var(--font-sans)" }}
              >
                Download on the App Store
              </a>
            </div>
            {/* On a computer: scan with your phone. */}
            <div className="hidden sm:flex flex-col items-center">
              <div className="rounded-xl p-2" style={{ backgroundColor: "white" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/get-qr.svg" alt="QR code to download BiyeHobe" width={112} height={112} />
              </div>
              <p
                className="mt-2 text-xs"
                style={{ color: "rgba(255,255,255,0.85)", fontFamily: "var(--font-sans)", textShadow: "0 2px 12px rgba(0,0,0,0.45)" }}
              >
                Scan with your phone
              </p>
            </div>
          </div>
          <p
            className="mt-6 max-w-md mx-auto"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "14px",
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.9)",
              textShadow: "0 2px 12px rgba(0,0,0,0.45)",
            }}
          >
            <span
              aria-hidden="true"
              className="inline-block align-middle rounded-full mr-2"
              style={{ width: "6px", height: "6px", backgroundColor: "var(--gold)" }}
            />
            Now in Canada. Our first 200 founding members get 1 year of{" "}
            <strong style={{ fontWeight: 600, color: "white" }}>BiyeHobe Gold</strong>, our premium
            membership, free.{" "}
            <Link
              href="/founding-members"
              className="underline underline-offset-4 transition-opacity hover:opacity-75"
              style={{ color: "var(--gold-light)" }}
            >
              See all founding member perks
            </Link>
          </p>
          <a
            href="#how"
            className="inline-block mt-4 text-sm transition-opacity hover:opacity-70"
            style={{ color: "rgba(255,255,255,0.75)", fontFamily: "var(--font-sans)" }}
          >
            Learn how it works ↓
          </a>
        </div>
      </section>

      {/* ── Trust Strip ── */}
      <section style={{ backgroundColor: "var(--green)" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/20">
          {[
            "Live Selfie Verification",
            "No ID Documents",
            "We Never Sell Your Data",
          ].map((stat) => (
            <p
              key={stat}
              className="text-center py-3 sm:py-0 text-sm font-medium tracking-widest uppercase text-white"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {stat}
            </p>
          ))}
        </div>
      </section>

      {/* ── Follow us (12-24: big, near the top, not only in the footer) ── */}
      <section style={{ backgroundColor: "white" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
          <FollowUs />
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how" style={{ backgroundColor: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <FadeUp className="text-center mb-12">
            <p
              className="text-xs uppercase tracking-widest mb-3"
              style={{
                color: "var(--gold-ink)",
                fontFamily: "var(--font-sans)",
                fontWeight: 500,
              }}
            >
              Simple &amp; Intentional
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(40px, 6vw, 60px)",
                color: "var(--dark)",
              }}
            >
              How It Works
            </h2>
          </FadeUp>

          <FadeUp delay={100}>
            <SwipeRow label="app screens">
              <ScreenCards cards={HOW_STEPS} numbered />
            </SwipeRow>
            <ScreensCaption />
          </FadeUp>
        </div>
      </section>

      {/* ── Safety first ──
          Straight after How it works: the steps end at "Chat", and the next
          question, above all for women, is whether that's safe. */}
      <section id="safety" style={{ backgroundColor: "white" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <FadeUp className="mb-12">
            <SectionHeading
              title="Safety first, especially for women"
              line="You decide who sees your photos and who can talk to you. And we never sell your data. Here is how that works in the app."
            />
          </FadeUp>
          <FadeUp delay={100}>
            <SwipeRow label="app screens">
              <ScreenCards cards={SAFETY_CARDS} />
            </SwipeRow>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <ScreensCaption />
              <Link
                href="/safety"
                className="text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                style={{ color: "var(--gold-ink)", fontFamily: "var(--font-sans)" }}
              >
                How we keep BiyeHobe safe →
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── Built Differently ── */}
      <section style={{ backgroundColor: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <FadeUp className="mb-12">
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 500,
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "var(--gold-ink)",
                marginBottom: "12px",
              }}
            >
              What Sets Us Apart
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(40px, 6vw, 60px)",
                color: "var(--dark)",
              }}
            >
              Built Differently.
            </h2>
          </FadeUp>

          <FadeUp delay={100}>
            <BuiltDifferently />
          </FadeUp>
        </div>
      </section>

      {/* ── Coming soon (planned features only; see ComingSoon.tsx) ── */}
      <section id="coming-soon" style={{ backgroundColor: "var(--green)" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <FadeUp className="mb-12">
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 500,
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "var(--gold-light)",
                marginBottom: "12px",
              }}
            >
              Coming soon
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(36px, 5vw, 52px)",
                color: "white",
                lineHeight: 1.1,
              }}
            >
              The matchmaker (ghotok), reborn.
            </h2>
            <p
              className="mt-4 max-w-2xl"
              style={{ fontFamily: "var(--font-sans)", fontSize: "17px", lineHeight: 1.6, color: "rgba(255,255,255,0.85)" }}
            >
              What we are building next: AI that keeps you safe and makes it personal.
            </p>
          </FadeUp>
          <FadeUp delay={100}>
            <ComingSoon />
          </FadeUp>
        </div>
      </section>

      {/* ── Bangladeshis everywhere ── */}
      <section style={{ backgroundColor: "white" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <FadeUp className="mb-10">
            <SectionHeading
              title="Bangladeshis everywhere"
              line="Starting in Toronto and across Canada, then more cities where Bangladeshis call home."
            />
          </FadeUp>
          <FadeUp delay={100}>
            <SwipeRow label="cities" controlsClassName="mt-5 sm:hidden">
              <CityStrip />
            </SwipeRow>
            <IllustrativeNote className="mt-4" />
          </FadeUp>
        </div>
      </section>

      {/* ── Built for busy professionals ── */}
      <section style={{ backgroundColor: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <FadeUp className="mb-10">
            <SectionHeading
              title="Built for busy professionals"
              line="Doctors, engineers, teachers — when work takes your time, we make the introduction."
            />
          </FadeUp>
          <FadeUp delay={100}>
            <SwipeRow label="professions" controlsClassName="mt-5">
            <ul className="strip flex gap-4 overflow-x-auto snap-x snap-mandatory lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible">
              {PROFESSIONALS.map((pro) => (
                <li
                  key={pro.role}
                  className="snap-start shrink-0 w-[calc((100%-16px)/2)] sm:w-[calc((100%-32px)/3)] lg:w-auto"
                >
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/people/${pro.img}-600.webp`}
                      alt={pro.alt}
                      width={600}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="block w-full h-auto rounded-2xl object-cover"
                      style={{ aspectRatio: "4 / 5" }}
                    />
                    <figcaption
                      className="mt-3 text-sm font-medium"
                      style={{ color: "var(--dark)", fontFamily: "var(--font-sans)" }}
                    >
                      {pro.role}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            </SwipeRow>
            <IllustrativeNote className="mt-6" />
          </FadeUp>
        </div>
      </section>

      {/* ── About / Mission split ── */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 min-h-[400px]">
          <div
            className="py-20 px-8 lg:px-16 flex flex-col justify-center"
            style={{ backgroundColor: "var(--green)" }}
          >
            <FadeUp>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 500,
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "var(--gold-light)",
                  marginBottom: "20px",
                }}
              >
                Our Mission
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "clamp(32px, 5vw, 48px)",
                  color: "white",
                  marginBottom: "24px",
                  lineHeight: 1.15,
                }}
              >
                Built with intention.
              </h2>
              <p
                className="text-sm leading-relaxed mb-8 max-w-sm"
                style={{
                  color: "rgba(255,255,255,0.72)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                BiyeHobe was built for the Bangladeshi diaspora — NRBs and
                residents alike — who believe finding a life partner should be
                private, dignified, and purposeful.
              </p>
              <Link
                href="/about"
                className="text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-75"
                style={{ color: "var(--gold-light)", fontFamily: "var(--font-sans)" }}
              >
                Read Our Story →
              </Link>
            </FadeUp>
          </div>

          <div
            className="py-20 px-8 lg:px-16 flex flex-col justify-center"
            style={{ backgroundColor: "var(--cream)" }}
          >
            <FadeUp delay={120}>
              <blockquote
                className="text-3xl sm:text-4xl leading-snug"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 400,
                  color: "var(--dark)",
                  fontStyle: "italic",
                }}
              >
                &ldquo;Connecting souls, wherever home
                is.&rdquo;
              </blockquote>
              <p
                className="mt-6 text-xs uppercase tracking-widest"
                style={{
                  color: "rgba(13,31,26,0.65)",
                  fontFamily: "var(--font-sans)",
                }}
              >
                — The BiyeHobe Team
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ backgroundColor: "white" }}>
        <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-20 pb-8">
          <FadeUp className="text-center mb-14">
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 500,
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "var(--gold-ink)",
                marginBottom: "12px",
              }}
            >
              Common Questions
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(40px, 6vw, 60px)",
                color: "var(--dark)",
              }}
            >
              FAQ
            </h2>
          </FadeUp>

          <FAQAccordion />

          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="text-sm underline underline-offset-4 transition-opacity hover:opacity-70"
              style={{ color: "var(--gold-ink)", fontFamily: "var(--font-sans)" }}
            >
              See all questions →
            </Link>
          </div>
        </div>
      </section>

      {/* ── From hello to biye ── */}
      <section style={{ backgroundColor: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <FadeUp className="mb-12">
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(40px, 6vw, 60px)",
                color: "var(--dark)",
                lineHeight: 1.1,
              }}
            >
              From hello to biye
            </h2>
          </FadeUp>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {JOURNEY.map((step, i) => (
              <li key={step.img}>
                <FadeUp delay={i * 130}>
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      {...peopleImg(step.img, [800, 1200])}
                      sizes="(min-width: 1152px) 350px, (min-width: 768px) 30vw, 100vw"
                      alt={step.alt}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className="block w-full h-auto rounded-2xl object-cover"
                      style={{ aspectRatio: "16 / 9" }}
                    />
                    {i < JOURNEY.length - 1 && (
                      <ArrowRight
                        size={20}
                        color="var(--gold)"
                        aria-hidden="true"
                        className="hidden md:block absolute top-1/2 -translate-y-1/2"
                        style={{ right: "-34px" }}
                      />
                    )}
                  </div>
                  <h3
                    className="mt-5 mb-1"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: "24px",
                      color: "var(--dark)",
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "rgba(13,31,26,0.65)", fontFamily: "var(--font-sans)" }}
                  >
                    {step.text}
                  </p>
                </FadeUp>
              </li>
            ))}
          </ol>
          <IllustrativeNote className="mt-8" />
        </div>
      </section>

      {/* ── Waitlist CTA ── */}
      <section id="waitlist" style={{ backgroundColor: "var(--green)" }}>
        <div className="max-w-2xl mx-auto px-5 sm:px-8 py-24 lg:py-32 text-center">
          <FadeUp>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(40px, 6vw, 60px)",
                color: "white",
                marginBottom: "20px",
                lineHeight: 1.1,
                letterSpacing: "0.02em",
              }}
            >
              Outside Canada?
            </h2>
            <p
              className="text-base mb-10"
              style={{
                color: "rgba(255,255,255,0.72)",
                fontFamily: "var(--font-sans)",
              }}
            >
              BiyeHobe is in Canada first. Join the waitlist and we&apos;ll tell you when it opens where you live.
            </p>
            <WaitlistForm introduceGold={false} />
          </FadeUp>
        </div>
      </section>

      <Footer />
    </>
  );
}
