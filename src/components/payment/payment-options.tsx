"use client"

import { useState, useTransition } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { CreditCard, Landmark } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { purchaseTokens } from '@/services/farmService';

type PaymentOptionsProps = {
    userId: string;
    farmId: string;
    tokens: number;
}

export function PaymentOptions({ userId, farmId, tokens }: PaymentOptionsProps) {
    const [selectedOption, setSelectedOption] = useState('card');
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();
    const router = useRouter();

    const handlePayment = () => {
        startTransition(async () => {
            try {
                await purchaseTokens(userId, farmId, tokens);
                toast({
                    title: "Payment Successful!",
                    description: "Your tokens have been added to your portfolio.",
                });

                router.push('/dashboard/user');

            } catch (error: any) {
                console.error(error);
                toast({
                    title: "Payment Failed",
                    description: error.message || "An unexpected error occurred.",
                    variant: "destructive",
                });
            }
        });
    }

    return (
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">Choose Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
                <RadioGroup value={selectedOption} onValueChange={setSelectedOption} className="space-y-4">
                     <Label className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent/50">
                        <RadioGroupItem value="card" id="card" />
                        <CreditCard className="w-6 h-6 text-muted-foreground" />
                        <span className="flex-grow font-medium">Credit / Debit Card</span>
                    </Label>
                    <Label className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent/50">
                        <RadioGroupItem value="netbanking" id="netbanking" />
                        <Landmark className="w-6 h-6 text-muted-foreground" />
                        <span className="flex-grow font-medium">Net Banking</span>
                    </Label>
                </RadioGroup>
            </CardContent>
            <CardFooter>
                 <Button className="w-full" size="lg" onClick={handlePayment} disabled={isPending}>
                    {isPending ? 'Processing...' : 'Pay Now'}
                 </Button>
            </CardFooter>
        </Card>
    )
}
