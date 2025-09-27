"use client"

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MoreHorizontal, ShieldX } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import type { User, UserHolding } from '@/lib/types';
import { getAllUsers, getUserHoldings } from "@/services/userService";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "../ui/badge";

type EnrichedUser = User & {
    totalTokens: number;
}

export function UserManagement() {
    const [users, setUsers] = useState<EnrichedUser[]>([]);
    const { toast } = useToast();

    useEffect(() => {
        async function loadUsers() {
            const allUsers = await getAllUsers();
            const enrichedUsers = await Promise.all(
                allUsers.map(async (user) => {
                    // In a real app, this would be a more efficient query.
                    const holdings = await getUserHoldings(user.uid); 
                    const totalTokens = holdings.reduce((sum, h) => sum + h.tokens, 0);
                    return { ...user, totalTokens };
                })
            );
            setUsers(enrichedUsers);
        }
        loadUsers();
    }, []);

    const handleBlockUser = (userId: string) => {
        toast({
            title: "User Blocked",
            description: `User ${userId} has been blocked. (This is a mock action)`,
            variant: "destructive"
        })
    }

    return (
        <Card className="rounded-2xl shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline text-2xl font-bold">All Users</CardTitle>
                <CardDescription>View all registered users, their roles, and total token holdings.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>User</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead className="text-right">Total Tokens</TableHead>
                            <TableHead className="text-center">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.uid}>
                                <TableCell className="font-medium">{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <Badge variant={user.role === 'admin' ? 'secondary' : 'outline'}>{user.role}</Badge>
                                </TableCell>
                                <TableCell className="text-right">{user.totalTokens.toLocaleString()}</TableCell>
                                <TableCell className="text-center">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <span className="sr-only">Open menu</span>
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => handleBlockUser(user.uid)}>
                                                <ShieldX className="mr-2 h-4 w-4" />
                                                Block User
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
