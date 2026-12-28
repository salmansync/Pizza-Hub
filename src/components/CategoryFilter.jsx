
'use client';

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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

const CategoryFilter = ({ filteredMenus = [] }) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const urlCategory = searchParams.get('category') || 'All';

    const activeCategory = categories.find(
        category => category.toLowerCase() === urlCategory.toLowerCase()
    ) || 'All';

    const handleCategory = (category) => {
        const params = new URLSearchParams(searchParams.toString());

        if (category === 'All') {
            params.delete('category');
        } else {
            params.set('category', category);
        }

        const query = params.toString();

        router.push(query ? `/menu?${query}` : '/menu', {
            scroll: false,
        });
    };

    const categoryMenus = activeCategory === 'All'
        ? filteredMenus
        : filteredMenus.filter(
            menu => menu.category?.toLowerCase() === activeCategory.toLowerCase()
        );

    return (
        <>
            <div className="flex flex-wrap items-center gap-3">
                {categories.map(category => (
                    <button
                        key={category}
                        type="button"
                        onClick={() => handleCategory(category)}
                        className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                            activeCategory === category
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
                    <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#f5e9df]">
                            <span className="text-3xl text-[#a94331]">!</span>
                        </div>

                        <h3 className="mb-2 font-serif text-2xl font-semibold text-[#29231f]">
                            No Menu Items Found!
                        </h3>

                        <p className="max-w-md text-sm leading-relaxed text-[#81766c]">
                            Sorry, we couldnt find any menu items in this category.
                        </p>

                        <button
                            type="button"
                            onClick={() => handleCategory('All')}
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
