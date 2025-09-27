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

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <Card className="rounded-2xl shadow-lg h-full">
                <CardHeader>
                <CardTitle>Energy Generated vs. Tokens Held</CardTitle>
                </CardHeader>
                <CardContent>
                <EnergyTokensChart />
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1">
             <EarningsForecast />
        </div>
      </div>

      <Card className="rounded-2xl shadow-lg">
        <CardHeader>
            <CardTitle>Monthly Earnings Comparison</CardTitle>
        </CardHeader>
        <CardContent>
            <EarningsComparisonChart />
        </CardContent>
      </Card>
    </div>
  );
}
