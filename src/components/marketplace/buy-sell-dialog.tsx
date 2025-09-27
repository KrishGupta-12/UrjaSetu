"use client"

import { useState } from "react";
import type { Farm } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

type BuySellDialogProps = {
  listing: { farmName: string; price: number; type: "buy" | "sell" };
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function BuySellDialog({ listing, open, onOpenChange }: BuySellDialogProps) {
  const [tokenAmount, setTokenAmount] = useState(1);
  const { toast } = useToast();
  const totalCost = tokenAmount * listing.price;
  const actionText = listing.type === "buy" ? "Buy" : "Sell";

  const handleTransaction = () => {
    toast({
        title: "Transaction Successful (Mock)",
        description: `You have successfully ${listing.type === 'buy' ? 'bought' : 'sold'} ${tokenAmount} tokens for ${listing.farmName}.`,
    })
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{actionText} Tokens for {listing.farmName}</DialogTitle>
          <DialogDescription>
            Select the number of tokens to {listing.type}. The current market price is ₹{listing.price.toLocaleString()}.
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
          <Button className="w-full" onClick={handleTransaction}>
            Confirm {actionText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
