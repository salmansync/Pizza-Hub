"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { useSession } from "@/lib/auth-client";
import { getCustomerOrders } from "@/lib/api/orders";

import {
    ShoppingBag,
    Search,
    Clock,
    CheckCircle,
    Truck,
    XCircle,
    Pizza,
    ArrowRight,
    Loader2,
    Package,
    RefreshCw,
} from "lucide-react";

const filters = [
    "All",
    "Pending",
    "Processing",
    "Confirmed",
    "Delivered",
    "Rejected",
];

const getStatus = (status) => {
    const value = status?.toLowerCase();

    if (value === "confirmed" || value === "confirm") return "confirmed";
    if (value === "delivered") return "delivered";
    if (value === "processing") return "processing";

    if (
        value === "rejected" ||
        value === "cancelled" ||
        value === "canceled"
    ) {
        return "rejected";
    }

    return "pending";
};

const statusStyles = {
    pending: {
        label: "Pending",
        className: "bg-gray-100 text-gray-600",
        icon: Clock,
    },
    processing: {
        label: "Processing",
        className: "bg-amber-100 text-amber-700",
        icon: Package,
    },
    confirmed: {
        label: "Confirmed",
        className: "bg-blue-100 text-blue-700",
        icon: CheckCircle,
    },
    delivered: {
        label: "Delivered",
        className: "bg-green-100 text-green-700",
        icon: Truck,
    },
    rejected: {
        label: "Rejected",
        className: "bg-red-100 text-red-700",
        icon: XCircle,
    },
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
            return total + (Number(item.price) || 0) * (Number(item.quantity) || 1);
        }, 0);
    }

    return 0;
};

const getOrderName = (order) => {
    if (order.menuName && !/^\d+\s+Items?$/i.test(order.menuName)) {
        return order.menuName;
    }

    if (Array.isArray(order.items) && order.items.length > 0) {
        return order.items
            .map((item) => item.name)
            .filter(Boolean)
            .join(", ") || "Pizza Order";
    }

    return "Pizza Order";
};

const getOrderImage = (order) => {
    return order.imageUrl || order.items?.[0]?.imageUrl || "";
};

const CustomerOrdersPage = () => {
    const { data: session, isPending } = useSession();

    const email = session?.user?.email;

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [activeFilter, setActiveFilter] = useState("All");
    const [search, setSearch] = useState("");

    // Fetch logged-in customer's orders
    const fetchOrders = useCallback(async () => {
        if (isPending) return;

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

            setError(err.message || "Something went wrong.");

        } finally {
            setLoading(false);
        }
    }, [email, isPending]);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    // Filter and sort orders
    const filteredOrders = useMemo(() => {
        return orders
            .filter((order) => {
                const status = getStatus(order.orderStatus);

                const matchesFilter =
                    activeFilter === "All" ||
                    status === activeFilter.toLowerCase();

                const searchValue = search.toLowerCase().trim();

                const matchesSearch =
                    String(order.orderNumber || "")
                        .toLowerCase()
                        .includes(searchValue) ||
                    getOrderName(order)
                        .toLowerCase()
                        .includes(searchValue);

                return matchesFilter && matchesSearch;
            })
            .sort(
                (a, b) =>
                    new Date(b.date || 0).getTime() -
                    new Date(a.date || 0).getTime()
            );
    }, [orders, activeFilter, search]);

    // Status counts
    const statusCounts = {
        All: orders.length,

        Pending: orders.filter(
            (o) => getStatus(o.orderStatus) === "pending"
        ).length,

        Processing: orders.filter(
            (o) => getStatus(o.orderStatus) === "processing"
        ).length,

        Confirmed: orders.filter(
            (o) => getStatus(o.orderStatus) === "confirmed"
        ).length,

        Delivered: orders.filter(
            (o) => getStatus(o.orderStatus) === "delivered"
        ).length,

        Rejected: orders.filter(
            (o) => getStatus(o.orderStatus) === "rejected"
        ).length,
    };

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    // Session Loading
    if (isPending || loading) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-[#cf4632]" />
            </div>
        );
    }

    // Login Required
    if (!email) {
        return (
            <div className="flex min-h-[400px] flex-col items-center justify-center text-center">

                <ShoppingBag className="mb-4 h-12 w-12 text-[#cf4632]" />

                <h2 className="text-xl font-bold text-[#51483f]">
                    Please login first
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    Login to see your order history.
                </p>

                <Link
                    href="/login"
                    className="mt-5 rounded-xl bg-[#cf4632] px-6 py-3 text-sm font-semibold text-white hover:bg-[#b93625]"
                >
                    Login Now
                </Link>

            </div>
        );
    }

    return (
        <div className="w-full space-y-7">

            {/* Page Heading */}
            <div>
                <p className="text-sm font-medium text-[#cf4632]">
                    Order History
                </p>

                <h1 className="mt-1 text-2xl font-bold text-[#211b18] sm:text-3xl">
                    My Orders
                </h1>

                <p className="mt-2 text-sm text-[#81766d]">
                    Track and manage all your pizza orders in one place.
                </p>
            </div>

            {/* Order Stats */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

                {[
                    {
                        label: "Total Orders",
                        value: statusCounts.All,
                        icon: ShoppingBag,
                    },
                    {
                        label: "Pending",
                        value: statusCounts.Pending,
                        icon: Clock,
                    },
                    {
                        label: "Processing",
                        value: statusCounts.Processing,
                        icon: Package,
                    },
                    {
                        label: "Delivered",
                        value: statusCounts.Delivered,
                        icon: Truck,
                    },
                    {
                        label: "Rejected",
                        value: statusCounts.Rejected,
                        icon: XCircle,
                    },
                ].map((item) => {

                    const Icon = item.icon;

                    return (
                        <div
                            key={item.label}
                            className="rounded-2xl border border-[#eee7df] bg-white p-4 sm:p-5"
                        >

                            <div className="flex items-center justify-between">

                                <span className="text-xs font-medium text-[#81766d] sm:text-sm">
                                    {item.label}
                                </span>

                                <Icon className="h-5 w-5 text-[#cf4632]" />

                            </div>

                            <p className="mt-3 text-2xl font-bold text-[#211b18]">
                                {item.value}
                            </p>

                        </div>
                    );
                })}

            </div>

            {/* Orders Section */}
            <div className="overflow-hidden rounded-2xl border border-[#eee7df] bg-white">

                {/* Header */}
                <div className="border-b border-[#eee7df] p-5 sm:p-6">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <h2 className="text-lg font-bold text-[#211b18]">
                                All Orders
                            </h2>

                            <p className="mt-1 text-sm text-[#81766d]">
                                {orders.length} orders found
                            </p>
                        </div>

                        <div className="flex gap-2">

                            <div className="relative w-full sm:max-w-xs">

                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search order or pizza..."
                                    className="w-full rounded-xl border border-[#eee7df] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#cf4632]"
                                />

                            </div>

                            <button
                                type="button"
                                onClick={fetchOrders}
                                disabled={loading}
                                title="Refresh orders"
                                className="shrink-0 rounded-xl border border-[#eee7df] px-3 text-[#81766d] transition hover:bg-[#fcf9f3] disabled:opacity-50"
                            >
                                <RefreshCw
                                    size={17}
                                    className={loading ? "animate-spin" : ""}
                                />
                            </button>

                        </div>

                    </div>

                    {/* Filters */}
                    <div className="mt-5 flex gap-2 overflow-x-auto pb-1">

                        {filters.map((filter) => (

                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition ${
                                    activeFilter === filter
                                        ? "bg-[#cf4632] text-white"
                                        : "bg-[#fcf9f3] text-[#81766d] hover:bg-[#f5eee6]"
                                }`}
                            >
                                {filter}

                                <span className="ml-2 text-xs opacity-75">
                                    {statusCounts[filter]}
                                </span>

                            </button>

                        ))}

                    </div>

                </div>

                {/* Error */}
                {error ? (

                    <div className="flex flex-col items-center gap-3 p-10 text-center">

                        <XCircle className="h-10 w-10 text-red-500" />

                        <p className="text-sm text-red-600">
                            {error}
                        </p>

                        <button
                            onClick={fetchOrders}
                            className="rounded-xl bg-[#cf4632] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#b93625]"
                        >
                            Try Again
                        </button>

                    </div>

                ) : filteredOrders.length > 0 ? (

                    /* Order List */
                    <div className="divide-y divide-[#f1ece6]">

                        {filteredOrders.map((order, index) => {

                            const status = getStatus(order.orderStatus);
                            const config = statusStyles[status];
                            const StatusIcon = config.icon;

                            const orderName = getOrderName(order);
                            const orderImage = getOrderImage(order);
                            const orderPrice = getOrderPrice(order);

                            return (
                                <div
                                    key={order._id || order.orderNumber || index}
                                    className="flex flex-col gap-4 p-5 transition hover:bg-[#fffdf9] sm:flex-row sm:items-center sm:justify-between sm:p-6"
                                >

                                    {/* Order Info */}
                                    <div className="flex min-w-0 items-center gap-4">

                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#fcf3ed]">

                                            {orderImage ? (

                                                <Image
                                                    src={orderImage}
                                                    alt={orderName}
                                                    width={56}
                                                    height={56}
                                                    unoptimized
                                                    className="h-14 w-14 rounded-xl object-cover"
                                                />

                                            ) : (

                                                <Pizza className="h-7 w-7 text-[#cf4632]" />

                                            )}

                                        </div>

                                        <div className="min-w-0">

                                            <h3 className="truncate font-bold text-[#211b18]">
                                                {orderName}
                                            </h3>

                                            <p className="mt-1 text-xs text-[#81766d]">
                                                Order #{order.orderNumber || "N/A"}
                                            </p>

                                            <p className="mt-1 text-xs text-[#a49a91]">
                                                {formatDate(order.date)}
                                            </p>

                                        </div>

                                    </div>

                                    {/* Price and Status */}
                                    <div className="flex items-center justify-between gap-4 sm:justify-end">

                                        <div>
                                            <p className="text-xs text-[#81766d]">
                                                Total Amount
                                            </p>

                                            <p className="mt-1 font-bold text-[#211b18]">
                                                ৳{orderPrice.toLocaleString("en-BD")}
                                            </p>
                                        </div>

                                        <span
                                            className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold ${config.className}`}
                                        >
                                            <StatusIcon className="h-3.5 w-3.5" />

                                            {config.label}
                                        </span>

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                ) : (

                    /* Empty State */
                    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">

                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fcf3ed]">

                            <ShoppingBag className="h-8 w-8 text-[#cf4632]" />

                        </div>

                        <h3 className="mt-5 text-lg font-bold text-[#211b18]">
                            {orders.length === 0
                                ? "No orders yet!"
                                : "No matching orders found"}
                        </h3>

                        <p className="mt-2 max-w-sm text-sm text-[#81766d]">
                            {orders.length === 0
                                ? "You haven't placed any orders yet. Explore our menu and order your favorite pizza."
                                : "Try changing your search or selecting another status filter."}
                        </p>

                        {orders.length === 0 && (

                            <Link
                                href="/menu"
                                className="mt-5 flex items-center gap-2 rounded-xl bg-[#cf4632] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b93625]"
                            >
                                Explore Menu
                                <ArrowRight className="h-4 w-4" />
                            </Link>

                        )}

                    </div>

                )}

            </div>

        </div>
    );
};

export default CustomerOrdersPage;