"use client"

import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { AlertCircle } from "lucide-react";
import { getAllFarms } from "@/services/farmService";
import type { Farm } from "@/lib/types";

const chartConfig = {
  output: {
    label: "Output (kWh)",
    color: "hsl(var(--chart-1))",
  },
};

export function RealTimeMonitoring() {
    const [farms, setFarms] = useState<Farm[]>([]);
    const [monitoringData, setMonitoringData] = useState<any[]>([]);
    const [lowOutputAlert, setLowOutputAlert] = useState<string | null>(null);

    useEffect(() => {
        const fetchFarms = async () => {
            const allFarms = await getAllFarms();
            setFarms(allFarms);
        };
        fetchFarms();
    }, []);

    useEffect(() => {
        if(farms.length === 0) return;

        const interval = setInterval(() => {
            const newData = farms.map(farm => {
                const randomFactor = 0.8 + Math.random() * 0.4; // between 0.8 and 1.2
                const output = (farm.capacityMw * 1000 * 0.2) * randomFactor; // Simplified output calc
                return {
                    name: farm.name.split(' ')[0], // Shorten name for chart
                    output: Math.round(output),
                    threshold: farm.capacityMw * 1000 * 0.15, // 15% of capacity as a low-output threshold
                }
            });

            const lowOutputFarm = newData.find(d => d.output < d.threshold);
            if (lowOutputFarm) {
                setLowOutputAlert(lowOutputFarm.name);
            } else {
                setLowOutputAlert(null);
            }

            setMonitoringData(newData);
        }, 5000); // Update every 5 seconds

        return () => clearInterval(interval);
    }, [farms]);

    if (farms.length === 0) {
        return <p>Loading farm data...</p>
    }

    return (
        <div className="space-y-4">
             {lowOutputAlert && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Low Output Alert!</AlertTitle>
                    <AlertDescription>
                        {lowOutputAlert} farm is reporting significantly lower output than expected.
                    </AlertDescription>
                </Alert>
             )}
            <div className="h-80 w-full">
                <ChartContainer config={chartConfig}>
                <BarChart data={monitoringData} accessibilityLayer>
                    <CartesianGrid vertical={false} />
                    <XAxis
                    dataKey="name"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    />
                    <YAxis 
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                    />
                    <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                    />
                    <Bar dataKey="output" fill="var(--color-output)" radius={8} />
                </BarChart>
                </ChartContainer>
            </div>
        </div>
    );
}
