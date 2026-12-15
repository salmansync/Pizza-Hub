
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ShieldCheck, Star } from "lucide-react";

const AboutSection = () => {
    return (
        <section className="bg-[#fffaf6] px-5 py-20 sm:px-8 lg:py-28">
            <div className="mx-auto grid max-w-330 items-center gap-12 lg:grid-cols-2 lg:gap-20">

                {/* Image */}
                <div className="relative">
                    <div className="relative h-87.5 overflow-hidden rounded-2xl sm:h-122.5 lg:h-135">
                        <Image
                            src="https://images.unsplash.com/photo-1579751626657-72bc17010498?q=85&w=1200"
                            alt="Fresh wood fired pizza"
                            fill
                            priority={false}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                    {/* Rating Card */}
                    <div className="absolute -bottom-5 right-0 flex items-center gap-3 rounded-xl bg-white px-5 py-5 shadow-xl sm:-right-6 sm:bottom-8">
                        <Star
                            size={23}
                            className="text-[#c58b55]"
                        />

                        <div>
                            <h3 className="font-serif text-3xl font-bold text-[#241b16]">
                                4.9
                            </h3>
                            <p className="mt-1 text-[10px] text-[#81756c]">
                                average neighborhood rating
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="pt-5 lg:pt-0">
                    <p className="mb-5 text-xs font-extrabold tracking-[2px] text-[#a64b36]">
                        MORE THAN A PIZZA RUN
                    </p>

                    <h2 className="font-serif text-5xl leading-[1.08] tracking-tight text-[#251c17] sm:text-6xl">
                        Local pies.
                        <br />
                        <span className="italic text-[#ad6048]">
                            Full hearts.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-135 text-base leading-8 text-[#81756c]">
                        We bring the neighborhood’s best ovens a little
                        closer to your couch. Every order supports a real
                        local shop and the people who make it special.
                    </p>

                    {/* Features */}
                    <div className="mt-7 space-y-6">

                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f5e9dd] text-[#ad6048]">
                                <MapPin size={21} />
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-[#332820]">
                                    Discover your local legends
                                </h3>
                                <p className="mt-1 text-sm text-[#81756c]">
                                    Independent pizzerias, all in one delicious place.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f5e9dd] text-[#ad6048]">
                                <ShieldCheck size={21} />
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-[#332820]">
                                    Order with confidence
                                </h3>
                                <p className="mt-1 text-sm text-[#81756c]">
                                    Real reviews, clear updates, and no surprises.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Button */}
                    <Link
                        href="/menu"
                        className="mt-8 inline-flex items-center gap-4 rounded-xl bg-[#281e18] px-6 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#cf4632]"
                    >
                        Find your new favorite
                        <span className="text-xl">→</span>
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default AboutSection;
