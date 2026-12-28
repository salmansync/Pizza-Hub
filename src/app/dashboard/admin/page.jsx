
import React from "react";
import Link from "next/link";

import {
    Users,
    ShoppingBag,
    Pizza,
    TrendingUp,
    ArrowUpRight,
    Plus,
    ClipboardList,
    UtensilsCrossed,
    Settings,
} from "lucide-react";

import { getMenu, getOrder, getUser } from "@/lib/api/orders";
import AdminOrderSection from "@/app/components/AdminOrderSection";
import AdminOverviewRefresh from "@/app/components/AdminOverviewRefresh";

export const dynamic = "force-dynamic";

const AdminPage = async () => {
    // Load Fresh Database Data
    const [usersData, ordersData, menusData] = await Promise.all([
        getUser(),
        getOrder(),
        getMenu(),
    ]);

    const users = Array.isArray(usersData) ? usersData : [];
    const orders = Array.isArray(ordersData) ? ordersData : [];
    const menus = Array.isArray(menusData) ? menusData : [];

    // Statistics
    const totalUsers = users.length;
    const totalOrders = orders.length;
    const totalMenuItems = menus.length;

    // Sort Orders by Latest Date
    const sortedOrders = [...orders].sort((a, b) => {
        return (
            new Date(b.date || 0).getTime() -
            new Date(a.date || 0).getTime()
        );
    });

    // Latest 10 Orders
    const recentOrders = sortedOrders.slice(0, 10);

    // Statistics Cards
    const stats = [
        {
            title: "Total Users",
            value: totalUsers.toLocaleString(),
            icon: Users,
            color: "bg-blue-50 text-blue-600",
            description: "Registered users",
        },
        {
            title: "Total Orders",
            value: totalOrders.toLocaleString(),
            icon: ShoppingBag,
            color: "bg-orange-50 text-[#cf4632]",
            description: "All customer orders",
        },
        {
            title: "Menu Items",
            value: totalMenuItems.toLocaleString(),
            icon: Pizza,
            color: "bg-purple-50 text-purple-600",
            description: "Available menu items",
        },
    ];

    // Quick Actions
    const quickActions = [
        {
            title: "Add Menu Item",
            description: "Add a new pizza or food item",
            icon: Plus,
            href: "/dashboard/admin/add-menu",
            color: "bg-orange-50 text-[#cf4632]",
        },
        {
            title: "Manage Orders",
            description: "View and manage all orders",
            icon: ClipboardList,
            href: "/dashboard/admin/orders",
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Manage Menu",
            description: "Manage your restaurant menu",
            icon: UtensilsCrossed,
            href: "/dashboard/admin/menu-items",
            color: "bg-purple-50 text-purple-600",
        },
        {
            title: "Settings",
            description: "Manage dashboard settings",
            icon: Settings,
            href: "/dashboard/admin/settings",
            color: "bg-green-50 text-green-600",
        },
    ];

    return (
        <main className="min-h-screen w-full bg-[#fffaf6] p-4 sm:p-6 lg:p-8">

            {/* Refresh Overview Data */}
            <AdminOverviewRefresh />

            {/* Page Header */}
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-[#51483f] sm:text-3xl">
                        Admin Dashboard
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Welcome back! Here is whats happening with PizzaHub.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#f1e5dc] bg-white px-4 py-3 text-sm text-[#51483f] shadow-sm">
                    <TrendingUp size={18} className="text-green-600" />

                    <span className="font-medium">
                        Dashboard Overview
                    </span>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={index}
                            className="rounded-2xl border border-[#f1e5dc] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        {stat.title}
                                    </p>

                                    <h2 className="mt-3 text-2xl font-bold text-[#51483f]">
                                        {stat.value}
                                    </h2>
                                </div>

                                <div
                                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                                >
                                    <Icon size={23} />
                                </div>
                            </div>

                            <div className="mt-4 flex items-center gap-2">
                                <ArrowUpRight
                                    size={15}
                                    className="text-green-600"
                                />

                                <p className="text-xs text-gray-500">
                                    {stat.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Recent 10 Orders - Read Only */}
            <div className="mb-8">
                <AdminOrderSection orders={recentOrders} />
            </div>

            {/* Quick Actions */}
            <section>
                <div className="mb-5">
                    <h2 className="text-xl font-bold text-[#51483f]">
                        Quick Actions
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Quickly access your dashboard features.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {quickActions.map((action, index) => {
                        const Icon = action.icon;

                        return (
                            <Link
                                href={action.href}
                                key={index}
                                className="group rounded-2xl border border-[#f1e5dc] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#cf4632] hover:shadow-md"
                            >
                                <div className="flex items-center justify-between">
                                    <div
                                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${action.color}`}
                                    >
                                        <Icon size={23} />
                                    </div>

                                    <ArrowUpRight
                                        size={19}
                                        className="text-gray-400 transition group-hover:text-[#cf4632]"
                                    />
                                </div>

                                <h3 className="mt-5 font-bold text-[#51483f]">
                                    {action.title}
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    {action.description}
                                </p>
                            </Link>
                        );
                    })}
                </div>
            </section>
        </main>
    );
};

export default AdminPage;
