import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Landmark, Zap, Users, BarChart } from "lucide-react";
import { getAllFarms } from "@/services/farmService";
import { PredictiveOutputChart } from "@/components/admin/predictive-output-chart";
import { getAllUsers } from "@/services/userService";
import { RealTimeMonitoring } from "@/components/admin/real-time-monitoring";

export default async function AdminDashboardPage() {
  const allFarms = await getAllFarms();
  const allUsers = await getAllUsers();
  const managedFarms = allFarms.length;
  const totalCapacity = allFarms.reduce((sum, farm) => sum + farm.capacityMw, 0);

  return (
    <div>
      <h1 className="font-headline text-3xl font-bold mb-8">Admin Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{allUsers.length}</div>
            <p className="text-xs text-muted-foreground">Investors on platform</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tokens Sold</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,25,000</div>
            <p className="text-xs text-muted-foreground">Across all farms</p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-8 grid lg:grid-cols-2 gap-8">
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">Predictive Solar Output Modeling</CardTitle>
            </CardHeader>
            <CardContent>
                <PredictiveOutputChart />
            </CardContent>
        </Card>
         <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">Real-Time Monitoring</CardTitle>
            </CardHeader>
            <CardContent>
                <RealTimeMonitoring />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
