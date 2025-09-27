import { Award, Zap, Gem } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const allBadges = [
  { icon: <Award className="w-8 h-8" />, title: "First Investment", unlocked: true },
  { icon: <Zap className="w-8 h-8" />, title: "100 kWh Generated", unlocked: true },
  { icon: <Award className="w-8 h-8" />, title: "50 Tokens Owned", unlocked: true },
  { icon: <Gem className="w-8 h-8" />, title: "Solar Veteran", unlocked: true },
  { icon: <Zap className="w-8 h-8" />, title: "1 MWh Generated", unlocked: false },
  { icon: <Award className="w-8 h-8" />, title: "500 Tokens Owned", unlocked: false },
  { icon: <Gem className="w-8 h-8" />, title: "Solar Mogul", unlocked: false },
];

export function Achievements() {
  return (
    <Card className="rounded-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Achievements</CardTitle>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="grid grid-cols-4 md:grid-cols-7 gap-4">
            {allBadges.map((badge, index) => (
              <Tooltip key={index}>
                <TooltipTrigger asChild>
                  <div
                    className={`flex flex-col items-center justify-center p-3 rounded-lg border aspect-square transition-all ${
                      badge.unlocked
                        ? "bg-accent/20 text-accent-foreground border-accent"
                        : "bg-muted/50 text-muted-foreground opacity-50"
                    }`}
                  >
                    {badge.icon}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{badge.title}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
