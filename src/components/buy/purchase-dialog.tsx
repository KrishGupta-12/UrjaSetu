"use client"

import { useState } from 'react';
import type { Farm } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CreditCard } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

type PurchaseDialogProps = {
  farm: Farm;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

// A mock MetaMask SVG icon
const MetaMaskIcon = () => (
  <svg width="24" height="24" viewBox="0 0 1024 1024" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
    <path d="M511.233 111.411L88.948 357.513L255.43 487.896L511.233 349.57L767.037 487.896L933.518 357.513L511.233 111.411Z" fill="#E2761B"/>
    <path d="M511.233 111.411L88.948 357.513L255.43 487.896L511.233 349.57L767.037 487.896L933.518 357.513L511.233 111.411Z" opacity="0.9" style={{mixBlendMode: "multiply"}}/>
    <path d="M933.518 357.513L767.037 487.896V708.238L933.518 574.96V357.513Z" fill="#E4761B"/>
    <path d="M88.948 357.513L255.43 487.896V708.238L88.948 574.96V357.513Z" fill="#E4761B"/>
    <path d="M511.233 349.57L767.037 487.896V708.238L627.876 805.589L511.233 700.322V349.57Z" fill="#D7C1B3"/>
    <path d="M255.43 487.896L511.233 349.57V700.322L394.59 805.589L255.43 708.238V487.896Z" fill="#D7C1B3"/>
    <path d="M767.037 259.601L627.876 349.57L511.233 268.49L394.59 349.57L255.43 259.601L511.233 88.948L767.037 259.601Z" fill="#233447"/>
    <path d="M767.037 259.601L627.876 349.57L511.233 268.49L394.59 349.57L255.43 259.601L511.233 88.948L767.037 259.601Z" opacity="0.9" style={{mixBlendMode: "overlay"}}/>
    <path d="M511.233 700.322L627.876 805.589L511.233 934.052L394.59 805.589L511.233 700.322Z" fill="#161616"/>
  </svg>
);

export function PurchaseDialog({ farm, open, onOpenChange }: PurchaseDialogProps) {
  const [tokenAmount, setTokenAmount] = useState(1);
  const totalCost = tokenAmount * farm.pricePerToken;

  const handlePurchase = (method: 'stripe' | 'metamask') => {
    console.log(`Purchasing ${tokenAmount} tokens from ${farm.name} for ₹${totalCost} via ${method}`);
    // Here you would trigger the actual payment flow
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Buy Tokens for {farm.name}</DialogTitle>
          <DialogDescription>
            Select the number of tokens you wish to purchase. Each token costs ₹{farm.pricePerToken.toLocaleString()}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="tokens" className="text-right">
              Tokens
            </Label>
            <Input
              id="tokens"
              type="number"
              value={tokenAmount}
              onChange={(e) => setTokenAmount(Math.max(1, parseInt(e.target.value) || 1))}
              className="col-span-3"
              min="1"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right col-span-1">Total</Label>
            <div className="col-span-3 font-bold text-lg">
              ₹{totalCost.toLocaleString()}
            </div>
          </div>
        </div>

        <Tabs defaultValue="stripe" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="stripe"><CreditCard className="w-4 h-4 mr-2" />Stripe (Card)</TabsTrigger>
                <TabsTrigger value="metamask"><MetaMaskIcon />MetaMask</TabsTrigger>
            </TabsList>
            <TabsContent value="stripe">
                <Card className="border-none shadow-none">
                    <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground mb-4">You will be redirected to Stripe to complete your purchase securely.</p>
                        <Button className="w-full" onClick={() => handlePurchase('stripe')}>Pay with Stripe</Button>
                    </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="metamask">
                <Card className="border-none shadow-none">
                    <CardContent className="pt-6">
                        <p className="text-sm text-muted-foreground mb-4">Connect your MetaMask wallet to complete the transaction with cryptocurrency.</p>
                        <Button className="w-full" onClick={() => handlePurchase('metamask')}>Connect & Pay with MetaMask</Button>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
