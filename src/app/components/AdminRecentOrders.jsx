
"use client";

import React, { useMemo, useState } from "react";
import {
    Search,
    ShoppingBag,
    CalendarDays,
    User,
} from "lucide-react";

const filters = [
    "All",
    "Pending",
    "Processing",
    "Confirm",
    "Delivered",
    "Rejected / Cancelled",
];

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

const AdminRecentOrders = ({ orders = [] }) => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [search, setSearch] = useState("");

    // Status Counts
    const pendingCount = orders.filter(
        (order) => getStatus(order.orderStatus) === "pending"
    ).length;

    const processingCount = orders.filter(
        (order) => getStatus(order.orderStatus) === "processing"
    ).length;

    const confirmCount = orders.filter(
        (order) => getStatus(order.orderStatus) === "confirmed"
    ).length;

    const deliveredCount = orders.filter(
        (order) => getStatus(order.orderStatus) === "delivered"
    ).length;

    const rejectedCount = orders.filter((order) =>
        ["rejected", "cancelled"].includes(getStatus(order.orderStatus))
    ).length;

    // Search and Filter
    const filteredOrders = useMemo(() => {
        return orders
            .filter((order) => {
                const status = getStatus(order.orderStatus);

                let matchesFilter = true;

                if (activeFilter === "Pending") {
                    matchesFilter = status === "pending";
                } else if (activeFilter === "Processing") {
                    matchesFilter = status === "processing";
                } else if (activeFilter === "Confirm") {
                    matchesFilter = status === "confirmed";
                } else if (activeFilter === "Delivered") {
                    matchesFilter = status === "delivered";
                } else if (activeFilter === "Rejected / Cancelled") {
                    matchesFilter = ["rejected", "cancelled"].includes(status);
                }

                const searchValue = search.toLowerCase();

                const matchesSearch = [
                    order.orderNumber,
                    order.details?.name,
                    order.email,
                    order.menuName,
                ].some((value) =>
                    String(value || "")
                        .toLowerCase()
                        .includes(searchValue)
                );

                return matchesFilter && matchesSearch;
            })
            .sort(
                (a, b) =>
                    new Date(b.date || 0) - new Date(a.date || 0)
            );
    }, [orders, activeFilter, search]);

    return (
        <div className="w-full overflow-hidden rounded-2xl border border-[#f1e5dc] bg-white shadow-sm">

            {/* Header */}
            <div className="flex flex-col gap-4 border-b border-[#f1e5dc] p-5">

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-[#51483f]">
                            Recent Orders
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Latest customer orders overview.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-semibold text-[#cf4632]">
                        <ShoppingBag size={17} />
                        {orders.length} Total Orders
                    </div>
                </div>

                {/* Order Status Counts */}
                <div className="flex flex-wrap items-center gap-2">

                    <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-gray-500" />
                        <span className="text-xs font-semibold text-gray-700">
                            Pending: {pendingCount}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg bg-yellow-50 px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-yellow-500" />
                        <span className="text-xs font-semibold text-yellow-700">
                            Processing: {processingCount}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                        <span className="text-xs font-semibold text-blue-700">
                            Confirm: {confirmCount}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-green-600" />
                        <span className="text-xs font-semibold text-green-700">
                            Delivered: {deliveredCount}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-red-600" />
                        <span className="text-xs font-semibold text-red-700">
                            Rejected / Cancelled: {rejectedCount}
                        </span>
                    </div>

                </div>

                {/* Search */}
                <div className="relative">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search order, customer or menu..."
                        className="w-full rounded-xl border border-[#f1e5dc] bg-[#fffaf6] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#cf4632]"
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-2">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            onClick={() => setActiveFilter(filter)}
                            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                                activeFilter === filter
                                    ? "bg-[#cf4632] text-white"
                                    : "bg-[#fffaf6] text-[#51483f] hover:bg-[#fce9df]"
                            }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-212.5 text-left">
                    <thead className="bg-[#fffaf6]">
                        <tr className="text-xs uppercase tracking-wider text-gray-500">
                            <th className="px-5 py-4">Order ID</th>
                            <th className="px-5 py-4">Customer</th>
                            <th className="px-5 py-4">Menu Item</th>
                            <th className="px-5 py-4">Amount</th>
                            <th className="px-5 py-4">Date</th>
                            <th className="px-5 py-4">Status</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[#f5eee8]">
                        {filteredOrders.length > 0 ? (
                            filteredOrders.map((order) => {
                                const status = getStatus(order.orderStatus);

                                return (
                                    <tr
                                        key={order._id}
                                        className="transition hover:bg-[#fffaf6]/70"
                                    >
                                        <td className="px-5 py-4">
                                            <span className="font-bold text-[#cf4632]">
                                                #{order.orderNumber || "—"}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fce9df] text-[#cf4632]">
                                                    <User size={17} />
                                                </div>

                                                <div>
                                                    <p className="text-sm font-semibold text-[#51483f]">
                                                        {order.details?.name || "Unknown"}
                                                    </p>

                                                    <p className="text-xs text-gray-500">
                                                        {order.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div>
                                                <p className="text-sm font-semibold text-[#51483f]">
                                                    {order.menuName || "Unknown Item"}
                                                </p>

                                                <p className="text-xs text-gray-500">
                                                    {order.category}
                                                </p>
                                            </div>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="text-sm font-bold text-[#51483f]">
                                                ${Number(order.price || 0).toFixed(2)}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                                <CalendarDays size={15} />
                                                {order.date
                                                    ? new Date(order.date).toLocaleDateString()
                                                    : "N/A"}
                                            </div>
                                        </td>

                                        {/* Read Only Status */}
                                        <td className="px-5 py-4">
                                            <span
                                                className={`w-fit rounded-full px-3 py-1 text-xs font-bold capitalize ${
                                                    statusStyles[status]
                                                }`}
                                            >
                                                {status === "confirmed"
                                                    ? "Confirm"
                                                    : status === "rejected"
                                                        ? "Rejected"
                                                        : status === "cancelled"
                                                            ? "Cancelled"
                                                            : status}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan="6" className="px-5 py-12 text-center">
                                    <div className="flex flex-col items-center gap-2">
                                        <ShoppingBag
                                            size={35}
                                            className="text-gray-300"
                                        />

                                        <p className="font-semibold text-[#51483f]">
                                            No orders found
                                        </p>

                                        <p className="text-sm text-gray-400">
                                            Try another search or filter.
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Footer */}
            <div className="border-t border-[#f1e5dc] px-5 py-4">
                <p className="text-sm text-gray-500">
                    Showing{" "}
                    <span className="font-bold text-[#51483f]">
                        {filteredOrders.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-bold text-[#51483f]">
                        {orders.length}
                    </span>{" "}
                    orders
                </p>
            </div>
        </div>
    );
};

export default AdminRecentOrders;
