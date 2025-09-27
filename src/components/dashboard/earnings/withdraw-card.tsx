"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function WithdrawCard() {
    return (
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">Withdraw Earnings</CardTitle>
                <CardDescription>
                    Minimum withdrawal is ₹5,000. Processed within 2-3 business days.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                    <Input className="pl-6 font-bold text-lg h-12" defaultValue="38245.50" />
                    <p className="text-xs text-muted-foreground mt-1">Available to withdraw</p>
                </div>
            </CardContent>
            <CardFooter className="grid grid-cols-2 gap-2">
                <Button variant="secondary">Withdraw ₹10,000</Button>
                <Button>Withdraw All</Button>
            </CardFooter>
        </Card>
    )
}
