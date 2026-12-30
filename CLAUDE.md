@AGENTS.md

# BiyeHobe Landing Page

## Project Overview
Landing page for **BiyeHobe** — a private, verified matrimonial platform for the Bangladeshi diaspora worldwide (NRB-focused).

## Stack
- **Framework**: Next.js 16.2.4 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (CSS-first config via `@theme` in `globals.css`)
- **Icons**: lucide-react
- **Backend**: Supabase (waitlist email capture)
- **Deployment**: Vercel

## Brand Colors
| Name   | Hex       | Usage |
|--------|-----------|-------|
| Green  | `#1B4D3E` | Primary — nav, trust strip, CTA sections. Matches the app (`constants/theme.ts` PRIMARY, S38 colour audit); was `#043927` until L1b |
| Gold   | `#C9952A` | Accent — button fills, borders, decorative icons, dividers. **Never text** (2.5–2.7:1 on white/cream, 3.6:1 on green) |
| Gold ink | `#8C6418` | `--gold-ink` — gold **text** on white/cream (5.31 / 5.01) |
| Gold light | `#E3BC68` | `--gold-light` — gold **text** on green (5.35) |
| Cream  | `#FAF8F5` | Background — section fills, card backgrounds |
| Dark   | `#0D1F1A` | Footer background |

Colors are defined as CSS variables in `app/globals.css` under `:root` and registered via `@theme inline`.

**Contrast rule (L1e, WCAG AA):** text on a gold button is `--dark` (6.36:1), never white (2.69).
Muted text is at least `rgba(13,31,26,0.62)` on white/cream, `rgba(255,255,255,0.6)` on green, and
`rgba(255,255,255,0.55)` on `--dark`. Check any new pair before shipping it.

## Typography
- **Display**: `Cormorant` (Google Fonts — 400, 600, 700) — headings, logo, blockquotes
- **Body**: `DM Sans` (Google Fonts — 300, 400, 500) — all body text, nav links, labels
- Loaded via `next/font/google` in `app/layout.tsx`, injected as `--font-cormorant` and `--font-dm-sans` CSS variables
- No Bangla/Bengali font imports, with one exception: `Noto Sans Bengali` is loaded in
  `app/blog/[slug]/page.tsx` (not preloaded) for Bangla passages in a blog post body, which
  `lib/blog.ts` marks with `lang="bn"`

## Key Files
| File | Purpose |
|------|---------|
| `app/(home)/page.tsx` | Full home page — navbar, hero, trust strip, how it works, features, mission, FAQ, waitlist, footer. The `(home)` route group exists so `layout.tsx` beside it can give `/` its metadata + Organization JSON-LD (the page is a client component) |
| `lib/site.ts` | S62 SEO: `SITE_URL`, `pageMetadata()` (title/description/canonical/OG/Twitter — every page uses it), `STATIC_PAGES` for the sitemap (bump `lastModified` when a page's content changes) |
| `lib/blog.ts` | S62 blog: reads `content/blog/*.md`, validates frontmatter (bad frontmatter fails the build), renders sanitized Markdown. Drafts show only in `next dev`. **Scheduling:** a post whose `date` is after today (Toronto) is hidden from production until a build runs on that date; `.github/workflows/daily-publish.yml` rebuilds daily via the `VERCEL_DEPLOY_HOOK` secret. A visible post linking to a draft/scheduled post fails the build |
| `content/blog/<slug>.md` | Blog posts. `welcome.md` is a draft template |
| `app/blog/` | `/blog`, `/blog/[slug]`, `/blog/category/[category]`, `/blog/rss.xml` |
| `lib/locations.ts` | Country landing pages: reads `content/locations/*.md`, validates frontmatter (`country`, `seoTitle` ≤60, `description` ≤160, `heading`, `intro`, `cities`, `faq` ≥1; bad frontmatter fails the build), renders the body with `renderMarkdownHtml()` from `lib/blog.ts`. `LOCATIONS_LAST_MODIFIED` is the sitemap date — bump it when the pages change |
| `content/locations/<slug>.md` | One country page each (canada, usa, uk, australia); the filename is the URL slug. A new file appears in the index and sitemap automatically |
| `app/bangladeshi-matrimony/page.tsx` | Index "Bangladeshi matrimony around the world": cards linking each country page |
| `app/bangladeshi-matrimony/[country]/page.tsx` | Country page: hero (h1, intro, city chips), Markdown body (`.post-body`), always-open FAQ, waitlist CTA. JSON-LD: FAQPage + BreadcrumbList. The footer's "BiyeHobe in Canada · USA · UK · Australia" row is hard-coded in `Footer.tsx` — update it when adding a country |
| `app/sitemap.ts`, `app/robots.ts` | Generated `sitemap.xml` / `robots.txt` |
| `app/og-default.png/`, `app/logo.png/` | Build-time brand images (`lib/brand-image.tsx`, font in `assets/fonts`) |
| `app/{privacy,terms,delete-account,faq}/layout.tsx` | SEO tags only — legal pages untouched; titles/descriptions there duplicate the page's |
| `app/layout.tsx` | Root layout, font loading, metadata |
| `app/globals.css` | CSS variables, Tailwind v4 theme tokens, base styles |
| `app/components/Navbar.tsx` | Sticky nav (transparent → white on scroll), mobile hamburger, `alwaysWhite` prop for inner pages |
| `app/components/Footer.tsx` | Dark footer with logo, tagline, nav links |
| `app/about/page.tsx` | About + Mission full page |
| `app/how-it-works/page.tsx` | Step-by-step breakdown |
| `app/faq/page.tsx` | Expanded FAQ (10 questions, accordion) |
| `app/components/WaitlistForm.tsx` | Waitlist v2 form (email, Woman/Man, city, country, typo hint, honeypot). Posts to `/api/waitlist`; the browser never talks to Supabase |
| `app/api/waitlist/route.ts` | POST: validates, rate-limits (5/IP/hour by `ip_hash`), inserts `pending` with the service role, emails the confirm link via Resend |
| `app/waitlist/confirm/page.tsx` | The emailed link. Confirms the row, emails hello@ the new-signup note, shows the referral link |
| `lib/waitlist.ts` | **Server only**: service-role client, tokens, both emails, `confirmByToken()`. `lib/waitlist-shared.ts` holds what the form also needs (`CONSENT_TEXT`, options, link helpers) |
| `supabase/migrations/waitlist_v2.sql` (+ `_ROLLBACK.sql`) | Waitlist v2 schema; drops the anon insert policy. Applied by hand in the SQL editor |
| `app/waitlist/unsubscribe/page.tsx`, `app/api/waitlist/unsubscribe/route.ts` | Unsubscribe (v3). The page unsubscribes on open and has a Re-subscribe button; the route is the one-click POST mail apps call, and also handles that button. Neither reveals whether a token belongs to anyone |
| `supabase/migrations/waitlist_v3_unsubscribe.sql` (+ `_ROLLBACK.sql`) | Adds status `unsubscribed`, `unsubscribed_at`, `unsubscribe_token_hash` |
| `lib/reminders.ts` | Profile reminder emails (S78): the wording, unsubscribe link and sending. Who is due is decided by `claim_profile_reminders()` in the app repo. `vercel.json` runs `/api/reminders/run` daily at 22:40 UTC (5:40 PM Toronto in winter). Unsubscribe: `app/reminders/unsubscribe`, `app/api/reminders/unsubscribe`. Shah approves wording changes |
| `lib/report-alerts.ts`, `app/api/alerts/reports/route.ts` | Emails hello@ about member reports and repeats until each is actioned or dismissed (S79). Timing lives in SQL, app repo `20261230000001_s79_report_alerts` |
| `app/safety/page.tsx` | S67 Safety & trust page: verification, photo blur, messages, report/block/unmatch, report policy, location, data, tips |
| `app/components/PhoneScreen.tsx` | S67 CSS phone frame around a real app screenshot (`public/images/app`, 946×1848) + `<ScreensCaption />`, which must accompany every block of screens |
| `app/components/ReferralShare.tsx` | Referral link + Copy + WhatsApp, on green or on white |
| `public/Hero.png` | Hero background image (South Asian couple, culturally aligned) — must be present for hero to render |
| `vercel.json` | Vercel deployment config |

## Positioning
_Updated Session 43 (truth pass, parts 1–3) — replaces the prior version of
this section, which described Guardian Mode and Gov ID verification as the
primary USP even though neither was ever built._

_S59/S59b (2026-10-01): photo blur **is** offered — this replaces the L1b note
that said the app had none. It is a member's choice and **off by default**;
a blurred photo unblurs after a mutual like. The blur is applied in the app
and does not stop screenshots. Never write "blurred by default". For how
photo files are stored, `/privacy` is the source of truth._

- **Audience**: ALL Bangladeshis, worldwide — not faith-specific. Modesty-framed,
  not religion-first. Religion is never assumed, but it **is** a required
  onboarding question (with "Prefer not to say"); sect is asked only if
  religion is Islam. Don't call religion "optional".
- **Tone**: Premium, editorial, intentional. Vocabulary: modesty, decency,
  seriousness, family, intention. Never halal, deen, Islamic, or wali.
- **Primary USP** (all live in the app):
  - **A verified tick that means something specific** — a liveness check
    (via Didit) **and** the main photo matched to that selfie. Nothing more:
    no ID check, and the tick doesn't vouch for name, age or marital status.
  - **You stay in control** — edit your profile or remove photos any time,
    block or report anyone, delete your account from the app. Other members
    never see your email, phone number or exact location.
  - **Photo blur, if you want it** (S59/S59b) — off unless the member turns
    it on; unblurs after a mutual like. Applied in the app; it does not stop
    screenshots, so never present it as protection against copying.
- **Not offered** — do not write copy implying these exist: Guardian Mode,
  audio/video calls, a live paid tier or any paid feature (see BiyeHobe Gold below), government-ID verification,
  pausing or hiding your profile (the
  `incognito_mode` column exists but nothing in the app sets it), a "Trust Profile" confirming phone /
  location / references, manual review of every profile before it goes live.
- **Safety facts (S67, live in the app)** — nobody can message you until you both like
  each other; a like can carry one short note; Discover shows only the opposite gender;
  report (6 reasons), block, unmatch and withdraw like from any profile or chat; the
  reported person is never told who reported them; reporting stays open 30 days after
  an unmatch ("Recently unmatched"). The report policy (Zero tolerance / Serious / Minor)
  is published on `/safety` — keep any other copy about reports consistent with it.
- **BiyeHobe Gold (S68, features and prices public since 2026-12-26)** is the paid membership.
  It is NOT open yet: nothing is limited or charged today. Its planned features and prices live
  ONLY on `/gold` (`app/gold/page.tsx`); elsewhere just link there. Always say "planned", never
  "worth $X" or "was $X". Free Gold time starts when Gold opens; the founding offer stays open until
  500 places are taken. Never write "when we launch": the app is live in Canada. First mention per page:
  "BiyeHobe Gold, our premium membership". Never "premium" on its own. Gold accents use
  `--gold` (#C9952A) only; Gold **text** follows the gold-ink / gold-light rule. The
  offer's terms live at `/terms#founding-members`; every waitlist CTA carries
  `<GoldOfferLine />` (`app/components/GoldOffer.tsx`). No founding counts, tier names or
  "spots" on the home page.
- **Verification copy (L1c, updated S68 2026-11-20)** must say exactly: **required**
  before a member can use Discover, send likes or send messages (it keeps members
  safe and stops anyone using someone else's photos) — never "optional"; consent is
  asked first on a consent screen; a live selfie check (Didit) plus a match of the
  main photo against that selfie; the ✓ shows only when both pass; a main photo
  that doesn't match is flagged for review and the ✓ comes off; no ID check.
  Without verifying a member can set up a profile but can't match. Never
  "reviewed before it goes live" and never "coming" — it's live.
- **Launch state (L1d)**: the app is being tested with a small group; the
  waitlist hears when it opens to everyone. Never promise waitlist
  "priority access" — the Terms say joining guarantees no place or priority.
- **Also not offered** (L1d): a family-involvement feature, a "matching
  engine" beyond preference filters + verified-first ordering, a support
  team or response-time promise (one person reads hello@biyehobe.com).
- **Tagline**: "Connecting souls, wherever home is."
- **Rule**: nothing in copy describes a feature that isn't merged to `main`.
  Aspirational features get a visibly distinct "coming" treatment instead
  of being stated as current.

## Supabase Setup
Waitlist v2 (2026-10-09): `supabase/migrations/waitlist_v2.sql` adds gender, city, country,
referral, confirmation and consent columns and **drops the anon insert policy** — only the
service role writes. Signups are `pending` until the emailed link is opened; counts, the
hello@ note and referrals use confirmed rows only.

**Emailing the waitlist (v3):** every email to a waitlist member must be sent with
`sendWaitlistEmail()` in `lib/waitlist.ts` — it adds the person's unsubscribe link, the business
line and the `List-Unsubscribe` headers. Only email rows with `status = 'confirmed'`; never
`unsubscribed`. The unsubscribe token is an HMAC of the email keyed with `WAITLIST_SALT`, so
**don't rotate `WAITLIST_SALT`** (links in already-sent emails would stop working).

The original table was:

```sql
CREATE TABLE waitlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can join waitlist" ON waitlist FOR INSERT WITH CHECK (true);
```

## Environment Variables
Set in Vercel dashboard and locally in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key   # legacy JWT, never sb_publishable_
SUPABASE_SERVICE_ROLE_KEY=   # server only — never NEXT_PUBLIC_, never logged
WAITLIST_SALT=               # server only — salts the IP hash
RESEND_API_KEY=              # server only — sender hello@send.biyehobe.com
```
Names are listed in `.env.example`.

## Tailwind v4 Note
This project uses Tailwind CSS v4 which has **no `tailwind.config.ts`**. Custom tokens live in `app/globals.css` using the `@theme inline` directive. Brand colors and fonts are referenced in components via inline `style` props using CSS variables (e.g. `var(--green)`, `var(--font-display)`).

## Session Log
| Session | Date | Summary | Status |
|---------|------|---------|--------|
| 31 | 2026-04-28 | Landing page scaffolded and deployed to Vercel. Waitlist form connected to Supabase. Live at https://biyehobe-landing.vercel.app | ✅ Complete |
| 32 | 2026-04-30 | Full premium redesign — dark editorial luxury. New color system (#043927 + #C9952A), Cormorant + DM Sans typography, 4 pages built (home, /about, /how-it-works, /faq), diaspora repositioning, Guardian Mode elevated as primary USP, Hero.png local asset wired up | ✅ Complete |
| 62 | 2026-10-01 | Blog (Markdown in `content/blog`, static) + site-wide SEO: metadataBase, canonicals, OG/Twitter, sitemap, robots, RSS, JSON-LD. "Blog" nav/footer link appears only when ≥1 post is published (`NEXT_PUBLIC_HAS_BLOG_POSTS`, set in `next.config.ts`). No analytics added | ✅ Complete |
| 67 | 2026-11-08 | Real app screens (`PhoneScreen`) in How it works + new home "Safety first, especially for women" section; `/safety` page with the report policy; Safety in nav/footer; FAQ + BuiltDifferently aligned | ✅ Complete |
| 68 | 2026-11-08 | Waitlist simplified ("Join the waitlist" + 3-months BiyeHobe Gold line, counter hidden); paid membership named BiyeHobe Gold | ✅ Complete |

## Session 33 Priorities
- **Landing page polish round 2**
  - Interactive Built Differently section (horizontal scroll or tabs)
  - Typography weight contrast improvements
  - Trust badge graphic near waitlist CTA
  - Sticky nav verification (confirm Join Waitlist always visible)
  - Add logo image asset (infinity knot PNG) to navbar
- **Admin panel**: add waitlist viewer page
- **Mobile app**: fix `call/[conversationId]` route warning
- **Mobile app**: run location migration SQL (`20260410000001`)
- **Release**: tag `v0.4-phase2-complete` once confirmed stable

## Project Info
- **GitHub**: sasmmalam/biyehobe-landing
- **Live**: https://biyehobe.com (www redirects to the bare domain)
- **Developer**: sasmm.alam@gmail.com
