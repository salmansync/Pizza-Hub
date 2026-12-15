"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { useSession, signOut, authClient } from "@/lib/auth-client";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";

import {
    LayoutDashboard,
    ShoppingBag,
    Heart,
    Plus,
    Users,
    Sparkles,
    Utensils,
    ReceiptText,
    UserRound,
    LogOut,
} from "lucide-react";

const roleMenuItems = {
    customer: [
        {
            title: "Overview",
            url: "/dashboard/customer",
            icon: LayoutDashboard,
        },
        {
            title: "My Orders",
            url: "/dashboard/customer/orders",
            icon: ShoppingBag,
        },
        {
            title: "Favourites",
            url: "/dashboard/customer/favourites",
            icon: Heart,
        },
    ],

    vendor: [
        {
            title: "Overview",
            url: "/dashboard/vendor",
            icon: LayoutDashboard,
        },
        {
            title: "My Menu Items",
            url: "/dashboard/vendor/menu-items",
            icon: ShoppingBag,
        },
        {
            title: "Add Menu Item",
            url: "/dashboard/vendor/add-menu-item",
            icon: Plus,
        },
        {
            title: "Customer Orders",
            url: "/dashboard/vendor/customer-orders",
            icon: Users,
        },
        {
            title: "Subscription",
            url: "/dashboard/vendor/subscription",
            icon: Sparkles,
        },
    ],

    admin: [
        {
            title: "Overview",
            url: "/dashboard/admin",
            icon: LayoutDashboard,
        },
        {
            title: "Manage Users",
            url: "/dashboard/admin/users",
            icon: Users,
        },
        {
            title: "Menu Items",
            url: "/dashboard/admin/menu-items",
            icon: Utensils,
        },
        {
            title: "All Orders",
            url: "/dashboard/admin/orders",
            icon: ShoppingBag,
        },
        {
            title: "Transactions",
            url: "/dashboard/admin/transactions",
            icon: ReceiptText,
        },
    ],
};

const DashboardSidebar = () => {
    const pathname = usePathname();
    const router = useRouter();

    const { data: session, isPending } = useSession();

    const user = session?.user;
    const role = user?.role || "customer";

    // Select menu based on user role
    const menuItems = roleMenuItems[role] || roleMenuItems.customer;

    // User information
    const displayName =
        role === "vendor"
            ? user?.businessName || user?.name
            : user?.name;

    const initial = displayName?.charAt(0)?.toUpperCase() || "U";

    const roleLabel = {
        customer: "Customer account",
        vendor: "Vendor account",
        admin: "Administrator account",
    };


    return (
        <Sidebar>
            {/* Header */}
            <SidebarHeader className="p-5">
                <Link href="/" className="text-2xl font-bold text-[#d3422d]">
                    PizzaHub
                </Link>

                {!isPending && user && (
                    <div className="flex items-center gap-3 mt-5 pb-5 border-b border-[#e8e1da]">
                        <div className="w-12 h-12 rounded-full bg-[#f3dfc8] flex items-center justify-center text-xl font-bold text-[#a94030]">
                            {initial}
                        </div>

                        <div className="min-w-0">
                            <h3 className="font-bold text-[#281d17] truncate">
                                {displayName}
                            </h3>

                            <p className="text-sm text-[#8b8178]">
                                {roleLabel[role] || "Account"}
                            </p>
                        </div>
                    </div>
                )}
            </SidebarHeader>

            {/* Dynamic Menu */}
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>
                        WORKSPACE
                    </SidebarGroupLabel>

                    <SidebarMenu>
                        {isPending ? (
                            <p className="px-3 py-4 text-sm text-gray-400">
                                Loading dashboard...
                            </p>
                        ) : (
                            menuItems.map((menu) => {
                                const Icon = menu.icon;

                                const isOverview = menu.title === "Overview";

                                const isActive = isOverview
                                    ? pathname === `/dashboard/${role}`
                                    : pathname === menu.url ||
                                    pathname.startsWith(menu.url + "/");

                                return (
                                    <SidebarMenuItem key={menu.id || menu.url}>
                                        <SidebarMenuButton
                                            isActive={isActive}
                                            render={<Link href={menu.url} />}
                                            className={`h-11 rounded-lg px-3 transition-all duration-200 ${isActive
                                                ? "bg-[#d3422d]! text-white! font-semibold hover:bg-[#b93625]!"
                                                : "text-[#51483f] hover:bg-[#f9eee4]! hover:text-[#d3422d]!"
                                                }`}
                                        >
                                            <Icon size={19} />

                                            <span className="text-[16px] font-medium">
                                                {menu.title}
                                            </span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                );
                            })
                        )}
                    </SidebarMenu>
                </SidebarGroup>

            </SidebarContent>

            {/* Footer */}
            <SidebarFooter className="p-4">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <Link href="/dashboard/profile">
                            <SidebarMenuButton className="h-11 w-full">
                                <UserRound size={19} />
                                <span>Profile settings</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                        <SidebarMenuButton
                            onClick={async () => {
                                await authClient.signOut()
                                router.push('/login')
                            }}
                            className="h-11 w-full"
                        >
                            <LogOut size={19} />
                            <span>Sign out</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
};

export default DashboardSidebar;