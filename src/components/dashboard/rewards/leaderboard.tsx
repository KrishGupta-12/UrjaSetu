import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Crown, Medal, Shield } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const leaderboardData = [
  { rank: 1, name: "Anita P.", value: "2.1 tons", icon: <Crown className="text-yellow-500 w-5 h-5"/>, avatar: "AP" },
  { rank: 2, name: "You", value: "1.25 tons", icon: <Medal className="text-slate-400 w-5 h-5"/>, avatar: "YOU" },
  { rank: 3, name: "Rohan S.", value: "0.9 tons", icon: <Shield className="text-amber-700 w-5 h-5"/>, avatar: "RS" },
  { rank: 4, name: "Priya K.", value: "0.7 tons", avatar: "PK" },
  { rank: 5, name: "Mike L.", value: "0.5 tons", avatar: "ML" },
];

export function Leaderboard() {
  return (
    <Card className="rounded-2xl shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Community Leaderboard</CardTitle>
        <CardDescription>Top contributors by CO₂ offset this year.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-1/4">Rank</TableHead>
              <TableHead className="w-1/2">User</TableHead>
              <TableHead className="w-1/4 text-right">Impact</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leaderboardData.map((user) => (
              <TableRow key={user.rank} className={user.name === "You" ? "bg-muted" : ""}>
                <TableCell className="font-bold flex items-center gap-2">
                    {user.icon}
                    <span>{user.rank}</span>
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                            <AvatarFallback>{user.avatar}</AvatarFallback>
                        </Avatar>
                        <span>{user.name}</span>
                    </div>
                </TableCell>
                <TableCell className="text-right">{user.value}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
