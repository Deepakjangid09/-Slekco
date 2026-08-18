import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "Slekco. - Admin",
    description: "Slekco. - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
