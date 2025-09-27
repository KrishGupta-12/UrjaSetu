import { TransactionHistory } from "@/components/dashboard/transactions/transaction-history";
import { getTransactionHistory } from "@/services/userService";

export default async function TransactionsPage() {
    const transactions = await getTransactionHistory('mock-user-id');
    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-3xl font-bold">Transaction History</h1>
                <p className="text-muted-foreground">Review your past token purchases and sales.</p>
            </div>
            <TransactionHistory initialTransactions={transactions} />
        </div>
    );
}
