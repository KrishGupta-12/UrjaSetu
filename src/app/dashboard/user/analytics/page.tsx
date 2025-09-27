import { EarningsForecast } from "@/components/dashboard/analytics/earnings-forecast";
import { EarningsComparisonChart } from "@/components/dashboard/analytics/earnings-comparison-chart";
import { EnergyTokensChart } from "@/components/dashboard/analytics/energy-tokens-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Portfolio Analytics</h1>
        <p className="text-muted-foreground">Visualize your investment performance and impact.</p>
      </div>

      <Card className="rounded-2xl shadow-lg">
        <CardHeader>
          <CardTitle>Energy Generated vs. Tokens Held</CardTitle>
        </CardHeader>
        <CardContent>
          <EnergyTokensChart />
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-8">
        <Card className="md:col-span-2 rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle>Monthly Earnings Comparison</CardTitle>
            </CardHeader>
            <CardContent>
                <EarningsComparisonChart />
            </CardContent>
        </Card>
        <EarningsForecast />
      </div>
    </div>
  );
}
