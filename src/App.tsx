import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useReducedMotionPreference } from './hooks/useReducedMotionPreference';
import { useCanRefract } from './hooks/useCanRefract';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { WarmAmbientBackdrop } from './components/ui/WarmAmbientBackdrop';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { CredibilityStrip } from './components/sections/CredibilityStrip';
import { ScrollVelocityRibbon } from './components/ui/ScrollVelocityRibbon';
import { PhilosophyStorySection } from './components/sections/PhilosophyStorySection';
import { IsThisNormalExplorer } from './components/sections/IsThisNormalExplorer';
import { AreasOfFocusSection } from './components/sections/AreasOfFocusSection';
import { ContentHubSection } from './components/sections/ContentHubSection';
import { AboutSection } from './components/sections/AboutSection';
import { ClosingCtaSection } from './components/sections/ClosingCtaSection';
import { Footer } from './components/layout/Footer';
import { ConsultationDrawer } from './components/interactive/ConsultationDrawer';
import { SectionProgressRail } from './components/ui/SectionProgressRail';

export const App: React.FC = () => {
  const reducedMotion = useReducedMotionPreference();
  const canRefract = useCanRefract(reducedMotion);
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);
  const [bookingFocusId, setBookingFocusId] = useState<string | undefined>(undefined);

  const { scrollToTarget } = useSmoothScroll({
    disabled: reducedMotion,
    isLocked: bookingDrawerOpen,
  });

  const handleOpenBooking = (focusId?: string) => {
    setBookingFocusId(focusId);
    setBookingDrawerOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingDrawerOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF6F1] text-[#1F1816]">
        {/* Fixed warm ambient organic canvas behind all frosted glass surfaces */}
        <WarmAmbientBackdrop reducedMotion={reducedMotion} />

        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#6D1D34] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FAF6F1]"
        >
          Skip to main content
        </a>

        <Navbar
          onOpenBooking={handleOpenBooking}
          onNavigate={scrollToTarget}
          reducedMotion={reducedMotion}
          canRefract={canRefract}
        />

        <main id="main-content" className="relative z-10">
          <HeroSection
            onOpenBooking={handleOpenBooking}
            onNavigate={scrollToTarget}
            reducedMotion={reducedMotion}
            canRefract={canRefract}
          />

          <CredibilityStrip reducedMotion={reducedMotion} />

          <ScrollVelocityRibbon reducedMotion={reducedMotion} />

          <PhilosophyStorySection reducedMotion={reducedMotion} />

          <IsThisNormalExplorer
            onOpenBooking={handleOpenBooking}
            reducedMotion={reducedMotion}
          />

          <AreasOfFocusSection
            onOpenBooking={handleOpenBooking}
            reducedMotion={reducedMotion}
          />

          <ContentHubSection
            onOpenBooking={handleOpenBooking}
            reducedMotion={reducedMotion}
          />

          <AboutSection
            onOpenBooking={handleOpenBooking}
            reducedMotion={reducedMotion}
          />

          <ClosingCtaSection
            onOpenBooking={handleOpenBooking}
            reducedMotion={reducedMotion}
          />
        </main>

        <Footer
          onNavigate={scrollToTarget}
          onOpenBooking={handleOpenBooking}
          reducedMotion={reducedMotion}
        />

        <ConsultationDrawer
          isOpen={bookingDrawerOpen}
          initialFocusId={bookingFocusId}
          onClose={handleCloseBooking}
          reducedMotion={reducedMotion}
        />

        <SectionProgressRail onNavigate={scrollToTarget} />
      </div>
    </MotionConfig>
  );
};

export default App;
