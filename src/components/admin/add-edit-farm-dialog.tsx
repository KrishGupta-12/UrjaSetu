"use client"

import { useEffect } from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import type { Farm } from "@/lib/types";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type AddEditFarmDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (farm: Omit<Farm, 'id'> | Farm) => void;
  farm?: Farm;
};

const formSchema = z.object({
    imageUrlId: z.string().optional(),
    name: z.string().min(1, "Farm name is required."),
    location: z.string().min(1, "Location is required."),
    capacityMw: z.coerce.number().min(0, "Capacity must be a positive number."),
    totalTokens: z.coerce.number().min(1, "Total tokens must be at least 1."),
    availableTokens: z.coerce.number().min(0, "Available tokens cannot be negative."),
    pricePerToken: z.coerce.number().min(0, "Price must be a positive number."),
}).refine(data => data.availableTokens <= data.totalTokens, {
    message: "Available tokens cannot exceed total tokens.",
    path: ["availableTokens"],
});

export function AddEditFarmDialog({ open, onOpenChange, onSave, farm }: AddEditFarmDialogProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: farm || {
      name: '',
      location: '',
      capacityMw: 0,
      totalTokens: 10000,
      availableTokens: 10000,
      pricePerToken: 5000,
      imageUrlId: `farm-${Math.random().toString(36).substring(7)}`
    }
  });

  useEffect(() => {
    if (open) {
        form.reset(farm || {
            name: '',
            location: '',
            capacityMw: 0,
            totalTokens: 10000,
            availableTokens: 10000,
            pricePerToken: 5000,
            imageUrlId: `farm-${Math.random().toString(36).substring(7)}`
        });
    }
  }, [farm, open, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (farm) {
      onSave({ ...values, id: farm.id });
    } else {
      onSave(values);
    }
  }

  const title = farm ? "Edit Farm" : "Add New Farm";
  const description = farm ? "Update the details for this solar farm." : "Enter the details for the new solar farm.";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-headline">{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem className="md:col-span-2">
                            <FormLabel>Farm Name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Rajasthan Solar Park" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                        <FormItem className="md:col-span-2">
                            <FormLabel>Location</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Bhadla, Rajasthan" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="capacityMw"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Capacity (MW)</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} />
                            </FormControl>
                             <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="pricePerToken"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Price per Token (₹)</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} />
                            </FormControl>
                             <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="totalTokens"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Total Tokens</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} />
                            </FormControl>
                             <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="availableTokens"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Available Tokens</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} />
                            </FormControl>
                             <FormMessage />
                        </FormItem>
                    )}
                />
                <DialogFooter className="md:col-span-2 mt-4">
                    <DialogClose asChild>
                        <Button type="button" variant="secondary">Cancel</Button>
                    </DialogClose>
                    <Button type="submit">Save Farm</Button>
                </DialogFooter>
            </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
