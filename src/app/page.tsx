import SiteProvider from "@/components/providers/SiteProvider";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Approach from "@/components/sections/Approach";
import Consult from "@/components/sections/Consult";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import ClosingCta from "@/components/sections/ClosingCta";
import Footer from "@/components/sections/Footer";
import RevealObserver from "@/components/ui/RevealObserver";
import BackToTop from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <SiteProvider>
      {/* Sentinel used by the navbar to detect scroll without a scroll listener */}
      <div id="top-sentinel" aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-2" />
      <a
        href="#main"
        className="sr-only z-[80] rounded-full bg-burgundy px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <Approach />
        <Consult />
        <Testimonials />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
      <BackToTop />
      <RevealObserver />
    </SiteProvider>
  );
}
