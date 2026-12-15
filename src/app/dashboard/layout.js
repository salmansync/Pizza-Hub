import {
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";

import DashboardSidebar from "../components/DashboardSidebar";

export default function Layout({ children }) {
    return (
        <SidebarProvider>
            <DashboardSidebar />

            <main className="flex-1 min-w-0 min-h-screen bg-[#fffaf6]">
                <div className="p-4 border-b">
                    <SidebarTrigger />
                </div>

                <div className="p-6">
                    {children}
                </div>
            </main>
        </SidebarProvider>
    );
}