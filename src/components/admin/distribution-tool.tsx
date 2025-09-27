"use client"

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import type { Farm } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { getAllFarms } from '@/services/farmService';

type DistributionPreview = {
    userId: string;
    tokens: number;
    share: string;
    kwh: number;
    credit: number;
};

export function DistributionTool() {
    const [farms, setFarms] = useState<Farm[]>([]);
    const [selectedFarmId, setSelectedFarmId] = useState<string>('');
    const [totalKwh, setTotalKwh] = useState<string>('');
    const [creditRate, setCreditRate] = useState<string>('4.00');
    const [preview, setPreview] = useState<DistributionPreview[]>([]);
    const [isPreview, setIsPreview] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        async function fetchFarms() {
            const allFarms = await getAllFarms();
            setFarms(allFarms);
        }
        fetchFarms();
    }, []);

    const handleDryRun = () => {
        const farm = farms.find(f => f.id === selectedFarmId);
        const kwh = parseFloat(totalKwh);
        const rate = parseFloat(creditRate);

        if (!farm || !kwh || !rate) {
            toast({
                title: "Invalid Input",
                description: "Please select a farm and enter valid numbers for kWh and credit rate.",
                variant: "destructive",
            });
            return;
        }

        // In a real app, you would fetch users and their holdings for this specific farm
        // This is a simplified placeholder
        const fakeHolders = [
            { userId: 'user1', tokens: 100 },
            { userId: 'user2', tokens: 250 },
        ];

        const totalFarmTokensHeldByUser = fakeHolders.reduce((sum, user) => sum + user.tokens, 0);

        if (totalFarmTokensHeldByUser === 0) {
            toast({
                title: "No Token Holders",
                description: "There are no users holding tokens for this farm in this demo.",
                variant: "destructive",
            });
            return;
        }
        
        const distributionPreview = fakeHolders.map(user => {
            const share = user.tokens / farm.totalTokens;
            const userKwh = kwh * share;
            const userCredit = userKwh * rate;
            return {
                userId: user.userId,
                tokens: user.tokens,
                share: (share * 100).toFixed(2) + '%',
                kwh: userKwh,
                credit: userCredit
            };
        });

        setPreview(distributionPreview);
        setIsPreview(true);
        toast({
            title: "Dry Run Successful",
            description: "Distribution preview has been generated.",
        });
    };

    const handleExecute = () => {
        // In a real app, this would trigger a backend process
        console.log("Executing distribution...");
        toast({
            title: "Distribution Executed",
            description: "Credits have been distributed to token holders.",
        });
        setIsPreview(false);
        setPreview([]);
    };

    return (
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">Trigger Monthly Distribution</CardTitle>
                <CardDescription>Select a farm and input the total energy output to calculate and execute distribution.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="farm">Farm</Label>
                    <Select value={selectedFarmId} onValueChange={setSelectedFarmId}>
                        <SelectTrigger id="farm">
                            <SelectValue placeholder="Select a farm" />
                        </SelectTrigger>
                        <SelectContent>
                            {farms.map(farm => (
                                <SelectItem key={farm.id} value={farm.id}>{farm.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="kwh">Total kWh Generated</Label>
                    <Input id="kwh" type="number" placeholder="e.g., 200000" value={totalKwh} onChange={e => setTotalKwh(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="credit-rate">Credit Rate (₹ per kWh)</Label>
                    <Input id="credit-rate" type="number" placeholder="e.g., 4.00" value={creditRate} onChange={e => setCreditRate(e.target.value)} />
                </div>
            </CardContent>
            <CardFooter className="gap-4">
                <Button onClick={handleDryRun}>Dry Run</Button>
                <Button variant="destructive" onClick={handleExecute} disabled={!isPreview}>Execute Distribution</Button>
            </CardFooter>

            {isPreview && (
                <div className="p-6 border-t">
                    <h3 className="font-headline text-lg font-bold mb-4">Distribution Preview</h3>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User ID</TableHead>
                                <TableHead>Tokens</TableHead>
                                <TableHead>Share (%)</TableHead>
                                <TableHead className="text-right">Est. kWh</TableHead>
                                <TableHead className="text-right">Est. Credit (₹)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {preview.map(row => (
                                <TableRow key={row.userId}>
                                    <TableCell>{row.userId}</TableCell>
                                    <TableCell>{row.tokens}</TableCell>
                                    <TableCell>{row.share}</TableCell>
                                    <TableCell className="text-right">{row.kwh.toFixed(2)}</TableCell>
                                    <TableCell className="text-right">{row.credit.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </Card>
    );
}
