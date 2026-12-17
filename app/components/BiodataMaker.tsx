"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

// S71 Free Biodata Maker (/biodata). Everything happens in the browser:
// nothing typed here is sent to BiyeHobe or anyone else. A draft can be kept
// on this device (localStorage) if the person ticks the box; the photo is
// never stored. "Save as PDF" is the browser's own print dialog.

type Lang = "en" | "bn";
type Look = "green" | "plain";

type Data = {
  name: string;
  dob: string;
  height: string;
  marital: string;
  religion: string;
  blood: string;
  livesIn: string;
  homeDistrict: string;
  ssc: string;
  hsc: string;
  bachelors: string;
  masters: string;
  otherEdu: string;
  profession: string;
  workplace: string;
  father: string;
  mother: string;
  siblings: string;
  about: string;
  partner: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
};

const EMPTY: Data = {
  name: "", dob: "", height: "", marital: "", religion: "", blood: "",
  livesIn: "", homeDistrict: "", ssc: "", hsc: "", bachelors: "", masters: "",
  otherEdu: "", profession: "", workplace: "", father: "", mother: "",
  siblings: "", about: "", partner: "", contactName: "", contactPhone: "",
  contactEmail: "",
};

const DRAFT_KEY = "biyehobe-biodata-draft-v1";

// Labels for the printed sheet. Bangla wording: check with a native reader
// before changing.
const L: Record<Lang, Record<string, string>> = {
  en: {
    title: "Marriage Biodata",
    personal: "Personal details",
    name: "Name",
    dob: "Date of birth",
    age: "Age",
    height: "Height",
    marital: "Marital status",
    religion: "Religion",
    blood: "Blood group",
    livesIn: "Currently lives in",
    homeDistrict: "Home district",
    education: "Education",
    ssc: "SSC / O Level",
    hsc: "HSC / A Level",
    bachelors: "Bachelor's",
    masters: "Master's",
    otherEdu: "Other",
    work: "Profession",
    profession: "Occupation",
    workplace: "Workplace",
    family: "Family",
    father: "Father",
    mother: "Mother",
    siblings: "Siblings",
    about: "About me",
    partner: "Looking for",
    contact: "Contact",
    contactName: "Contact person",
    contactPhone: "Phone",
    contactEmail: "Email",
    years: "years",
  },
  bn: {
    title: "বিয়ের বায়োডাটা",
    personal: "ব্যক্তিগত তথ্য",
    name: "নাম",
    dob: "জন্ম তারিখ",
    age: "বয়স",
    height: "উচ্চতা",
    marital: "বৈবাহিক অবস্থা",
    religion: "ধর্ম",
    blood: "রক্তের গ্রুপ",
    livesIn: "বর্তমান বসবাস",
    homeDistrict: "দেশের বাড়ি (জেলা)",
    education: "শিক্ষাগত যোগ্যতা",
    ssc: "এসএসসি / ও লেভেল",
    hsc: "এইচএসসি / এ লেভেল",
    bachelors: "স্নাতক",
    masters: "স্নাতকোত্তর",
    otherEdu: "অন্যান্য",
    work: "পেশা",
    profession: "পেশা",
    workplace: "কর্মস্থল",
    family: "পারিবারিক তথ্য",
    father: "পিতা",
    mother: "মাতা",
    siblings: "ভাই-বোন",
    about: "নিজের সম্পর্কে",
    partner: "প্রত্যাশিত জীবনসঙ্গী",
    contact: "যোগাযোগ",
    contactName: "যোগাযোগের ব্যক্তি",
    contactPhone: "ফোন",
    contactEmail: "ইমেইল",
    years: "বছর",
  },
};

const MARITAL: Record<string, { en: string; bn: string }> = {
  never: { en: "Never married", bn: "অবিবাহিত" },
  divorced: { en: "Divorced", bn: "তালাকপ্রাপ্ত" },
  widowed: { en: "Widowed", bn: "বিধবা / বিপত্নীক" },
};

function ageFrom(dob: string): number | null {
  if (!dob) return null;
  const d = new Date(dob + "T00:00:00");
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  let a = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) a--;
  return a >= 0 && a < 120 ? a : null;
}

function formatDob(dob: string, lang: Lang): string {
  const d = new Date(dob + "T00:00:00");
  if (Number.isNaN(d.getTime())) return dob;
  return d.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ── Form pieces ───────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  width: "100%",
  border: "1px solid rgba(13,31,26,0.2)",
  borderRadius: 10,
  padding: "10px 12px",
  fontSize: 15,
  fontFamily: "var(--font-sans)",
  color: "var(--dark)",
  backgroundColor: "white",
};

function Field({
  label, hint, children,
}: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span
        className="block text-sm mb-1.5"
        style={{ fontFamily: "var(--font-sans)", fontWeight: 500, color: "var(--dark)" }}
      >
        {label}
      </span>
      {children}
      {hint && (
        <span className="block text-xs mt-1" style={{ color: "rgba(13,31,26,0.62)" }}>
          {hint}
        </span>
      )}
    </label>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="mb-8">
      <legend
        className="text-xs uppercase tracking-widest mb-4"
        style={{ color: "var(--gold-ink)", fontFamily: "var(--font-sans)", fontWeight: 500 }}
      >
        {title}
      </legend>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

// ── Printed sheet ─────────────────────────────────────────────────────────────

function Row({ label, value }: { label: string; value: string }) {
  if (!value.trim()) return null;
  return (
    <div className="bd-row">
      <span className="bd-label">{label}</span>
      <span className="bd-value">{value}</span>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  // Hide a section whose rows are all empty.
  const kids = (Array.isArray(children) ? children : [children]).filter(Boolean);
  const anyValue = kids.some(
    (k) =>
      k &&
      typeof k === "object" &&
      "props" in k &&
      typeof (k as { props: { value?: string } }).props.value === "string" &&
      (k as { props: { value: string } }).props.value.trim() !== "",
  );
  if (!anyValue) return null;
  return (
    <section className="bd-section">
      <h3 className="bd-h">{title}</h3>
      {children}
    </section>
  );
}

function Sheet({
  d, lang, look, photo, fontClass,
}: { d: Data; lang: Lang; look: Look; photo: string | null; fontClass: string }) {
  const t = L[lang];
  const age = ageFrom(d.dob);
  const marital = MARITAL[d.marital]?.[lang] ?? "";
  const accent = look === "green" ? "#1B4D3E" : "#0D1F1A";

  return (
    <div
      className={`biodata-sheet bd-${look} ${fontClass}`}
      lang={lang}
      style={{ ["--bd-accent" as string]: accent }}
    >
      <header className="bd-header">
        <div>
          <p className="bd-kicker">{t.title}</p>
          <h2 className="bd-name">{d.name || (lang === "bn" ? "আপনার নাম" : "Your name")}</h2>
          {(d.profession || d.livesIn) && (
            <p className="bd-sub">
              {[d.profession, d.livesIn].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt="" className="bd-photo" />
        )}
      </header>

      <Section title={t.personal}>
        <Row label={t.dob} value={d.dob ? formatDob(d.dob, lang) : ""} />
        <Row label={t.age} value={age !== null ? `${lang === "bn" ? age.toLocaleString("bn-BD") : age} ${t.years}` : ""} />
        <Row label={t.height} value={d.height} />
        <Row label={t.marital} value={marital} />
        <Row label={t.religion} value={d.religion} />
        <Row label={t.blood} value={d.blood} />
        <Row label={t.livesIn} value={d.livesIn} />
        <Row label={t.homeDistrict} value={d.homeDistrict} />
      </Section>

      <Section title={t.education}>
        <Row label={t.masters} value={d.masters} />
        <Row label={t.bachelors} value={d.bachelors} />
        <Row label={t.hsc} value={d.hsc} />
        <Row label={t.ssc} value={d.ssc} />
        <Row label={t.otherEdu} value={d.otherEdu} />
      </Section>

      <Section title={t.work}>
        <Row label={t.profession} value={d.profession} />
        <Row label={t.workplace} value={d.workplace} />
      </Section>

      <Section title={t.family}>
        <Row label={t.father} value={d.father} />
        <Row label={t.mother} value={d.mother} />
        <Row label={t.siblings} value={d.siblings} />
      </Section>

      {d.about.trim() && (
        <section className="bd-section">
          <h3 className="bd-h">{t.about}</h3>
          <p className="bd-para">{d.about}</p>
        </section>
      )}
      {d.partner.trim() && (
        <section className="bd-section">
          <h3 className="bd-h">{t.partner}</h3>
          <p className="bd-para">{d.partner}</p>
        </section>
      )}

      <Section title={t.contact}>
        <Row label={t.contactName} value={d.contactName} />
        <Row label={t.contactPhone} value={d.contactPhone} />
        <Row label={t.contactEmail} value={d.contactEmail} />
      </Section>

      <footer className="bd-footer">
        {lang === "bn" ? "বিনামূল্যে তৈরি" : "Made free at"} biyehobe.com/biodata
      </footer>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────

export default function BiodataMaker({ fontClass = "" }: { fontClass?: string }) {
  const [d, setD] = useState<Data>(EMPTY);
  const [lang, setLang] = useState<Lang>("en");
  const [look, setLook] = useState<Look>("green");
  const [photo, setPhoto] = useState<string | null>(null);
  const [keepDraft, setKeepDraft] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Restore a draft kept on this device.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { d?: Partial<Data>; lang?: Lang; look?: Look };
        setD({ ...EMPTY, ...(saved.d ?? {}) });
        if (saved.lang === "bn" || saved.lang === "en") setLang(saved.lang);
        if (saved.look === "plain" || saved.look === "green") setLook(saved.look);
        setKeepDraft(true);
      }
    } catch {
      /* storage unavailable: start empty */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      if (keepDraft) localStorage.setItem(DRAFT_KEY, JSON.stringify({ d, lang, look }));
      else localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
  }, [d, lang, look, keepDraft, loaded]);

  const set = (k: keyof Data) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setD((p) => ({ ...p, [k]: e.target.value }));

  const onPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setPhoto(typeof r.result === "string" ? r.result : null);
    r.readAsDataURL(f);
  };

  const filled = useMemo(() => Object.values(d).filter((v) => v.trim()).length, [d]);

  const toggleBtn = (active: boolean): React.CSSProperties => ({
    padding: "8px 14px",
    borderRadius: 999,
    fontSize: 14,
    fontFamily: "var(--font-sans)",
    fontWeight: 500,
    border: `1px solid ${active ? "var(--green)" : "rgba(13,31,26,0.2)"}`,
    backgroundColor: active ? "var(--green)" : "white",
    color: active ? "white" : "var(--dark)",
  });

  return (
    <div className="grid gap-10 lg:grid-cols-2 items-start">
      {/* ── Form ── */}
      <form className="bd-form" onSubmit={(e) => e.preventDefault()}>
        <div
          className="rounded-xl p-4 mb-8 text-sm leading-relaxed"
          style={{ backgroundColor: "white", border: "1px solid rgba(13,31,26,0.1)", color: "rgba(13,31,26,0.72)" }}
        >
          <strong style={{ color: "var(--dark)", fontWeight: 500 }}>Private by design.</strong>{" "}
          What you type stays in your browser. Nothing is sent to BiyeHobe. Fill in only what you
          want on the page: empty fields are left out.
        </div>

        <Group title="Personal">
          <Field label="Full name"><input style={inputStyle} value={d.name} onChange={set("name")} autoComplete="off" /></Field>
          <Field label="Date of birth" hint="Age is worked out for you"><input type="date" style={inputStyle} value={d.dob} onChange={set("dob")} /></Field>
          <Field label="Height" hint={`e.g. 5'6" or 168 cm`}><input style={inputStyle} value={d.height} onChange={set("height")} /></Field>
          <Field label="Marital status">
            <select style={inputStyle} value={d.marital} onChange={set("marital")}>
              <option value="">—</option>
              <option value="never">Never married</option>
              <option value="divorced">Divorced</option>
              <option value="widowed">Widowed</option>
            </select>
          </Field>
          <Field label="Religion" hint="Leave blank to keep it off the page"><input style={inputStyle} value={d.religion} onChange={set("religion")} /></Field>
          <Field label="Blood group">
            <select style={inputStyle} value={d.blood} onChange={set("blood")}>
              <option value="">—</option>
              {["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"].map((b) => <option key={b}>{b}</option>)}
            </select>
          </Field>
          <Field label="Currently lives in" hint="City, country"><input style={inputStyle} value={d.livesIn} onChange={set("livesIn")} /></Field>
          <Field label="Home district" hint="e.g. Sylhet, Comilla"><input style={inputStyle} value={d.homeDistrict} onChange={set("homeDistrict")} /></Field>
        </Group>

        <Group title="Education">
          <Field label="Master's" hint="Subject, university, year"><input style={inputStyle} value={d.masters} onChange={set("masters")} /></Field>
          <Field label="Bachelor's"><input style={inputStyle} value={d.bachelors} onChange={set("bachelors")} /></Field>
          <Field label="HSC / A Level"><input style={inputStyle} value={d.hsc} onChange={set("hsc")} /></Field>
          <Field label="SSC / O Level"><input style={inputStyle} value={d.ssc} onChange={set("ssc")} /></Field>
          <Field label="Other" hint="Diploma, professional licence"><input style={inputStyle} value={d.otherEdu} onChange={set("otherEdu")} /></Field>
        </Group>

        <Group title="Work">
          <Field label="Occupation"><input style={inputStyle} value={d.profession} onChange={set("profession")} /></Field>
          <Field label="Workplace" hint="Optional"><input style={inputStyle} value={d.workplace} onChange={set("workplace")} /></Field>
        </Group>

        <Group title="Family">
          <Field label="Father" hint="Name, occupation"><input style={inputStyle} value={d.father} onChange={set("father")} /></Field>
          <Field label="Mother" hint="Name, occupation"><input style={inputStyle} value={d.mother} onChange={set("mother")} /></Field>
          <div className="sm:col-span-2">
            <Field label="Siblings" hint="e.g. 1 elder brother (engineer, married), 1 younger sister (student)">
              <input style={inputStyle} value={d.siblings} onChange={set("siblings")} />
            </Field>
          </div>
        </Group>

        <Group title="In your words">
          <div className="sm:col-span-2">
            <Field label="About me"><textarea rows={4} style={inputStyle} value={d.about} onChange={set("about")} /></Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Looking for"><textarea rows={3} style={inputStyle} value={d.partner} onChange={set("partner")} /></Field>
          </div>
        </Group>

        <Group title="Contact">
          <Field label="Contact person" hint="You, or a parent / guardian"><input style={inputStyle} value={d.contactName} onChange={set("contactName")} /></Field>
          <Field label="Phone"><input type="tel" style={inputStyle} value={d.contactPhone} onChange={set("contactPhone")} /></Field>
          <div className="sm:col-span-2">
            <Field label="Email"><input type="email" style={inputStyle} value={d.contactEmail} onChange={set("contactEmail")} /></Field>
          </div>
        </Group>

        <Group title="Photo (optional)">
          <div className="sm:col-span-2">
            <Field label="Add a photo" hint="Stays on your device and is never saved with the draft">
              <input type="file" accept="image/*" onChange={onPhoto} style={{ ...inputStyle, padding: 8 }} />
            </Field>
            {photo && (
              <button type="button" className="mt-2 text-sm underline" style={{ color: "var(--gold-ink)" }} onClick={() => setPhoto(null)}>
                Remove photo
              </button>
            )}
          </div>
        </Group>

        <label className="flex items-center gap-2 text-sm" style={{ color: "rgba(13,31,26,0.72)" }}>
          <input type="checkbox" checked={keepDraft} onChange={(e) => setKeepDraft(e.target.checked)} />
          Keep a draft on this device
        </label>
      </form>

      {/* ── Preview ── */}
      <div className="lg:sticky lg:top-24">
        <div className="bd-controls flex flex-wrap items-center gap-2 mb-4">
          <span className="text-sm mr-1" style={{ color: "rgba(13,31,26,0.72)" }}>Language</span>
          <button type="button" style={toggleBtn(lang === "en")} onClick={() => setLang("en")}>English</button>
          <button type="button" style={toggleBtn(lang === "bn")} onClick={() => setLang("bn")} lang="bn">বাংলা</button>
          <span className="text-sm ml-3 mr-1" style={{ color: "rgba(13,31,26,0.72)" }}>Style</span>
          <button type="button" style={toggleBtn(look === "green")} onClick={() => setLook("green")}>Classic</button>
          <button type="button" style={toggleBtn(look === "plain")} onClick={() => setLook("plain")}>Ink-saver</button>
        </div>

        <Sheet d={d} lang={lang} look={look} photo={photo} fontClass={fontClass} />
        {/* Print copy: a direct child of <body>, so print CSS can hide the rest of the page. */}
        {loaded &&
          createPortal(
            <div className="bd-print-root">
              <Sheet d={d} lang={lang} look={look} photo={photo} fontClass={fontClass} />
            </div>,
            document.body,
          )}

        <div className="bd-controls mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            disabled={filled === 0}
            className="rounded-full px-6 py-3 transition-opacity hover:opacity-90 disabled:opacity-40"
            style={{ backgroundColor: "var(--gold)", color: "var(--dark)", fontFamily: "var(--font-sans)", fontWeight: 500 }}
          >
            Download PDF / Print
          </button>
          <span className="text-xs" style={{ color: "rgba(13,31,26,0.62)" }}>
            In the print window, choose “Save as PDF”.
          </span>
        </div>
        {lang === "bn" && (
          <p className="bd-controls mt-3 text-xs" style={{ color: "rgba(13,31,26,0.62)" }}>
            Headings switch to Bangla. Type your details in Bangla or English: they print as you type them.
          </p>
        )}
      </div>
    </div>
  );
}
