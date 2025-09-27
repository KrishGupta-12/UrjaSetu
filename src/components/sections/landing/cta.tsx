import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="bg-muted">
      <div className="container py-20 sm:py-28 text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">
          Ready to Join the Green Energy Revolution?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Sign up today and make your first investment in a solar farm in minutes. Start earning rewards while making a real difference.
        </p>
        <div className="mt-8">
          <Button size="lg" asChild>
            <Link href="/signup">Create Your Account</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
