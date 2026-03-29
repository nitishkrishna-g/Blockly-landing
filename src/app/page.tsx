import Hero from '@/components/Hero';
import FeaturesGrid from '@/components/FeaturesGrid';
import ComparisonSlider from '@/components/ComparisonSlider';
import HowItWorks from '@/components/HowItWorks';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturesGrid />
      <ComparisonSlider />
      <HowItWorks />
      <Footer />
    </main>
  );
}
