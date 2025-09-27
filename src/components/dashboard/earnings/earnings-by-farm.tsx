import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const farmEarnings = [
    { name: "Rajasthan Solar Park", amount: "₹15,678.00" },
    { name: "Gujarat Solar One", amount: "₹8,945.00" },
    { name: "Karnataka PV Project", amount: "₹6,732.00" },
]

export function EarningsByFarm() {
    return (
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">Earnings by Farm</CardTitle>
                <CardDescription>This month's breakdown.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
                {farmEarnings.map((farm, index) => (
                    <div key={farm.name}>
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground">{farm.name}</span>
                            <span className="font-semibold">{farm.amount}</span>
                        </div>
                        {index < farmEarnings.length - 1 && <Separator className="my-3" />}
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}
