"use client"
import { useState, useTransition } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import type { Farm } from '@/lib/types';
import { AddEditFarmDialog } from './add-edit-farm-dialog';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { addFarm, updateFarm, deleteFarm } from '@/services/farmService';

type FarmManagementProps = {
    initialFarms: Farm[];
};

export function FarmManagement({ initialFarms }: FarmManagementProps) {
    const [farms, setFarms] = useState<Farm[]>(initialFarms);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [selectedFarm, setSelectedFarm] = useState<Farm | undefined>(undefined);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const handleAddClick = () => {
        setSelectedFarm(undefined);
        setIsDialogOpen(true);
    };

    const handleEditClick = (farm: Farm) => {
        setSelectedFarm(farm);
        setIsDialogOpen(true);
    };

    const handleDelete = (farmId: string) => {
        startTransition(async () => {
            await deleteFarm(farmId);
            setFarms(farms.filter(f => f.id !== farmId));
            toast({
                title: "Farm Deleted",
                description: "The farm has been removed.",
            });
        });
    };

    const handleSave = (farmData: Omit<Farm, 'id'> | Farm) => {
        startTransition(async () => {
            if ('id' in farmData) {
                // Edit
                await updateFarm(farmData);
                setFarms(farms.map(f => (f.id === farmData.id ? farmData : f)));
                toast({
                    title: "Farm Updated",
                    description: `${farmData.name} has been successfully updated.`,
                });
            } else {
                // Add
                const newFarm = await addFarm(farmData);
                setFarms([newFarm, ...farms]);
                toast({
                    title: "Farm Added",
                    description: `${newFarm.name} has been successfully added.`,
                });
            }
            setIsDialogOpen(false);
        });
    };

    return (
        <>
            <Card className="rounded-2xl shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="font-headline text-2xl font-bold">All Farms</CardTitle>
                    <Button onClick={handleAddClick} disabled={isPending}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Farm
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead className="text-right">Capacity (MW)</TableHead>
                                <TableHead className="text-right">Total Tokens</TableHead>
                                <TableHead className="text-center">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {farms.map((farm) => (
                                <TableRow key={farm.id}>
                                    <TableCell className="font-medium">{farm.name}</TableCell>
                                    <TableCell>{farm.location}</TableCell>
                                    <TableCell className="text-right">{farm.capacityMw}</TableCell>
                                    <TableCell className="text-right">{farm.totalTokens.toLocaleString()}</TableCell>
                                    <TableCell className="text-center">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0" disabled={isPending}>
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => handleEditClick(farm)}>Edit</DropdownMenuItem>
                                                <DropdownMenuItem>Upload Output</DropdownMenuItem>
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">Delete</DropdownMenuItem>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                This action cannot be undone. This will permanently delete the farm.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                            <AlertDialogAction onClick={() => handleDelete(farm.id)}>Delete</AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            <AddEditFarmDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                onSave={handleSave}
                farm={selectedFarm}
            />
        </>
    );
}
