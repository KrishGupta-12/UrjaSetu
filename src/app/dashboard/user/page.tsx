import { Holdings } from '@/components/dashboard/holdings';
import { DistributionHistory } from '@/components/dashboard/distribution-history';
import { getUserHoldings, getDistributionHistory } from '@/services/userService';
import { getAllFarms } from '@/services/farmService';
import { SocialShare } from '@/components/dashboard/social-share';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Award, Coins, Wallet } from 'lucide-react';
import { PortfolioPieChart } from '@/components/dashboard/portfolio-pie-chart';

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
  
  const totalTokens = userHoldings.reduce((acc, holding) => acc + holding.tokens, 0);

  const monthlyEarnings = distributionHistory.filter(d => {
    // A more robust date logic would be needed here for real-world app
    const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
    // For mock purposes, let's hardcode to June 2024 to match mock data
    return d.month === 'June 2024';
  }).reduce((sum, dist) => sum + dist.creditInr, 0);

  const carbonSaved = totalTokens * 0.005; // Mock calculation


  return (
    <div className="container py-8">
      <div className="flex justify-between items-start mb-8">
        <div>
            <h1 className="font-headline text-3xl font-bold">Your Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Mock User!</p>
        </div>
        <SocialShare />
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tokens</CardTitle>
            <Coins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTokens.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12.5% from last month</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{totalValue.toLocaleString('en-IN')}</div>
            <p className="text-xs text-muted-foreground">+8.2% from last month</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Rewards</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{monthlyEarnings.toLocaleString('en-IN')}</div>
            <p className="text-xs text-muted-foreground">Paid out yesterday</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Carbon Saved</CardTitle>
            <Leaf className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{carbonSaved.toFixed(1)}t</div>
            <p className="text-xs text-muted-foreground">CO₂ this month</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Holdings holdings={userHoldings} />
        </div>
        <div className="lg:col-span-1">
          <Card className="rounded-2xl shadow-lg">
              <CardHeader>
                  <CardTitle className="font-headline">Portfolio Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                  <PortfolioPieChart holdings={userHoldings} />
              </CardContent>
          </Card>
        </div>
      </div>
      
      <DistributionHistory history={distributionHistory} />
    </div>
  );
}
