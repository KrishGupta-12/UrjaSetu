"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from "recharts"
import type { UserHolding } from "@/lib/types"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartConfig = {
  tokens: {
    label: "Tokens Held",
  },
  "Rajasthan Solar Park": {
    label: "Rajasthan Solar Park",
    color: "hsl(var(--chart-1))",
  },
  "Karnataka PV Project": {
    label: "Karnataka PV Project",
    color: "hsl(var(--chart-2))",
  },
  "Gujarat Solar One": {
    label: "Gujarat Solar One",
    color: "hsl(var(--chart-3))",
  },
} satisfies Record<string, any>

type HoldingsBarChartProps = {
    holdings: UserHolding[]
}

export function HoldingsBarChart({ holdings }: HoldingsBarChartProps) {
    const chartData = holdings.map(holding => ({
        name: holding.farmName,
        tokens: holding.tokens,
        fill: chartConfig[holding.farmName]?.color || "hsl(var(--chart-4))",
    }));

    if (chartData.length === 0) {
        return (
            <div className="flex h-96 w-full items-center justify-center">
                <p className="text-muted-foreground">No data to display.</p>
            </div>
        );
    }

    return (
        <div className="h-96 w-full">
            <ChartContainer config={chartConfig} className="w-full h-full">
                <BarChart
                    accessibilityLayer
                    data={chartData}
                    layout="vertical"
                    margin={{ left: 10, right: 30 }}
                >
                    <CartesianGrid horizontal={false} />
                    <YAxis
                        dataKey="name"
                        type="category"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        width={150}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                    />
                    <XAxis dataKey="tokens" type="number" />
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="line" />}
                    />
                    <Bar
                        dataKey="tokens"
                        layout="vertical"
                        radius={4}
                    >
                        {chartData.map((entry) => (
                            <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                        ))}
                    </Bar>
                </BarChart>
            </ChartContainer>
        </div>
    )
}
