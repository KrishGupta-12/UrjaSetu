import { getAllFarms } from '@/services/farmService';
import { BuyFarmCard } from '@/components/buy/buy-farm-card';
import { AiSuggestion } from '@/components/marketplace/ai-suggestion';
import { MarketplaceTable } from '@/components/marketplace/marketplace-table';

export default async function BuyPage() {
  const allFarms = await getAllFarms();

  return (
    <div className="container py-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Solar Token Marketplace</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse available solar farms, purchase tokens directly, or trade with other investors on the peer-to-peer market.
        </p>
      </div>

      <div className="space-y-12">
        <AiSuggestion />
        
        <div>
            <h2 className="font-headline text-2xl font-bold mb-4">Direct Purchase</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {allFarms.map(farm => (
                <BuyFarmCard key={farm.id} farm={farm} />
                ))}
            </div>
        </div>

        <MarketplaceTable />
      </div>
    </div>
  );
}
