"use client"
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { BuySellDialog } from "./buy-sell-dialog";

const buyListings = [
    { farmName: "Rajasthan Solar Park", price: 5550, available: 150, seller: "User A" },
    { farmName: "Gujarat Solar One", price: 4820, available: 200, seller: "User B" },
    { farmName: "Karnataka PV Project", price: 5250, available: 75, seller: "User C" },
];

const sellListings = [
    { farmName: "Rajasthan Solar Park", price: 5450, seeking: 100, buyer: "User D" },
    { farmName: "Gujarat Solar One", price: 4780, seeking: 50, buyer: "User E" },
];

export function MarketplaceTable() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedListing, setSelectedListing] = useState<any>(null);

    const handleAction = (listing: any, type: 'buy' | 'sell') => {
        setSelectedListing({ ...listing, type });
        setDialogOpen(true);
    };

  return (
    <>
        <Card className="rounded-2xl shadow-lg">
            <Tabs defaultValue="buy">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle className="font-headline">Market Listings</CardTitle>
                            <CardDescription>Live buy and sell orders from the community.</CardDescription>
                        </div>
                        <TabsList>
                            <TabsTrigger value="buy">For Sale</TabsTrigger>
                            <TabsTrigger value="sell">Looking to Buy</TabsTrigger>
                        </TabsList>
                    </div>
                </CardHeader>
                <CardContent>
                    <TabsContent value="buy">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Farm</TableHead>
                                    <TableHead>Seller</TableHead>
                                    <TableHead className="text-right">Price (₹)</TableHead>
                                    <TableHead className="text-right">Tokens Available</TableHead>
                                    <TableHead className="text-center">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {buyListings.map((listing, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{listing.farmName}</TableCell>
                                    <TableCell>{listing.seller}</TableCell>
                                    <TableCell className="text-right">{listing.price.toLocaleString()}</TableCell>
                                    <TableCell className="text-right">{listing.available.toLocaleString()}</TableCell>
                                    <TableCell className="text-center">
                                        <Button size="sm" onClick={() => handleAction(listing, 'buy')}>Buy</Button>
                                    </TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TabsContent>
                     <TabsContent value="sell">
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Farm</TableHead>
                                    <TableHead>Buyer</TableHead>
                                    <TableHead className="text-right">Offer Price (₹)</TableHead>
                                    <TableHead className="text-right">Tokens Seeking</TableHead>
                                    <TableHead className="text-center">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {sellListings.map((listing, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{listing.farmName}</TableCell>
                                    <TableCell>{listing.buyer}</TableCell>
                                    <TableCell className="text-right">{listing.price.toLocaleString()}</TableCell>
                                    <TableCell className="text-right">{listing.seeking.toLocaleString()}</TableCell>
                                    <TableCell className="text-center">
                                        <Button size="sm" variant="secondary" onClick={() => handleAction(listing, 'sell')}>Sell</Button>
                                    </TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TabsContent>
                </CardContent>
            </Tabs>
        </Card>
        {selectedListing && (
            <BuySellDialog 
                listing={selectedListing}
                open={dialogOpen}
                onOpenChange={setDialogOpen}
            />
        )}
    </>
  );
}
