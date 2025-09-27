"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", farmA: 186, farmB: 80 },
  { month: "February", farmA: 305, farmB: 200 },
  { month: "March", farmA: 237, farmB: 120 },
  { month: "April", farmA: 73, farmB: 190 },
  { month: "May", farmA: 209, farmB: 130 },
  { month: "June", farmA: 214, farmB: 140 },
]

const chartConfig = {
  farmA: {
    label: "Rajasthan Solar Park",
    color: "hsl(var(--chart-1))",
  },
  farmB: {
    label: "Karnataka PV Project",
    color: "hsl(var(--chart-2))",
  },
}

export function EarningsComparisonChart() {
  return (
    <div className="w-full h-80">
        <ChartContainer config={chartConfig} className="w-full h-full">
            <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis 
                tickLine={false}
                axisLine={false}
                tickMargin={8}
            />
            <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
            />
             <ChartLegend content={<ChartLegendContent />} />
            <Bar
                dataKey="farmA"
                fill="var(--color-farmA)"
                radius={4}
            />
            <Bar
                dataKey="farmB"
                fill="var(--color-farmB)"
                radius={4}
            />
            </BarChart>
        </ChartContainer>
    </div>
  )
}
