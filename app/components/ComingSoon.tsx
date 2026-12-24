// "Coming soon" strip on the home page (2026-12-18).
// Only features that are planned but NOT live yet. Keep the wording as plans
// ("will", "coming"), never as something members can use today, and keep the
// in-development note under the cards. Move a card out of here once it ships.

const ITEMS = [
  {
    title: "AI matchmaker (ghotok) biodata",
    text: "Just talk, and our AI matchmaker builds your biodata in Bangla and English. You check and approve every word.",
  },
  {
    title: "AI that protects your privacy",
    text: "Private warnings about scam signs in chat, without a person reading your messages. Not AI that sells your data.",
  },
  {
    title: "Ma-Baba view",
    text: "Any profile shown in Bangla for parents, so the whole family can take part.",
  },
  {
    title: "Guardian Café",
    text: "A private space where verified parents and guardians can talk, the way families always have.",
  },
  {
    title: "Boost and more Gold perks",
    text: "Put your profile in front of more people when you are ready, plus new Gold-only features.",
  },
];

export default function ComingSoon() {
  return (
    <div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {ITEMS.map((item) => (
          <li
            key={item.title}
            style={{
              backgroundColor: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(227,188,104,0.35)",
              borderRadius: "18px",
              padding: "24px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "3px 10px",
                borderRadius: "999px",
                backgroundColor: "var(--gold-light)",
                color: "var(--dark)",
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              Coming soon
            </span>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                fontWeight: 700,
                color: "white",
                lineHeight: 1.2,
                marginBottom: "8px",
              }}
            >
              {item.title}
            </h3>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "15px",
                lineHeight: 1.6,
                color: "rgba(255,255,255,0.82)",
              }}
            >
              {item.text}
            </p>
          </li>
        ))}
      </ul>
      <p
        className="mt-6 text-sm"
        style={{ fontFamily: "var(--font-sans)", color: "rgba(255,255,255,0.7)" }}
      >
        In development. Features and timing may change. Founding members try them first.{" "}
        <a
          href="/founding-members"
          className="underline underline-offset-4 transition-opacity hover:opacity-70"
          style={{ color: "var(--gold-light)" }}
        >
          Become a founding member →
        </a>
      </p>
    </div>
  );
}
