
import React from "react";
import Link from "next/link";
import {
    Search,
    ShoppingBag,
    Truck,
    ArrowRight,
} from "lucide-react";

const steps = [
    {
        id: "01",
        icon: Search,
        title: "Find your pie",
        description:
            "Explore neighborhood favorites and discover your next go-to.",
    },
    {
        id: "02",
        icon: ShoppingBag,
        title: "Make it yours",
        description:
            "Choose your favorite, add a note, and pick a delivery date.",
    },
    {
        id: "03",
        icon: Truck,
        title: "Stay in. Feast.",
        description:
            "Your local pizza pros handle the rest. Napkins are on you.",
    },
];

const HowItWorks = () => {
    return (
        <>
            {/* How It Works */}
            <section className="bg-white px-5 py-20 sm:px-8 lg:py-24">
                <div className="mx-auto max-w-330">

                    {/* Heading */}
                    <div className="mb-16 text-center">
                        <p className="mb-4 text-xs font-extrabold tracking-[2px] text-[#a64b36]">
                            THREE STEPS TO VERY HAPPY
                        </p>

                        <h2 className="font-serif text-4xl text-[#251c17] sm:text-5xl">
                            Pizza night,{" "}
                            <span className="italic text-[#ad6048]">
                                sorted.
                            </span>
                        </h2>
                    </div>

                    {/* Steps */}
                    <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">

                        {steps.map((step) => {
                            const Icon = step.icon;

                            return (
                                <div key={step.id} className="relative px-2">

                                    <div className="mb-7 flex items-center justify-between">
                                        <Icon
                                            size={29}
                                            strokeWidth={1.8}
                                            className="text-[#ad6048]"
                                        />

                                        <span className="text-sm font-extrabold text-[#c9bfb5]">
                                            {step.id}
                                        </span>
                                    </div>

                                    <h3 className="font-serif text-2xl text-[#30251e]">
                                        {step.title}
                                    </h3>

                                    <p className="mt-3 max-w-77.5 text-sm leading-6 text-[#81756c]">
                                        {step.description}
                                    </p>

                                </div>
                            );
                        })}

                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="bg-[#a94030] px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto flex max-w-330 flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">

                    <div>
                        <p className="mb-5 text-xs font-extrabold tracking-[2px] text-[#f2c6a5]">
                            GOOD PIZZA IS BETTER TOGETHER
                        </p>

                        <h2 className="max-w-142.5 font-serif text-4xl leading-tight text-[#fff8ee] sm:text-5xl">
                            Bring your neighborhood
                            <br />
                            to the table.
                        </h2>

                        <p className="mt-4 text-sm text-[#f4d6c7]">
                            Find a local favorite or share what you make with the block.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4">

                        <Link
                            href="/menu"
                            className="inline-flex items-center gap-4 rounded-xl bg-[#fff3df] px-6 py-4 font-bold text-[#30251e] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                        >
                            Im hungry
                            <ArrowRight size={19} />
                        </Link>

                        <Link
                            href="/register"
                            className="rounded-xl border border-[#e6b5a3]/70 px-6 py-4 font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#a94030]"
                        >
                            Im a pizzeria
                        </Link>

                    </div>
                </div>
            </section>
        </>
    );
};

export default HowItWorks;
