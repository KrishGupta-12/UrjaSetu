import { StatCards } from "@/components/dashboard/earnings/stat-cards";
import { HistoricalEarningsChart } from "@/components/dashboard/earnings/historical-earnings-chart";
import { RecentPayouts } from "@/components/dashboard/earnings/recent-payouts";
import { WithdrawCard } from "@/components/dashboard/earnings/withdraw-card";
import { EarningsByFarm } from "@/components/dashboard/earnings/earnings-by-farm";

export default function RewardsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-3xl font-bold">Rewards & Earnings</h1>
                <p className="text-muted-foreground">Manage your earnings and track your financial performance.</p>
            </div>
            
            <StatCards />

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <HistoricalEarningsChart />
                </div>
                <div className="space-y-8">
                    <WithdrawCard />
                    <EarningsByFarm />
                </div>
            </div>

            <RecentPayouts />
        </div>
    );
}
