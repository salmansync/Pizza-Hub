
import { getSignleMenu } from "@/lib/api/menuAccess";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowLeft,
    MapPin,
    Star,
    Pizza,
} from "lucide-react";

import React from "react";
import Order from "@/components/Order";

const MenuDetailsPage = async ({ params }) => {

    const { id } = await params;

    let response;

    try {
        response = await getSignleMenu(id);

    } catch (error) {

        if (error.status === 403) {
            return (
                <div className="flex min-h-screen items-center justify-center bg-[#fffaf6] px-5">
                    <div className="max-w-lg rounded-2xl border border-orange-100 bg-white p-10 text-center shadow-lg">

                        <h2 className="mb-3 text-2xl font-bold text-[#51483f]">
                            Premium Access Required
                        </h2>

                        <p className="mb-6 text-gray-500">
                            This menu is available to Premium Members only.
                            Upgrade your membership to explore all PizzaHub menus.
                        </p>

                        <Link
                            href="/dashboard/customer/subscription"
                            className="inline-block rounded-xl bg-[#cf4632] px-7 py-3 font-semibold text-white transition hover:bg-[#b93625]"
                        >
                            Unlock All Menus · ৳499
                        </Link>

                    </div>
                </div>
            );
        }

        if (error.status === 404) {
            return (
                <div className="py-20 text-center text-xl">
                    Menu not found!
                </div>
            );
        }

        throw error;
    }

    // Support both nested and flat data
    const singleMenu = response?.menuData
        ? {
            ...response,
            ...response.menuData,
            _id: response._id,
            email: response.email,
        }
        : response;

    if (!singleMenu) {
        return (
            <div className="py-20 text-center text-xl">
                Menu not found!
            </div>
        );
    }

    const {
        name,
        category,
        description,
        imageUrl,
        location,
        price,
    } = singleMenu;

    const formattedPrice = Number(price);

    return (
        <div className="min-h-screen bg-[#fcfaf4] px-5 py-12">

            <div className="mx-auto max-w-6xl">

                {/* Back Button */}
                <Link
                    href="/menu"
                    className="mb-8 inline-flex items-center gap-2 font-semibold text-[#a94331] hover:text-[#873626]"
                >
                    <ArrowLeft size={18} />
                    Back to Menu
                </Link>


                <div className="grid overflow-hidden rounded-3xl border border-[#eee5d9] bg-white shadow-sm md:grid-cols-2">

                    {/* Image Section */}
                    <div className="relative min-h-87.5 md:min-h-137.5 bg-[#f5eee5]">

                        {imageUrl ? (

                            <Image
                                src={imageUrl}
                                alt={name || "PizzaHub Menu"}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover"
                            />

                        ) : (

                            <div className="flex h-full items-center justify-center">
                                <Pizza
                                    size={65}
                                    className="text-[#a94331]"
                                />
                            </div>

                        )}

                        {/* Category */}
                        {category && (
                            <span className="absolute left-6 top-6 rounded-full bg-[#a94331] px-5 py-2 text-sm font-semibold text-white shadow-md">
                                {category}
                            </span>
                        )}

                    </div>


                    {/* Details Section */}
                    <div className="flex flex-col justify-center p-7 md:p-12">

                        {/* Rating */}
                        <div className="mb-5 flex items-center gap-2 text-sm">

                            <Star
                                size={18}
                                className="fill-[#e9a23b] text-[#e9a23b]"
                            />

                            <span className="font-bold text-[#51483f]">
                                4.9
                            </span>

                            <span className="text-gray-400">
                                Popular Choice
                            </span>

                        </div>


                        {/* Name */}
                        <h1 className="mb-5 text-3xl font-bold leading-tight text-[#3e3028] md:text-4xl">
                            {name}
                        </h1>


                        {/* Description */}
                        <p className="mb-7 text-base leading-8 text-[#81766d]">
                            {description}
                        </p>


                        {/* Location */}
                        {location && (
                            <div className="mb-8 flex items-center gap-3 text-[#81766d]">

                                <MapPin
                                    size={20}
                                    className="shrink-0 text-[#a94331]"
                                />

                                <span>{location}</span>

                            </div>
                        )}


                        {/* Price */}
                        <div className="mb-8 border-y border-[#eee5d9] py-6">

                            <p className="mb-1 text-sm text-[#91877d]">
                                Price
                            </p>

                            <p className="text-4xl font-bold text-[#a94331]">
                                {Number.isFinite(formattedPrice)
                                    ? `৳${formattedPrice.toFixed(2)}`
                                    : "Price unavailable"}
                            </p>

                        </div>


                        {/* Order Component */}
                        <Order singleMenu={singleMenu} />

                    </div>

                </div>

            </div>

        </div>
    );
};

export default MenuDetailsPage;
