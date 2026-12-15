import type { Metadata } from "next";
import { Noto_Sans_Bengali } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BiodataMaker from "../components/BiodataMaker";
import { WaitlistCta } from "../components/Blog";
import { SITE_URL, absoluteUrl, jsonLdString, pageMetadata } from "@/lib/site";

// S71 Free Bangladeshi marriage biodata maker. The tool runs entirely in the
// browser (see BiodataMaker.tsx); this page adds the intro, FAQ and the
// waitlist CTA. Copy rule: nothing here may describe an app feature that
// isn't live (CLAUDE.md → Positioning).

export const metadata: Metadata = pageMetadata({
  title: "Free Marriage Biodata Maker (Bangla & English) | BiyeHobe",
  description:
    "Make a clean Bangladeshi marriage biodata in minutes, in Bangla or English. Free, no sign-up, and nothing you type leaves your browser. Save as PDF or print.",
  path: "/biodata",
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500"],
  preload: false,
});

const FAQ = [
  {
    q: "Is the biodata maker really free?",
    a: "Yes. There is no sign-up and no watermark beyond a small line with our web address at the bottom of the page.",
  },
  {
    q: "Do you keep what I type?",
    a: "No. The biodata is built in your browser and nothing you type is sent to BiyeHobe. If you tick “Keep a draft on this device”, the text is saved in this browser only. Your photo is never saved.",
  },
  {
    q: "Can I make the biodata in Bangla?",
    a: "Yes. Switch the language to বাংলা and the headings print in Bangla. Type your details in Bangla or English and they print as you type them.",
  },
  {
    q: "What should a Bangladeshi marriage biodata include?",
    a: "Most families expect name, date of birth, height, marital status, home district, education (SSC, HSC, degree), occupation, family details (parents and siblings), a few lines about yourself and what you are looking for, and a contact person, often a parent. Include only what you are comfortable sharing.",
  },
  {
    q: "How do I save it as a PDF?",
    a: "Press “Download PDF / Print”, then choose “Save as PDF” as the printer. On a phone, use the share or print option your browser offers.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "BiyeHobe Biodata Maker",
    url: absoluteUrl("/biodata"),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    inLanguage: ["en", "bn"],
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Biodata Maker", item: absoluteUrl("/biodata") },
    ],
  },
];

const ink = "rgba(13,31,26,0.72)";

export default function BiodataPage() {
  return (
    <>
      {jsonLd.map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(data) }}
        />
      ))}
      <Navbar alwaysWhite />

      <main style={{ backgroundColor: "var(--cream)" }}>
        <section className="pt-28 pb-10 text-center">
          <div className="max-w-2xl mx-auto px-5 sm:px-8">
            <p
              className="text-xs uppercase tracking-widest mb-4"
              style={{ color: "var(--gold-ink)", fontFamily: "var(--font-sans)", fontWeight: 500 }}
            >
              Free tool · <span lang="bn" className={notoBengali.variable} style={{ fontFamily: "var(--font-bengali)" }}>বিয়ের বায়োডাটা</span>
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(36px, 6vw, 56px)",
                lineHeight: 1.08,
                color: "var(--dark)",
              }}
            >
              Marriage Biodata Maker
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed" style={{ color: ink }}>
              A clean, family-ready biodata in Bangla or English, in about five minutes. Free, no
              sign-up, and private: nothing you type leaves your browser.
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <BiodataMaker fontClass={notoBengali.variable} />
          </div>
        </section>

        <section className="pb-20" aria-labelledby="biodata-faq">
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <h2
              id="biodata-faq"
              className="mb-8"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(28px, 4vw, 40px)",
                color: "var(--dark)",
              }}
            >
              Questions
            </h2>
            <div className="flex flex-col gap-6">
              {FAQ.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-lg mb-1" style={{ fontWeight: 500, color: "var(--dark)" }}>
                    {q}
                  </h3>
                  <p className="leading-relaxed" style={{ color: ink }}>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <WaitlistCta />
      <Footer />
    </>
  );
}
