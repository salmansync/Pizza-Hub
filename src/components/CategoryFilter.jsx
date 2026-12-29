"use client";

import React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import {
    ArrowRight,
    Crown,
    Sparkles,
    Check,
} from "lucide-react";

import MenuCard from "./MenuCard";

const categories = [
    "All",
    "Classic Pizzas",
    "Vegetarian Pizzas",
    "Meat Lovers",
    "Specialty / Gourmet Pizzas",
    "Sides & Appetizers",
    "Beverages & Desserts",
];

const CategoryFilter = ({
    filteredMenus = [],
    hasFullAccess = false,
}) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const urlCategory = searchParams.get("category") || "All";

    // Support both predefined and dynamic categories
    const activeCategory = urlCategory || "All";

    // Show dynamic category if it comes from Homepage
    const visibleCategories =
        activeCategory !== "All" &&
        !categories.some(
            (category) =>
                category.toLowerCase() === activeCategory.toLowerCase()
        )
            ? [...categories, activeCategory]
            : categories;

    // Category Filter
    const handleCategory = (category) => {
        const params = new URLSearchParams(searchParams.toString());

        if (category === "All") {
            params.delete("category");
        } else {
            params.set("category", category);
        }

        const query = params.toString();

        router.push(query ? `/menu?${query}` : "/menu", {
            scroll: false,
        });
    };

    // Filter menus according to selected category
    const categoryMenus =
        activeCategory.toLowerCase() === "all"
            ? filteredMenus
            : filteredMenus.filter(
                (menu) =>
                    menu.category?.trim().toLowerCase() ===
                    activeCategory.trim().toLowerCase()
            );

    return (
        <>
            {/* Category Buttons */}
            <div className="flex flex-wrap items-center gap-3">
                {visibleCategories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        onClick={() => handleCategory(category)}
                        className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                            activeCategory.toLowerCase() ===
                            category.toLowerCase()
                                ? "border-[#a94331] bg-[#a94331] text-white"
                                : "border-[#e8ddd1] bg-white text-[#51483f] hover:bg-[#a94331] hover:text-white"
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Menu Cards */}
            <div className="mx-auto max-w-7xl px-5 py-12">

                {categoryMenus.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {categoryMenus.map((menu) => (
                            <MenuCard
                                key={menu._id}
                                menu={menu}
                            />
                        ))}

                    </div>
                ) : (
                    // Empty State for Premium Users Only
                    hasFullAccess && (
                        <div className="flex flex-col items-center justify-center px-5 py-20 text-center">

                            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#f5e9df]">
                                <span className="text-3xl text-[#a94331]">
                                    !
                                </span>
                            </div>

                            <h3 className="mb-2 font-serif text-2xl font-semibold text-[#29231f]">
                                No Menu Items Found!
                            </h3>

                            <p className="max-w-md text-sm leading-relaxed text-[#81766c]">
                                Sorry, we couldn't find any menu items in this
                                category.
                            </p>

                            <button
                                type="button"
                                onClick={() => handleCategory("All")}
                                className="mt-6 rounded-full bg-[#a94331] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#873626]"
                            >
                                Explore All Menu
                            </button>

                        </div>
                    )
                )}

                {/* Premium Upgrade Card for Free Users */}
                {!hasFullAccess && (
                    <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-3xl border border-[#ead8c8] bg-[#f5e9df]">

                        <div className="flex flex-col items-center justify-between gap-8 px-6 py-10 md:flex-row md:px-12 md:py-12">

                            {/* Banner Content */}
                            <div className="max-w-xl">

                                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#a94331]">
                                    <Crown size={15} />
                                    PizzaHub Premium
                                </div>

                                <h2 className="font-serif text-3xl font-bold leading-tight text-[#51483f] md:text-4xl">
                                    Want to Explore More Menus?
                                </h2>

                                <p className="mt-4 text-sm leading-7 text-[#81766d]">
                                    You're enjoying our free menu access!
                                    Upgrade to Premium and discover every
                                    pizza, category and delicious item
                                    available on PizzaHub.
                                </p>

                                {/* Benefits */}
                                <div className="mt-6 space-y-3">

                                    <div className="flex items-center gap-2 text-sm text-[#51483f]">
                                        <Check
                                            size={17}
                                            className="text-[#a94331]"
                                        />
                                        Unlimited menu browsing
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-[#51483f]">
                                        <Check
                                            size={17}
                                            className="text-[#a94331]"
                                        />
                                        Access to all categories
                                    </div>

                                    <div className="flex items-center gap-2 text-sm text-[#51483f]">
                                        <Check
                                            size={17}
                                            className="text-[#a94331]"
                                        />
                                        Lifetime access with one payment
                                    </div>

                                </div>

                            </div>

                            {/* Pricing Card */}
                            <div className="w-full max-w-xs shrink-0 rounded-2xl border border-white bg-white p-6 text-center shadow-sm">

                                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f8e8df] text-[#cf4632]">
                                    <Sparkles size={28} />
                                </div>

                                <p className="text-sm font-semibold text-[#81766d]">
                                    Lifetime Membership
                                </p>

                                <div className="mt-3">
                                    <span className="text-4xl font-extrabold text-[#cf4632]">
                                        $20
                                    </span>
                                </div>

                                <p className="mt-2 text-xs text-gray-400">
                                    One-time payment · No monthly fees
                                </p>

                                <Link
                                    href="/dashboard/customer/subscription"
                                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#cf4632] px-5 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#b93625] hover:shadow-lg"
                                >
                                    <Crown size={18} />
                                    Get Unlimited Menus
                                    <ArrowRight size={17} />
                                </Link>

                                <p className="mt-4 text-xs text-gray-400">
                                    Secure payment powered by Stripe
                                </p>

                            </div>

                        </div>

                    </div>
                )}

            </div>
        </>
    );
};

export default CategoryFilter;