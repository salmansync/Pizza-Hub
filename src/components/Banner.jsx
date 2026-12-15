import React from 'react';
import Link from "next/link";
import { ArrowRight, Flame, Star } from "lucide-react";

import { Clock3, MapPin, Bike, Heart } from "lucide-react";

const features = [
    {
        icon: Clock3,
        title: "Made fresh, always",
    },
    {
        icon: MapPin,
        title: "Local shops, real flavor",
    },
    {
        icon: Bike,
        title: "At your door, fast",
    },
    {
        icon: Heart,
        title: "Good food does good",
    },
];

const Banner = () => {
    return (
        <>
            <section
                className="relative min-h-180 w-full overflow-hidden bg-[#21150f] bg-cover bg-center"
                style={{
                    backgroundImage:
                        "linear-gradient(90deg, rgba(29,18,12,0.98) 0%, rgba(29,18,12,0.90) 32%, rgba(29,18,12,0.55) 65%, rgba(29,18,12,0.40) 100%), url('https://images.unsplash.com/photo-1513104890138-7c749659a591?q=90&w=2000')",
                }}
            >
                <div className="relative mx-auto flex min-h-180 max-w-[1600px] items-center px-6 sm:px-10 lg:px-16">

                    {/* Main Content */}
                    <div className="max-w-170 py-20">

                        {/* Eyebrow */}
                        <div className="mb-7 flex items-center gap-3">
                            <span className="h-px w-9 bg-[#e9a477]" />
                            <p className="text-xs font-extrabold tracking-[2px] text-[#e9a477] sm:text-sm">
                                YOUR NEIGHBORHOOD, EXTRA CHEESY
                            </p>
                        </div>

                        {/* Heading */}
                        <h1 className="font-serif text-5xl leading-[1.05] tracking-[-2px] text-white sm:text-6xl lg:text-[82px]">
                            Good pizza.
                            <br />
                            <span className="italic text-[#f09a79]">
                                Good people.
                            </span>
                            <br />
                            Right on time.
                        </h1>

                        {/* Description */}
                        <p className="mt-8 max-w-122.5 text-base font-medium leading-8 text-white/80 sm:text-lg">
                            Find the little local pizzerias making the big,
                            beautiful pies worth staying in for.
                        </p>

                        {/* Buttons */}
                        <div className="mt-9 flex flex-wrap items-center gap-5">

                            <Link
                                href="/menu"
                                className="group flex items-center gap-4 rounded-xl bg-[#cf4632] px-7 py-5 font-bold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#b93625]"
                            >
                                Explore the menu
                                <ArrowRight
                                    size={20}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>

                            <div className="text-sm font-semibold text-white/80">
                                Own a pizzeria?
                                <Link
                                    href="/register"
                                    className="ml-2 border-b border-[#e9a477] pb-1 text-white transition hover:text-[#f09a79]"
                                >
                                    Partner with us
                                </Link>
                            </div>
                        </div>

                        {/* Rating */}
                        <div className="mt-14 flex items-center gap-5">

                            <div className="flex -space-x-2">
                                {["A", "M", "J"].map((item, index) => (
                                    <div
                                        key={item}
                                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#38251b] bg-[#f3d8bd] text-xs font-bold text-[#51483f]"
                                    >
                                        {item}
                                    </div>
                                ))}

                                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#38251b] bg-[#cf4632] text-lg font-bold text-white">
                                    +
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center gap-3">
                                    <div className="flex text-[#efa46f]">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star
                                                key={i}
                                                size={15}
                                                fill="currentColor"
                                                strokeWidth={0}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm font-bold text-white">
                                        4.9
                                    </span>
                                </div>

                                <p className="mt-2 text-xs text-white/75">
                                    Loved by 12,000+ pizza people
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Floating Card */}
                    <div className="absolute bottom-12 right-8 hidden items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-2xl lg:flex xl:right-16">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fbece3] text-[#cf4632]">
                            <Flame size={25} />
                        </div>

                        <div>
                            <h3 className="text-sm font-extrabold text-[#38251b]">
                                Fresh from the oven
                            </h3>
                            <p className="mt-1 text-xs text-gray-500">
                                Local favorites near you
                            </p>
                        </div>
                    </div>

                </div>
            </section>
            <section className="w-full bg-[#fffaf6]">
                <div className="mx-auto max-w-360 px-6 lg:px-10">

                    <div className="grid grid-cols-1 border-b border-[#eadfd6] py-7 sm:grid-cols-2 lg:grid-cols-4">

                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className={`flex items-center justify-center gap-3 py-4 lg:py-2 ${index !== features.length - 1
                                        ? "lg:border-r lg:border-[#e5d9d0]"
                                        : ""
                                        }`}
                                >
                                    <Icon
                                        size={21}
                                        strokeWidth={1.8}
                                        className="shrink-0 text-[#ad6048]"
                                    />

                                    <span className="text-sm font-semibold text-[#51483f]">
                                        {feature.title}
                                    </span>
                                </div>
                            );
                        })}

                    </div>

                </div>
            </section>
        </>
    );
};

export default Banner;