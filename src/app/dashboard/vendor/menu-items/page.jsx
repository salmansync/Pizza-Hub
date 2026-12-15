
"use client";

import React from "react";
import Link from "next/link";
import { Plus, Pizza } from "lucide-react";

const MenuItemsPage = () => {
    return (
        <div className="min-h-screen bg-[#fcf9f3] p-5 md:p-8">

            {/* Page Header */}
            <div className="mb-9">
                <p className="text-sm font-bold tracking-[0.15em] text-[#a94030] uppercase mb-2">
                    Your Pizzeria
                </p>

                <h1 className="text-3xl md:text-4xl font-serif text-[#281d17]">
                    My Menu Items
                </h1>

                <p className="text-sm text-[#82786f] mt-2">
                    Here’s what’s happening at your shop today.
                </p>
            </div>

            {/* Menu Items Card */}
            <div className="bg-white border border-[#e9e2d9] rounded-xl p-5 md:p-6 min-h-67.5">

                {/* Card Header */}
                <div className="flex items-center justify-between gap-4">

                    <div>
                        <h2 className="text-xl md:text-2xl font-bold font-serif text-[#281d17]">
                            Your menu
                        </h2>

                        <p className="text-sm text-[#82786f] mt-1">
                            Approved items appear in Browse Menu.
                        </p>
                    </div>

                    <Link
                        href="/dashboard/vendor/add-menu-item"
                        className="inline-flex items-center justify-center gap-2 bg-[#d3422d] hover:bg-[#b93625] text-white rounded-xl px-4 md:px-6 py-3.5 font-semibold text-sm transition-all duration-200 whitespace-nowrap"
                    >
                        <Plus size={19} />
                        Add item
                    </Link>

                </div>

                {/* Empty State */}
                <div className="flex flex-col items-center justify-center text-center py-12 md:py-14">

                    <Pizza
                        size={32}
                        strokeWidth={1.8}
                        className="text-[#b65a43] mb-3"
                    />

                    <h3 className="text-lg md:text-xl font-bold font-serif text-[#281d17]">
                        You haven’t added any menu items.
                    </h3>

                    <p className="text-sm text-[#82786f] mt-2">
                        Good things are on the way.
                    </p>

                </div>

            </div>

        </div>
    );
};

export default MenuItemsPage;
