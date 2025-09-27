import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AdminSidebarContent } from "@/components/layout/admin-sidebar";
import { Button } from "@/components/ui/button";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <AdminSidebarContent />
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 sm:p-6 lg:p-8 lg:hidden border-b">
          <h1 className="font-headline text-xl font-bold">UrjaSetu Admin</h1>
          <SidebarTrigger asChild>
            <Button variant="outline" size="icon" />
          </SidebarTrigger>
        </header>
        <div className="p-4 sm:p-6 lg:p-8">
            {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
