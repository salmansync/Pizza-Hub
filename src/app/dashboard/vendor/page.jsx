
"use client";

import React from "react";
import Link from "next/link";
import {
    UserRound,
    ArrowRight,
    Sparkles,
    Pizza,
    ShoppingBag,
    CheckCircle2,
    Clock,
} from "lucide-react";

import { useSession } from "@/lib/auth-client";

const stats = [
    {
        title: "Menu items",
        value: "0",
        description: "Your full menu",
        icon: ShoppingBag,
    },
    {
        title: "Active items",
        value: "0",
        description: "3 free slots left",
        icon: CheckCircle2,
    },
    {
        title: "Pending orders",
        value: "0",
        description: "Waiting for your review",
        icon: Clock,
    },
    {
        title: "Accepted orders",
        value: "0",
        description: "On the way to happy",
        icon: Pizza,
    },
];

const VendorDashboardPage = () => {
    const { data: session } = useSession();

    const user = session?.user;
    const name = user?.businessName || user?.name || "Vendor";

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

                <Link
                    href="/dashboard/vendor/profile"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#ded5ca] text-[#51483f] font-medium hover:bg-[#f9eee4] transition"
                >
                    <UserRound size={18} />
                    Edit profile
                </Link>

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
                                {stat.value}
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

                    {/* Empty State */}
                    <div className="flex flex-col items-center justify-center text-center py-12">

                        <Pizza
                            size={32}
                            className="text-[#b65a43] mb-3"
                        />

                        <h3 className="text-lg font-bold font-serif text-[#281d17]">
                            Nothing on the table just yet.
                        </h3>

                        <p className="text-sm text-[#82786f] mt-2">
                            Orders from your customers will show up here.
                        </p>

                    </div>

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
