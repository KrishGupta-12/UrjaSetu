import { getFarmById } from '@/services/farmService';
import { notFound } from 'next/navigation';
import { FarmDetails } from '@/components/buy/farm-details';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

export default async function FarmDetailsPage({ params }: { params: { farmId: string } }) {
  const farm = await getFarmById(params.farmId);

  if (!farm) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/dashboard/user/buy">
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Back to Marketplace</span>
          </Link>
        </Button>
        <div>
          <h1 className="font-headline text-3xl font-bold">{farm.name}</h1>
          <p className="text-muted-foreground">{farm.location}</p>
        </div>
      </div>
      
      <FarmDetails farm={farm} />
    </div>
  );
}
