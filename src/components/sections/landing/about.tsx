import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section className="container py-20 sm:py-28">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
           <Image 
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwwfHx8fDE3NTg5NzQwNjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Our Team"
                width={600}
                height={400}
                className="rounded-2xl shadow-xl"
                data-ai-hint="team collaboration"
            />
        </div>
        <div className="text-center md:text-left">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Mission: Democratizing Green Energy</h2>
            <p className="mt-4 text-lg text-muted-foreground">
                UrjaSetu was born from a simple idea: everyone should have the power to invest in a sustainable future. We are a passionate team of technologists, renewable energy experts, and financial enthusiasts dedicated to breaking down the barriers to green energy investment.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
                We believe that by tokenizing solar assets, we can create a more inclusive, transparent, and rewarding system for both investors and the planet.
            </p>
            <Button asChild size="lg" className="mt-6">
                <Link href="/about">Learn More About Us</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
