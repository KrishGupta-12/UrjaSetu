import { Header } from "@/components/layout/header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <div className="p-4 sm:p-6 lg:p-8 container">
          {children}
      </div>
    </>
  );
}
