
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
    RefreshCw,
    X,
    AlertTriangle,
} from "lucide-react";

import { toast } from "react-toastify";
import { useSession } from "@/lib/auth-client";

import { getVendorMenu  } from "@/lib/api/orders";
import {
    updateMenu,
    deleteMenu,
} from "@/lib/getActions/orders";


// ===============================
// Update Menu Dialog
// ===============================
const UpdateMenuDialog = ({
    item,
    open,
    onOpenChange,
    onUpdated,
}) => {
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        description: "",
        location: "",
        price: "",
        imageUrl: "",
    });

    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        if (item) {
            setFormData({
                name: item.name || "",
                category: item.category || "",
                description: item.description || "",
                location: item.location || "",
                price: item.price || "",
                imageUrl: item.imageUrl || "",
            });
        }
    }, [item]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!item?._id) return;

        try {
            setUpdating(true);

            const updatedData = {
                ...formData,
                price: Number(formData.price),
            };

            await updateMenu(item._id, updatedData);

            toast.success("Menu item updated successfully!");

            onOpenChange(false);
            await onUpdated();

        } catch (error) {
            console.error("Update menu error:", error);

            toast.error(
                error.message || "Failed to update menu item."
            );

        } finally {
            setUpdating(false);
        }
    };

    if (!open || !item) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onMouseDown={(e) => {
                if (
                    e.target === e.currentTarget &&
                    !updating
                ) {
                    onOpenChange(false);
                }
            }}
        >
            <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl">

                {/* Dialog Header */}
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#e9e2d9] bg-white px-6 py-5">

                    <div>
                        <h2 className="text-xl md:text-2xl font-bold font-serif text-[#281d17]">
                            Update Menu Item
                        </h2>

                        <p className="text-sm text-[#82786f] mt-1">
                            Update your menu item information.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        disabled={updating}
                        className="rounded-lg p-2 text-[#82786f] hover:bg-[#fcf9f3] transition"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Update Form */}
                <form
                    onSubmit={handleSubmit}
                    className="p-6 space-y-4"
                >

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-semibold text-[#51483f] mb-2">
                            Menu Item Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter menu item name"
                            required
                            className="w-full rounded-xl border border-[#e9e2d9] px-4 py-3 text-sm outline-none focus:border-[#a94030]"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-semibold text-[#51483f] mb-2">
                            Category
                        </label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                            className="w-full rounded-xl border border-[#e9e2d9] bg-white px-4 py-3 text-sm outline-none focus:border-[#a94030]"
                        >
                            <option value="">Select category</option>

                            <option value="Classic Pizzas">
                                Classic Pizzas
                            </option>

                            <option value="Vegetarian Pizzas">
                                Vegetarian Pizzas
                            </option>

                            <option value="Meat Lovers">
                                Meat Lovers
                            </option>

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

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-semibold text-[#51483f] mb-2">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter menu description"
                            rows={3}
                            required
                            className="w-full resize-none rounded-xl border border-[#e9e2d9] px-4 py-3 text-sm outline-none focus:border-[#a94030]"
                        />
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-sm font-semibold text-[#51483f] mb-2">
                            Location
                        </label>

                        <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="Enter your shop location"
                            required
                            className="w-full rounded-xl border border-[#e9e2d9] px-4 py-3 text-sm outline-none focus:border-[#a94030]"
                        />
                    </div>

                    {/* Price */}
                    <div>
                        <label className="block text-sm font-semibold text-[#51483f] mb-2">
                            Price (৳)
                        </label>

                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="Enter price"
                            min="0"
                            required
                            className="w-full rounded-xl border border-[#e9e2d9] px-4 py-3 text-sm outline-none focus:border-[#a94030]"
                        />
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="block text-sm font-semibold text-[#51483f] mb-2">
                            Image URL
                        </label>

                        <input
                            type="url"
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            placeholder="Enter image URL"
                            required
                            className="w-full rounded-xl border border-[#e9e2d9] px-4 py-3 text-sm outline-none focus:border-[#a94030]"
                        />
                    </div>

                    {/* Image Preview */}
                    {formData.imageUrl && (
                        <div className="relative h-40 overflow-hidden rounded-xl border border-[#e9e2d9]">

                            <Image
                                src={formData.imageUrl}
                                alt="Menu preview"
                                fill
                                sizes="(max-width: 768px) 100vw, 500px"
                                className="object-cover"
                            />

                        </div>
                    )}

                    {/* Buttons */}
                    <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-3">

                        <button
                            type="button"
                            onClick={() => onOpenChange(false)}
                            disabled={updating}
                            className="rounded-xl border border-[#e9e2d9] px-5 py-3 text-sm font-semibold text-[#51483f] hover:bg-[#fcf9f3] transition"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={updating}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d3422d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#b93625] transition disabled:opacity-60"
                        >
                            {updating ? (
                                <>
                                    <Loader2
                                        size={17}
                                        className="animate-spin"
                                    />
                                    Updating...
                                </>
                            ) : (
                                <>
                                    <Pencil size={16} />
                                    Update Menu
                                </>
                            )}
                        </button>

                    </div>
                </form>
            </div>
        </div>
    );
};


// ===============================
// Delete Confirmation Dialog
// ===============================
const DeleteMenuDialog = ({
    item,
    open,
    onOpenChange,
    onConfirm,
    deleting,
}) => {
    if (!open || !item) return null;

    return (
        <div
            className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4"
            onMouseDown={(e) => {
                if (
                    e.target === e.currentTarget &&
                    !deleting
                ) {
                    onOpenChange(false);
                }
            }}
        >
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
                    <AlertTriangle
                        size={28}
                        className="text-red-600"
                    />
                </div>

                <div className="text-center">
                    <h2 className="text-xl font-bold font-serif text-[#281d17]">
                        Delete Menu Item?
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#82786f]">
                        Are you sure you want to delete{" "}

                        <span className="font-semibold text-[#281d17]">
                            {item.name}
                        </span>

                        ? This action cannot be undone.
                    </p>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3">

                    <button
                        type="button"
                        onClick={() => onOpenChange(false)}
                        disabled={deleting}
                        className="rounded-xl border border-[#e9e2d9] px-4 py-3 text-sm font-semibold text-[#51483f] transition hover:bg-[#fcf9f3] disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={deleting}
                        className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {deleting ? (
                            <>
                                <Loader2
                                    size={16}
                                    className="animate-spin"
                                />
                                Deleting...
                            </>
                        ) : (
                            <>
                                <Trash2 size={16} />
                                Confirm Delete
                            </>
                        )}
                    </button>

                </div>
            </div>
        </div>
    );
};


// ===============================
// Main Menu Items Page
// ===============================
const MenuItemsPage = () => {

    const { data: session, isPending } = useSession();

    const email = session?.user?.email;

    const [selectedItem, setSelectedItem] = useState(null);
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);

    const [selectedDeleteItem, setSelectedDeleteItem] = useState(null);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);

    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);


    // ===============================
    // Load Menu Items
    // ===============================
    const fetchMenuItems = useCallback(async () => {

        if (isPending) return;

        if (!email) {
            setMenuItems([]);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);

            // Get only logged-in vendor's menu items
            const data = await getVendorMenu(email);

            // Normalize nested and flat menu data
            const formattedMenus = Array.isArray(data)
                ? data.map((item) => {

                    const menuData = item.menuData || {};

                    return {
                        ...item,
                        ...menuData,

                        // Preserve original MongoDB ID and email
                        _id: item._id,
                        email: item.email,
                    };
                })
                : [];

            setMenuItems(formattedMenus);

        } catch (error) {
            console.error("Load menu error:", error);

            toast.error(
                error.message || "Failed to load menu items."
            );

        } finally {
            setLoading(false);
        }

    }, [email, isPending]);


    useEffect(() => {
        fetchMenuItems();
    }, [fetchMenuItems]);


    // ===============================
    // Open Delete Dialog
    // ===============================
    const handleDeleteClick = (item) => {
        setSelectedDeleteItem(item);
        setIsDeleteOpen(true);
    };


    // ===============================
    // Delete Menu Item
    // ===============================
    const handleDelete = async () => {

        if (!selectedDeleteItem) return;

        const id = selectedDeleteItem._id;

        try {
            setDeletingId(id);

            await deleteMenu(id);

            setMenuItems((prev) =>
                prev.filter((item) => item._id !== id)
            );

            toast.success("Menu item deleted successfully!");

            setIsDeleteOpen(false);
            setSelectedDeleteItem(null);

        } catch (error) {
            console.error("Delete menu error:", error);

            toast.error(
                error.message || "Failed to delete menu item."
            );

        } finally {
            setDeletingId(null);
        }
    };


    // ===============================
    // Open Update Dialog
    // ===============================
    const handleUpdate = (item) => {
        setSelectedItem(item);
        setIsUpdateOpen(true);
    };


    return (
        <div className="min-h-screen bg-[#fcf9f3] p-5 md:p-8">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-9">

                <div>
                    <p className="text-sm font-bold tracking-[0.15em] text-[#a94030] uppercase mb-2">
                        Your Pizzeria
                    </p>

                    <h1 className="text-3xl md:text-4xl font-serif text-[#281d17]">
                        My Menu Items
                    </h1>

                    <p className="text-sm text-[#82786f] mt-2">
                        Manage all the delicious items on your menu.
                    </p>
                </div>

                <Link
                    href="/dashboard/vendor/add-menu-item"
                    className="inline-flex items-center justify-center gap-2 bg-[#d3422d] hover:bg-[#b93625] text-white rounded-xl px-5 py-3 font-semibold text-sm transition"
                >
                    <Plus size={19} />
                    Add item
                </Link>

            </div>


            {/* Menu Items Card */}
            <div className="bg-white border border-[#e9e2d9] rounded-xl p-5 md:p-6">

                {/* Card Header */}
                <div className="flex items-center justify-between gap-4 mb-6">

                    <div>
                        <h2 className="text-xl md:text-2xl font-bold font-serif text-[#281d17]">
                            Your menu
                        </h2>

                        <p className="text-sm text-[#82786f] mt-1">
                            {menuItems.length} menu items added
                        </p>
                    </div>

                    <button
                        onClick={fetchMenuItems}
                        disabled={loading}
                        className="p-2.5 rounded-lg border border-[#e9e2d9] text-[#82786f] hover:bg-[#fcf9f3] transition"
                        title="Refresh menu"
                    >
                        <RefreshCw
                            size={18}
                            className={loading ? "animate-spin" : ""}
                        />
                    </button>

                </div>


                {/* Loading */}
                {loading ? (

                    <div className="flex flex-col items-center justify-center py-16">

                        <Loader2
                            size={30}
                            className="animate-spin text-[#a94030] mb-3"
                        />

                        <p className="text-sm text-[#82786f]">
                            Loading your menu items...
                        </p>

                    </div>

                ) : menuItems.length === 0 ? (

                    /* Empty State */
                    <div className="flex flex-col items-center justify-center text-center py-12 md:py-14">

                        <Pizza
                            size={36}
                            strokeWidth={1.8}
                            className="text-[#b65a43] mb-3"
                        />

                        <h3 className="text-lg md:text-xl font-bold font-serif text-[#281d17]">
                            You haven’t added any menu items.
                        </h3>

                        <p className="text-sm text-[#82786f] mt-2">
                            Good things are on the way.
                        </p>

                        <Link
                            href="/dashboard/vendor/add-menu-item"
                            className="inline-flex items-center gap-2 mt-5 bg-[#d3422d] hover:bg-[#b93625] text-white rounded-xl px-5 py-3 text-sm font-semibold transition"
                        >
                            <Plus size={17} />
                            Add your first item
                        </Link>

                    </div>

                ) : (

                    /* Menu Items Grid */
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                        {menuItems.map((item) => (

                            <div
                                key={item._id}
                                className="border border-[#e9e2d9] rounded-xl overflow-hidden hover:shadow-md transition"
                            >

                                {/* Image */}
                                <div className="relative h-48 bg-[#fcf9f3]">

                                    {item.imageUrl ? (

                                        <Image
                                            src={item.imageUrl}
                                            alt={item.name || "Menu item"}
                                            fill
                                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                            className="object-cover"
                                        />

                                    ) : (

                                        <div className="flex items-center justify-center h-full">
                                            <Pizza
                                                size={42}
                                                className="text-[#b65a43]"
                                            />
                                        </div>

                                    )}

                                </div>


                                {/* Details */}
                                <div className="p-4">

                                    <div className="flex items-start justify-between gap-3">

                                        <div className="min-w-0">

                                            <h3 className="font-bold text-lg text-[#281d17] truncate">
                                                {item.name}
                                            </h3>

                                            <p className="text-xs text-[#a94030] font-medium mt-1">
                                                {item.category}
                                            </p>

                                        </div>

                                        <p className="font-bold text-[#a94030] whitespace-nowrap">
                                            ৳{Number(item.price || 0).toLocaleString("en-BD")}
                                        </p>

                                    </div>

                                    <p className="text-sm text-[#82786f] mt-3 line-clamp-2">
                                        {item.description}
                                    </p>

                                    {item.location && (

                                        <p className="flex items-center gap-1.5 text-xs text-[#968b81] mt-3">
                                            <MapPin size={14} />
                                            {item.location}
                                        </p>

                                    )}


                                    {/* Actions */}
                                    <div className="grid grid-cols-2 gap-3 mt-5">

                                        <button
                                            onClick={() => handleUpdate(item)}
                                            className="flex items-center justify-center gap-2 border border-[#e9e2d9] rounded-lg py-2.5 text-sm font-semibold text-[#51483f] hover:bg-[#fcf9f3] transition"
                                        >
                                            <Pencil size={15} />
                                            Update
                                        </button>

                                        <button
                                            onClick={() => handleDeleteClick(item)}
                                            disabled={deletingId === item._id}
                                            className="flex items-center justify-center gap-2 border border-red-200 rounded-lg py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 transition disabled:opacity-50"
                                        >
                                            <Trash2 size={15} />
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>


            {/* Update Menu Dialog */}
            <UpdateMenuDialog
                item={selectedItem}
                open={isUpdateOpen}
                onOpenChange={setIsUpdateOpen}
                onUpdated={fetchMenuItems}
            />


            {/* Delete Confirmation Dialog */}
            <DeleteMenuDialog
                item={selectedDeleteItem}
                open={isDeleteOpen}
                onOpenChange={setIsDeleteOpen}
                onConfirm={handleDelete}
                deleting={deletingId === selectedDeleteItem?._id}
            />

        </div>
    );
};

export default MenuItemsPage;
