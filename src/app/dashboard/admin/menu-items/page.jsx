
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
    Pizza,
    UtensilsCrossed,
    Search,
    Filter,
    Plus,
    Pencil,
    Trash2,
    MapPin,
    Loader2,
    ImagePlus,
    ArrowRight,
} from "lucide-react";

import { toast } from "react-toastify";

import { getMenu } from "@/lib/api/orders";
import { updateMenu, deleteMenu } from "@/lib/getActions/orders";

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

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

const MenuItemsPage = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const [deletingId, setDeletingId] = useState(null);
    const [updating, setUpdating] = useState(false);

    const [editingMenu, setEditingMenu] = useState(null);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const categories = [
        "Classic Pizzas",
        "Vegetarian Pizzas",
        "Meat Lovers",
        "Specialty / Gourmet Pizzas",
        "Sides & Appetizers",
        "Beverages & Desserts",
    ];

    // Load Menu Items
    useEffect(() => {
        const fetchMenuItems = async () => {
            try {
                const data = await getMenu();

                setMenuItems(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error(error);
                toast.error("Failed to load menu items!");
            } finally {
                setLoading(false);
            }
        };

        fetchMenuItems();
    }, []);

    // Search and Category Filter
    const filteredItems = menuItems.filter((item) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
            item.name?.toLowerCase().includes(searchValue) ||
            item.location?.toLowerCase().includes(searchValue) ||
            item.category?.toLowerCase().includes(searchValue);

        const matchesCategory =
            category === "All" || item.category === category;

        return matchesSearch && matchesCategory;
    });

    // Total Categories
    const totalCategories = new Set(
        menuItems.map((item) => item.category).filter(Boolean)
    ).size;

    // Stats
    const stats = [
        {
            title: "Total Menu Items",
            value: menuItems.length,
            icon: Pizza,
            color: "bg-orange-50 text-[#cf4632]",
        },
        {
            title: "Categories",
            value: totalCategories,
            icon: UtensilsCrossed,
            color: "bg-blue-50 text-blue-600",
        },
    ];

    // Update Menu
    const handleUpdateMenu = async (e) => {
        e.preventDefault();

        if (!editingMenu) return;

        try {
            setUpdating(true);

            const form = e.target;

            const updatedData = {
                name: form.name.value,
                category: form.category.value,
                description: form.description.value,
                price: Number(form.price.value),
                location: form.location.value,
                imageUrl: form.imageUrl.value,
            };

            await updateMenu(editingMenu._id, updatedData);

            // Update UI immediately
            setMenuItems((previousItems) =>
                previousItems.map((item) =>
                    item._id === editingMenu._id
                        ? { ...item, ...updatedData }
                        : item
                )
            );

            toast.success("Menu updated successfully!");

            // Close Dialog
            setEditingMenu(null);

        } catch (error) {
            console.error(error);
            toast.error(error.message || "Failed to update menu!");
        } finally {
            setUpdating(false);
        }
    };

    // Delete Menu
    const handleDeleteMenu = async (item) => {
        try {
            setDeletingId(item._id);

            await deleteMenu(item._id);

            setMenuItems((previousItems) =>
                previousItems.filter(
                    (menu) => menu._id !== item._id
                )
            );

            toast.success("Menu item deleted successfully!");
        } catch (error) {
            console.error(error);
            toast.error(error.message || "Failed to delete menu item!");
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
                        Menu Management
                    </h1>

                    <p className="mt-1 text-sm text-[#8c8177]">
                        Manage all PizzaHub menu items.
                    </p>
                </div>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-2xl border border-[#f0e2d6] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div
                                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                            >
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

            {/* Menu Table */}
            <div className="overflow-hidden rounded-2xl border border-[#f0e2d6] bg-white shadow-sm">

                {/* Table Header */}
                <div className="flex flex-col justify-between gap-4 border-b border-[#f0e2d6] p-5 lg:flex-row lg:items-center">

                    <div>
                        <h2 className="text-lg font-bold text-[#51483f]">
                            All Menu Items
                        </h2>

                        <p className="mt-1 text-sm text-[#8c8177]">
                            Browse and manage your menu collection.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">

                        {/* Search */}
                        <div className="relative">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b9086]"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search menu..."
                                className="h-11 w-full rounded-xl border border-[#eaded4] bg-[#fffaf6] pl-10 pr-4 text-sm outline-none transition focus:border-[#cf4632] sm:w-56"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="relative">
                            <Filter
                                size={17}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8c8177]"
                            />

                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="h-11 w-full appearance-none rounded-xl border border-[#eaded4] bg-[#fffaf6] pl-10 pr-8 text-sm text-[#51483f] outline-none transition focus:border-[#cf4632] sm:w-56"
                            >
                                <option value="All">All Categories</option>

                                {categories.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>

                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-212.5 text-left">

                        <thead>
                            <tr className="bg-[#fffaf6] text-xs uppercase text-[#9b9086]">

                                <th className="px-6 py-4 font-semibold">
                                    Menu Item
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Category
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Location
                                </th>

                                <th className="px-6 py-4 font-semibold">
                                    Price
                                </th>

                                <th className="px-6 py-4 text-right font-semibold">
                                    Actions
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center">

                                        <Loader2
                                            size={28}
                                            className="mx-auto animate-spin text-[#cf4632]"
                                        />

                                        <p className="mt-3 text-sm text-[#8c8177]">
                                            Loading menu items...
                                        </p>

                                    </td>
                                </tr>
                            ) : filteredItems.length > 0 ? (

                                filteredItems.map((item) => (
                                    <tr
                                        key={item._id}
                                        className="border-t border-[#f7eee7] transition hover:bg-[#fffaf6]"
                                    >

                                        {/* Menu Item */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">

                                                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">

                                                    {item.imageUrl ? (
                                                        <Image
                                                            src={item.imageUrl}
                                                            alt={item.name || "Menu item"}
                                                            fill
                                                            sizes="48px"
                                                            className="object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full w-full items-center justify-center bg-orange-50">
                                                            <Pizza className="text-[#cf4632]" />
                                                        </div>
                                                    )}

                                                </div>

                                                <p className="text-sm font-semibold text-[#51483f]">
                                                    {item.name}
                                                </p>

                                            </div>
                                        </td>

                                        {/* Category */}
                                        <td className="px-6 py-4">
                                            <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-[#cf4632]">
                                                {item.category || "N/A"}
                                            </span>
                                        </td>

                                        {/* Location */}
                                        <td className="px-6 py-4">
                                            <span className="flex items-center gap-1.5 text-sm text-[#8c8177]">
                                                <MapPin size={14} />
                                                {item.location || "N/A"}
                                            </span>
                                        </td>

                                        {/* Price */}
                                        <td className="px-6 py-4 text-sm font-bold text-[#51483f]">
                                            ${Number(item.price || 0).toFixed(2)}
                                        </td>

                                        {/* Actions */}
                                        <td className="px-6 py-4">

                                            <div className="flex items-center justify-end gap-2">

                                                {/* UPDATE DIALOG */}
                                                <Dialog
                                                    open={editingMenu?._id === item._id}
                                                    onOpenChange={(open) => {
                                                        if (open) {
                                                            setEditingMenu(item);
                                                        } else if (!updating) {
                                                            setEditingMenu(null);
                                                        }
                                                    }}
                                                >

                                                    <DialogTrigger
                                                        render={
                                                            <button
                                                                type="button"
                                                                title="Update Menu"
                                                                className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                                                            >
                                                                <Pencil size={17} />
                                                            </button>
                                                        }
                                                    />

                                                    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">

                                                        <DialogHeader>
                                                            <DialogTitle className="text-xl font-bold text-[#51483f]">
                                                                Update Menu Item
                                                            </DialogTitle>

                                                            <DialogDescription>
                                                                Update your existing menu item information.
                                                            </DialogDescription>
                                                        </DialogHeader>

                                                        {editingMenu?._id === item._id && (
                                                            <form
                                                                onSubmit={handleUpdateMenu}
                                                                className="space-y-5"
                                                            >

                                                                {/* Item Name */}
                                                                <div>
                                                                    <label className="mb-2 block text-sm font-semibold text-[#51483f]">
                                                                        Item name
                                                                    </label>

                                                                    <input
                                                                        type="text"
                                                                        name="name"
                                                                        defaultValue={item.name}
                                                                        required
                                                                        className="h-11 w-full rounded-lg border border-[#e1ddd4] bg-[#fffefa] px-4 text-sm text-[#29231e] outline-none focus:border-[#a94331]"
                                                                    />
                                                                </div>

                                                                {/* Category */}
                                                                <div>
                                                                    <label className="mb-2 block text-sm font-semibold text-[#51483f]">
                                                                        Category
                                                                    </label>

                                                                    <select
                                                                        name="category"
                                                                        defaultValue={item.category}
                                                                        required
                                                                        className="h-11 w-full rounded-lg border border-[#e1ddd4] bg-[#fffefa] px-4 text-sm text-[#51483f] outline-none focus:border-[#a94331]"
                                                                    >
                                                                        <option value="" disabled>
                                                                            Select a category
                                                                        </option>

                                                                        {categories.map((category) => (
                                                                            <option key={category} value={category}>
                                                                                {category}
                                                                            </option>
                                                                        ))}

                                                                    </select>
                                                                </div>

                                                                {/* Description */}
                                                                <div>
                                                                    <label className="mb-2 block text-sm font-semibold text-[#51483f]">
                                                                        Description
                                                                    </label>

                                                                    <textarea
                                                                        name="description"
                                                                        rows={4}
                                                                        defaultValue={item.description}
                                                                        required
                                                                        placeholder="Describe your delicious menu item..."
                                                                        className="w-full resize-none rounded-lg border border-[#e1ddd4] bg-[#fffefa] p-2 text-sm text-[#29231e] outline-none focus:border-[#a94331]"
                                                                    />
                                                                </div>

                                                                {/* Price & Location */}
                                                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                                                    <div>
                                                                        <label className="mb-2 block text-sm font-semibold text-[#51483f]">
                                                                            Price ($)
                                                                        </label>

                                                                        <input
                                                                            type="number"
                                                                            name="price"
                                                                            min="0"
                                                                            step="0.01"
                                                                            defaultValue={item.price}
                                                                            required
                                                                            placeholder="e.g. 12.99"
                                                                            className="h-11 w-full rounded-lg border border-[#e1ddd4] bg-[#fffefa] px-4 text-sm text-[#29231e] outline-none focus:border-[#a94331]"
                                                                        />
                                                                    </div>

                                                                    <div>
                                                                        <label className="mb-2 block text-sm font-semibold text-[#51483f]">
                                                                            Location
                                                                        </label>

                                                                        <input
                                                                            type="text"
                                                                            name="location"
                                                                            defaultValue={item.location}
                                                                            required
                                                                            placeholder="e.g. New York"
                                                                            className="h-11 w-full rounded-lg border border-[#e1ddd4] bg-[#fffefa] px-4 text-sm text-[#29231e] outline-none focus:border-[#a94331]"
                                                                        />
                                                                    </div>

                                                                </div>

                                                                {/* Image URL */}
                                                                <div>
                                                                    <div className="mb-2 flex items-center gap-2">
                                                                        <label className="text-sm font-semibold text-[#51483f]">
                                                                            Image URL
                                                                        </label>

                                                                        <span className="text-[11px] text-[#9a9185]">
                                                                            (optional)
                                                                        </span>
                                                                    </div>

                                                                    <div className="relative">

                                                                        <ImagePlus
                                                                            size={17}
                                                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a69c90]"
                                                                        />

                                                                        <input
                                                                            type="url"
                                                                            name="imageUrl"
                                                                            defaultValue={item.imageUrl || ""}
                                                                            placeholder="https://example.com/image.jpg"
                                                                            className="h-11 w-full rounded-lg border border-[#e1ddd4] bg-[#fffefa] pl-11 pr-4 text-sm text-[#29231e] outline-none focus:border-[#a94331]"
                                                                        />

                                                                    </div>
                                                                </div>

                                                                {/* Submit */}
                                                                <DialogFooter className="gap-2">

                                                                    <DialogClose
                                                                        render={
                                                                            <button
                                                                                type="button"
                                                                                disabled={updating}
                                                                                className="rounded-lg border border-[#e1ddd4] px-5 py-2.5 text-sm font-semibold text-[#51483f]"
                                                                            >
                                                                                Cancel
                                                                            </button>
                                                                        }
                                                                    />

                                                                    <button
                                                                        type="submit"
                                                                        disabled={updating}
                                                                        className="flex items-center justify-center gap-2 rounded-lg bg-[#a94331] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#913a2b] disabled:opacity-60"
                                                                    >

                                                                        {updating ? (
                                                                            <>
                                                                                <Loader2
                                                                                    size={16}
                                                                                    className="animate-spin"
                                                                                />
                                                                                Updating...
                                                                            </>
                                                                        ) : (
                                                                            <>
                                                                                Update Menu
                                                                                <ArrowRight size={17} />
                                                                            </>
                                                                        )}

                                                                    </button>

                                                                </DialogFooter>

                                                            </form>
                                                        )}

                                                    </DialogContent>

                                                </Dialog>

                                                {/* DELETE DIALOG */}
                                                <AlertDialog>

                                                    <AlertDialogTrigger
                                                        render={
                                                            <button
                                                                type="button"
                                                                disabled={deletingId === item._id}
                                                                title="Delete item"
                                                                className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                                                            >
                                                                {deletingId === item._id ? (
                                                                    <Loader2
                                                                        size={17}
                                                                        className="animate-spin"
                                                                    />
                                                                ) : (
                                                                    <Trash2 size={17} />
                                                                )}
                                                            </button>
                                                        }
                                                    />

                                                    <AlertDialogContent>

                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>
                                                                Delete this menu item?
                                                            </AlertDialogTitle>

                                                            <AlertDialogDescription>
                                                                Are you sure you want to delete{" "}
                                                                <span className="font-semibold text-foreground">
                                                                    {item.name}
                                                                </span>
                                                                ? This action cannot be undone.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>

                                                        <AlertDialogFooter>

                                                            <AlertDialogCancel>
                                                                Cancel
                                                            </AlertDialogCancel>

                                                            <AlertDialogAction
                                                                disabled={deletingId === item._id}
                                                                onClick={() => handleDeleteMenu(item)}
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
                                ))

                            ) : (

                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center">

                                        <Pizza
                                            size={35}
                                            className="mx-auto text-[#d8c8ba]"
                                        />

                                        <p className="mt-3 font-semibold text-[#51483f]">
                                            No menu items found
                                        </p>

                                        <p className="mt-1 text-sm text-[#8c8177]">
                                            Try another search or category.
                                        </p>

                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

                {/* Footer */}
                <div className="border-t border-[#f0e2d6] p-5">
                    <p className="text-sm text-[#8c8177]">
                        Showing {filteredItems.length} of {menuItems.length} menu items
                    </p>
                </div>

            </div>

        </div>
    );
};

export default MenuItemsPage;
