import { UserManagement } from "@/components/admin/user-management";

export default function UserManagementPage() {
    return (
        <div>
            <h1 className="font-headline text-3xl font-bold mb-8">User Management</h1>
            <UserManagement />
        </div>
    );
}
