"use client"

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { allFarms } from '@/lib/mock-data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

// Mock data for preview
const previewData = [
    { userId: 'USR001', tokens: 150, share: '1.50%', kwh: 30, credit: 120 },
    { userId: 'USR002', tokens: 50, share: '0.50%', kwh: 10, credit: 40 },
    { userId: 'USR003', tokens: 200, share: '2.00%', kwh: 40, credit: 160 },
];

export function DistributionTool() {
    const [isPreview, setIsPreview] = useState(false);

    const handleDryRun = () => {
        setIsPreview(true);
    };

    const handleExecute = () => {
        console.log("Executing distribution...");
        setIsPreview(false);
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
                    <Select>
                        <SelectTrigger id="farm">
                            <SelectValue placeholder="Select a farm" />
                        </SelectTrigger>
                        <SelectContent>
                            {allFarms.map(farm => (
                                <SelectItem key={farm.id} value={farm.id}>{farm.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="kwh">Total kWh Generated</Label>
                    <Input id="kwh" type="number" placeholder="e.g., 200000" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="credit-rate">Credit Rate (₹ per kWh)</Label>
                    <Input id="credit-rate" type="number" placeholder="e.g., 4.00" defaultValue="4.00"/>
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
                            {previewData.map(row => (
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
