"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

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
} from "@/components/ui/chart"

const chartData = [
  { month: "July", earnings: 11800 },
  { month: "August", earnings: 14500 },
  { month: "September", earnings: 13200 },
  { month: "October", earnings: 16800 },
  { month: "November", earnings: 15500 },
  { month: "December", earnings: 18900 },
  { month: "January", earnings: 16200 },
]

const chartConfig = {
  earnings: {
    label: "Earnings (₹)",
    color: "hsl(var(--chart-1))",
  },
}

export function HistoricalEarningsChart() {
  return (
    <Card className="rounded-2xl shadow-lg h-full">
      <CardHeader>
        <CardTitle className="font-headline">Historical Earnings</CardTitle>
        <CardDescription>
          Your monthly rewards from energy production over time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
            <ChartContainer config={chartConfig}>
            <AreaChart
                accessibilityLayer
                data={chartData}
                margin={{
                left: 12,
                right: 12,
                }}
            >
                <CartesianGrid vertical={false} />
                <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                />
                <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => `₹${value / 1000}k`}
                />
                <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent
                    formatter={(value) => `₹${value.toLocaleString()}`}
                    />}
                />
                <defs>
                <linearGradient id="fillEarnings" x1="0" y1="0" x2="0" y2="1">
                    <stop
                    offset="5%"
                    stopColor="var(--color-earnings)"
                    stopOpacity={0.8}
                    />
                    <stop
                    offset="95%"
                    stopColor="var(--color-earnings)"
                    stopOpacity={0.1}
                    />
                </linearGradient>
                </defs>
                <Area
                dataKey="earnings"
                type="natural"
                fill="url(#fillEarnings)"
                stroke="var(--color-earnings)"
                />
            </AreaChart>
            </ChartContainer>
        </div>
      </CardContent>
    </Card>
  )
}
