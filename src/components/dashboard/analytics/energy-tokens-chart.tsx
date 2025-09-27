"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

const chartData = [
  { month: "January", kwh: 186, tokens: 80 },
  { month: "February", kwh: 305, tokens: 200 },
  { month: "March", kwh: 237, tokens: 120 },
  { month: "April", kwh: 73, tokens: 190 },
  { month: "May", kwh: 209, tokens: 130 },
  { month: "June", kwh: 214, tokens: 140 },
]

const chartConfig = {
  kwh: {
    label: "Total kWh Generated",
    color: "hsl(var(--chart-1))",
  },
  tokens: {
    label: "Your Tokens Held",
    color: "hsl(var(--chart-2))",
  },
}

export function EnergyTokensChart() {
  return (
    <div className="h-80 w-full">
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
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
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
            yAxisId="left"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickCount={3}
          />
           <YAxis
            yAxisId="right"
            orientation="right"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickCount={3}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <defs>
            <linearGradient id="fillKwh" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="var(--color-kwh)"
                stopOpacity={0.8}
              />
              <stop
                offset="95%"
                stopColor="var(--color-kwh)"
                stopOpacity={0.1}
              />
            </linearGradient>
            <linearGradient id="fillTokens" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="var(--color-tokens)"
                stopOpacity={0.8}
              />
              <stop
                offset="95%"
                stopColor="var(--color-tokens)"
                stopOpacity={0.1}
              />
            </linearGradient>
          </defs>
          <Area
            dataKey="kwh"
            yAxisId="left"
            type="natural"
            fill="url(#fillKwh)"
            fillOpacity={0.4}
            stroke="var(--color-kwh)"
            stackId="a"
          />
          <Area
            dataKey="tokens"
            yAxisId="right"
            type="natural"
            fill="url(#fillTokens)"
            fillOpacity={0.4}
            stroke="var(--color-tokens)"
            stackId="b"
          />
        </AreaChart>
      </ChartContainer>
    </div>
  )
}
