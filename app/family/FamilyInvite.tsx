"use client";

import { useEffect, useState } from "react";

const ANDROID = "https://play.google.com/store/apps/details?id=com.biyehobe.app";
const IPHONE = "https://apps.apple.com/ca/app/biyehobe/id6843200911";
const ink = "rgba(13,31,26,0.72)";

/** The app's own rule (lib/family.ts cleanCode): ten letters and numbers, shown 5-5. */
function readCode(hash: string): string | null {
  const c = hash.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return c.length === 10 ? `${c.slice(0, 5)}-${c.slice(5)}` : null;
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl p-6" style={{ backgroundColor: "white", border: "1px solid rgba(13,31,26,0.1)" }}>
      <h2 className="mb-2" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 26, color: "var(--dark)" }}>
        {n}. {title}
      </h2>
      <div className="leading-relaxed" style={{ color: ink }}>{children}</div>
    </section>
  );
}

function Button({ href, children, gold }: { href: string; children: React.ReactNode; gold?: boolean }) {
  return (
    <a
      href={href}
      className="block mt-3 rounded-full px-5 py-3.5 text-center"
      style={gold
        ? { backgroundColor: "var(--gold)", color: "var(--dark)", fontWeight: 500 }
        : { border: "1.5px solid var(--green)", color: "var(--green)", fontWeight: 500 }}
    >
      {children}
    </a>
  );
}

export default function FamilyInvite() {
  // undefined = not read yet (the server never sees what follows "#").
  const [code, setCode] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    const read = () => setCode(readCode(window.location.hash));
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  return (
    <div className="max-w-xl mx-auto px-5 pt-28 pb-20 flex flex-col gap-5">
      <h1 className="text-center" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(34px, 6vw, 48px)", lineHeight: 1.1, color: "var(--dark)" }}>
        You are invited to help someone find a life partner
      </h1>
      <p className="text-center leading-relaxed" style={{ color: ink }}>
        BiyeHobe is a private, verified matrimonial app for Bangladeshis. You look for your son, daughter,
        sister, brother or friend. You will not appear in the app yourself, and nobody can like you.
      </p>

      {code === null ? (
        <p role="alert" className="rounded-2xl p-5 text-center" style={{ backgroundColor: "white", color: "var(--dark)", border: "1px solid rgba(13,31,26,0.1)" }}>
          This link is not complete. Ask the person who invited you to send it again.
        </p>
      ) : (
        <>
          <Step n={1} title="Get the app">
            It is free. If you already have it, make sure it is the newest version.
            <Button href={ANDROID}>Get it on Google Play</Button>
            <Button href={IPHONE}>Download on the App Store</Button>
          </Step>
          <Step n={2} title="Come back here and open your invitation">
            {code ? <Button gold href={`biyehobe://family?code=${code}`}>Open my invitation</Button> : null}
          </Step>
          <Step n={3} title="Or type this code in the app">
            On the first screen, tap &ldquo;I have a family invitation&rdquo;.
            <p className="mt-3 text-center" style={{ fontSize: 30, letterSpacing: "0.08em", fontWeight: 500, color: "var(--green)", minHeight: 45 }}>
              {code ?? ""}
            </p>
            <p className="text-center text-sm">It works once, for 7 days. Don&apos;t share it with anyone else.</p>
          </Step>
        </>
      )}
    </div>
  );
}
