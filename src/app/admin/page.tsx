import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Landmark, Zap } from "lucide-react";
import { getAllFarms } from "@/services/farmService";
import { PredictiveOutputChart } from "@/components/admin/predictive-output-chart";

export default async function AdminDashboardPage() {
  const allFarms = await getAllFarms();
  const managedFarms = allFarms.length;
  const totalCapacity = allFarms.reduce((sum, farm) => sum + farm.capacityMw, 0);

  return (
    <div>
      <h1 className="font-headline text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Managed Farms</CardTitle>
            <Landmark className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{managedFarms}</div>
            <p className="text-xs text-muted-foreground">All operational</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Capacity</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCapacity.toLocaleString()} MW</div>
            <p className="text-xs text-muted-foreground">Across all farms</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-8">
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">Predictive Solar Output Modeling</CardTitle>
            </CardHeader>
            <CardContent>
                <PredictiveOutputChart />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
