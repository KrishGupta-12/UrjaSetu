"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Cell } from "recharts"
import type { UserHolding } from "@/lib/types"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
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
}

type HoldingsBarChartProps = {
    holdings: UserHolding[]
}

export function HoldingsBarChart({ holdings }: HoldingsBarChartProps) {
    const chartData = holdings.map(holding => ({
        name: holding.farmName,
        tokens: holding.tokens,
        fill: `var(--color-${holding.farmName.replace(/ /g, '-')})`,
    }));

    return (
        <div className="h-[440px] w-full">
            <ChartContainer config={chartConfig} className="w-full h-full">
                <BarChart
                    accessibilityLayer
                    data={chartData}
                    layout="vertical"
                    margin={{ left: 10, right: 10 }}
                >
                    <CartesianGrid horizontal={false} />
                    <YAxis
                        dataKey="name"
                        type="category"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        width={150}
                    />
                    <XAxis dataKey="tokens" type="number" hide />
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
