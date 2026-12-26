
"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Loader2 } from "lucide-react";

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

import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { createOrder } from "@/lib/getActions/orders";
import { useSession } from "@/lib/auth-client";
import { toast } from "react-toastify";

const OrderNow = ({ singleMenu, carts = [], subtotal }) => {
    const { data: session } = useSession();

    const email = session?.user?.email;
    const role = session?.user?.role;

    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);

    const isCartOrder = Array.isArray(carts) && carts.length > 0;

    const totalPrice = isCartOrder
        ? Number(subtotal || 0)
        : Number(singleMenu?.price || 0);

    const handleOrder = async (e) => {
        e.preventDefault();

        if (loading) return;

        if (!email) {
            toast.error("Please login first to place your order!");
            return;
        }

        if (role === "vendor") {
            toast.error("Vendors cannot place orders!");
            return;
        }

        if (!isCartOrder && !singleMenu) {
            toast.error("Menu information not found!");
            return;
        }

        if (isCartOrder && carts.length === 0) {
            toast.error("Your cart is empty!");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData(e.currentTarget);
            const details = Object.fromEntries(formData.entries());

            // Cart items or Single menu
            const orderItems = isCartOrder
                ? carts.map((item) => ({
                    menuId: item.menuId || item._id,
                    name: item.name,
                    category: item.category,
                    description: item.description || "",
                    imageUrl: item.imageUrl,
                    location: item.location,
                    price: Number(item.price),
                    quantity: Number(item.quantity || 1),
                    itemTotal:
                        Number(item.price) * Number(item.quantity || 1),
                }))
                : [
                    {
                        menuId: singleMenu._id,
                        name: singleMenu.name,
                        category: singleMenu.category,
                        description: singleMenu.description || "",
                        imageUrl: singleMenu.imageUrl,
                        location: singleMenu.location,
                        price: Number(singleMenu.price),
                        quantity: 1,
                        itemTotal: Number(singleMenu.price),
                    },
                ];

            const orderDetails = {
                details,
                email,
                items: orderItems,
                totalPrice,
                orderStatus: "processing",
                paymentStatus: "pending",
                date: new Date().toISOString(),
                paymentMethod: details.paymentMethod,
                menuName: isCartOrder
                    ? `${carts.length} Items`
                    : singleMenu.name,
                price: totalPrice,
            };

            const res = await createOrder(orderDetails);

            if (res?.insertedId || res?.success) {
                toast.success("Order placed successfully!", {
                    position: "bottom-center",
                    autoClose: 3000,
                });

                setOpen(false);

                // Cart order হলে cart clear করার API/function
                if (isCartOrder) {
                    // এখানে তোমার existing cart delete API connect করতে হবে।
                }
            } else {
                toast.error(res?.message || "Order placement failed!");
            }
        } catch (error) {
            console.error("Order error:", error);
            toast.error("Something went wrong while placing your order!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
                render={
                    <Button
                        disabled={loading || (!singleMenu && !isCartOrder)}
                        className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#a94331] px-6 py-6 font-semibold text-white transition hover:bg-[#873626]"
                    >
                        <ShoppingCart size={20} />
                        Order Now
                    </Button>
                }
            />

            <DialogContent className="sm:max-w-sm max-h-[90vh] overflow-y-auto">

                <form onSubmit={handleOrder}>

                    <DialogHeader>
                        <DialogTitle className="text-xl font-bold text-[#51483f]">
                            Complete Your Order
                        </DialogTitle>

                        <DialogDescription>
                            Enter your delivery details and choose your payment method.
                        </DialogDescription>
                    </DialogHeader>

                    {/* Order Summary */}
                    <div className="my-5 rounded-xl bg-[#fffaf6] p-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">
                                {isCartOrder
                                    ? `Items (${carts.length})`
                                    : "Menu Item"}
                            </span>

                            <span className="font-semibold text-[#51483f]">
                                ${totalPrice.toFixed(2)}
                            </span>
                        </div>

                        <div className="mt-3 flex justify-between">
                            <span className="font-bold text-[#51483f]">
                                Total
                            </span>

                            <span className="font-bold text-xl text-[#a94331]">
                                ${totalPrice.toFixed(2)}
                            </span>
                        </div>
                    </div>

                    <FieldGroup className="space-y-4">

                        {/* Customer Name */}
                        <Field>
                            <Label htmlFor="customer-name">
                                Full Name
                            </Label>

                            <Input
                                id="customer-name"
                                name="name"
                                placeholder="Enter your full name"
                                required
                            />
                        </Field>

                        {/* Phone */}
                        <Field>
                            <Label htmlFor="phone">
                                Phone Number
                            </Label>

                            <Input
                                id="phone"
                                name="phone"
                                type="tel"
                                placeholder="01XXXXXXXXX"
                                required
                            />
                        </Field>

                        {/* Address */}
                        <Field>
                            <Label htmlFor="address">
                                Delivery Address
                            </Label>

                            <Input
                                id="address"
                                name="address"
                                placeholder="House, Road, Area, City"
                                required
                            />
                        </Field>

                        {/* Instructions */}
                        <Field>
                            <Label htmlFor="instructions">
                                Delivery Instructions
                                <span className="ml-1 text-xs text-gray-400">
                                    (Optional)
                                </span>
                            </Label>

                            <Input
                                id="instructions"
                                name="instructions"
                                placeholder="Any special instructions?"
                            />
                        </Field>

                        {/* Payment */}
                        <div className="space-y-3">

                            <Label className="text-sm font-semibold text-[#51483f]">
                                Select Payment Method
                            </Label>

                            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#e8d8ca] p-4 transition hover:border-[#cf4632]">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="cash_on_delivery"
                                    defaultChecked
                                    className="h-4 w-4 accent-[#cf4632]"
                                />

                                <div className="flex-1">
                                    <p className="font-semibold text-[#51483f]">
                                        Cash on Delivery
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        Pay when your order arrives.
                                    </p>
                                </div>

                                <span className="text-2xl">💵</span>
                            </label>

                            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#e8d8ca] p-4 transition hover:border-[#cf4632]">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="online_payment"
                                    className="h-4 w-4 accent-[#cf4632]"
                                />

                                <div className="flex-1">
                                    <p className="font-semibold text-[#51483f]">
                                        Online Payment
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        Pay securely using online payment.
                                    </p>
                                </div>

                                <span className="text-2xl">💳</span>
                            </label>

                        </div>

                    </FieldGroup>

                    <DialogFooter className="mt-6 gap-2">

                        <DialogClose
                            render={
                                <Button
                                    variant="outline"
                                    type="button"
                                    disabled={loading}
                                >
                                    Cancel
                                </Button>
                            }
                        />

                        <Button
                            type="submit"
                            disabled={loading}
                            className="bg-[#cf4632] text-white hover:bg-[#b93625]"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Placing Order...
                                </>
                            ) : (
                                "Place Order"
                            )}
                        </Button>

                    </DialogFooter>

                </form>
            </DialogContent>
        </Dialog>
    );
};

export default OrderNow;
