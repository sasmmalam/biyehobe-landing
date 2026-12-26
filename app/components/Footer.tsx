import Link from "next/link";
import { LEGAL_NAME, SOCIAL_LINKS } from "@/lib/site";
import { SocialIcon } from "./SocialLinks";

const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "FAQ", href: "/faq" },
  { label: "Safety & trust", href: "/safety" },
  { label: "Founding members", href: "/founding-members" },
  { label: "BiyeHobe Gold", href: "/gold" },
  { label: "Child safety", href: "/child-safety" },
  { label: "Free Biodata Maker", href: "/biodata" },
  { label: "Become a Matchmaker (Ghotok) Partner", href: "/ghotok-partners" },
  // Set at build time in next.config.ts: only once a post is published.
  ...(process.env.NEXT_PUBLIC_HAS_BLOG_POSTS === "true"
    ? [{ label: "Blog", href: "/blog" }]
    : []),
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Delete Account", href: "/delete-account" },
];

// Country landing pages (content/locations). Hard-coded because the footer is
// also rendered inside client components and can't read the content folder.
const COUNTRY_LINKS = [
  { label: "Canada", href: "/bangladeshi-matrimony/canada" },
  { label: "USA", href: "/bangladeshi-matrimony/usa" },
  { label: "UK", href: "/bangladeshi-matrimony/uk" },
  { label: "Australia", href: "/bangladeshi-matrimony/australia" },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "var(--dark)" }}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
        <div>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "22px",
              fontWeight: 600,
              color: "white",
            }}
          >
            BiyeHobe
          </span>
          <p
            className="mt-1 text-xs"
            style={{ color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-sans)" }}
          >
            Connecting souls, wherever home is.
          </p>
          <ul
            className="mt-4 -ml-3 flex items-center justify-center sm:justify-start gap-1"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            {SOCIAL_LINKS.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`BiyeHobe on ${social.name}`}
                  className="flex items-center justify-center w-12 h-12 rounded-full transition-colors hover:text-white"
                >
                  <SocialIcon name={social.name} size={26} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs"
          style={{ color: "rgba(255,255,255,0.48)", fontFamily: "var(--font-sans)" }}
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <nav
        aria-label="BiyeHobe by country"
        className="max-w-6xl mx-auto px-5 sm:px-8 pb-6 text-xs text-center sm:text-right"
        style={{ color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-sans)" }}
      >
        <Link href="/bangladeshi-matrimony" className="transition-colors hover:text-white">
          BiyeHobe in
        </Link>{" "}
        {COUNTRY_LINKS.map((link, i) => (
          <span key={link.href}>
            {i > 0 && <span aria-hidden="true"> · </span>}
            <Link href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </Link>
          </span>
        ))}
      </nav>

      <div
        className="max-w-6xl mx-auto px-5 sm:px-8 py-4"
        style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
      >
        <p
          className="text-xs text-center"
          style={{ color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-sans)" }}
        >
          © 2026 BiyeHobe. Operated by {LEGAL_NAME} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
