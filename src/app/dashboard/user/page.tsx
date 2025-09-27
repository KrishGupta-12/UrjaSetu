import { Holdings } from '@/components/dashboard/holdings';
import { DistributionHistory } from '@/components/dashboard/distribution-history';
import { getUserHoldings, getDistributionHistory } from '@/services/userService';
import { getAllFarms } from '@/services/farmService';
import { SocialShare } from '@/components/dashboard/social-share';

export default async function DashboardPage() {
  const [userHoldings, distributionHistory, allFarms] = await Promise.all([
    getUserHoldings('mock-user-id'),
    getDistributionHistory('mock-user-id'),
    getAllFarms(),
  ]);

  const totalValue = userHoldings.reduce((acc, holding) => {
    const farm = allFarms.find(f => f.id === holding.farmId);
    return acc + (holding.tokens * (farm?.pricePerToken || 0));
  }, 0);
  
  const monthlyEarnings = distributionHistory.filter(d => {
    // A more robust date logic would be needed here for real-world app
    const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
    return d.month === currentMonth;
  }).reduce((sum, dist) => sum + dist.creditInr, 0);


  return (
    <div className="container py-8">
      <div className="flex justify-between items-start mb-2">
        <div>
            <h1 className="font-headline text-3xl font-bold">Your Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Mock User!</p>
        </div>
        <SocialShare />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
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
