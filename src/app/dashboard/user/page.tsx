import { Holdings } from '@/components/dashboard/holdings';
import { DistributionHistory } from '@/components/dashboard/distribution-history';
import { getUserHoldings, getDistributionHistory } from '@/services/userService';
import { getAllFarms } from '@/services/farmService';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  const [userHoldings, distributionHistory, allFarms] = await Promise.all([
    getUserHoldings(user.uid),
    getDistributionHistory(user.uid),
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
      <h1 className="font-headline text-3xl font-bold mb-2">Your Dashboard</h1>
      <p className="text-muted-foreground mb-8">Welcome back, {user.name || user.email}!</p>
      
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
