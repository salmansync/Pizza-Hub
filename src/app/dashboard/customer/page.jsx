"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { useSession } from "@/lib/auth-client";
import { getCustomerOrders } from "@/lib/api/orders";

import {
    Pizza,
    ArrowRight,
    ShoppingBag,
    Clock,
    XCircle,
    Loader2,
} from "lucide-react";

const getStatus = (status) => {
    const value = status?.toLowerCase();

    if (value === "confirmed" || value === "confirm") return "confirmed";
    if (value === "delivered") return "delivered";
    if (value === "processing") return "processing";
    if (value === "rejected") return "rejected";
    if (value === "cancelled" || value === "canceled") return "cancelled";

    return "pending";
};

const statusStyles = {
    pending: "bg-gray-100 text-gray-700",
    processing: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    delivered: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
    cancelled: "bg-red-100 text-red-700",
};

const getOrderPrice = (order) => {
    const savedPrice = Number(order.price);
    const savedTotal = Number(order.totalPrice);

    if (Number.isFinite(savedPrice) && savedPrice > 0) {
        return savedPrice;
    }

    if (Number.isFinite(savedTotal) && savedTotal > 0) {
        return savedTotal;
    }

    if (Array.isArray(order.items)) {
        return order.items.reduce((total, item) => {
            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 1;

            return total + price * quantity;
        }, 0);
    }

    return 0;
};

const getOrderImage = (order) => {
    return order.imageUrl || order.items?.[0]?.imageUrl || "";
};

const getOrderName = (order) => {
    if (order.menuName && !/^\d+\s+Items?$/i.test(order.menuName)) {
        return order.menuName;
    }

    if (Array.isArray(order.items) && order.items.length > 0) {
        return (
            order.items
                .map((item) => item.name)
                .filter(Boolean)
                .join(", ") || "Pizza Order"
        );
    }

    return "Pizza Order";
};

const CustomerDashboardPage = () => {
    const { data: session, isPending: sessionLoading } = useSession();

    const user = session?.user;
    const email = user?.email;

    const firstName = user?.name?.split(" ")[0] || "there";

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch logged-in customer's orders
    const fetchOrders = useCallback(async () => {
        if (sessionLoading) return;

        if (!email) {
            setOrders([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const data = await getCustomerOrders(email);

            setOrders(Array.isArray(data) ? data : []);

        } catch (err) {
            console.error("Customer orders error:", err);

            setError(err.message || "Failed to load your orders.");

        } finally {
            setLoading(false);
        }
    }, [email, sessionLoading]);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    // Latest orders first
    const sortedOrders = useMemo(() => {
        return [...orders].sort(
            (a, b) =>
                new Date(b.date || 0).getTime() -
                new Date(a.date || 0).getTime()
        );
    }, [orders]);

    // Order statistics
    const totalOrders = orders.length;

    const pendingOrders = orders.filter((order) =>
        ["pending", "processing"].includes(
            getStatus(order.orderStatus)
        )
    ).length;

    const acceptedOrders = orders.filter((order) =>
        ["confirmed", "delivered"].includes(
            getStatus(order.orderStatus)
        )
    ).length;

    const rejectedOrders = orders.filter((order) =>
        ["rejected", "cancelled"].includes(
            getStatus(order.orderStatus)
        )
    ).length;

    const orderStats = [
        {
            title: "Total orders",
            value: totalOrders,
            description: "Your pizza history",
        },
        {
            title: "Pending",
            value: pendingOrders,
            description: "Awaiting confirmation",
        },
        {
            title: "Accepted",
            value: acceptedOrders,
            description: "Confirmed or delivered",
        },
        {
            title: "Rejected / cancelled",
            value: rejectedOrders,
            description: "Orders not going ahead",
        },
    ];

    const recentOrders = sortedOrders.slice(0, 5);

    if (sessionLoading) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-[#cf4632]" />
            </div>
        );
    }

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
                                {loading ? "—" : stat.value}
                            </h2>

                            <p className="text-[11px] text-[#999087] mt-3">
                                {stat.description}
                            </p>
                        </div>
                    ))}

                </div>

                {/* Recent Orders */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    <div className="lg:col-span-8 bg-white border border-[#e9e4dc] rounded-2xl overflow-hidden">

                        {/* Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-6 border-b border-[#eee8df]">

                            <div>
                                <div className="flex items-center gap-2">

                                    <div className="h-9 w-9 rounded-xl bg-[#fce9df] flex items-center justify-center">
                                        <ShoppingBag
                                            size={18}
                                            className="text-[#a34b38]"
                                        />
                                    </div>

                                    <h2 className="font-serif text-[23px] font-bold text-[#211b18]">
                                        Recent Orders
                                    </h2>

                                </div>

                                <p className="text-[13px] text-[#817970] mt-2">
                                    Your latest delicious picks, all in one place.
                                </p>
                            </div>

                            <Link
                                href="/dashboard/customer/orders"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#291f1b] hover:bg-[#cf4632] text-white text-[12px] font-semibold px-4 py-3 transition-all duration-200"
                            >
                                View all orders
                                <ArrowRight size={15} />
                            </Link>

                        </div>

                        {/* Loading */}
                        {loading ? (

                            <div className="flex flex-col items-center justify-center py-20">

                                <Loader2
                                    size={30}
                                    className="animate-spin text-[#a34b38] mb-3"
                                />

                                <p className="text-sm text-[#817970]">
                                    Preparing your orders...
                                </p>

                            </div>

                        ) : error ? (

                            <div className="flex flex-col items-center text-center py-16 px-5">

                                <div className="h-14 w-14 rounded-full bg-red-50 flex items-center justify-center mb-4">
                                    <XCircle
                                        size={26}
                                        className="text-red-500"
                                    />
                                </div>

                                <h3 className="font-serif text-xl font-bold text-[#211b18]">
                                    Something went wrong
                                </h3>

                                <p className="text-sm text-[#817970] mt-2">
                                    {error}
                                </p>

                                <button
                                    onClick={fetchOrders}
                                    className="mt-5 rounded-xl bg-[#cf4632] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#b93625]"
                                >
                                    Try Again
                                </button>

                            </div>

                        ) : recentOrders.length > 0 ? (

                            <div className="p-5 space-y-3">

                                {recentOrders.map((order) => {

                                    const status = getStatus(order.orderStatus);
                                    const orderPrice = getOrderPrice(order);
                                    const orderName = getOrderName(order);
                                    const orderImage = getOrderImage(order);

                                    return (
                                        <div
                                            key={order._id}
                                            className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#eee8df] bg-[#fffdfa] p-4 transition-all duration-200 hover:border-[#d9b5a7] hover:bg-[#fffaf6] hover:shadow-sm"
                                        >

                                            {/* Left Content */}
                                            <div className="flex items-center gap-4 min-w-0">

                                                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#fce9df] flex items-center justify-center">

                                                    {orderImage ? (

                                                        <Image
                                                            src={orderImage}
                                                            alt={orderName}
                                                            width={56}
                                                            height={56}
                                                            unoptimized
                                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                                        />

                                                    ) : (

                                                        <Pizza
                                                            size={25}
                                                            className="text-[#a34b38]"
                                                        />

                                                    )}

                                                </div>

                                                <div className="min-w-0">

                                                    <h3 className="text-[14px] font-bold text-[#291f1b] truncate">
                                                        {orderName}
                                                    </h3>

                                                    <p className="text-[11px] text-[#a34b38] font-semibold mt-1">
                                                        Order #{order.orderNumber || "—"}
                                                    </p>

                                                    <div className="flex items-center gap-1.5 mt-2 text-[11px] text-[#999087]">

                                                        <Clock size={12} />

                                                        {order.date
                                                            ? new Date(order.date).toLocaleDateString(
                                                                "en-US",
                                                                {
                                                                    day: "numeric",
                                                                    month: "short",
                                                                    year: "numeric",
                                                                }
                                                            )
                                                            : "Date unavailable"}

                                                    </div>

                                                </div>

                                            </div>

                                            {/* Right Content */}
                                            <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3 sm:gap-2 pl-18 sm:pl-0">

                                                <p className="text-[16px] font-bold text-[#291f1b]">
                                                    ৳{orderPrice.toLocaleString("en-BD")}
                                                </p>

                                                <span
                                                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold capitalize ${statusStyles[status]}`}
                                                >
                                                    <span className="h-1.5 w-1.5 rounded-full bg-current" />

                                                    {status === "confirmed"
                                                        ? "Confirmed"
                                                        : status === "rejected"
                                                            ? "Rejected"
                                                            : status === "cancelled"
                                                                ? "Cancelled"
                                                                : status}
                                                </span>

                                            </div>

                                        </div>
                                    );
                                })}

                                {/* Footer */}
                                <div className="flex items-center justify-between pt-3 px-1">

                                    <p className="text-[11px] text-[#999087]">
                                        Showing {recentOrders.length} of {totalOrders} orders
                                    </p>

                                    <Link
                                        href="/dashboard/customer/orders"
                                        className="text-[11px] font-bold text-[#a34b38] hover:text-[#cf4632] transition"
                                    >
                                        See all →
                                    </Link>

                                </div>

                            </div>

                        ) : (

                            /* Empty State */
                            <div className="flex flex-col items-center justify-center text-center py-16 px-5">

                                <div className="h-20 w-20 rounded-2xl bg-[#fce9df] flex items-center justify-center mb-5 rotate-[-5deg]">

                                    <Pizza
                                        size={37}
                                        strokeWidth={1.5}
                                        className="text-[#a34b38]"
                                    />

                                </div>

                                <h3 className="font-serif text-[22px] font-bold text-[#211b18]">
                                    Your pizza story starts here!
                                </h3>

                                <p className="text-[13px] text-[#817970] mt-2 max-w-xs leading-6">
                                    You haven't placed any orders yet. Explore our menu and find something delicious.
                                </p>

                                <Link
                                    href="/menu"
                                    className="mt-6 inline-flex items-center justify-center gap-2 bg-[#291f1b] hover:bg-[#cf4632] text-white text-[13px] font-semibold px-6 py-3.5 rounded-xl transition-all duration-200"
                                >
                                    <ShoppingBag size={16} />
                                    Explore Menu
                                    <ArrowRight size={15} />
                                </Link>

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </div>
    );
};

export default CustomerDashboardPage;