import { Holdings } from '@/components/dashboard/holdings';
import { DistributionHistory } from '@/components/dashboard/distribution-history';
import { userHoldings, distributionHistory, allFarms } from '@/lib/mock-data';

export default function DashboardPage() {
  const totalValue = userHoldings.reduce((acc, holding) => {
    const farm = allFarms.find(f => f.id === holding.farmId);
    return acc + (holding.tokens * (farm?.pricePerToken || 0));
  }, 0);
  
  const monthlyEarnings = distributionHistory.filter(d => d.month === 'July 2024').reduce((sum, dist) => sum + dist.creditInr, 0);

  return (
    <div className="container py-8">
      <h1 className="font-headline text-3xl font-bold mb-2">Your Dashboard</h1>
      <p className="text-muted-foreground mb-8">Welcome back! Here's an overview of your solar investments.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="p-6 bg-card border rounded-2xl shadow-md">
          <h3 className="text-sm font-medium text-muted-foreground">Total Portfolio Value</h3>
          <p className="text-3xl font-bold">₹{totalValue.toLocaleString('en-IN')}</p>
        </div>
        <div className="p-6 bg-card border rounded-2xl shadow-md">
          <h3 className="text-sm font-medium text-muted-foreground">Estimated Monthly Earnings</h3>
          <p className="text-3xl font-bold">₹{monthlyEarnings.toLocaleString('en-IN')}</p>
        </div>
      </div>

      <Holdings holdings={userHoldings} />
      <DistributionHistory history={distributionHistory} />
    </div>
  );
}
