import { MarketplaceTable } from "@/components/marketplace/marketplace-table";

export default function MarketplacePage() {
  return (
    <div className="container py-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Token Marketplace</h1>
        <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
          Buy and sell tokens directly with other investors in the community.
        </p>
      </div>

      <MarketplaceTable />
    </div>
  );
}
