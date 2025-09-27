"use client"

import Image from 'next/image';
import type { Farm } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages as PlaceHolderImages } from '@/lib/placeholder-images.json';
import { MapPin, Zap, Coins, Package } from 'lucide-react';
import { Button } from '../ui/button';
import { PurchaseDialog } from './purchase-dialog';
import { useState } from 'react';

type BuyFarmCardProps = {
  farm: Farm;
};

export function BuyFarmCard({ farm }: BuyFarmCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const farmImage = PlaceHolderImages.find(p => p.id === farm.imageUrlId);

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
          
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between items-center"><span className="text-muted-foreground flex items-center gap-2"><Zap className="w-4 h-4"/>Capacity</span> <span className="font-semibold">{farm.capacityMw} MW</span></div>
            <div className="flex justify-between items-center"><span className="text-muted-foreground flex items-center gap-2"><Package className="w-4 h-4"/>Tokens Available</span> <span className="font-semibold">{farm.availableTokens.toLocaleString()}</span></div>
            <div className="flex justify-between items-center"><span className="text-muted-foreground flex items-center gap-2"><Coins className="w-4 h-4"/>Price / Token</span> <span className="font-semibold">₹{farm.pricePerToken.toLocaleString()}</span></div>
          </div>
        </CardContent>
        <CardFooter className="p-4">
          <Button className="w-full" onClick={() => setDialogOpen(true)}>Buy Tokens</Button>
        </CardFooter>
      </Card>
      <PurchaseDialog farm={farm} open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}
