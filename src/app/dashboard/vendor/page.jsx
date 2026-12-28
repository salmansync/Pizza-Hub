
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    UserRound,
    ArrowRight,
    Sparkles,
    Pizza,
    ShoppingBag,
    CheckCircle2,
    Clock,
    Loader2,
} from "lucide-react";

import { useSession } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_KEY;

const VendorDashboardPage = () => {
    const { data: session } = useSession();

    const user = session?.user;
    const email = user?.email;

    const name = user?.businessName || user?.name || "Vendor";

    const [menus, setMenus] = useState([]);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!email) {
            setLoading(false);
            return;
        }

        const fetchVendorData = async () => {
            try {
                setLoading(true);

               const [menuRes, orderRes] = await Promise.all([
    fetch(
        `${API_URL}/menus?email=${encodeURIComponent(email)}`,
        { cache: "no-store" }
    ),

    fetch(
        `${API_URL}/vendor/orders/${encodeURIComponent(email)}`,
        { cache: "no-store" }
    ),
]);

                if (!menuRes.ok || !orderRes.ok) {
                    throw new Error("Failed to load vendor data");
                }

                const menuData = await menuRes.json();
                const orderData = await orderRes.json();

                setMenus(Array.isArray(menuData) ? menuData : []);
                setOrders(Array.isArray(orderData) ? orderData : []);
            } catch (error) {
                console.error("Vendor dashboard error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchVendorData();
    }, [email]);

    const activeMenus = menus.filter(
        (menu) => menu.isActive !== false
    );

    const pendingOrders = orders.filter((order) =>
        ["pending", "processing"].includes(
            order.orderStatus?.toLowerCase()
        )
    );

    const acceptedOrders = orders.filter((order) =>
        ["confirmed", "accepted"].includes(
            order.orderStatus?.toLowerCase()
        )
    );

    const recentOrders = useMemo(() => {
        return [...orders]
            .sort(
                (a, b) =>
                    new Date(b.date || 0) - new Date(a.date || 0)
            )
            .slice(0, 5);
    }, [orders]);

    const stats = [
        {
            title: "Menu items",
            value: menus.length,
            description: "Your full menu",
            icon: ShoppingBag,
        },
        {
            title: "Active items",
            value: activeMenus.length,
            description: "Currently available items",
            icon: CheckCircle2,
        },
        {
            title: "Pending orders",
            value: pendingOrders.length,
            description: "Waiting for your review",
            icon: Clock,
        },
        {
            title: "Accepted orders",
            value: acceptedOrders.length,
            description: "Orders confirmed by you",
            icon: Pizza,
        },
    ];

    return (
        <div className="min-h-screen bg-[#fcf9f3] p-5 md:p-4">

            {/* Dashboard Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-9">
                <div>
                    <p className="text-sm font-bold tracking-[0.15em] text-[#a94030] uppercase mb-2">
                        Your Pizzeria
                    </p>

                    <h1 className="text-3xl md:text-4xl font-serif text-[#281d17]">
                        Good {name.split(" ")[0]}, here’s the scoop.
                    </h1>

                    <p className="text-sm text-[#82786f] mt-2">
                        Here’s what’s happening at your shop today.
                    </p>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="bg-white border border-[#e9e2d9] rounded-xl p-5 hover:shadow-sm transition"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-[#82786f]">
                                    {stat.title}
                                </p>

                                <Icon size={19} className="text-[#a94030]" />
                            </div>

                            <h2 className="text-3xl font-bold text-[#281d17] mt-5">
                                {loading ? (
                                    <Loader2 className="animate-spin" size={25} />
                                ) : (
                                    stat.value
                                )}
                            </h2>

                            <p className="text-xs text-[#968b81] mt-3">
                                {stat.description}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Recent Orders + Premium */}
            <div className="grid grid-cols-1 xl:grid-cols-[1.8fr_1.1fr] gap-5">

                {/* Recent Orders */}
                <div className="bg-white border border-[#e9e2d9] rounded-xl p-5 md:p-6 min-h-[275px]">

                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <h2 className="text-xl md:text-2xl font-bold font-serif text-[#281d17]">
                                Recent customer orders
                            </h2>

                            <p className="text-sm text-[#82786f] mt-1">
                                A quick look at what’s happening.
                            </p>
                        </div>

                        <Link
                            href="/dashboard/vendor/customer-orders"
                            className="flex items-center gap-2 text-sm font-semibold text-[#a94030] hover:text-[#d3422d] transition whitespace-nowrap"
                        >
                            View all
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex justify-center items-center py-12">
                            <Loader2 className="animate-spin text-[#a94030]" size={28} />
                        </div>
                    ) : recentOrders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-center py-12">
                            <Pizza size={32} className="text-[#b65a43] mb-3" />

                            <h3 className="text-lg font-bold font-serif text-[#281d17]">
                                Nothing on the table just yet.
                            </h3>

                            <p className="text-sm text-[#82786f] mt-2">
                                Orders from your customers will show up here.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-6 space-y-3">
                            {recentOrders.map((order) => (
                                <div
                                    key={order._id}
                                    className="flex items-center justify-between gap-3 border border-[#eee7df] rounded-xl p-3"
                                >
                                    <div className="min-w-0">
                                        <h3 className="font-semibold text-[#281d17] truncate">
                                            {order.menuName || "Menu item"}
                                        </h3>

                                        <p className="text-xs text-[#82786f] mt-1">
                                            Order #{order.orderNumber || "N/A"}
                                        </p>

                                        <p className="text-xs text-[#968b81] mt-1">
                                            {order.date
                                                ? new Date(order.date).toLocaleDateString()
                                                : "Date unavailable"}
                                        </p>
                                    </div>

                                    <div className="text-right shrink-0">
                                        <p className="font-bold text-[#281d17]">
                                            ৳{order.price}
                                        </p>

                                        <span className="text-xs capitalize text-[#a94030]">
                                            {order.orderStatus || "Pending"}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Premium Card */}
                <div className="bg-[#a94030] rounded-xl p-6 md:p-7 text-[#fffaf0] flex flex-col justify-center min-h-[275px]">
                    <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center mb-6">
                        <Sparkles size={23} />
                    </div>

                    <p className="text-sm font-bold tracking-[0.15em] text-[#f5d2b8] uppercase mb-3">
                        Grow your pizzeria
                    </p>

                    <h2 className="text-2xl md:text-3xl font-serif mb-2">
                        More room to rise.
                    </h2>

                    <p className="text-sm text-[#f7e1d5] leading-relaxed mb-5">
                        Upgrade for unlimited menu items, a premium badge,
                        and a featured spot.
                    </p>

                    <Link
                        href="/dashboard/vendor/subscription"
                        className="inline-flex items-center justify-center gap-3 bg-[#fff4e4] text-[#281d17] rounded-xl px-5 py-3 font-semibold text-sm hover:bg-white transition w-fit"
                    >
                        Explore Premium
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default VendorDashboardPage;
