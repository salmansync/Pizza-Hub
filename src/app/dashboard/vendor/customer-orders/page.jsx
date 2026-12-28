
"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
    Pizza,
    CircleUserRound,
    Clock,
    CheckCircle,
    XCircle,
    Loader2,
    ShoppingBag,
    CalendarDays,
    User,
    MapPin,
    RefreshCw,
} from "lucide-react";

import { useSession } from "@/lib/auth-client";
import {
    updateVendorOrderStatus,
} from "@/lib/getActions/orders";

import { toast } from "react-toastify";
import { getVendorOrders } from "@/lib/api/orders";

const CustomerOrderPage = () => {
    const { data: session, isPending } = useSession();

    const email = session?.user?.email;
    const role = session?.user?.role;

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    // Load vendor orders
    const fetchOrders = useCallback(async () => {
        if (!email || role !== "vendor") {
            setOrders([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);

            const data = await getVendorOrders(email);

            setOrders(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to load vendor orders:", error);
            toast.error(error.message || "Failed to load orders");
        } finally {
            setLoading(false);
        }
    }, [email, role]);

    useEffect(() => {
        if (!isPending) {
            fetchOrders();
        }
    }, [isPending, fetchOrders]);

    // Accept / Reject order
    const handleOrderStatus = async (id, status) => {
        try {
            setUpdatingId(id);

            await updateVendorOrderStatus(id, email, status);

            setOrders((prevOrders) =>
                prevOrders.map((order) =>
                    order._id === id
                        ? { ...order, orderStatus: status }
                        : order
                )
            );

            toast.success(
                status === "confirmed"
                    ? "Order accepted successfully!"
                    : "Order rejected successfully!"
            );

        } catch (error) {
            console.error("Order update error:", error);
            toast.error(error.message || "Failed to update order");
        } finally {
            setUpdatingId(null);
        }
    };

    // Loading state
    if (isPending || loading) {
        return (
            <div className="min-h-screen bg-[#fcfaf4] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                    <Loader2 className="animate-spin text-[#a64b37]" size={32} />
                    <p className="text-sm text-[#817a70]">
                        Loading customer orders...
                    </p>
                </div>
            </div>
        );
    }

    // Vendor role check
    if (!email || role !== "vendor") {
        return (
            <div className="min-h-screen bg-[#fcfaf4] flex items-center justify-center px-5">
                <div className="bg-white border border-[#e7e2d8] rounded-xl p-8 text-center max-w-md w-full">
                    <CircleUserRound
                        size={35}
                        className="text-[#b85b43] mx-auto mb-4"
                    />

                    <h2 className="font-serif text-xl font-bold text-[#29231e]">
                        Vendor Access Required
                    </h2>

                    <p className="text-sm text-[#817a70] mt-2">
                        Please log in with a vendor account to view customer orders.
                    </p>
                </div>
            </div>
        );
    }

    const pendingOrders = orders.filter(
        (order) => order.orderStatus === "processing"
    );

    const confirmedOrders = orders.filter(
        (order) => order.orderStatus === "confirmed"
    );

    const rejectedOrders = orders.filter(
        (order) => order.orderStatus === "rejected"
    );

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-BD", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case "confirmed":
                return "bg-green-50 text-green-700 border-green-200";

            case "rejected":
                return "bg-red-50 text-red-700 border-red-200";

            case "delivered":
                return "bg-blue-50 text-blue-700 border-blue-200";

            default:
                return "bg-orange-50 text-orange-700 border-orange-200";
        }
    };

    return (
        <div className="min-h-screen bg-[#fcfaf4] border border-[#e9e5dc] px-6 md:px-11 py-10">

            <div className="max-w-310 mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">

                    <div>
                        <p className="text-[#a64b37] text-xs font-bold tracking-[2.5px] uppercase mb-3">
                            Your Pizzeria
                        </p>

                        <h1 className="font-serif text-3xl md:text-[34px] text-[#29231e] leading-tight">
                            Customer Orders
                        </h1>

                        <p className="text-sm text-[#817a70] mt-1">
                            Here’s what’s happening at your shop today.
                        </p>
                    </div>

                    <button
                        onClick={fetchOrders}
                        disabled={loading}
                        className="flex items-center justify-center gap-3 border border-[#d9d2c5] rounded-xl px-5 py-3 text-sm font-medium text-[#302820] hover:bg-[#f3efe6] transition"
                    >
                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh Orders
                    </button>

                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">

                    <div className="bg-white border border-[#e7e2d8] rounded-xl p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-[#817a70]">
                                Pending Orders
                            </p>
                            <Clock size={19} className="text-orange-500" />
                        </div>

                        <h2 className="text-2xl font-bold text-[#29231e] mt-3">
                            {pendingOrders.length}
                        </h2>
                    </div>

                    <div className="bg-white border border-[#e7e2d8] rounded-xl p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-[#817a70]">
                                Accepted Orders
                            </p>
                            <CheckCircle size={19} className="text-green-600" />
                        </div>

                        <h2 className="text-2xl font-bold text-[#29231e] mt-3">
                            {confirmedOrders.length}
                        </h2>
                    </div>

                    <div className="bg-white border border-[#e7e2d8] rounded-xl p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-[#817a70]">
                                Rejected Orders
                            </p>
                            <XCircle size={19} className="text-red-500" />
                        </div>

                        <h2 className="text-2xl font-bold text-[#29231e] mt-3">
                            {rejectedOrders.length}
                        </h2>
                    </div>

                </div>

                {/* Orders Card */}
                <div className="bg-white border border-[#e7e2d8] rounded-xl min-h-60 p-5 md:p-6">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">

                        <div>
                            <h2 className="font-serif text-xl font-bold text-[#29231e]">
                                Orders for your shop
                            </h2>

                            <p className="text-xs text-[#817a70] mt-1">
                                Accept or reject pending requests. Decisions are final.
                            </p>
                        </div>

                        <div className="text-xs font-semibold text-[#a64b37] bg-[#fcf1eb] px-3 py-2 rounded-lg">
                            {orders.length} Total Orders
                        </div>

                    </div>

                    {/* Empty State */}
                    {orders.length === 0 ? (

                        <div className="flex flex-col items-center justify-center pt-10 pb-7">

                            <Pizza
                                size={30}
                                strokeWidth={1.8}
                                className="text-[#b85b43] mb-3"
                            />

                            <h3 className="font-serif text-lg font-bold text-[#29231e]">
                                No customer orders yet.
                            </h3>

                            <p className="text-xs text-[#817a70] mt-2">
                                Good things are on the way.
                            </p>

                        </div>

                    ) : (

                        <div className="space-y-4">

                            {orders.map((order) => {

                                const isUpdating = updatingId === order._id;

                                return (
                                    <div
                                        key={order._id}
                                        className="border border-[#e9e5dc] rounded-xl p-4 md:p-5 hover:border-[#d9c8b9] transition"
                                    >

                                        {/* Order Header */}
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">

                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <ShoppingBag
                                                        size={17}
                                                        className="text-[#a64b37]"
                                                    />

                                                    <h3 className="font-bold text-[#29231e]">
                                                        Order #{order.orderNumber || "N/A"}
                                                    </h3>
                                                </div>

                                                <p className="text-xs text-[#817a70] mt-2 flex items-center gap-1">
                                                    <CalendarDays size={13} />
                                                    {formatDate(order.date)}
                                                </p>
                                            </div>

                                            <span
                                                className={`w-fit px-3 py-1.5 rounded-full border text-xs font-semibold capitalize ${getStatusStyle(order.orderStatus)}`}
                                            >
                                                {order.orderStatus || "processing"}
                                            </span>

                                        </div>

                                        <div className="border-t border-[#eee9e0] pt-4">

                                            {/* Customer Details */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

                                                <div className="flex items-start gap-2">
                                                    <User
                                                        size={16}
                                                        className="text-[#a64b37] mt-0.5"
                                                    />

                                                    <div>
                                                        <p className="text-xs text-[#817a70]">
                                                            Customer
                                                        </p>

                                                        <p className="text-sm font-semibold text-[#29231e]">
                                                            {order.details?.name || order.name || "Customer"}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-start gap-2">
                                                    <MapPin
                                                        size={16}
                                                        className="text-[#a64b37] mt-0.5"
                                                    />

                                                    <div>
                                                        <p className="text-xs text-[#817a70]">
                                                            Location
                                                        </p>

                                                        <p className="text-sm font-semibold text-[#29231e]">
                                                            {order.location || "Not provided"}
                                                        </p>
                                                    </div>
                                                </div>

                                            </div>

                                            {/* Menu Details */}
                                            <div className="mt-4 bg-[#fcfaf4] rounded-lg p-4">

                                                <div className="flex justify-between items-center gap-3">

                                                    <div>
                                                        <p className="text-xs text-[#817a70] mb-1">
                                                            Menu Item
                                                        </p>

                                                        <h4 className="font-semibold text-sm text-[#29231e]">
                                                            {order.menuName || "Pizza"}
                                                        </h4>

                                                        <p className="text-xs text-[#817a70] mt-1">
                                                            Quantity: {order.quantity || 1}
                                                        </p>
                                                    </div>

                                                    <div className="text-right">
                                                        <p className="text-xs text-[#817a70]">
                                                            Total Amount
                                                        </p>

                                                        <p className="font-bold text-lg text-[#a64b37] mt-1">
                                                            ৳{Number(order.price || 0).toLocaleString("en-BD")}
                                                        </p>
                                                    </div>

                                                </div>

                                            </div>

                                            {/* Accept / Reject */}
                                            {order.orderStatus === "processing" && (

                                                <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4">

                                                    <button
                                                        onClick={() =>
                                                            handleOrderStatus(
                                                                order._id,
                                                                "rejected"
                                                            )
                                                        }
                                                        disabled={isUpdating}
                                                        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-red-200 text-red-600 text-sm font-semibold hover:bg-red-50 transition disabled:opacity-50"
                                                    >
                                                        {isUpdating ? (
                                                            <Loader2 size={16} className="animate-spin" />
                                                        ) : (
                                                            <XCircle size={16} />
                                                        )}

                                                        Reject Order
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleOrderStatus(
                                                                order._id,
                                                                "confirmed"
                                                            )
                                                        }
                                                        disabled={isUpdating}
                                                        className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#a64b37] text-white text-sm font-semibold hover:bg-[#8f3e2e] transition disabled:opacity-50"
                                                    >
                                                        {isUpdating ? (
                                                            <Loader2 size={16} className="animate-spin" />
                                                        ) : (
                                                            <CheckCircle size={16} />
                                                        )}

                                                        Accept Order
                                                    </button>

                                                </div>

                                            )}

                                        </div>

                                    </div>
                                );
                            })}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
};

export default CustomerOrderPage;
