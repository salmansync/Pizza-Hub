
"use client";

import React, { useEffect, useState } from "react";
import {
    Users,
    UserRound,
    Store,
    ShieldCheck,
    Search,
    Mail,
    CalendarDays,
    Trash2,
    Pencil,
    Loader2,
} from "lucide-react";
import { toast } from "react-toastify";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { getUser } from "@/lib/api/orders";
import { updateUser, deleteUser } from "@/lib/getActions/orders";

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [updatingId, setUpdatingId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    // Load users
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await getUser();
                setUsers(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error(error);
                toast.error("Failed to load users!");
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    // Stats
    const totalUsers = users.length;

    const totalCustomers = users.filter(
        (user) => user.role?.toLowerCase() === "customer"
    ).length;

    const totalVendors = users.filter(
        (user) => user.role?.toLowerCase() === "vendor"
    ).length;

    const totalAdmins = users.filter(
        (user) => user.role?.toLowerCase() === "admin"
    ).length;

    const stats = [
        {
            title: "Total Users",
            value: totalUsers,
            icon: Users,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Customers",
            value: totalCustomers,
            icon: UserRound,
            color: "bg-green-50 text-green-600",
        },
        {
            title: "Vendors",
            value: totalVendors,
            icon: Store,
            color: "bg-orange-50 text-[#cf4632]",
        },
        {
            title: "Admins",
            value: totalAdmins,
            icon: ShieldCheck,
            color: "bg-purple-50 text-purple-600",
        },
    ];

    // Role style
    const getRoleStyle = (role) => {
        switch (role?.toLowerCase()) {
            case "admin":
                return "bg-purple-50 text-purple-700";
            case "vendor":
                return "bg-orange-50 text-[#cf4632]";
            default:
                return "bg-blue-50 text-blue-700";
        }
    };

    // Status style
    const getStatusStyle = (status) => {
        return status?.toLowerCase() === "active"
            ? "bg-green-50 text-green-700"
            : "bg-gray-100 text-gray-600";
    };

    // Date format
    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "2-digit",
        });
    };

    // Search
    const filteredUsers = users.filter((user) => {
        const searchValue = search.toLowerCase();

        return (
            user.name?.toLowerCase().includes(searchValue) ||
            user.email?.toLowerCase().includes(searchValue) ||
            user.role?.toLowerCase().includes(searchValue)
        );
    });

    // Change role locally
    const handleRoleChange = (userId, newRole) => {
        setUsers((previousUsers) =>
            previousUsers.map((user) =>
                user._id === userId
                    ? { ...user, selectedRole: newRole }
                    : user
            )
        );
    };

    // Update user
    const handleUpdateRole = async (user) => {
        const newRole = user.selectedRole || user.role || "customer";

        if (newRole === user.role) {
            toast.info("No changes found!");
            return;
        }

        try {
            setUpdatingId(user._id);

            await updateUser(user._id, newRole);

            setUsers((previousUsers) =>
                previousUsers.map((item) =>
                    item._id === user._id
                        ? {
                            ...item,
                            role: newRole,
                            selectedRole: newRole,
                        }
                        : item
                )
            );

            toast.success("User role updated successfully!");
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Failed to update user!");
        } finally {
            setUpdatingId(null);
        }
    };

    // Delete user
    const handleDeleteUser = async (user) => {
        try {
            setDeletingId(user._id);

            await deleteUser(user._id);

            setUsers((previousUsers) =>
                previousUsers.filter((item) => item._id !== user._id)
            );

            toast.success("User deleted successfully!");
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Failed to delete user!");
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="min-h-screen w-full space-y-8 bg-[#fffaf6] p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-[#51483f] sm:text-3xl">
                        Users Management
                    </h1>
                    <p className="mt-1 text-sm text-[#8c8177]">
                        Manage all customers, vendors and administrators.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#f0e2d6] bg-white px-4 py-3 text-sm text-[#51483f]">
                    <Users size={18} className="text-[#cf4632]" />
                    All Registered Users
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-2xl border border-[#f0e2d6] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                                <Icon size={23} />
                            </div>

                            <p className="mt-5 text-sm font-medium text-[#8c8177]">
                                {stat.title}
                            </p>

                            <h2 className="mt-1 text-2xl font-bold text-[#51483f]">
                                {stat.value.toLocaleString()}
                            </h2>
                        </div>
                    );
                })}
            </div>

            {/* Users Table */}
            <div className="overflow-hidden rounded-2xl border border-[#f0e2d6] bg-white shadow-sm">

                {/* Table Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-[#f0e2d6] p-5 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-lg font-bold text-[#51483f]">
                            All Users
                        </h2>
                        <p className="mt-1 text-sm text-[#8c8177]">
                            View and manage registered users.
                        </p>
                    </div>

                    <div className="relative">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b9086]"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search users..."
                            className="h-11 w-full rounded-xl border border-[#eaded4] bg-[#fffaf6] pl-10 pr-4 text-sm outline-none transition focus:border-[#cf4632] sm:w-64"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-225 text-left">
                        <thead>
                            <tr className="bg-[#fffaf6] text-xs uppercase text-[#9b9086]">
                                <th className="px-6 py-4 font-semibold">User</th>
                                <th className="px-6 py-4 font-semibold">Role</th>
                                <th className="px-6 py-4 font-semibold">Joined Date</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 text-right font-semibold">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center">
                                        <Loader2
                                            className="mx-auto animate-spin text-[#cf4632]"
                                            size={28}
                                        />
                                        <p className="mt-3 text-sm text-[#8c8177]">
                                            Loading users...
                                        </p>
                                    </td>
                                </tr>
                            ) : filteredUsers.length > 0 ? (
                                filteredUsers.map((user) => {
                                    const name = user.name || "Unknown User";
                                    const role = user.role || "customer";
                                    const status = user.status || "Registered";

                                    return (
                                        <tr
                                            key={user._id}
                                            className="border-t border-[#f7eee7] transition hover:bg-[#fffaf6]"
                                        >
                                            {/* User */}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff0e8] font-bold text-[#cf4632]">
                                                        {name.charAt(0).toUpperCase()}
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-semibold text-[#51483f]">
                                                            {name}
                                                        </p>

                                                        <p className="mt-1 flex items-center gap-1 text-xs text-[#8c8177]">
                                                            <Mail size={12} />
                                                            {user.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Role */}
                                            <td className="px-6 py-4">
                                                <select
                                                    value={user.selectedRole ?? role}
                                                    disabled={updatingId === user._id}
                                                    onChange={(e) =>
                                                        handleRoleChange(
                                                            user._id,
                                                            e.target.value
                                                        )
                                                    }
                                                    className={`rounded-full border-0 px-3 py-2 text-xs font-semibold capitalize outline-none ${getRoleStyle(user.selectedRole ?? role)}`}
                                                >
                                                    <option value="customer">Customer</option>
                                                    <option value="vendor">Vendor</option>
                                                    <option value="admin">Admin</option>
                                                </select>
                                            </td>

                                            {/* Joined Date */}
                                            <td className="px-6 py-4">
                                                <span className="flex items-center gap-2 text-sm text-[#8c8177]">
                                                    <CalendarDays size={15} />
                                                    {formatDate(user.createdAt || user.created_at)}
                                                </span>
                                            </td>

                                            {/* Status */}
                                            <td className="px-6 py-4">
                                                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(status)}`}>
                                                    {status}
                                                </span>
                                            </td>

                                            {/* Actions */}
                                            {/* Actions */}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-2">

                                                    {/* Update Button */}
                                                    <button
                                                        onClick={() => handleUpdateRole(user)}
                                                        disabled={
                                                            updatingId === user._id ||
                                                            deletingId === user._id
                                                        }
                                                        className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100 disabled:opacity-50"
                                                    >
                                                        {updatingId === user._id ? (
                                                            <Loader2 size={14} className="animate-spin" />
                                                        ) : (
                                                            <Pencil size={14} />
                                                        )}
                                                        Update
                                                    </button>

                                                    {/* Delete Confirmation Dialog */}
                                                    <AlertDialog>
                                                        <AlertDialogTrigger
                                                            render={
                                                                <button
                                                                    type="button"
                                                                    disabled={
                                                                        deletingId === user._id ||
                                                                        updatingId === user._id
                                                                    }
                                                                    className="flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                                                                >
                                                                    <Trash2 size={14} />
                                                                    Delete
                                                                </button>
                                                            }
                                                        />

                                                        <AlertDialogContent>
                                                            <AlertDialogHeader>
                                                                <AlertDialogTitle>
                                                                    Are you sure you want to delete?
                                                                </AlertDialogTitle>

                                                                <AlertDialogDescription>
                                                                    This will permanently delete{" "}
                                                                    <span className="font-semibold text-foreground">
                                                                        {user.name || user.email}
                                                                    </span>
                                                                    . This action cannot be undone.
                                                                </AlertDialogDescription>
                                                            </AlertDialogHeader>

                                                            <AlertDialogFooter>
                                                                <AlertDialogCancel>
                                                                    Cancel
                                                                </AlertDialogCancel>

                                                                <AlertDialogAction
                                                                    onClick={() => handleDeleteUser(user)}
                                                                    className="bg-red-600 text-white hover:bg-red-700"
                                                                >
                                                                    Yes, Delete
                                                                </AlertDialogAction>
                                                            </AlertDialogFooter>
                                                        </AlertDialogContent>
                                                    </AlertDialog>

                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td
                                        colSpan={5}
                                        className="px-6 py-12 text-center text-sm text-[#8c8177]"
                                    >
                                        {search
                                            ? "No matching users found."
                                            : "No users found."}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Footer */}
                <div className="flex flex-col justify-between gap-3 border-t border-[#f0e2d6] p-5 sm:flex-row sm:items-center">
                    <p className="text-sm text-[#8c8177]">
                        Showing {filteredUsers.length} of {totalUsers} users
                    </p>
                </div>

            </div>
        </div>
    );
};

export default UsersPage;
