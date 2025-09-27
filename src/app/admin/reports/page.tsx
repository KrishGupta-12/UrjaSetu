import { ReportGenerator } from "@/components/admin/report-generator";

export default function ReportsPage() {
    return (
        <div>
            <h1 className="font-headline text-3xl font-bold mb-8">AI Farm Summary Reports</h1>
            <ReportGenerator />
        </div>
    );
}
