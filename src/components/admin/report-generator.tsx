"use client"

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { allFarms } from '@/lib/mock-data';
import { generateFarmSummaryReport } from '@/ai/flows/generate-farm-summary-report';
import { Skeleton } from '../ui/skeleton';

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
    const [selectedFarm, setSelectedFarm] = useState<string>('');

    const handleGenerate = async () => {
        if (!selectedFarm) return;
        
        setIsLoading(true);
        setReport('');
        
        const farm = allFarms.find(f => f.id === selectedFarm);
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
                        <Select onValueChange={setSelectedFarm} value={selectedFarm}>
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
                    <div>
                        <Label>Monthly Output Data (CSV)</Label>
                        <Textarea readOnly value={mockMonthlyDataCsv} className="font-code" rows={7} />
                        <p className="text-xs text-muted-foreground mt-1">This data is for demonstration purposes.</p>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleGenerate} disabled={isLoading || !selectedFarm}>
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
