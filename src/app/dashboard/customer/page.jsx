
"use client";

import React from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
    Pizza,
    ArrowRight,
    ShoppingBag,
} from "lucide-react";

const CustomerDashboardPage = () => {
    const { data: session } = useSession();

    const user = session?.user;

    const firstName = user?.name?.split(" ")[0] || "there";

    const orderStats = [
        {
            title: "Total orders",
            value: 0,
            description: "Your pizza history",
        },
        {
            title: "Pending",
            value: 0,
            description: "Awaiting confirmation",
        },
        {
            title: "Accepted",
            value: 0,
            description: "Your pizzeria is on it",
        },
        {
            title: "Rejected / cancelled",
            value: 0,
            description: "Orders not going ahead",
        },
    ];

    return (
        <div className="w-full min-h-screen bg-[#fcf9f3] px-5 py-8 md:px-8 lg:px-10">

            <div className="max-w-350 mx-auto">

                {/* Page Heading */}
                <div className="mb-9">
                    <p className="text-[13px] font-bold tracking-[2px] text-[#a34b38] uppercase mb-2">
                        Your Pizza Nights
                    </p>

                    <h1 className="font-serif text-[32px] md:text-[38px] leading-tight text-[#211b18]">
                        Good {firstName}, here’s the scoop.
                    </h1>

                    <p className="text-[14px] text-[#817970] mt-1">
                        Your orders and all the good stuff in one place.
                    </p>
                </div>

                {/* Order Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">

                    {orderStats.map((stat) => (
                        <div
                            key={stat.title}
                            className="bg-white border border-[#e9e4dc] rounded-xl px-5 py-5 min-h-35 transition-all duration-200 hover:shadow-sm"
                        >
                            <p className="text-[13px] text-[#756d65]">
                                {stat.title}
                            </p>

                            <h2 className="font-serif text-[34px] text-[#211b18] mt-3 leading-none">
                                {stat.value}
                            </h2>

                            <p className="text-[11px] text-[#999087] mt-3">
                                {stat.description}
                            </p>
                        </div>
                    ))}

                </div>

                {/* Recent Orders */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    <div className="lg:col-span-8 bg-white border border-[#e9e4dc] rounded-xl min-h-86.25 p-6">

                        {/* Section Header */}
                        <div className="flex items-center justify-between gap-3">

                            <div>
                                <h2 className="font-serif text-[23px] font-bold text-[#211b18]">
                                    Your recent orders
                                </h2>

                                <p className="text-[13px] text-[#817970] mt-1">
                                    A quick look at what’s happening.
                                </p>
                            </div>

                            <Link
                                href="/dashboard/customer/orders"
                                className="flex items-center gap-2 text-[13px] font-semibold text-[#a34b38] hover:text-[#cf4632] transition shrink-0"
                            >
                                View all
                                <ArrowRight size={18} />
                            </Link>

                        </div>

                        {/* Empty State */}
                        <div className="flex flex-col items-center justify-center text-center py-12">

                            <Pizza
                                size={30}
                                strokeWidth={1.8}
                                className="text-[#b65b43] mb-3"
                            />

                            <h3 className="font-serif text-[20px] font-bold text-[#211b18]">
                                Nothing on the table just yet.
                            </h3>

                            <p className="text-[13px] text-[#817970] mt-2">
                                Find your next favorite and place your first order.
                            </p>

                            <Link
                                href="/menu"
                                className="mt-6 inline-flex items-center justify-center gap-2 bg-[#291f1b] hover:bg-[#cf4632] text-white text-[13px] font-semibold px-6 py-4 rounded-xl transition-all duration-200"
                            >
                                <ShoppingBag size={16} />
                                Browse the menu
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default CustomerDashboardPage;
