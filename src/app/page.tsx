'use client';

import Hero from '@/components/Hero';
import FeaturesGrid from '@/components/FeaturesGrid';
import ComparisonSlider from '@/components/ComparisonSlider';
import HowItWorks from '@/components/HowItWorks';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Reveal from '@/components/Reveal';
import SlashDivider from '@/components/SlashDivider';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SlashDivider direction="up" zIndex={2}>
        <Reveal>
          <FeaturesGrid />
        </Reveal>
      </SlashDivider>

      <SlashDivider direction="down" innerBg="#020305" zIndex={2}>
        <Reveal>
          <ComparisonSlider />
        </Reveal>
      </SlashDivider>

      <SlashDivider direction="up" zIndex={3}>
        <Reveal>
          <HowItWorks />
        </Reveal>
      </SlashDivider>

      <Reveal style={{ position: 'relative', zIndex: 4 }}>
        <Footer />
      </Reveal>
    </main>
  );
}
