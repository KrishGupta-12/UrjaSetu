"use client"

import { useState } from 'react';
import type { Transaction } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarIcon, FilterX } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import type { DateRange } from 'react-day-picker';

type TransactionHistoryProps = {
    initialTransactions: Transaction[];
};

export function TransactionHistory({ initialTransactions }: TransactionHistoryProps) {
    const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [date, setDate] = useState<DateRange | undefined>();

    const handleClearFilters = () => {
        setSearchTerm('');
        setTypeFilter('all');
        setStatusFilter('all');
        setDate(undefined);
    }
    
    const filteredTransactions = transactions
        .filter(t => t.farmName.toLowerCase().includes(searchTerm.toLowerCase()))
        .filter(t => typeFilter === 'all' || t.type.toLowerCase() === typeFilter)
        .filter(t => statusFilter === 'all' || t.status.toLowerCase() === statusFilter)
        .filter(t => {
            if (!date?.from) return true;
            const transactionDate = new Date(t.date);
            if(date.to) {
                return transactionDate >= date.from && transactionDate <= date.to;
            }
            return transactionDate.toDateString() === date.from.toDateString();
        });
    
    const hasActiveFilters = searchTerm || typeFilter !== 'all' || statusFilter !== 'all' || date;

    return (
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                    <CardTitle className="font-headline text-2xl font-bold">All Transactions</CardTitle>
                    <div className="flex flex-wrap items-center gap-2">
                        <Input 
                            placeholder="Filter by farm name..." 
                            className="max-w-xs"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                         <Select value={typeFilter} onValueChange={setTypeFilter}>
                            <SelectTrigger className="w-[160px]">
                                <SelectValue placeholder="All Types" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Types</SelectItem>
                                <SelectItem value="purchase">Purchase</SelectItem>
                                <SelectItem value="sale">Sale</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-[160px]">
                                <SelectValue placeholder="All Statuses" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Statuses</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="failed">Failed</SelectItem>
                            </SelectContent>
                        </Select>
                         <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className="w-[240px] justify-start text-left font-normal"
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date?.from ? (
                                        date.to ? (
                                            <>{format(date.from, "LLL dd, y")} - {format(date.to, "LLL dd, y")}</>
                                        ) : (
                                            format(date.from, "LLL dd, y")
                                        )
                                    ) : (
                                    <span>Pick a date range</span>
                                    )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={date?.from}
                                    selected={date}
                                    onSelect={setDate}
                                    numberOfMonths={2}
                                />
                            </PopoverContent>
                        </Popover>
                        {hasActiveFilters && (
                           <Button variant="ghost" size="icon" onClick={handleClearFilters}>
                                <FilterX className="h-4 w-4" />
                                <span className="sr-only">Clear filters</span>
                           </Button>
                        )}
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Farm Name</TableHead>
                            <TableHead className="text-right">Tokens</TableHead>
                            <TableHead className="text-right">Total Amount (₹)</TableHead>
                            <TableHead className="text-center">Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredTransactions.map((tx) => (
                            <TableRow key={tx.id}>
                                <TableCell>{format(new Date(tx.date), 'dd MMM yyyy')}</TableCell>
                                <TableCell>
                                    <Badge variant={tx.type === 'Purchase' ? 'secondary' : 'outline'}>{tx.type}</Badge>
                                </TableCell>
                                <TableCell className="font-medium">{tx.farmName}</TableCell>
                                <TableCell className="text-right">{tx.tokens}</TableCell>
                                <TableCell className="text-right font-semibold">{tx.totalAmount.toLocaleString()}</TableCell>
                                <TableCell className="text-center">
                                    <Badge 
                                        variant={
                                            tx.status === 'Completed' ? 'secondary' 
                                            : tx.status === 'Failed' ? 'destructive' 
                                            : 'outline'
                                        }
                                    >
                                        {tx.status}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
