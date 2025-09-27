import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function UsersPage() {
    return (
        <div>
            <h1 className="font-headline text-3xl font-bold mb-8">User Management</h1>
            <Card className="rounded-2xl shadow-lg">
                <CardHeader>
                    <CardTitle>All Users</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">User management table will be here.</p>
                </CardContent>
            </Card>
        </div>
    );
}
