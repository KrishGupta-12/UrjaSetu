import { RealTimeMonitoring } from "@/components/admin/real-time-monitoring";

export default function MonitoringPage() {
    return (
        <div>
            <h1 className="font-headline text-3xl font-bold mb-8">Real-Time Farm Monitoring</h1>
            <RealTimeMonitoring />
        </div>
    );
}
