import { createFileRoute } from "@tanstack/react-router";

import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { TrustBar } from "@/components/landing/trust-bar";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Security } from "@/components/landing/security";
import { CtaBanner } from "@/components/landing/cta-banner";
import { Footer } from "@/components/landing/footer";
import { Faq } from "@/components/landing/faq";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RAI — Modern Banking Management System" },
      { name: "description", content: "Manage accounts, transfers, loans, and admin oversight in one secure place." },
      { property: "og:title", content: "RAI — Modern Banking Management System" },
      { property: "og:description", content: "Manage accounts, transfers, loans, and admin oversight in one secure place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <Features />
        <HowItWorks />
        <Security />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
