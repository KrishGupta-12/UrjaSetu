import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

export function EarningsForecast() {
  return (
    <Card className="rounded-2xl shadow-lg flex flex-col justify-center">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
            <TrendingUp className="h-6 w-6 text-secondary" />
            <span>Earnings Forecast</span>
        </CardTitle>
        <CardDescription>
            Estimated earnings based on solar projections and your current holdings.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <div className="space-y-4">
            <div>
                <p className="text-sm text-muted-foreground">Next 3 Months</p>
                <p className="text-2xl font-bold">₹1,500 - ₹1,900</p>
            </div>
             <div>
                <p className="text-sm text-muted-foreground">Next 12 Months</p>
                <p className="text-2xl font-bold">₹6,000 - ₹8,500</p>
            </div>
        </div>
        <p className="text-xs text-muted-foreground mt-4">*This is a mock forecast for demonstration purposes.</p>
      </CardContent>
    </Card>
  );
}
