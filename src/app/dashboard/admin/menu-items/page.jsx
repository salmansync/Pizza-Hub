
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
    Plus,
    Pizza,
    Pencil,
    Trash2,
    Loader2,
    MapPin,
    Search,
    X,
    Save,
    RefreshCw,
    User,
} from "lucide-react";

import { toast } from "react-toastify";

import {
    getAdminMenus
} from "@/lib/getActions/adminMenus";

import {
    updateMenu,
    deleteMenu,
} from "@/lib/getActions/orders";


// ==========================================
// Update Menu Dialog
// ==========================================

const UpdateMenuDialog = ({ menu, onClose, onUpdate, updating }) => {
    const [formData, setFormData] = useState({
        name: menu?.name || "",
        category: menu?.category || "",
        description: menu?.description || "",
        location: menu?.location || "",
        price: menu?.price || "",
        imageUrl: menu?.imageUrl || "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onUpdate(menu._id, {
            ...formData,
            price: Number(formData.price),
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-[#51483f]">
                        Update Menu
                    </h2>

                    <button
                        onClick={onClose}
                        type="button"
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#51483f]">
                            Menu Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#cf4632]"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#51483f]">
                            Category
                        </label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#cf4632]"
                        >
                            <option value="">Select Category</option>
                            <option value="Classic Pizzas">Classic Pizzas</option>
                            <option value="Vegetarian Pizzas">Vegetarian Pizzas</option>
                            <option value="Meat Lovers">Meat Lovers</option>
                            <option value="Specialty / Gourmet Pizzas">
                                Specialty / Gourmet Pizzas
                            </option>
                            <option value="Sides & Appetizers">
                                Sides & Appetizers
                            </option>
                            <option value="Beverages & Desserts">
                                Beverages & Desserts
                            </option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#51483f]">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#cf4632]"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-[#51483f]">
                                Location
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#cf4632]"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-semibold text-[#51483f]">
                                Price
                            </label>

                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                min="0"
                                required
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#cf4632]"
                            />
                        </div>

                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-semibold text-[#51483f]">
                            Image URL
                        </label>

                        <input
                            type="url"
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            required
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#cf4632]"
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-600 hover:bg-gray-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={updating}
                            className="flex items-center gap-2 rounded-xl bg-[#cf4632] px-5 py-3 font-semibold text-white hover:bg-[#b93625] disabled:opacity-60"
                        >
                            {updating ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                <Save size={18} />
                            )}

                            Update Menu
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
};


// ==========================================
// Delete Menu Dialog
// ==========================================

const DeleteMenuDialog = ({ menu, onClose, onDelete, deleting }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
                    <Trash2 size={23} />
                </div>

                <h2 className="text-xl font-bold text-[#51483f]">
                    Delete Menu?
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    Are you sure you want to delete{" "}
                    <span className="font-bold text-[#51483f]">
                        {menu?.name}
                    </span>
                    ? This action cannot be undone.
                </p>

                <div className="mt-6 flex justify-end gap-3">

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-600 hover:bg-gray-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={() => onDelete(menu._id)}
                        disabled={deleting}
                        className="flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600 disabled:opacity-60"
                    >
                        {deleting && (
                            <Loader2 size={17} className="animate-spin" />
                        )}

                        Delete
                    </button>

                </div>
            </div>
        </div>
    );
};


// ==========================================
// Main Admin Menu Items Page
// ==========================================

const MenuItemsPage = () => {

    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const [selectedMenu, setSelectedMenu] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");


    // ==========================================
    // Fetch All Vendors' Menus
    // ==========================================

    const fetchMenuItems = useCallback(async () => {
        try {
            setLoading(true);

            // Admin Server Action
            const data = await getAdminMenus();

            const menus = Array.isArray(data)
                ? data
                : Array.isArray(data?.menus)
                    ? data.menus
                    : [];

            const formattedMenus = menus.map((item) => ({
                ...item,
                ...(item.menuData || {}),
                _id: item._id,
                email: item.email,
            }));

            setMenuItems(formattedMenus);

        } catch (error) {
            console.error("Failed to fetch menu items:", error);

            toast.error(
                error.message || "Failed to load menu items!"
            );

            setMenuItems([]);

        } finally {
            setLoading(false);
        }
    }, []);


    // Load Menu Items
    useEffect(() => {
        fetchMenuItems();
    }, [fetchMenuItems]);


    // ==========================================
    // Update Menu
    // ==========================================

    const handleUpdateMenu = async (id, updatedData) => {
        try {
            setUpdating(true);

            await updateMenu(id, updatedData);

            toast.success("Menu updated successfully!");

            setSelectedMenu(null);

            await fetchMenuItems();

        } catch (error) {
            console.error("Update menu error:", error);

            toast.error(
                error.message || "Failed to update menu!"
            );

        } finally {
            setUpdating(false);
        }
    };


    // ==========================================
    // Delete Menu
    // ==========================================

    const handleDeleteMenu = async (id) => {
        try {
            setDeleting(true);

            await deleteMenu(id);

            toast.success("Menu deleted successfully!");

            setDeleteTarget(null);

            await fetchMenuItems();

        } catch (error) {
            console.error("Delete menu error:", error);

            toast.error(
                error.message || "Failed to delete menu!"
            );

        } finally {
            setDeleting(false);
        }
    };


    // ==========================================
    // Search Menu
    // ==========================================

    const filteredMenus = menuItems.filter((menu) => {
        const search = searchTerm.toLowerCase();

        return (
            menu.name?.toLowerCase().includes(search) ||
            menu.category?.toLowerCase().includes(search) ||
            menu.location?.toLowerCase().includes(search) ||
            menu.email?.toLowerCase().includes(search)
        );
    });


    // ==========================================
    // Render UI
    // ==========================================

    return (
        <div className="min-h-screen bg-[#fcf9f3] p-5 md:p-8">

            {/* Header */}
            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                <div>
                    <p className="mb-2 text-sm font-bold tracking-[0.15em] text-[#cf4632] uppercase">
                        Admin Dashboard
                    </p>

                    <h1 className="text-3xl font-extrabold text-[#51483f]">
                        All Menu Items
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage all vendors menu items from one place.
                    </p>
                </div>

            </div>


            {/* Stats */}
            <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-semibold text-gray-500">
                                Total Menu Items
                            </p>

                            <h2 className="mt-2 text-3xl font-extrabold text-[#51483f]">
                                {menuItems.length}
                            </h2>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#cf4632]">
                            <Pizza size={25} />
                        </div>

                    </div>
                </div>


                <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-semibold text-gray-500">
                                Showing Results
                            </p>

                            <h2 className="mt-2 text-3xl font-extrabold text-[#51483f]">
                                {filteredMenus.length}
                            </h2>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#cf4632]">
                            <Search size={24} />
                        </div>

                    </div>
                </div>

            </div>


            {/* Search and Refresh */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row">

                <div className="relative flex-1">

                    <Search
                        size={19}
                        className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        placeholder="Search by menu name, category, location or vendor email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 bg-white py-3 pr-4 pl-11 outline-none focus:border-[#cf4632]"
                    />

                </div>

                <button
                    type="button"
                    onClick={fetchMenuItems}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-[#51483f] hover:bg-gray-50 disabled:opacity-60"
                >
                    <RefreshCw
                        size={18}
                        className={loading ? "animate-spin" : ""}
                    />

                    Refresh
                </button>

            </div>


            {/* Menu Items */}
            {loading ? (

                <div className="flex min-h-75 items-center justify-center">
                    <Loader2
                        size={35}
                        className="animate-spin text-[#cf4632]"
                    />
                </div>

            ) : filteredMenus.length === 0 ? (

                <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">

                    <Pizza
                        size={45}
                        className="mx-auto mb-4 text-gray-300"
                    />

                    <h3 className="text-xl font-bold text-[#51483f]">
                        {searchTerm ? "No Menu Found" : "No Menu Items Yet"}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                        {searchTerm
                            ? "Try searching with another keyword."
                            : "No menu items are available in the database."}
                    </p>

                </div>

            ) : (

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

                    {filteredMenus.map((menu) => (

                        <div
                            key={menu._id}
                            className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >

                            {/* Image */}
                            <div className="relative h-52 w-full bg-orange-50">

                                {menu.imageUrl ? (

                                    <Image
                                        src={menu.imageUrl}
                                        alt={menu.name || "Menu item"}
                                        fill
                                        unoptimized
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />

                                ) : (

                                    <div className="flex h-full items-center justify-center text-[#cf4632]">
                                        <Pizza size={50} />
                                    </div>

                                )}

                                <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#cf4632] shadow-sm">
                                    {menu.category || "Uncategorized"}
                                </span>

                            </div>


                            {/* Details */}
                            <div className="p-5">

                                <div className="mb-3 flex items-start justify-between gap-3">

                                    <h3 className="text-lg font-extrabold text-[#51483f]">
                                        {menu.name || "Untitled Menu"}
                                    </h3>

                                    <p className="shrink-0 text-lg font-extrabold text-[#cf4632]">
                                        ৳{Number(menu.price || 0).toLocaleString("en-BD")}
                                    </p>

                                </div>


                                <p className="mb-4 line-clamp-2 min-h-10 text-sm leading-6 text-gray-500">
                                    {menu.description || "No description available."}
                                </p>


                                <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
                                    <MapPin
                                        size={17}
                                        className="shrink-0 text-[#cf4632]"
                                    />
                                    {menu.location || "Location not available"}
                                </div>


                                {/* Vendor Email */}
                                <div className="mb-5 flex items-center gap-2 break-all text-xs text-gray-400">
                                    <User size={15} className="shrink-0 text-[#cf4632]" />
                                    {menu.email || "Vendor email unavailable"}
                                </div>


                                {/* Actions */}
                                <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">

                                    <button
                                        type="button"
                                        onClick={() => setSelectedMenu(menu)}
                                        className="flex items-center justify-center gap-2 rounded-xl bg-orange-50 px-3 py-3 text-sm font-bold text-[#cf4632] transition hover:bg-orange-100"
                                    >
                                        <Pencil size={16} />
                                        Update
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setDeleteTarget(menu)}
                                        className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-3 text-sm font-bold text-red-500 transition hover:bg-red-100"
                                    >
                                        <Trash2 size={16} />
                                        Delete
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}


            {/* Update Dialog */}
            {selectedMenu && (
                <UpdateMenuDialog
                    menu={selectedMenu}
                    onClose={() => setSelectedMenu(null)}
                    onUpdate={handleUpdateMenu}
                    updating={updating}
                />
            )}


            {/* Delete Dialog */}
            {deleteTarget && (
                <DeleteMenuDialog
                    menu={deleteTarget}
                    onClose={() => setDeleteTarget(null)}
                    onDelete={handleDeleteMenu}
                    deleting={deleting}
                />
            )}

        </div>
    );
};

export default MenuItemsPage;
