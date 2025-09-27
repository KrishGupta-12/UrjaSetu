import { Achievements } from "@/components/dashboard/rewards/achievements";
import { CarbonFootprint } from "@/components/dashboard/rewards/carbon-footprint";
import { Leaderboard } from "@/components/dashboard/rewards/leaderboard";
import { EnvironmentalImpactScore } from "@/components/dashboard/rewards/environmental-impact-score";

export default function RewardsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-3xl font-bold">Rewards & Impact</h1>
                <p className="text-muted-foreground">Track your achievements and environmental contributions.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    <Achievements />
                    <Leaderboard />
                </div>
                <div className="md:col-span-1 space-y-8">
                    <CarbonFootprint />
                    <EnvironmentalImpactScore />
                </div>
            </div>
        </div>
    );
}
