"use client"

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { generateFarmSummaryReport } from '@/ai/flows/generate-farm-summary-report';
import { Skeleton } from '../ui/skeleton';
import { getAllFarms } from '@/services/farmService';
import type { Farm } from '@/lib/types';

const mockMonthlyDataCsv = `Month,kWh Output
Jan,250000
Feb,280000
Mar,320000
Apr,350000
May,380000
Jun,360000`;


export function ReportGenerator() {
    const [isLoading, setIsLoading] = useState(false);
    const [report, setReport] = useState('');
    const [farms, setFarms] = useState<Farm[]>([]);
    const [selectedFarmId, setSelectedFarmId] = useState<string>('');

    useEffect(() => {
        async function fetchFarms() {
            const allFarms = await getAllFarms();
            setFarms(allFarms);
        }
        fetchFarms();
    }, []);

    const handleGenerate = async () => {
        if (!selectedFarmId) return;
        
        setIsLoading(true);
        setReport('');
        
        const farm = farms.find(f => f.id === selectedFarmId);
        if (!farm) {
            setIsLoading(false);
            return;
        }

        try {
            const result = await generateFarmSummaryReport({ 
                farmName: farm.name,
                monthlyOutputsCsv: mockMonthlyDataCsv
            });
            setReport(result.report);
        } catch (error) {
            console.error("Error generating report:", error);
            setReport("Failed to generate report. Please check the console for errors.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="grid md:grid-cols-2 gap-8">
            <Card className="rounded-2xl shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline">Generate Report</CardTitle>
                    <CardDescription>Select a farm to generate an AI-powered summary report based on its recent performance data.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="farm">Farm</Label>
                        <Select onValueChange={setSelectedFarmId} value={selectedFarmId}>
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
                    <div>
                        <Label>Monthly Output Data (CSV)</Label>
                        <Textarea readOnly value={mockMonthlyDataCsv} className="font-code" rows={7} />
                        <p className="text-xs text-muted-foreground mt-1">This data is for demonstration purposes.</p>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleGenerate} disabled={isLoading || !selectedFarmId}>
                        {isLoading ? 'Generating...' : 'Generate Report'}
                    </Button>
                </CardFooter>
            </Card>

             <Card className="rounded-2xl shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline">Generated Report</CardTitle>
                </CardHeader>
                <CardContent className="min-h-[300px]">
                    {isLoading && (
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-[80%]" />
                            <Skeleton className="h-4 w-full mt-4" />
                            <Skeleton className="h-4 w-[90%]" />
                        </div>
                    )}
                    {report && (
                         <div className="prose prose-sm max-w-none text-foreground dark:prose-invert">
                            <p className="whitespace-pre-wrap">{report}</p>
                         </div>
                    )}
                    {!isLoading && !report && (
                        <div className="flex items-center justify-center h-full">
                            <p className="text-muted-foreground">Your report will appear here.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
