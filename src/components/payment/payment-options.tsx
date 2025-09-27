"use client"

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { CreditCard, Landmark } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const UpiIcon = ({src, alt}: {src: string, alt: string}) => (
    <Image src={src} alt={alt} width={64} height={24} className="h-6 object-contain" unoptimized />
);

export function PaymentOptions() {
    const [selectedOption, setSelectedOption] = useState('gpay');
    const { toast } = useToast();
    const router = useRouter();

    const handlePayment = () => {
        // In a real app, you would handle payment processing here.
        toast({
            title: "Payment Successful!",
            description: "Your tokens have been added to your portfolio.",
        });

        setTimeout(() => {
            router.push('/dashboard');
        }, 2000);
    }

    return (
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">Choose Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
                <RadioGroup value={selectedOption} onValueChange={setSelectedOption} className="space-y-4">
                    <Label className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent/50">
                        <RadioGroupItem value="gpay" id="gpay" />
                        <UpiIcon src="https://www.vectorlogo.zone/logos/googlepay/googlepay-ar21.svg" alt="Google Pay" />
                        <span className="flex-grow font-medium">Google Pay</span>
                    </Label>
                    <Label className="flex items-center gap-4 rounded-lg border p-4 cursor-pointer hover:bg-muted/50 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-accent/50">
                        <RadioGroupItem value="paytm" id="paytm" />
                        <UpiIcon src="https://www.vectorlogo.zone/logos/paytm/paytm-ar21.svg" alt="Paytm" />
                        <span className="flex-grow font-medium">Paytm</span>
                    </Label>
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
                 <Button className="w-full" size="lg" onClick={handlePayment}>Pay Now</Button>
            </CardFooter>
        </Card>
    )
}
