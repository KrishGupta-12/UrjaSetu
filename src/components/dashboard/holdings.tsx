import type { UserHolding, Farm } from '@/lib/types';
import { FarmCard } from './farm-card';

type HoldingsProps = {
  holdings: UserHolding[];
  farms: Farm[];
};

export function Holdings({ holdings, farms }: HoldingsProps) {
  if (holdings.length === 0) {
    return (
      <section>
        <h2 className="font-headline text-2xl font-bold mb-4">Your Holdings</h2>
        <div className="text-center py-12 px-6 bg-muted rounded-2xl">
            <p className="text-muted-foreground">You don't own any tokens yet.</p>
            <a href="/buy" className="text-primary font-semibold hover:underline mt-2 inline-block">
                Buy tokens to start
            </a>
        </div>
      </section>
    );
  }
  
  return (
    <section>
      <h2 className="font-headline text-2xl font-bold mb-4">Your Holdings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {holdings.map((holding) => {
            const farm = farms.find(f => f.id === holding.farmId);
            if (!farm) return null;
            return <FarmCard key={holding.farmId} holding={holding} farm={farm} />
        })}
      </div>
    </section>
  );
}
