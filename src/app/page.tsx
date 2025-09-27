import { Hero } from '@/components/sections/landing/hero';
import { HowItWorks } from '@/components/sections/landing/how-it-works';
import { Testimonials } from '@/components/sections/landing/testimonials';
import { DetailedFeatures } from '@/components/sections/landing/detailed-features';
import { CTA } from '@/components/sections/landing/cta';

export default function Home() {
  return (
    <div className="space-y-20 md:space-y-28">
      <Hero />
      <HowItWorks />
      <DetailedFeatures />
      <Testimonials />
      <CTA />
    </div>
  );
}
