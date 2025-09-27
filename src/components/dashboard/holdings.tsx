import type { UserHolding } from '@/lib/types';
import { getAllFarms } from '@/services/farmService';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { HoldingsBarChart } from './holdings-bar-chart';
import Link from 'next/link';
import { Button } from '../ui/button';

type HoldingsProps = {
  holdings: UserHolding[];
};

export async function Holdings({ holdings }: HoldingsProps) {
  const allFarms = await getAllFarms();

  if (holdings.length === 0) {
    return (
      <Card className="rounded-2xl shadow-lg h-full">
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-bold">Your Holdings</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="text-center py-12 px-6 bg-muted rounded-2xl h-full flex flex-col justify-center items-center">
                <p className="text-muted-foreground mb-4">You don't own any tokens yet.</p>
                <Button asChild>
                    <Link href="/dashboard/user/buy">Buy tokens to start</Link>
                </Button>
            </div>
        </CardContent>
      </Card>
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
