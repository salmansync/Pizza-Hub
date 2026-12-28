
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
    ArrowRight,
    MapPin,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { updateCart, deleteCart } from '@/lib/getActions/orders';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import OrderNow from './OrderNow';

const CartItems = ({ initialCarts }) => {
    const [carts, setCarts] = useState(initialCarts);
    console.log("ACTUAL CART DATA:", JSON.stringify(initialCarts, null, 2));
    const router = useRouter()
    const subtotal = carts.reduce(
        (total, item) =>
            total + Number(item.price) * Number(item.quantity || 1),
        0
    );

    const handleQuantity = async (id, quantity) => {
        if (quantity < 1) return;

        const previousCarts = carts;

        setCarts(current =>
            current.map(item =>
                item._id === id ? { ...item, quantity } : item
            )
        );

        try {
            const result = await updateCart(id, quantity);

            if (!result.modifiedCount && result.matchedCount === 0) {
                throw new Error('Quantity update failed');
            }
        } catch (error) {
            setCarts(previousCarts);
            toast.error('Failed to update quantity!');
        }
    };


    const handleRemove = async (id) => {
        try {
            const result = await deleteCart(id);

            if (result.deletedCount > 0) {
                setCarts(current =>
                    current.filter(item => item._id !== id)
                );
                router.refresh();
                toast.success('Item removed from cart!');
            }
        } catch (error) {
            toast.error('Failed to remove item!');
        }
    };


    return (
        <>
            {carts.length === 0 ? (
                <div className="rounded-3xl border border-[#eee5d9] bg-white px-5 py-20 text-center shadow-sm">
                    <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#f5e9df]">
                        <ShoppingBag size={42} className="text-[#a94331]" />
                    </div>

                    <h2 className="font-serif text-3xl font-semibold text-[#29231f]">
                        Your Cart is Empty!
                    </h2>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#81766d]">
                        Looks like you havent added any delicious pizzas yet.
                        Explore our menu and find your perfect pie.
                    </p>

                    <Link
                        href="/menu"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#a94331] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#873626]"
                    >
                        Explore Menu
                        <ArrowRight size={17} />
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

                    {/* Cart Items */}
                    <div className="space-y-5 lg:col-span-2">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-bold text-[#29231f]">
                                Cart Items
                            </h2>

                            <span className="rounded-full bg-[#f5e9df] px-4 py-1.5 text-xs font-semibold text-[#a94331]">
                                {carts.length} Items
                            </span>
                        </div>

                        {carts.map(item => (
                            <div
                                key={item._id}
                                className="flex flex-col gap-5 rounded-2xl border border-[#eee5d9] bg-white p-4 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center"
                            >
                                {/* Image */}
                                <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-xl bg-[#f5eee5] sm:w-40">
                                    {item.imageUrl && (
                                        <Image
                                            src={item.imageUrl}
                                            alt={item.name}
                                            fill
                                            sizes="160px"
                                            className="object-cover"
                                        />
                                    )}
                                </div>

                                {/* Details */}
                                <div className="flex-1">
                                    <span className="rounded-full bg-[#f8eee8] px-3 py-1 text-[11px] font-semibold text-[#a94331]">
                                        {item.category}
                                    </span>

                                    <h3 className="mt-3 text-lg font-bold text-[#3e3028]">
                                        {item.name}
                                    </h3>

                                    <div className="mt-2 flex items-center gap-1.5 text-sm text-[#81766d]">
                                        <MapPin size={15} className="text-[#a94331]" />
                                        {item.location}
                                    </div>

                                    <p className="mt-3 text-lg font-bold text-[#a94331]">
                                        ${Number(item.price).toFixed(2)}
                                    </p>
                                </div>

                                {/* Quantity & Remove */}
                                <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">

                                    <div className="flex items-center gap-3 rounded-xl border border-[#eee5d9] p-1.5">
                                        <button
                                            onClick={() =>
                                                handleQuantity(
                                                    item._id,
                                                    Number(item.quantity || 1) - 1
                                                )
                                            }
                                            disabled={Number(item.quantity || 1) <= 1}
                                            className="flex h-7 w-7 items-center justify-center rounded-lg text-[#a94331] transition hover:bg-[#f8eee8] disabled:cursor-not-allowed disabled:opacity-30"
                                        >
                                            <Minus size={15} />
                                        </button>

                                        <span className="min-w-5 text-center text-sm font-bold">
                                            {item.quantity || 1}
                                        </span>

                                        <button
                                            onClick={() =>
                                                handleQuantity(
                                                    item._id,
                                                    Number(item.quantity || 1) + 1
                                                )
                                            }
                                            className="flex h-7 w-7 items-center justify-center rounded-lg text-[#a94331] transition hover:bg-[#f8eee8]"
                                        >
                                            <Plus size={15} />
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleRemove(item._id)}
                                        className="flex items-center gap-1.5 text-xs font-semibold text-red-500 transition hover:text-red-700"
                                    >
                                        <Trash2 size={15} />
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="rounded-2xl border border-[#eee5d9] bg-white p-6 shadow-sm lg:sticky lg:top-24">
                        <h2 className="mb-6 text-xl font-bold text-[#29231f]">
                            Order Summary
                        </h2>

                        <div className="space-y-4 border-b border-[#eee5d9] pb-5">
                            <div className="flex justify-between text-sm">
                                <span className="text-[#81766d]">
                                    Items ({carts.length})
                                </span>
                                <span className="font-semibold">
                                    ${subtotal.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-[#81766d]">
                                    Delivery Fee
                                </span>
                                <span className="font-semibold text-green-600">
                                    Free
                                </span>
                            </div>
                        </div>

                        <div className="flex justify-between py-5">
                            <span className="font-bold text-[#29231f]">
                                Total
                            </span>
                            <span className="text-2xl font-bold text-[#a94331]">
                                ${subtotal.toFixed(2)}
                            </span>
                        </div>

                        {/* <button

                            className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#a94331] py-4 text-sm font-bold text-white opacity-60"
                        >
                            Proceed to Checkout
                        </button> */}
                        <OrderNow carts={carts} subtotal={subtotal} />
                    </div>
                </div>
            )}
        </>
    );
};

export default CartItems;
