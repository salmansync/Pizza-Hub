
"use client";

import {
    ArrowRight,
    MapPin,
    ShoppingCart,
    Star,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import React from "react";

import { useSession } from "@/lib/auth-client";
import { createCart } from "@/lib/getActions/orders";

import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const MenuCard = ({ menu }) => {

    // Handle both nested and flat menu data
    const menuDetails = menu?.menuData || menu;

    const {
        category,
        description,
        imageUrl,
        location,
        name,
        price,
    } = menuDetails || {};

    const { data: session } = useSession();

    const user = session?.user;

    const isVendor = user?.role === "vendor";

    const router = useRouter();

    // Add to Cart
    const handleCart = async () => {

        if (!user?.email) {
            toast.error("Please login first to add items to cart!");
            return;
        }

        if (isVendor) {
            toast.error("Vendors cannot add items to cart!");
            return;
        }

        const cartDetails = {
            menuId: menu._id.toString(),

            name: name || "",
            price: Number(price) || 0,
            imageUrl: imageUrl || "",
            category: category || "",
            description: description || "",
            location: location || "",

            email: user.email,
            quantity: 1,
        };

        try {

            const res = await createCart(cartDetails);

            if (res.insertedId || res.success) {

                router.refresh();

                toast.success("Added to Cart Successfully!", {
                    position: "bottom-center",
                    autoClose: 4000,
                    style: {
                        background: "#166534",
                        color: "#ffffff",
                        border: "1px solid #22c55e",
                        borderRadius: "12px",
                        width: "420px",
                        minHeight: "65px",
                    },
                });
            }

        } catch (error) {

            console.error("Cart error:", error);

            toast.error(
                error.message || "Failed to add item to cart!"
            );
        }
    };

    // Safe price formatting
    const formattedPrice = Number(price);

    return (
        <div className="group overflow-hidden rounded-2xl border border-[#eee5d9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

            {/* Image Section */}
            <div className="relative h-56 w-full overflow-hidden bg-[#f5eee5]">

                {imageUrl ? (
                    <Image
                        src={imageUrl}
                        alt={name || "PizzaHub Menu"}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-sm text-gray-400">
                        No Image Available
                    </div>
                )}

                <span className="absolute left-4 top-4 rounded-full bg-[#a94331] px-4 py-1.5 text-xs font-semibold text-white shadow-md">
                    {category}
                </span>

                {/* Cart Button */}
                {user?.role === "customer" && (
                    <div className="absolute right-4 top-4 flex items-center gap-2">

                        <button
                            onClick={handleCart}
                            type="button"
                            aria-label="Add to cart"
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#a94331] shadow-md transition hover:bg-[#a94331] hover:text-white"
                        >
                            <ShoppingCart size={19} />
                        </button>

                    </div>
                )}

            </div>

            {/* Content Section */}
            <div className="p-5">

                {/* Rating */}
                <div className="mb-3 flex items-center gap-1 text-sm">

                    <Star
                        size={16}
                        className="fill-[#e9a23b] text-[#e9a23b]"
                    />

                    <span className="font-semibold text-[#51483f]">
                        4.9
                    </span>

                    <span className="text-gray-400">
                        (Popular Choice)
                    </span>

                </div>

                {/* Menu Name */}
                <h2 className="mb-2 text-xl font-bold text-[#3e3028] transition-colors group-hover:text-[#a94331]">
                    {name}
                </h2>

                {/* Description */}
                <p className="mb-4 line-clamp-2 text-sm leading-6 text-[#81766d]">
                    {description}
                </p>

                {/* Location */}
                <div className="mb-5 flex items-center gap-2 text-sm text-[#81766d]">

                    <MapPin
                        size={16}
                        className="shrink-0 text-[#a94331]"
                    />

                    <span>{location}</span>

                </div>

                {/* Price and Details */}
                <div className="flex items-center justify-between border-t border-[#eee5d9] pt-4">

                    <div>

                        <p className="text-xs text-[#91877d]">
                            Starting from
                        </p>

                        <p className="text-2xl font-bold text-[#a94331]">
                            ${Number.isFinite(formattedPrice)
                                ? formattedPrice.toFixed(2)
                                : "0.00"}
                        </p>

                    </div>

                    <Link
                        href={`/menu/${menu._id}`}
                        className="flex items-center gap-2 rounded-xl bg-[#a94331] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#873626]"
                    >
                        View Details

                        <ArrowRight size={16} />
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default MenuCard;
