import { FarmManagement } from "@/components/admin/farm-management";
import { getAllFarms } from "@/services/farmService";

export default async function FarmManagementPage() {
    const farms = await getAllFarms();
    return (
        <div>
            <h1 className="font-headline text-3xl font-bold mb-8">Farm Management</h1>
            <FarmManagement initialFarms={farms} />
        </div>
    );
}
