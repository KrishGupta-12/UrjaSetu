import type { UserHolding } from '@/lib/types';
import { getAllFarms } from '@/services/farmService';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { HoldingsBarChart } from './holdings-bar-chart';

type HoldingsProps = {
  holdings: UserHolding[];
};

export async function Holdings({ holdings }: HoldingsProps) {
  const allFarms = await getAllFarms();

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
    <Card className="rounded-2xl shadow-lg h-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl font-bold">Your Holdings</CardTitle>
      </CardHeader>
      <CardContent>
        <HoldingsBarChart holdings={holdings} />
      </CardContent>
    </Card>
  );
}
