import type { Metadata } from "next";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { pageMetadata } from "@/lib/site";
import FamilyInvite from "./FamilyInvite";

// /family#K7MP4-XR2TD: where a family invitation from the app lands (app S84). noindex, not
// linked. The code sits behind "#", so it never reaches our server or its logs; only the
// page in the visitor's own browser reads it.

export const metadata: Metadata = pageMetadata({
  title: "Your family invitation | BiyeHobe",
  description: "Someone in your family invited you to help them find a life partner on BiyeHobe.",
  path: "/family",
  noindex: true,
});

export default function FamilyPage() {
  return (
    <>
      <Navbar alwaysWhite />
      <main style={{ backgroundColor: "var(--cream)" }}>
        <FamilyInvite />
      </main>
      <Footer />
    </>
  );
}
