import { Leaf } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function CarbonFootprint() {
  return (
    <Card className="rounded-2xl shadow-lg h-full">
      <CardHeader>
        <CardTitle className="font-headline">Your Carbon Offset</CardTitle>
        <CardDescription>
          The positive impact of your investments.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center flex flex-col justify-center items-center h-full pb-12">
        <Leaf className="w-20 h-20 text-green-500 mb-4" />
        <p className="text-4xl font-bold">1.25</p>
        <p className="text-muted-foreground">Tons of CO₂ Offset</p>
        <p className="text-xs text-muted-foreground mt-4">Equivalent to planting 20 trees!</p>
      </CardContent>
    </Card>
  );
}
