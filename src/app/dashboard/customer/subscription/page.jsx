"use client";

import React from "react";
import {
    Crown,
    Check,
    ShieldCheck,
    Sparkles,
    Infinity,
    CreditCard,
} from "lucide-react";

const SubscriptionPage = () => {
    const features = [
        "Lifetime unlimited menu browsing",
        "Access to all pizza categories",
        "Explore unlimited pizza menus",
        "View complete menu details and prices",
        "Access to newly added menus",
        "One-time payment, no monthly charges",
    ];

    return (
        <div className="min-h-screen bg-[#fffaf6] px-4 py-12">
            <div className="mx-auto max-w-5xl">

                {/* Header */}
                <div className="mb-12 text-center">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#cf4632] text-white shadow-lg">
                        <Crown size={32} />
                    </div>

                    <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#cf4632]">
                        PizzaHub Premium
                    </p>

                    <h1 className="text-3xl font-bold text-[#51483f] md:text-5xl">
                        Unlock Unlimited Access
                    </h1>

                    <p className="mx-auto mt-4 max-w-xl text-gray-500">
                        Get lifetime access to all PizzaHub menus.
                        Explore your favorite pizzas without any limitations.
                    </p>
                </div>

                {/* Pricing Card */}
                <div className="mx-auto max-w-xl overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-xl">

                    {/* Card Header */}
                    <div className="bg-[#cf4632] px-6 py-9 text-center text-white">
                        <Sparkles className="mx-auto mb-4" size={35} />

                        <h2 className="text-2xl font-bold">
                            Lifetime Membership
                        </h2>

                        <p className="mt-2 text-sm text-white/80">
                            One-time payment. Unlimited access forever.
                        </p>
                    </div>

                    <div className="p-6 md:p-9">

                        {/* Price */}
                        <div className="mb-8 text-center">
                            <p className="mb-2 text-sm font-semibold text-gray-500">
                                Lifetime Access Price
                            </p>

                            <div className="flex items-center justify-center gap-2">
                                <span className="text-5xl font-extrabold text-[#cf4632]">
                                    $20
                                </span>
                                <span className="text-sm text-gray-500">
                                    / Lifetime
                                </span>
                            </div>

                            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
                                <Check size={15} />
                                Pay once, enjoy forever
                            </div>
                        </div>

                        {/* Features */}
                        <div className="mb-9">
                            <h3 className="mb-5 font-bold text-[#51483f]">
                                Premium Benefits
                            </h3>

                            <div className="space-y-4">
                                {features.map((feature, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                                            <Check size={15} />
                                        </div>

                                        <p className="text-sm text-gray-600">
                                            {feature}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Stripe Checkout */}
                        <form
                            action="/api/checkout_sessions"
                            method="POST"
                        >
                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#cf4632] px-6 py-4 font-bold text-white transition duration-300 hover:bg-[#b93625] hover:shadow-lg"
                            >
                                <CreditCard size={20} />
                                Pay ৳499 & Get Lifetime Access
                            </button>
                        </form>

                        {/* Security */}
                        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
                            <ShieldCheck size={17} />
                            Secure Payment Powered by Stripe
                        </div>

                    </div>
                </div>

                <p className="mt-8 text-center text-sm text-gray-400">
                    Enjoy unlimited pizza exploration with PizzaHub!
                </p>

            </div>
        </div>
    );
};

export default SubscriptionPage;