"use client"

import { useState } from 'react';
import type { Farm } from '@/lib/types';
import Image from 'next/image';
import { placeholderImages as PlaceHolderImages } from '@/lib/placeholder-images.json';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Zap, Coins, Percent, Leaf, TrendingUp, Package, Calendar, User, Info } from 'lucide-react';
import { Progress } from '../ui/progress';
import { Button } from '../ui/button';
import { PurchaseDialog } from './purchase-dialog';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../ui/chart';
import { Separator } from '../ui/separator';

const chartData = [
  { month: "Jan", output: 186 },
  { month: "Feb", output: 305 },
  { month: "Mar", output: 237 },
  { month: "Apr", output: 280 },
  { month: "May", aoutput: 209 },
  { month: "Jun", output: 214 },
];

const chartConfig = {
  output: {
    label: "Output (MWh)",
    color: "hsl(var(--chart-1))",
  },
};

export function FarmDetails({ farm }: { farm: Farm }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const farmImage = PlaceHolderImages.find(p => p.id === farm.imageUrlId);
  const tokensPercentage = (farm.availableTokens / farm.totalTokens) * 100;
  const mockYield = (farm.capacityMw / 250).toFixed(1); 
  const mockCarbonSaved = (farm.capacityMw * 1.5).toFixed(0);

  return (
    <>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="rounded-2xl shadow-lg overflow-hidden">
             {farmImage && (
              <div className="relative h-64 md:h-96 w-full">
                <Image
                    src={farmImage.imageUrl}
                    alt={farmImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={farmImage.imageHint}
                  />
              </div>
            )}
          </Card>
           
           <Card className="rounded-2xl shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Project Details & Performance</CardTitle>
            </CardHeader>
             <CardContent className="space-y-6">
                <div className="space-y-4 text-sm">
                    <div className="flex justify-between items-center"><span className="flex items-center gap-2 text-muted-foreground"><User className="w-4 h-4"/>Project Operator</span> <span className="font-semibold text-foreground">Solar Grid Inc.</span></div>
                    <div className="flex justify-between items-center"><span className="flex items-center gap-2 text-muted-foreground"><Calendar className="w-4 h-4"/>Commission Date</span> <span className="font-semibold text-foreground">Jan 2022</span></div>
                    <div className="space-y-2"><span className="flex items-center gap-2 text-muted-foreground"><Info className="w-4 h-4"/>Description</span> <p className="text-foreground/90">The {farm.name} is a state-of-the-art solar power facility located in {farm.location}. It utilizes advanced monocrystalline silicon panels to maximize energy generation and is a key contributor to the region's renewable energy goals.</p></div>
                </div>

                <Separator />

                <div>
                    <h4 className="font-semibold mb-4 text-center">Historical Performance (MWh)</h4>
                    <div className="h-80 w-full">
                        <ChartContainer config={chartConfig}>
                        <AreaChart data={chartData} accessibilityLayer margin={{ left: 12, right: 12 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <defs>
                            <linearGradient id="fillOutput" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--color-output)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="var(--color-output)" stopOpacity={0.1} />
                            </linearGradient>
                            </defs>
                            <Area dataKey="output" type="natural" fill="url(#fillOutput)" stroke="var(--color-output)" />
                        </AreaChart>
                        </ChartContainer>
                    </div>
                </div>
              </CardContent>
           </Card>
        </div>
        <div className="lg:col-span-1 space-y-8">
            <Card className="rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline">Key Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between items-center"><span className="flex items-center gap-2 text-muted-foreground"><Zap className="w-4 h-4"/>Capacity</span> <span className="font-semibold text-foreground">{farm.capacityMw} MW</span></div>
                <div className="flex justify-between items-center"><span className="flex items-center gap-2 text-muted-foreground"><Coins className="w-4 h-4"/>Technology</span> <span className="font-semibold text-foreground">Monocrystalline</span></div>
                <div className="flex justify-between items-center"><span className="flex items-center gap-2 text-muted-foreground"><Percent className="w-4 h-4"/>Est. Yield Rate</span> <span className="font-semibold text-foreground">{mockYield}% p.a.</span></div>
                <div className="flex justify-between items-center"><span className="flex items-center gap-2 text-muted-foreground"><Leaf className="w-4 h-4"/>Est. Carbon Saved</span> <span className="font-semibold text-foreground">{mockCarbonSaved} tons/year</span></div>
              </CardContent>
            </Card>
             <Card className="rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline">Token Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-3xl font-bold">₹{farm.pricePerToken.toLocaleString()}</div>
                  <div className={`flex items-center text-sm font-semibold text-green-500`}>
                    <TrendingUp className="w-4 h-4 mr-1"/>
                    +2.5%
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Tokens Available</span>
                      <span>{farm.availableTokens.toLocaleString()} / {farm.totalTokens.toLocaleString()}</span>
                  </div>
                  <Progress value={tokensPercentage} className="h-2"/>
                </div>

                <div className="mt-6 space-y-3 text-sm">
                   <div className="flex justify-between items-center"><span className="flex items-center gap-2 text-muted-foreground"><Package className="w-4 h-4"/>Total Supply</span> <span className="font-semibold text-foreground">{farm.totalTokens.toLocaleString()}</span></div>
                </div>
                
                 <Button className="w-full mt-6" onClick={() => setDialogOpen(true)}>Buy Tokens</Button>
              </CardContent>
            </Card>
        </div>
      </div>
       <PurchaseDialog farm={farm} open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}
