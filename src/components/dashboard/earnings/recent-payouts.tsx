import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const payouts = [
    { date: "Jan 15, 2024", farm: "Rajasthan Solar Park", type: "Energy Production", energy: "125.5 kWh", amount: "+₹15,678", status: "Completed" },
    { date: "Jan 08, 2024", farm: "Gujarat Solar One", type: "Energy Production", energy: "89.2 kWh", amount: "+₹8,945", status: "Completed" },
    { date: "Jan 01, 2024", farm: "Karnataka PV Project", type: "Monthly Bonus", energy: "78.3 kWh", amount: "+₹6,732", status: "Completed" },
    { date: "Dec 25, 2023", farm: "Rajasthan Solar Park", type: "Energy Production", energy: "115.8 kWh", amount: "+₹14,323", status: "Completed" },
]

export function RecentPayouts() {
  return (
    <Card className="rounded-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Recent Payouts</CardTitle>
        <CardDescription>
          Your latest energy production rewards and bonuses.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Farm</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Energy</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payouts.map((payout, index) => (
              <TableRow key={index}>
                <TableCell>{payout.date}</TableCell>
                <TableCell className="font-medium">{payout.farm}</TableCell>
                <TableCell>
                    <Badge variant={payout.type === "Monthly Bonus" ? "secondary" : "outline"}>
                        {payout.type}
                    </Badge>
                </TableCell>
                <TableCell>{payout.energy}</TableCell>
                <TableCell className="text-right font-semibold text-green-500">{payout.amount}</TableCell>
                <TableCell className="text-center">
                    <Badge>{payout.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
