import { UserDashboardHeader } from "@/components/layout/user-dashboard-header";

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
        <UserDashboardHeader />
        <div className="container">
            <div className="p-4 sm:p-6 lg:p-8">
                {children}
            </div>
        </div>
    </>
  );
}
