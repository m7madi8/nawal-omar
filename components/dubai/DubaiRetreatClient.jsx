'use client';

import { useEffect, useState } from 'react';
import DubaiAccess from '@/components/dubai/DubaiAccess';
import DubaiChrome from '@/components/dubai/DubaiChrome';
import DubaiItinerary from '@/components/dubai/DubaiItinerary';
import {
  ClosingSection,
  HeroSection,
  HostsSection,
  IncludedSection,
  InvitationSection,
  KeynoteSection,
  MomentSection,
  PillarsSection,
  PlaceSection,
  ReelsSection,
} from '@/components/dubai/sections';
import { useDubaiMotion } from '@/components/dubai/useDubaiMotion';
import { useDubaiPageUx } from '@/components/dubai/useDubaiPageUx';

export default function DubaiRetreatClient() {
  const [motionReady, setMotionReady] = useState(false);

  useEffect(() => {
    setMotionReady(true);
  }, []);

  useDubaiMotion(motionReady);
  useDubaiPageUx();

  return (
    <DubaiChrome>
      <DubaiAccess />
      <main className="dx-main" id="dx-main" tabIndex={-1}>
        <HeroSection />
        <InvitationSection />
        <PlaceSection />
        <ReelsSection />
        <HostsSection />
        <PillarsSection />
        <KeynoteSection />
        <DubaiItinerary />
        <MomentSection />
        <IncludedSection />
        <ClosingSection />
      </main>
    </DubaiChrome>
  );
}