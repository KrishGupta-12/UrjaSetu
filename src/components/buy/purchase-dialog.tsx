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
import { useRouter } from 'next/navigation';

type PurchaseDialogProps = {
  farm: Farm;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PurchaseDialog({ farm, open, onOpenChange }: PurchaseDialogProps) {
  const [tokenAmount, setTokenAmount] = useState(1);
  const router = useRouter();
  const totalCost = tokenAmount * farm.pricePerToken;

  const handleProceedToPayment = () => {
    router.push(`/dashboard/user/payment?farmId=${farm.id}&tokens=${tokenAmount}`);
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
        <DialogFooter>
          <Button className="w-full" onClick={handleProceedToPayment}>Proceed to Payment</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
