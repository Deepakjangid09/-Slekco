import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
    title: "Slekco. - Store Dashboard",
    description: "Slekco. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <StoreLayout>
                {children}
            </StoreLayout>
        </>
    );
}
