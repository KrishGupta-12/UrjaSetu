import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

export function AiSuggestion() {
  return (
    <Card className="rounded-2xl shadow-lg bg-accent/20 border-accent">
        <CardHeader className="flex-row gap-4 items-center">
            <div className="bg-accent/50 p-3 rounded-full">
                <Lightbulb className="w-6 h-6 text-accent-foreground" />
            </div>
            <div>
                <CardTitle className="font-headline">AI-Powered Suggestion</CardTitle>
                <CardDescription>Forecast ROI and find your next investment.</CardDescription>
            </div>
        </CardHeader>
        <CardContent>
            <p className="text-foreground/90">
                Based on current market trends and solar output data, **Rajasthan Solar Park** shows a strong potential for high returns over the next 12 months. Its consistent performance and recent capacity upgrades make it a promising choice for diversifying your portfolio.
            </p>
            <p className="text-xs text-muted-foreground mt-4">*This is a mock AI suggestion for demonstration purposes.</p>
        </CardContent>
    </Card>
  );
}
