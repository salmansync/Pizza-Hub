"use client";

import React from "react";
import { ShoppingCart } from "lucide-react";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

import { handleCart } from "@/lib/utils/handleCart";

const AddToCartButton = ({ menu }) => {
    const { data: session } = useSession();

    const user = session?.user;

    const router = useRouter();

    // Show cart button only for customers
    if (user?.role !== "customer") {
        return null;
    }

    return (
        <button
            onClick={() => handleCart(menu, user, router)}
            type="button"
            aria-label="Add to cart"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#a94331] shadow-md transition hover:bg-[#a94331] hover:text-white"
        >
            <ShoppingCart size={19} />
        </button>
    );
};

export default AddToCartButton;