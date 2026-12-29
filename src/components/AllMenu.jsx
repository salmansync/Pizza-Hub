import React from "react";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowRight,
    MapPin,
    Pizza,
} from "lucide-react";

import { getMenu } from "@/lib/api/menuAccess";
import AddToCartButton from "@/components/AddToCartButton";

const AllMenu = async () => {

    // Database থেকে Menu Load
    let menus = [];

    try {
        const result = await getMenu();

        // Flat এবং nested menu data support
        menus = (Array.isArray(result) ? result : []).map(item => ({
            ...item,
            ...(item.menuData || {}),
            _id: item._id,
        }));

    } catch (error) {
        console.error("Menu loading error:", error);
    }

    // Homepage-এ সবার জন্য সর্বোচ্চ ৬টি Menu
    const featuredMenus = menus.slice(0, 6);

    return (
        <section className="bg-[#fffaf6] px-5 py-16 sm:px-8 lg:px-16">

            <div className="mx-auto max-w-330">

                {/* Section Heading */}
                <div className="mb-9 flex flex-wrap items-end justify-between gap-5">

                    <div>
                        <p className="mb-3 text-[11px] font-extrabold tracking-[2px] text-[#a64b36]">
                            THE NEIGHBORHOOD FAVORITES
                        </p>

                        <h2 className="font-serif text-3xl leading-tight text-[#241b16] sm:text-4xl">
                            Really good things
                            <br />
                            are happening{" "}
                            <span className="italic text-[#ad6048]">
                                near you.
                            </span>
                        </h2>
                    </div>

                    {/* See Whole Menu */}
                    <Link
                        href="/menu"
                        className="mb-2 flex items-center gap-3 text-sm font-semibold text-[#8f4935] transition hover:text-[#cf4632]"
                    >
                        See the whole menu
                        <ArrowRight size={17} />
                    </Link>

                </div>

                {/* Menu Cards */}
                {featuredMenus.length > 0 ? (

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {featuredMenus.map((item) => (

                            <div
                                key={item._id}
                                className="group overflow-hidden rounded-xl border border-[#eee3d9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >

                                {/* Image */}
                                <div className="relative h-55 overflow-hidden sm:h-50">

                                    {item.imageUrl ? (
                                        <Image
                                            src={item.imageUrl}
                                            alt={item.name || "Pizza"}
                                            fill
                                            unoptimized
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center bg-[#f5e9df]">
                                            <Pizza
                                                size={48}
                                                className="text-[#a94331]"
                                            />
                                        </div>
                                    )}

                                    {/* Category */}
                                    <span className="absolute bottom-3 left-3 rounded-full bg-[#fffaf2] px-3 py-2 text-[10px] font-semibold text-[#51483f] shadow-sm">
                                        {item.category || "Pizza"}
                                    </span>

                                    {/* Cart Button */}
                                    <div className="absolute right-4 top-4 z-10">
                                        <AddToCartButton menu={item} />
                                    </div>

                                </div>

                                {/* Card Content */}
                                <div className="p-4">

                                    {/* Name and Price */}
                                    <div className="flex items-start justify-between gap-3">

                                        <h3 className="font-serif text-xl font-bold text-[#29211c]">
                                            {item.name || "Untitled Menu"}
                                        </h3>

                                        <span className="shrink-0 text-sm font-extrabold text-[#a64b36]">
                                            ৳{Number(item.price || 0).toLocaleString("en-BD")}
                                        </span>

                                    </div>

                                    {/* Location Info */}
                                    <div className="mt-4 flex items-center justify-between gap-2">

                                        <div className="flex min-w-0 items-center gap-3">

                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f4e5d8] text-xs font-bold text-[#9b503a]">
                                                {(item.name || "P").charAt(0).toUpperCase()}
                                            </div>

                                            <div className="min-w-0">

                                                <p className="truncate text-[11px] font-medium text-[#51483f]">
                                                    {item.category || "Pizza"}
                                                </p>

                                                <p className="mt-1 flex items-center gap-1 text-[10px] text-gray-400">
                                                    <MapPin size={11} />
                                                    {item.location || "Location unavailable"}
                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                    {/* Details Link */}
                                    <div className="mt-5 border-t border-[#f0e8e1] pt-3">

                                        <Link
                                            href={`/menu/${item._id}`}
                                            className="flex items-center justify-between text-[11px] font-bold text-[#a64b36] transition hover:text-[#cf4632]"
                                        >
                                            View details

                                            <ArrowRight
                                                size={16}
                                                className="transition-transform group-hover:translate-x-1"
                                            />
                                        </Link>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    /* Empty State */
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#eee3d9] bg-white px-5 py-20 text-center">

                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#f5e9df]">
                            <Pizza
                                size={38}
                                className="text-[#a94331]"
                            />
                        </div>

                        <h3 className="mb-2 font-serif text-2xl font-semibold text-[#29231f]">
                            No Menu Available
                        </h3>

                        <p className="max-w-md text-sm leading-relaxed text-[#81766c]">
                            There are no menu items available right now.
                            Please check back later!
                        </p>

                        <Link
                            href="/menu"
                            className="mt-6 rounded-full bg-[#a94331] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#873626]"
                        >
                            Explore Menu
                        </Link>

                    </div>

                )}

            </div>

        </section>
    );
};

export default AllMenu;