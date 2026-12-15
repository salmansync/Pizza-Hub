
"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ArrowRight, Star, MapPin } from "lucide-react";

const menuItems = [
    {
        id: 1,
        name: "The Margherita",
        category: "Classic Pizzas",
        price: 16,
        restaurant: "Bottega Pizzeria",
        location: "Brooklyn, NY",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?q=85&w=900",
        initial: "B",
    },
    {
        id: 2,
        name: "Hot Honey Pepperoni",
        category: "Meat Lovers",
        price: 21,
        restaurant: "Little Oven Co.",
        location: "Manhattan, NY",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=85&w=900",
        initial: "L",
    },
    {
        id: 3,
        name: "Garden Party",
        category: "Vegetarian Pizzas",
        price: 19,
        restaurant: "Bottega Pizzeria",
        location: "Queens, NY",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=85&w=900",
        initial: "B",
    },
    {
        id: 4,
        name: "Truffle Shuffle",
        category: "Specialty / Gourmet Pizzas",
        price: 24,
        restaurant: "The Pizza House",
        location: "Brooklyn, NY",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=85&w=900",
        initial: "P",
    },
    {
        id: 5,
        name: "Sunday Sausage",
        category: "Meat Lovers",
        price: 20,
        restaurant: "Little Oven Co.",
        location: "Manhattan, NY",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=85&w=900",
        initial: "L",
    },
    {
        id: 6,
        name: "Garlic Knots",
        category: "Sides & Appetizers",
        price: 8,
        restaurant: "Bottega Pizzeria",
        location: "Queens, NY",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=85&w=900",
        initial: "B",
    },
];

const AllMenu = () => {
    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = (id) => {
        setFavorites((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    return (
        <section className="bg-[#fffaf6] px-5 py-16 sm:px-8 lg:px-16">
            <div className="mx-auto max-w-330">

                {/* Section Heading */}
                <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
                    <div>
                        <p className="mb-3 text-[11px] font-extrabold tracking-[2px] text-[#a64b36]">
                            THE NEIGHBORHOOD FAVORITES
                        </p>

                        <h2 className="font-serif text-3xl leading-tight text-[#241b16] sm:text-4xl">
                            Really good things
                            <br />
                            are happening{" "}
                            <span className="italic text-[#ad6048]">
                                near you.
                            </span>
                        </h2>
                    </div>

                    <Link
                        href="/menu"
                        className="mb-2 flex items-center gap-3 text-sm font-semibold text-[#8f4935] transition hover:text-[#cf4632]"
                    >
                        See the whole menu
                        <ArrowRight size={17} />
                    </Link>
                </div>

                {/* Menu Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {menuItems.map((item) => (
                        <div
                            key={item.id}
                            className="group overflow-hidden rounded-xl border border-[#eee3d9] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            {/* Image */}
                            <div className="relative h-55 overflow-hidden sm:h-50">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />

                                {/* Category */}
                                <span className="absolute bottom-3 left-3 rounded-full bg-[#fffaf2] px-3 py-2 text-[10px] font-semibold text-[#51483f] shadow-sm">
                                    {item.category}
                                </span>

                                {/* Favorite */}
                                <button
                                    onClick={() => toggleFavorite(item.id)}
                                    aria-label="Toggle favorite"
                                    className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-110 ${
                                        favorites.includes(item.id)
                                            ? "text-[#cf4632]"
                                            : "text-[#51483f]"
                                    }`}
                                >
                                    <Heart
                                        size={17}
                                        fill={
                                            favorites.includes(item.id)
                                                ? "currentColor"
                                                : "none"
                                        }
                                    />
                                </button>
                            </div>

                            {/* Card Content */}
                            <div className="p-4">

                                {/* Name and Price */}
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="font-serif text-xl font-bold text-[#29211c]">
                                        {item.name}
                                    </h3>

                                    <span className="shrink-0 text-sm font-extrabold text-[#a64b36]">
                                        ${item.price.toFixed(2)}
                                    </span>
                                </div>

                                {/* Restaurant Info */}
                                <div className="mt-4 flex items-center justify-between gap-2">

                                    <div className="flex min-w-0 items-center gap-3">
                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f4e5d8] text-xs font-bold text-[#9b503a]">
                                            {item.initial}
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate text-[11px] font-medium text-[#51483f]">
                                                {item.restaurant}
                                            </p>

                                            <p className="mt-1 flex items-center gap-1 text-[10px] text-gray-400">
                                                <MapPin size={11} />
                                                {item.location}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#a66b43]">
                                        <Star
                                            size={12}
                                            fill="currentColor"
                                        />
                                        {item.rating}
                                    </div>
                                </div>

                                {/* Details Link */}
                                <div className="mt-5 border-t border-[#f0e8e1] pt-3">
                                    <Link
                                        href={`/menu/${item.id}`}
                                        className="flex items-center justify-between text-[11px] font-bold text-[#a64b36] transition hover:text-[#cf4632]"
                                    >
                                        View details
                                        <ArrowRight
                                            size={16}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default AllMenu;
