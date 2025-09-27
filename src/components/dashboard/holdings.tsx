import type { Holding } from '@/lib/types';
import { FarmCard } from './farm-card';

type HoldingsProps = {
  holdings: Holding[];
};

export function Holdings({ holdings }: HoldingsProps) {
  return (
    <section>
      <h2 className="font-headline text-2xl font-bold mb-4">Your Holdings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {holdings.map((holding) => (
          <FarmCard key={holding.farmId} holding={holding} />
        ))}
      </div>
    </section>
  );
}
