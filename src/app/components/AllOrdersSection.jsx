
"use client";

import React, { useMemo, useState } from "react";
import {
    Search,
    ShoppingBag,
    Clock,
    CheckCircle,
    Truck,
    RefreshCw,
    CalendarDays,
    User,
    Mail,
} from "lucide-react";
import { toast } from "react-toastify";
import { updateOrderStatus } from "@/lib/getActions/orders";

const filters = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Processing", value: "processing" },
    { label: "Confirm", value: "confirmed" },
    { label: "Delivered", value: "delivered" },
    { label: "Rejected / Cancelled", value: "rejected" },
];

const statusStyles = {
    pending: "bg-yellow-50 text-yellow-600 border-yellow-200",
    processing: "bg-orange-50 text-orange-600 border-orange-200",
    confirmed: "bg-blue-50 text-blue-600 border-blue-200",
    delivered: "bg-green-50 text-green-600 border-green-200",
    rejected: "bg-red-50 text-red-600 border-red-200",
    cancelled: "bg-red-50 text-red-600 border-red-200",
    canceled: "bg-red-50 text-red-600 border-red-200",
};

const getStatus = (status) => {
    return status?.toLowerCase() || "pending";
};

const AllOrdersSection = ({ orders = [] }) => {
    const [orderList, setOrderList] = useState(orders);
    const [activeFilter, setActiveFilter] = useState("all");
    const [search, setSearch] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    // Statistics
    const totalOrders = orderList.length;

    const processingOrders = orderList.filter(
        (order) => getStatus(order.orderStatus) === "processing"
    ).length;

    const confirmedOrders = orderList.filter(
        (order) => getStatus(order.orderStatus) === "confirmed"
    ).length;

    const deliveredOrders = orderList.filter(
        (order) => getStatus(order.orderStatus) === "delivered"
    ).length;

    const stats = [
        {
            title: "Total Orders",
            value: totalOrders,
            icon: ShoppingBag,
            color: "bg-orange-50 text-[#cf4632]",
        },
        {
            title: "Processing",
            value: processingOrders,
            icon: Clock,
            color: "bg-yellow-50 text-yellow-600",
        },
        {
            title: "Confirmed",
            value: confirmedOrders,
            icon: CheckCircle,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Delivered",
            value: deliveredOrders,
            icon: Truck,
            color: "bg-green-50 text-green-600",
        },
    ];

    // Search and Filter
    const filteredOrders = useMemo(() => {
        return [...orderList]
            .filter((order) => {
                const status = getStatus(order.orderStatus);

                const matchesFilter =
                    activeFilter === "all" ||
                    (activeFilter === "rejected" &&
                        ["rejected", "cancelled", "canceled"].includes(status)) ||
                    status === activeFilter;

                const searchText = search.toLowerCase();

                const matchesSearch = [
                    order.orderNumber,
                    order.details?.name,
                    order.email,
                    order.menuName,
                ].some((value) =>
                    String(value || "").toLowerCase().includes(searchText)
                );

                return matchesFilter && matchesSearch;
            })
            .sort(
                (a, b) =>
                    new Date(b.date || 0).getTime() -
                    new Date(a.date || 0).getTime()
            );
    }, [orderList, activeFilter, search]);

    // Update Status
    const handleStatusChange = async (orderId, newStatus) => {
        try {
            setUpdatingId(orderId);

            await updateOrderStatus(orderId, newStatus);

            setOrderList((prevOrders) =>
                prevOrders.map((order) =>
                    order._id === orderId
                        ? { ...order, orderStatus: newStatus }
                        : order
                )
            );

            toast.success("Order status updated successfully!");
        } catch (error) {
            console.error("Order status update error:", error);
            toast.error(error.message || "Failed to update order status");
        } finally {
            setUpdatingId(null);
        }
    };

    // Format Date
    const formatDate = (date) => {
        if (!date) return "N/A";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "N/A";

        return parsedDate.toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    // Filter Count
    const getFilterCount = (filterValue) => {
        if (filterValue === "all") return totalOrders;

        return orderList.filter((order) => {
            const status = getStatus(order.orderStatus);

            if (filterValue === "rejected") {
                return ["rejected", "cancelled", "canceled"].includes(status);
            }

            return status === filterValue;
        }).length;
    };

    return (
        <main className="min-h-screen w-full bg-[#fffaf6] p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-[#51483f] sm:text-3xl">
                        All Orders
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage and track all customer orders.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#f1e5dc] bg-white px-4 py-3 text-sm text-[#51483f] shadow-sm">
                    <ShoppingBag size={18} className="text-[#cf4632]" />
                    <span className="font-medium">
                        Order Management
                    </span>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-2xl border border-[#f1e5dc] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">
                                        {stat.title}
                                    </p>

                                    <h2 className="mt-3 text-2xl font-bold text-[#51483f]">
                                        {stat.value.toLocaleString()}
                                    </h2>
                                </div>

                                <div
                                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                                >
                                    <Icon size={23} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Orders Section */}
            <section className="rounded-2xl border border-[#f1e5dc] bg-white p-4 shadow-sm sm:p-6">

                {/* Section Header */}
                <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-[#51483f]">
                            Order List
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            View and update customer order status.
                        </p>
                    </div>

                    <div className="relative w-full lg:max-w-sm">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search order, customer or email..."
                            className="w-full rounded-xl border border-[#f1e5dc] bg-[#fffaf6] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#cf4632] focus:ring-2 focus:ring-[#cf4632]/10"
                        />
                    </div>
                </div>

                {/* Filters */}
                <div className="mb-6 flex flex-wrap gap-2">
                    {filters.map((filter) => (
                        <button
                            key={filter.value}
                            type="button"
                            onClick={() => setActiveFilter(filter.value)}
                            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                                activeFilter === filter.value
                                    ? "bg-[#cf4632] text-white shadow-sm"
                                    : "border border-[#f1e5dc] bg-white text-gray-600 hover:border-[#cf4632] hover:text-[#cf4632]"
                            }`}
                        >
                            {filter.label}

                            <span className="ml-2">
                                ({getFilterCount(filter.value)})
                            </span>
                        </button>
                    ))}
                </div>

                {/* Results Count */}
                <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                        Showing{" "}
                        <span className="font-semibold text-[#51483f]">
                            {filteredOrders.length}
                        </span>{" "}
                        orders
                    </p>

                    <button
                        type="button"
                        onClick={() => {
                            setSearch("");
                            setActiveFilter("all");
                        }}
                        className="flex items-center gap-2 text-sm font-medium text-[#cf4632] hover:text-[#b93625]"
                    >
                        <RefreshCw size={14} />
                        Reset filters
                    </button>
                </div>

                {/* Orders Table */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-237.5 text-left">
                        <thead>
                            <tr className="border-y border-[#f1e5dc] bg-[#fffaf6] text-xs uppercase tracking-wider text-gray-500">
                                <th className="px-4 py-4 font-semibold">Order ID</th>
                                <th className="px-4 py-4 font-semibold">Customer</th>
                                <th className="px-4 py-4 font-semibold">Menu Item</th>
                                <th className="px-4 py-4 font-semibold">Date</th>
                                <th className="px-4 py-4 font-semibold">Amount</th>
                                <th className="px-4 py-4 font-semibold">Status</th>
                                <th className="px-4 py-4 font-semibold">Update Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#f1e5dc]">
                            {filteredOrders.map((order) => {
                                const status = getStatus(order.orderStatus);

                                return (
                                    <tr
                                        key={order._id}
                                        className="transition hover:bg-[#fffaf6]"
                                    >
                                        {/* Order ID */}
                                        <td className="px-4 py-5">
                                            <span className="font-bold text-[#cf4632]">
                                                #{order.orderNumber || "N/A"}
                                            </span>
                                        </td>

                                        {/* Customer */}
                                        <td className="px-4 py-5">
                                            <div className="flex items-start gap-2">
                                                <User
                                                    size={17}
                                                    className="mt-0.5 text-gray-400"
                                                />

                                                <div>
                                                    <p className="font-semibold text-[#51483f]">
                                                        {order.details?.name || "Customer"}
                                                    </p>

                                                    <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                                                        <Mail size={12} />
                                                        {order.email || "N/A"}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Menu Item */}
                                        <td className="px-4 py-5">
                                            <p className="font-medium text-[#51483f]">
                                                {order.menuName || "Menu Item"}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {order.category || ""}
                                            </p>
                                        </td>

                                        {/* Date */}
                                        <td className="px-4 py-5">
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <CalendarDays
                                                    size={15}
                                                    className="text-gray-400"
                                                />
                                                {formatDate(order.date)}
                                            </div>
                                        </td>

                                        {/* Amount */}
                                        <td className="px-4 py-5">
                                            <span className="font-bold text-[#51483f]">
                                                ${Number(order.price || 0).toFixed(2)}
                                            </span>
                                        </td>

                                        {/* Current Status */}
                                        <td className="px-4 py-5">
                                            <span
                                                className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
                                                    statusStyles[status] ||
                                                    statusStyles.processing
                                                }`}
                                            >
                                                {status === "rejected"
                                                    ? "Rejected / Cancelled"
                                                    : status}
                                            </span>
                                        </td>

                                        {/* Update Status */}
                                        <td className="px-4 py-5">
                                            <select
                                                value={status}
                                                disabled={updatingId === order._id}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        order._id,
                                                        e.target.value
                                                    )
                                                }
                                                className="w-40 rounded-lg border border-[#f1e5dc] bg-white px-3 py-2 text-sm text-[#51483f] outline-none transition focus:border-[#cf4632] disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="processing">Processing</option>
                                                <option value="confirmed">Confirm</option>
                                                <option value="delivered">Delivered</option>
                                                <option value="rejected">Rejected / Cancelled</option>
                                            </select>

                                            {updatingId === order._id && (
                                                <p className="mt-1 text-xs text-[#cf4632]">
                                                    Updating...
                                                </p>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    {/* Empty State */}
                    {filteredOrders.length === 0 && (
                        <div className="py-16 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
                                <ShoppingBag
                                    size={28}
                                    className="text-[#cf4632]"
                                />
                            </div>

                            <h3 className="mt-4 text-lg font-bold text-[#51483f]">
                                No Orders Found
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                No orders match your search or selected filter.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};

export default AllOrdersSection;
