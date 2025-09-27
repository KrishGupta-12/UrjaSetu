import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images.json';

const heroImage = placeholderImages.find(p => p.id === 'hero-solar-panels');

export function Hero() {
  return (
    <section className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover object-center brightness-50"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="relative z-10 p-4 max-w-3xl text-white">
        <h1 className="font-headline text-4xl md:text-6xl font-bold !leading-tight tracking-tighter">
          Invest in Sunshine.
          <br />
          Power the Future.
        </h1>
        <p className="mt-4 text-lg md:text-xl text-neutral-200">
          UrjaSetu lets you buy tokens in solar farms, earn rewards from energy generation, and contribute to a sustainable planet.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild variant="secondary">
            <Link href="/login">Get Started</Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-primary" asChild>
            <Link href="#how-it-works">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
