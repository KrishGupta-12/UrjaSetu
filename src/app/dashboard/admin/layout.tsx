import { AdminDashboardHeader } from "@/components/layout/admin-dashboard-header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
        <AdminDashboardHeader />
        <div className="container">
            <div className="p-4 sm:p-6 lg:p-8">
                {children}
            </div>
        </div>
    </>
  );
}
