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
}

type PortfolioPieChartProps = {
    holdings: UserHolding[]
}

export function PortfolioPieChart({ holdings }: PortfolioPieChartProps) {
    const chartData = holdings.map(holding => ({
        name: holding.farmName,
        value: holding.tokens,
        fill: `var(--color-${holding.farmName.replace(/ /g, '-')})`,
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
            {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
           <ChartLegend
            content={<ChartLegendContent nameKey="name" className="flex-col gap-2" />}
            verticalAlign="bottom"
            align="left"
            className="!p-0 [&>div]:!gap-2 [&>div]:!flex-col"
          />
        </PieChart>
      </ChartContainer>
    </div>
  )
}
