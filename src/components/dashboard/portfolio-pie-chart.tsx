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

    if (chartData.length === 0) {
      return (
        <div className="flex h-96 w-full items-center justify-center">
          <p className="text-muted-foreground">No data to display.</p>
        </div>
      );
    }
    
  return (
    <div className="h-96 w-full">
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
            innerRadius={60}
            strokeWidth={5}
            labelLine={false}
            label={({
              cx,
              cy,
              midAngle,
              innerRadius,
              outerRadius,
              percent,
            }) => {
              const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
              const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
              const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));

              return (
                <text
                  x={x}
                  y={y}
                  fill="white"
                  textAnchor={x > cx ? 'start' : 'end'}
                  dominantBaseline="central"
                  className="text-xs font-bold"
                >
                  {`${(percent * 100).toFixed(0)}%`}
                </text>
              );
            }}
          >
            {chartData.map((entry) => (
                <Cell key={`cell-${entry.name}`} fill={entry.fill} stroke={entry.fill} />
            ))}
          </Pie>
           <ChartLegend
            content={<ChartLegendContent nameKey="name" />}
            verticalAlign="bottom"
            align="center"
            wrapperStyle={{
                fontSize: '12px',
            }}
          />
        </PieChart>
      </ChartContainer>
    </div>
  )
}
