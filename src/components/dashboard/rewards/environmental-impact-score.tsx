import { ShieldCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function EnvironmentalImpactScore() {
  return (
    <Card className="rounded-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Impact Score</CardTitle>
        <CardDescription>
          Your contribution to clean energy.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center flex flex-col justify-center items-center">
        <div className="relative">
            <ShieldCheck className="w-20 h-20 text-blue-500 mb-4" />
        </div>
        <p className="text-4xl font-bold">850</p>
        <p className="text-muted-foreground">Points</p>
        <p className="text-xs text-muted-foreground mt-4">This score is a gamified representation of your positive impact.</p>
      </CardContent>
    </Card>
  );
}
