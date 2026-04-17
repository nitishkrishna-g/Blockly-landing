'use client';

import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import FeaturesGrid from '@/components/FeaturesGrid';
import Navbar from '@/components/Navbar';
import SlashDivider from '@/components/SlashDivider';

const ComparisonSlider = dynamic(() => import('@/components/ComparisonSlider'));
const HowItWorks = dynamic(() => import('@/components/HowItWorks'));
const Footer = dynamic(() => import('@/components/Footer'));

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SlashDivider direction="up" zIndex={2}>
        <FeaturesGrid />
      </SlashDivider>

      <SlashDivider direction="down" innerBg="#020305" zIndex={2}>
        <ComparisonSlider />
      </SlashDivider>

      <SlashDivider direction="up" zIndex={3}>
        <HowItWorks />
      </SlashDivider>

      <div style={{ position: 'relative', zIndex: 4 }}>
        <Footer />
      </div>
    </main>
  );
}
