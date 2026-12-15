
import React from "react";
import { Check, ArrowRight, Sparkles } from "lucide-react";

const SubscriptionPage = () => {
    const features = [
        "Up to 3 active menu items",
        "Vendor dashboard",
        "Order management",
    ];

    const premiumFeatures = [
        "Unlimited active menu items",
        "Premium vendor badge",
        "Featured menu placement",
        "Everything in Free",
    ];

    return (
        <div className="min-h-screen bg-[#fcfaf4] border border-[#e9e5dc] px-6 md:px-11 py-10">

            <div className="max-w-275 mx-auto">

                {/* Header */}
                <div className="mb-9">
                    <p className="text-[#a64b37] text-xs font-bold tracking-[2.5px] uppercase mb-3">
                        Your Pizzeria
                    </p>

                    <h1 className="font-serif text-3xl md:text-[34px] text-[#29231e] leading-tight">
                        Subscription
                    </h1>

                    <p className="text-sm text-[#817a70] mt-1">
                        Here’s what’s happening at your shop today.
                    </p>
                </div>

                {/* Subscription Heading */}
                <div className="text-center mb-7">
                    <p className="text-[#a64b37] text-xs font-bold tracking-[2.5px] uppercase mb-3">
                        Plans that rise with you
                    </p>

                    <h2 className="font-serif text-3xl md:text-[38px] text-[#29231e] leading-tight">
                        Make room for <span className="italic text-[#a64b37]">more.</span>
                    </h2>

                    <p className="text-xs text-[#817a70] mt-3">
                        Choose a plan that fits your shop. Demo checkout—no payment is collected.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-207.5 mx-auto">

                    {/* Free Plan */}
                    <div className="bg-white border border-[#e1ddd4] rounded-xl p-6 md:p-6.25 min-h-98.5">

                        <p className="text-[#a64b37] text-[11px] font-bold tracking-[2px] uppercase mb-3">
                            The Starter
                        </p>

                        <h3 className="font-serif text-[30px] text-[#29231e] mb-1">
                            Free
                        </h3>

                        <div className="flex items-baseline gap-2">
                            <span className="font-serif text-[32px] text-[#29231e]">
                                $0
                            </span>
                            <span className="text-[10px] text-[#817a70]">
                                / forever
                            </span>
                        </div>

                        <p className="text-[10px] text-[#817a70] mb-4">
                            For the neighborhood shop getting started.
                        </p>

                        <div className="space-y-5 mb-5">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <Check size={15} className="text-[#6d8370] shrink-0" />
                                    <span className="text-[11px] text-[#51483f]">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <button
                            disabled
                            className="w-full h-10.25 rounded-lg border border-[#e1ddd4] text-[11px] text-[#817a70] cursor-not-allowed"
                        >
                            Current plan
                        </button>

                    </div>

                    {/* Premium Plan */}
                    <div className="relative bg-[#a94331] border border-[#a94331] rounded-xl p-6 md:p-6.25 min-h-98.5 text-[#fff8e9]">

                        {/* Popular Badge */}
                        <div className="absolute top-3 right-4 bg-[#f9e5c9] text-[#70402e] rounded-full px-3 py-2 flex items-center gap-1">
                            <Sparkles size={11} />
                            <span className="text-[9px] font-bold uppercase">
                                Most popular
                            </span>
                        </div>

                        <p className="text-[#f4d6bd] text-[11px] font-bold tracking-[2px] uppercase mb-3 mt-1">
                            The Full Oven
                        </p>

                        <h3 className="font-serif text-[30px] mb-1">
                            Premium
                        </h3>

                        <div className="flex items-baseline gap-2">
                            <span className="font-serif text-[32px]">
                                $19
                            </span>
                            <span className="text-[10px] text-[#f4d6bd]">
                                / month
                            </span>
                        </div>

                        <p className="text-[10px] text-[#f4d6bd] mb-4">
                            For the shop ready to serve a little more.
                        </p>

                        <div className="space-y-5 mb-5">
                            {premiumFeatures.map((feature, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <Check size={15} className="text-[#f4d6bd] shrink-0" />
                                    <span className="text-[11px] text-[#fff8e9]">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <button className="w-full h-10.25 rounded-lg bg-[#fff1d9] hover:bg-white text-[#3e3026] font-semibold text-[11px] flex items-center justify-center gap-3 transition">
                            Upgrade to Premium
                            <ArrowRight size={16} />
                        </button>

                        <p className="text-center text-[9px] text-[#f4d6bd] mt-3">
                            Demo only. No actual payment is processed.
                        </p>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default SubscriptionPage;
