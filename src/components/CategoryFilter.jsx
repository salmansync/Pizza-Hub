'use client'
import React, { useState } from 'react';
import MenuCard from './MenuCard';

const categories = [
    'All',
    'Classic Pizzas',
    'Vegetarian Pizzas',
    'Meat Lovers',
    'Specialty / Gourmet Pizzas',
    'Sides & Appetizers',
    'Beverages & Desserts',
];

const CategoryFilter = ({ filteredMenus }) => {
    const [activeCategory, setActiveCategory] = useState('All');

    const categoryMenus = activeCategory === 'All'
        ? filteredMenus
        : filteredMenus.filter(menu => menu.category === activeCategory);

    return (
        <>
            <div className="flex flex-wrap items-center gap-3">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${activeCategory === category
                            ? 'border-[#a94331] bg-[#a94331] text-white'
                            : 'border-[#e8ddd1] bg-white text-[#51483f] hover:bg-[#a94331] hover:text-white'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="mx-auto max-w-7xl px-5 py-12">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {categoryMenus.map(menu => (
                        <MenuCard key={menu._id} menu={menu} />
                    ))}
                </div>

                {categoryMenus.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 px-5 text-center">
                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#f5e9df]">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="38"
                                height="38"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#a94331"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12 2 2.5 20h19L12 2Z" />
                                <path d="M12 8v5" />
                                <path d="M12 16h.01" />
                            </svg>
                        </div>

                        <h3 className="mb-2 font-serif text-2xl font-semibold text-[#29231f]">
                            No Pizzas Found!
                        </h3>

                        <p className="max-w-md text-sm leading-relaxed text-[#81766c]">
                            Sorry, we couldnt find any menu items in this category.
                            Try exploring another category to discover something delicious!
                        </p>

                        <button
                            onClick={() => setActiveCategory('All')}
                            className="mt-6 rounded-full bg-[#a94331] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#873626]"
                        >
                            Explore All Menu
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CategoryFilter;