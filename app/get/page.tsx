import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CONTACT_EMAIL, pageMetadata } from "@/lib/site";

// S72 /get — the one page the founding-members QR code points to. Early
// access only: noindex, not in the sitemap, not linked from the nav.
// Android = the public Play Store listing (production, Canada, live 2026-12-22).
// iPhone = the App Store listing (Canada, live 2026-12-23).

export const metadata: Metadata = pageMetadata({
  title: "Get BiyeHobe — early access",
  description: "Install the BiyeHobe early-access app on Android or iPhone.",
  path: "/get",
  noindex: true,
});

const ANDROID_STORE_URL = "https://play.google.com/store/apps/details?id=com.biyehobe.app";
const IOS_STORE_URL = "https://apps.apple.com/ca/app/biyehobe/id6843200911";

const ink = "rgba(13,31,26,0.72)";

function Button({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-block mt-2 rounded-full px-5 py-2.5 text-sm transition-opacity hover:opacity-90"
      style={{ backgroundColor: "var(--gold)", color: "var(--dark)", fontWeight: 500 }}
    >
      {children}
    </a>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section
      className="rounded-2xl p-6 sm:p-8"
      style={{ backgroundColor: "white", border: "1px solid rgba(13,31,26,0.1)" }}
    >
      <h2
        className="mb-5"
        style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 30, color: "var(--dark)" }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function GetPage() {
  return (
    <>
      <Navbar alwaysWhite />
      <main style={{ backgroundColor: "var(--cream)" }}>
        <section className="pt-28 pb-10 text-center">
          <div className="max-w-xl mx-auto px-5">
            <p
              className="text-xs uppercase tracking-widest mb-4"
              style={{ color: "var(--gold-ink)", fontWeight: 500 }}
            >
              Founding members · early access
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(36px, 6vw, 52px)",
                lineHeight: 1.08,
                color: "var(--dark)",
              }}
            >
              Get BiyeHobe
            </h1>
            <p className="mt-4 leading-relaxed" style={{ color: ink }}>
              BiyeHobe is in early access with a small group. It takes about two minutes to install.
              You need to be 18 or over, and you&apos;ll complete a quick live selfie check before you
              can match.
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="max-w-xl mx-auto px-5 flex flex-col gap-6">
            {/* On a computer: scan with your phone. Hidden on phones. */}
            <div
              className="hidden md:flex items-center gap-6 rounded-2xl p-6"
              style={{ backgroundColor: "white", border: "1px solid rgba(13,31,26,0.1)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/get-qr.svg" alt="QR code for biyehobe.com/get" width={140} height={140} />
              <p className="leading-relaxed" style={{ color: ink }}>
                <strong style={{ color: "var(--dark)", fontWeight: 500 }}>On a computer?</strong> Scan
                this code with your phone&apos;s camera to open this page there, then follow the steps
                for your phone.
              </p>
            </div>

            <Card title="Android">
              <p className="leading-relaxed mb-3" style={{ color: ink }}>
                BiyeHobe is on Google Play in Canada. Tap below and install it.
              </p>
              <Button href={ANDROID_STORE_URL}>Get it on Google Play</Button>
            </Card>

            <Card title="iPhone">
              <p className="leading-relaxed mb-3" style={{ color: ink }}>
                BiyeHobe is on the App Store in Canada. Tap below and install it.
              </p>
              <Button href={IOS_STORE_URL}>Download on the App Store</Button>
            </Card>

            <p className="text-sm text-center" style={{ color: "rgba(13,31,26,0.62)" }}>
              Stuck? Email {CONTACT_EMAIL}. One person reads every message.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
