
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
    {
        id: "01",
        name: "Classic Pizzas",
        slug: "classic",
    },
    {
        id: "02",
        name: "Vegetarian Pizzas",
        slug: "vegetarian",
    },
    {
        id: "03",
        name: "Meat Lovers",
        slug: "meat-lovers",
    },
    {
        id: "04",
        name: "Specialty & Gourmet Pizzas",
        slug: "gourmet",
    },
    {
        id: "05",
        name: "Sides & Appetizers",
        slug: "sides",
    },
    {
        id: "06",
        name: "Beverages & Desserts",
        slug: "beverages",
    },
];

const Categories = () => {
    return (
        <section className="w-full bg-[#f6eee8] px-5 py-20 sm:px-8 lg:py-10">
            <div className="mx-auto max-w-268.75">

                {/* Section Heading */}
                <div className="mb-8">
                    <p className="mb-3 text-[10px] font-extrabold tracking-[2px] text-[#a64b36]">
                        A LITTLE SOMETHING FOR EVERYONE
                    </p>

                    <h2 className="font-serif text-3xl leading-tight tracking-tight text-[#251c17] sm:text-4xl">
                        What sounds{" "}
                        <span className="italic text-[#ad6048]">
                            good?
                        </span>
                    </h2>

                    <p className="max-w-70 text-xs leading-5 text-[#75685f]">
                        From the classics to “one more slice,” find your kind
                        of delicious.
                    </p>
                </div>

                {/* Category Cards */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/menu?category=${category.slug}`}
                            className="group relative flex h-29 items-end justify-between overflow-hidden rounded-xl border border-[#e8ddd2] bg-[#fffaf6] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d6aa91] hover:shadow-lg"
                        >
                            {/* Decorative Circle */}
                            <div className="absolute -right-1 -top-12 h-28 w-28 rounded-full bg-[#f4e6d7] transition-transform duration-500 group-hover:scale-125" />

                            {/* Category Number & Name */}
                            <div className="relative z-10">
                                <p className="mb-12 text-[10px] font-extrabold tracking-[2px] text-[#a87961]">
                                    {category.id}
                                </p>

                                <h3 className="font-serif text-base font-bold text-[#332820] transition-colors duration-300 group-hover:text-[#ad6048] sm:text-lg">
                                    {category.name}
                                </h3>
                            </div>

                            {/* Arrow */}
                            <ArrowRight
                                size={17}
                                className="relative z-10 mb-0.5 shrink-0 text-[#332820] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#cf4632]"
                            />
                        </Link>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default Categories;
