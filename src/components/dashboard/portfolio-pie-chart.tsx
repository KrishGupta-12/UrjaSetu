"use client"

import { Pie, PieChart, Cell } from "recharts"
import type { UserHolding } from "@/lib/types"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"

const chartConfig = {
  value: {
    label: "Tokens",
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
  }
} satisfies Record<string, any>;

type PortfolioPieChartProps = {
    holdings: UserHolding[]
}

export function PortfolioPieChart({ holdings }: PortfolioPieChartProps) {
    const chartData = holdings.map(holding => ({
        name: holding.farmName,
        value: holding.tokens,
        fill: chartConfig[holding.farmName]?.color || "hsl(var(--chart-4))",
    }));
    
  return (
    <div className="h-64 w-full">
      <ChartContainer config={chartConfig} className="mx-auto aspect-square h-full">
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={50}
            strokeWidth={5}
            labelLine={false}
          >
            {chartData.map((entry) => (
                <Cell key={`cell-${entry.name}`} fill={entry.fill} />
            ))}
          </Pie>
           <ChartLegend
            content={<ChartLegendContent nameKey="name" />}
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{
                bottom: 0,
                fontSize: '12px',
            }}
          />
        </PieChart>
      </ChartContainer>
    </div>
  )
}
