
"use client";

import React, { useMemo, useState } from "react";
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

    // Normalize single menu
    const menu = singleMenu?.menuData
        ? { ...singleMenu, ...singleMenu.menuData }
        : singleMenu;

    // Normalize cart items
    const orderItems = useMemo(() => {
        if (isCartOrder) {
            return carts.map((item) => {
                const details =
                    item.cartDetails ||
                    item.menuData ||
                    item;

                return {
                    menuId: String(
                        item.menuId ||
                        item._id ||
                        item.menu?._id ||
                        ""
                    ),
                    name: details.name || item.name || "Menu Item",
                    category: details.category || item.category || "",
                    description:
                        details.description || item.description || "",
                    imageUrl: details.imageUrl || item.imageUrl || "",
                    location: details.location || item.location || "",
                    price: Number(details.price ?? item.price ?? 0),
                    quantity: Number(details.quantity ?? item.quantity ?? 1),
                };
            });
        }

        if (menu) {
            return [
                {
                    menuId: String(menu._id || ""),
                    name: menu.name || "Menu Item",
                    category: menu.category || "",
                    description: menu.description || "",
                    imageUrl: menu.imageUrl || "",
                    location: menu.location || "",
                    price: Number(menu.price || 0),
                    quantity: 1,
                },
            ];
        }

        return [];
    }, [carts, isCartOrder, menu]);

    // Calculate total from actual items
    const calculatedTotal = orderItems.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    const totalPrice = isCartOrder
        ? (
            Number.isFinite(Number(subtotal)) &&
            subtotal !== undefined &&
            subtotal !== null
                ? Number(subtotal)
                : calculatedTotal
        )
        : calculatedTotal;

    // Actual menu names
    const menuName = orderItems
        .map((item) => item.name)
        .filter(Boolean)
        .join(", ");

    // Locations
    const locations = [
        ...new Set(
            orderItems
                .map((item) => item.location)
                .filter(Boolean)
        ),
    ];

    const location = locations.join(", ");

    // Place Order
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

        if (orderItems.length === 0) {
            toast.error("No menu items found!");
            return;
        }

        if (orderItems.some((item) => !item.name || item.price <= 0)) {
            toast.error("Menu name or price is missing. Please check your cart!");
            return;
        }

        if (totalPrice <= 0) {
            toast.error("Invalid order amount!");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData(e.currentTarget);
            const details = Object.fromEntries(formData.entries());

            const orderDetails = {
                details,
                email,

                // Actual ordered menu information
                items: orderItems,

                // Order summary
                menuName,
                totalPrice,
                price: totalPrice,
                location,

                // Order status
                orderStatus: "processing",
                paymentStatus: "pending",

                date: new Date().toISOString(),
                paymentMethod: details.paymentMethod,
            };

            console.log("Order Data:", orderDetails);

            const res = await createOrder(orderDetails);

            if (res?.insertedId || res?.success) {
                toast.success("Order placed successfully!", {
                    position: "bottom-center",
                    autoClose: 3000,
                });

                setOpen(false);

            } else {
                toast.error(res?.message || "Order placement failed!");
            }

        } catch (error) {
            console.error("Order error:", error);

            toast.error(
                error.message ||
                "Something went wrong while placing your order!"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
                render={
                    <Button
                        disabled={loading || orderItems.length === 0}
                        className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#a94331] px-6 py-6 font-semibold text-white transition hover:bg-[#873626]"
                    >
                        <ShoppingCart size={20} />
                        Order Now
                    </Button>
                }
            />

            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-sm">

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

                        <p className="mb-3 text-sm font-semibold text-[#51483f]">
                            Order Items
                        </p>

                        <div className="space-y-3">
                            {orderItems.map((item, index) => (
                                <div
                                    key={`${item.menuId}-${index}`}
                                    className="flex justify-between gap-3 text-sm"
                                >
                                    <div>
                                        <p className="font-semibold text-[#51483f]">
                                            {item.name}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            ৳{item.price.toLocaleString("en-BD")} × {item.quantity}
                                        </p>
                                    </div>

                                    <p className="shrink-0 font-semibold text-[#51483f]">
                                        ৳{(item.price * item.quantity).toLocaleString("en-BD")}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 flex justify-between border-t border-[#e8d8ca] pt-3">
                            <span className="font-bold text-[#51483f]">
                                Total
                            </span>

                            <span className="text-xl font-bold text-[#a94331]">
                                ৳{totalPrice.toLocaleString("en-BD")}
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
                                defaultValue={session?.user?.name || ""}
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
