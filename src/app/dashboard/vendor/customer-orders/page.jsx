
import React from "react";
import { Pizza, CircleUserRound } from "lucide-react";

const CustomerOrderPage = () => {
    return (
        <div className="min-h-screen bg-[#fcfaf4] border border-[#e9e5dc] px-6 md:px-11 py-10">

            <div className="max-w-310 mx-auto">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">

                    <div>
                        <p className="text-[#a64b37] text-xs font-bold tracking-[2.5px] uppercase mb-3">
                            Your Pizzeria
                        </p>

                        <h1 className="font-serif text-3xl md:text-[34px] text-[#29231e] leading-tight">
                            Customer Orders
                        </h1>

                        <p className="text-sm text-[#817a70] mt-1">
                            Here’s what’s happening at your shop today.
                        </p>
                    </div>

                    <button className="flex items-center gap-3 border border-[#d9d2c5] rounded-xl px-5 py-3 text-sm font-medium text-[#302820] hover:bg-[#f3efe6] transition">
                        <CircleUserRound size={17} />
                        Edit profile
                    </button>

                </div>

                {/* Orders Card */}
                <div className="bg-white border border-[#e7e2d8] rounded-xl min-h-60.5 p-5 md:p-5.5">

                    <div>
                        <h2 className="font-serif text-xl font-bold text-[#29231e]">
                            Orders for your shop
                        </h2>

                        <p className="text-xs text-[#817a70] mt-1">
                            Accept or reject pending requests. Decisions are final.
                        </p>
                    </div>

                    {/* Empty State */}
                    <div className="flex flex-col items-center justify-center pt-10 pb-7">

                        <Pizza
                            size={25}
                            strokeWidth={2}
                            className="text-[#b85b43] mb-3"
                        />

                        <h3 className="font-serif text-lg font-bold text-[#29231e]">
                            No customer orders yet.
                        </h3>

                        <p className="text-xs text-[#817a70] mt-2">
                            Good things are on the way.
                        </p>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default CustomerOrderPage;
