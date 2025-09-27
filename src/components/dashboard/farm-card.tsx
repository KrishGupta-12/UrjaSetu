import Image from 'next/image';
import type { UserHolding, Farm } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { placeholderImages as PlaceHolderImages } from '@/lib/placeholder-images.json';
import { MapPin } from 'lucide-react';
import { getFarmById } from '@/services/farmService';

type FarmCardProps = {
  holding: UserHolding;
  farm: Farm;
};

export function FarmCard({ holding, farm }: FarmCardProps) {
  const ownershipPercentage = (holding.tokens / farm.totalTokens) * 100;
  const farmImage = PlaceHolderImages.find(p => p.id === holding.imageUrlId);

  return (
    <Card className="rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden">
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
      <CardContent className="p-4">
        <CardTitle className="font-headline text-xl">{holding.farmName}</CardTitle>
        <CardDescription className="flex items-center gap-1 text-sm mt-1">
          <MapPin className="w-3 h-3"/>
          {holding.farmLocation}
        </CardDescription>
        <div className="mt-4">
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-sm font-medium">Your Tokens:</span>
            <span className="font-bold text-lg">{holding.tokens}</span>
          </div>
          <div className="flex justify-between items-baseline">
             <span className="text-sm font-medium">Ownership:</span>
            <span className="font-bold text-lg">{ownershipPercentage.toFixed(4)}%</span>
          </div>
          <Progress value={ownershipPercentage} className="w-full h-2 mt-2" />
        </div>
      </CardContent>
    </Card>
  );
}
