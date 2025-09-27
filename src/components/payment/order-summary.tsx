import Image from 'next/image';
import type { Farm } from '@/lib/types';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

type OrderSummaryProps = {
    farm: Farm;
    tokens: number;
    totalCost: number;
}

export function OrderSummary({ farm, tokens, totalCost }: OrderSummaryProps) {
    const farmImage = placeholderImages.find(p => p.id === farm.imageUrlId);

    return (
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4 mb-6">
                    {farmImage && (
                        <Image 
                            src={farmImage.imageUrl}
                            alt={farmImage.description}
                            width={128}
                            height={85}
                            className="rounded-lg object-cover"
                            data-ai-hint={farmImage.imageHint}
                        />
                    )}
                    <div>
                        <h3 className="font-semibold">{farm.name}</h3>
                        <p className="text-sm text-muted-foreground">{farm.location}</p>
                    </div>
                </div>

                <Separator />

                <div className="space-y-2 py-4">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Price per token</span>
                        <span>₹{farm.pricePerToken.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Number of tokens</span>
                        <span>x {tokens}</span>
                    </div>
                </div>

                <Separator />

                 <div className="flex justify-between items-center py-4">
                    <span className="font-semibold">Subtotal</span>
                    <span className="font-semibold">₹{(tokens * farm.pricePerToken).toLocaleString()}</span>
                </div>

                <Separator />

                <div className="flex justify-between items-center pt-4 text-lg">
                    <span className="font-bold">Total Amount Due</span>
                    <span className="font-bold">₹{totalCost.toLocaleString()}</span>
                </div>
            </CardContent>
        </Card>
    )
}
