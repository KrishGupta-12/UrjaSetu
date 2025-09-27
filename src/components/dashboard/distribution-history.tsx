import type { Distribution } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type DistributionHistoryProps = {
  history: Distribution[];
};

export function DistributionHistory({ history }: DistributionHistoryProps) {
  return (
    <section className="mt-12">
       <Card className="rounded-2xl shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl font-bold">Distribution History</CardTitle>
        </CardHeader>
        <CardContent>
            {history.length > 0 ? (
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Month</TableHead>
                        <TableHead>Farm</TableHead>
                        <TableHead className="text-right">kWh Distributed</TableHead>
                        <TableHead className="text-right">Credit (₹)</TableHead>
                        <TableHead className="text-center">Status</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {history.map((item) => (
                        <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.month}</TableCell>
                        <TableCell>{item.farmName}</TableCell>
                        <TableCell className="text-right">{item.kwhDistributed.toFixed(2)}</TableCell>
                        <TableCell className="text-right font-semibold">₹{item.creditInr.toFixed(2)}</TableCell>
                        <TableCell className="text-center">
                            <Badge variant={item.status === 'Completed' ? 'secondary' : 'destructive'}>
                            {item.status}
                            </Badge>
                        </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            ) : (
                <p className="text-muted-foreground text-center">You have no distribution history yet.</p>
            )}
        </CardContent>
       </Card>
    </section>
  );
}
