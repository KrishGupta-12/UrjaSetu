"use client"

import Image from 'next/image';
import type { Farm } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages as PlaceHolderImages } from '@/lib/placeholder-images.json';
import { MapPin, Zap, Coins, Package, Percent, Leaf, TrendingUp } from 'lucide-react';
import { Button } from '../ui/button';
import { PurchaseDialog } from './purchase-dialog';
import { useState } from 'react';
import { Progress } from '../ui/progress';
import Link from 'next/link';

type BuyFarmCardProps = {
  farm: Farm;
};

export function BuyFarmCard({ farm }: BuyFarmCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const farmImage = PlaceHolderImages.find(p => p.id === farm.imageUrlId);
  const tokensPercentage = (farm.availableTokens / farm.totalTokens) * 100;

  // Mock data for new fields
  const mockYield = (farm.capacityMw / 250).toFixed(1); 
  const mockCarbonSaved = (farm.capacityMw * 1.5).toFixed(0);
  const priceChange = ((farm.pricePerToken - 5000) / 5000) * 100;

  return (
    <>
      <Card className="rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden flex flex-col">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            {farmImage ? (
              <Image
                  src={farmImage.imageUrl}
                  alt={farmImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={farmImage.imageHint}
                />
            ) : (
              <div className="w-full h-full bg-muted" />
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-headline text-xl">{farm.name}</CardTitle>
          <CardDescription className="flex items-center gap-1 text-sm mt-1">
            <MapPin className="w-3 h-3"/>
            {farm.location}
          </CardDescription>
          
          <div className="flex justify-between items-center my-4">
            <div className="text-2xl font-bold">₹{farm.pricePerToken.toLocaleString()}</div>
            <div className={`flex items-center text-sm font-semibold ${priceChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              <TrendingUp className="w-4 h-4 mr-1"/>
              {priceChange.toFixed(1)}%
            </div>
          </div>
          
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between items-center"><span className="flex items-center gap-2"><Zap className="w-4 h-4"/>Capacity</span> <span className="font-semibold text-foreground">{farm.capacityMw} MW</span></div>
            <div className="flex justify-between items-center"><span className="flex items-center gap-2"><Coins className="w-4 h-4"/>Technology</span> <span className="font-semibold text-foreground">Monocrystalline</span></div>
            <div className="flex justify-between items-center"><span className="flex items-center gap-2"><Percent className="w-4 h-4"/>Yield Rate</span> <span className="font-semibold text-foreground">{mockYield}%</span></div>
            <div className="flex justify-between items-center"><span className="flex items-center gap-2"><Leaf className="w-4 h-4"/>Carbon Saved</span> <span className="font-semibold text-foreground">{mockCarbonSaved} tons/year</span></div>
          </div>
            
          <div className="mt-4">
             <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Tokens Available</span>
                <span>{farm.availableTokens.toLocaleString()} / {farm.totalTokens.toLocaleString()}</span>
             </div>
             <Progress value={tokensPercentage} className="h-2"/>
          </div>

        </CardContent>
        <CardFooter className="p-4 grid grid-cols-2 gap-2">
          <Button variant="outline" className="w-full" asChild>
            <Link href={`/dashboard/user/buy/${farm.id}`}>View Details</Link>
          </Button>
          <Button className="w-full" onClick={() => setDialogOpen(true)}>Buy Tokens</Button>
        </CardFooter>
      </Card>
      <PurchaseDialog farm={farm} open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}
