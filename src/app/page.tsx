import { Hero } from '@/components/sections/landing/hero';
import { Features } from '@/components/sections/landing/features';
import { HowItWorks } from '@/components/sections/landing/how-it-works';
import { Testimonials } from '@/components/sections/landing/testimonials';
import { DetailedFeatures } from '@/components/sections/landing/detailed-features';
import { About } from '@/components/sections/landing/about';
import { CTA } from '@/components/sections/landing/cta';

export default function Home() {
  return (
    <div>
      <Hero />
      <Features />
      <HowItWorks />
      <DetailedFeatures />
      <Testimonials />
      <About />
      <CTA />
    </div>
  );
}
