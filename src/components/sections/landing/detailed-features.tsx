import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LayoutDashboard, ShieldCheck, Banknote } from "lucide-react";

const featureList = [
    {
        icon: <LayoutDashboard className="h-8 w-8 text-secondary" />,
        title: "Investor Dashboard",
        description: "A comprehensive dashboard to track your portfolio value, energy generation, earnings, and environmental impact in one place."
    },
    {
        icon: <ShieldCheck className="h-8 w-8 text-secondary" />,
        title: "Secure Marketplace",
        description: "Buy and sell tokens on a transparent and secure platform. All transactions are recorded for your peace of mind."
    },
    {
        icon: <Banknote className="h-8 w-8 text-secondary" />,
        title: "Automated Distributions",
        description: "Energy credits are calculated and distributed to your account automatically each month. No hassle, just rewards."
    }
]

export function DetailedFeatures() {
    return (
        <section className="container py-20 sm:py-28">
            <div className="text-center mb-12">
                <h2 className="font-headline text-3xl md:text-4xl font-bold">A Platform Built for You</h2>
                <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Everything you need to manage your green investments effectively.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {featureList.map(feature => (
                    <Card key={feature.title} className="rounded-2xl shadow-lg p-4">
                        <CardHeader className="flex-row items-center gap-4">
                             <div className="p-3 bg-secondary/10 rounded-full">
                                {feature.icon}
                            </div>
                            <CardTitle className="font-headline">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription>{feature.description}</CardDescription>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}
