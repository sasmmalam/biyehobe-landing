import { SOCIAL_LINKS } from "@/lib/site";

// Outline icons, drawn with currentColor. Keyed by SOCIAL_LINKS[].name.
export const SOCIAL_ICONS: Record<(typeof SOCIAL_LINKS)[number]["name"], React.ReactNode> = {
  Instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  Facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  TikTok: <path d="M9 12a4 4 0 1 0 4 4V3a5 5 0 0 0 5 5" />,
  YouTube: (
    <>
      <path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </>
  ),
};

export function SocialIcon({ name, size = 20 }: { name: keyof typeof SOCIAL_ICONS; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {SOCIAL_ICONS[name]}
    </svg>
  );
}

/**
 * Big, labelled follow buttons for the home page (and anywhere people should
 * find us fast). Shah 12-24: friends had to hunt for the tiny footer icons.
 */
export default function FollowUs({ onDark = false }: { onDark?: boolean }) {
  const ink = onDark ? "white" : "var(--green)";
  return (
    <div className="text-center">
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 30,
          color: ink,
        }}
      >
        Follow &amp; subscribe
      </h2>
      <p
        className="mt-2 mb-6"
        style={{
          fontFamily: "var(--font-sans)",
          color: onDark ? "rgba(255,255,255,0.8)" : "rgba(13,31,26,0.7)",
        }}
      >
        Stories, tips and founding member news. Follow BiyeHobe and share with family and friends.
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-5xl mx-auto">
        {SOCIAL_LINKS.map((social) => (
          <li key={social.name}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener"
              aria-label={`BiyeHobe on ${social.name}`}
              className="flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-5 py-3.5 transition-opacity hover:opacity-85"
              style={{
                backgroundColor: onDark ? "white" : "var(--green)",
                color: onDark ? "var(--green)" : "white",
                fontFamily: "var(--font-sans)",
                fontWeight: 600,
                fontSize: 16,
                minHeight: 52,
              }}
            >
              <SocialIcon name={social.name} size={24} />
              {social.name === "YouTube" ? "Subscribe" : "Follow"} on {social.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
