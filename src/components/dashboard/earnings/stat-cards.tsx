"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, TrendingUp, Calendar, DollarSign } from "lucide-react";

const stats = [
    {
        title: "Available Balance",
        value: "₹38,245.50",
        description: "Ready to withdraw",
        icon: <Wallet className="h-4 w-4 text-muted-foreground" />
    },
    {
        title: "Total Earned",
        value: "₹2,05,450.75",
        description: "+12.3% this month",
        icon: <TrendingUp className="h-4 w-4 text-muted-foreground" />
    },
    {
        title: "Monthly Average",
        value: "₹15,650.00",
        description: "Last 6 months",
        icon: <DollarSign className="h-4 w-4 text-muted-foreground" />
    },
    {
        title: "Next Payout",
        value: "July 31",
        description: "Est. ₹16,200",
        icon: <Calendar className="h-4 w-4 text-muted-foreground" />
    }
]

export function StatCards() {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
                 <Card key={stat.title} className="rounded-2xl shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        {stat.icon}
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
