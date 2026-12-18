import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CONTACT_EMAIL, pageMetadata } from "@/lib/site";

// S72 /get — the one page the founding-members QR code points to. Early
// access only: noindex, not in the sitemap, not linked from the nav.
// Android = Play closed testing gated by a Google Group; iPhone = TestFlight
// public link. Fill IOS_TESTFLIGHT_URL once Apple approves the beta.

export const metadata: Metadata = pageMetadata({
  title: "Get BiyeHobe — early access",
  description: "Install the BiyeHobe early-access app on Android or iPhone.",
  path: "/get",
  noindex: true,
});

const ANDROID_GROUP_URL = "https://groups.google.com/g/biyehobe-founding";
const ANDROID_OPTIN_URL = "https://play.google.com/apps/testing/com.biyehobe.app";
const ANDROID_STORE_URL = "https://play.google.com/store/apps/details?id=com.biyehobe.app";
const TESTFLIGHT_APP_URL = "https://apps.apple.com/app/testflight/id899247664";
const IOS_TESTFLIGHT_URL = "https://testflight.apple.com/join/r4BM4jRK"; // public link, limit 200 (live once Apple approves the beta)

const ink = "rgba(13,31,26,0.72)";

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3 items-start">
      <span
        className="shrink-0 rounded-full flex items-center justify-center text-sm"
        style={{ width: 28, height: 28, backgroundColor: "var(--green)", color: "white", fontWeight: 500 }}
      >
        {n}
      </span>
      <div className="pt-0.5 leading-relaxed" style={{ color: ink }}>{children}</div>
    </li>
  );
}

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
              <ol className="flex flex-col gap-4">
                <Step n={1}>
                  Join our early-access group with your Google account. You won&apos;t get emails
                  from it.
                  <br />
                  <Button href={ANDROID_GROUP_URL}>Join the group</Button>
                </Step>
                <Step n={2}>
                  Accept the invitation to test BiyeHobe.
                  <br />
                  <Button href={ANDROID_OPTIN_URL}>Become a tester</Button>
                </Step>
                <Step n={3}>
                  Install BiyeHobe from Google Play.
                  <br />
                  <Button href={ANDROID_STORE_URL}>Open Google Play</Button>
                </Step>
              </ol>
            </Card>

            <Card title="iPhone">
              {IOS_TESTFLIGHT_URL ? (
                <ol className="flex flex-col gap-4">
                  <Step n={1}>
                    Install Apple&apos;s free TestFlight app.
                    <br />
                    <Button href={TESTFLIGHT_APP_URL}>Get TestFlight</Button>
                  </Step>
                  <Step n={2}>
                    Open the invite and tap Install.
                    <br />
                    <Button href={IOS_TESTFLIGHT_URL}>Open the invite</Button>
                  </Step>
                </ol>
              ) : (
                <p className="leading-relaxed" style={{ color: ink }}>
                  The iPhone link is on its way. Email{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="underline" style={{ color: "var(--gold-ink)" }}>
                    {CONTACT_EMAIL}
                  </a>{" "}
                  and we&apos;ll send it to you.
                </p>
              )}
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
