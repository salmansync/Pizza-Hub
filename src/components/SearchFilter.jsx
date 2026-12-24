'use client'
import { ChevronDown, MapPin, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';

const SearchFilter = ({ menus }) => {
    const router = useRouter();

    const handleSearch = (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const searchData = Object.fromEntries(formData.entries());

        const params = new URLSearchParams();

        if (searchData.search.trim()) {
            params.set('search', searchData.search.trim());
        }

        if (searchData.location !== 'all') {
            params.set('location', searchData.location);
        }

        if (searchData.sort !== 'all') {
            params.set('sort', searchData.sort);
        }

        router.push(`/menu?${params.toString()}`);
    };
    return (
        <form onSubmit={handleSearch}
            className="flex w-full flex-col items-stretch gap-3.5 md:flex-row md:items-center"
        >
            {/* Search Input */}
            <div className="flex h-12 flex-1 items-center gap-3 rounded-[10px] border border-[#e5ded5] bg-white px-4 transition focus-within:border-[#b5452a] focus-within:ring-2 focus-within:ring-[#b5452a]/10">
                <Search
                    size={17}
                    className="shrink-0 text-[#8c857e]"
                />

                <input
                    type="text"
                    name="search"
                    placeholder="Search pizzas, sides, dessert..."
                    aria-label="Search pizzas, sides, dessert"
                    className="w-full border-none bg-transparent text-sm text-[#1c1917] outline-none placeholder:text-[#8c857e]"
                />
            </div>

            {/* Location Select */}
            <div className="relative flex h-12 w-full items-center gap-2.5 rounded-[10px] border border-[#e5ded5] bg-white px-3.5 transition focus-within:border-[#b5452a] focus-within:ring-2 focus-within:ring-[#b5452a]/10 md:w-[185px]">
                <MapPin size={17} className="shrink-0 text-[#57534e]" />

                <select
                    name="location"
                    aria-label="Filter by location"
                    className="h-full w-full cursor-pointer appearance-none border-none bg-transparent pr-6 text-sm text-[#1c1917] outline-none"
                    defaultValue="all"
                >
                    <option value="all">All locations</option>

                    {[...new Set(menus.map(item => item.location).filter(Boolean))].map(location => (
                        <option key={location} value={location}>
                            {location}
                        </option>
                    ))}
                </select>

                <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3.5 text-[#57534e]"
                />
            </div>

            {/* Sort Select */}
            <div className="relative flex h-12 w-full items-center rounded-[10px] border border-[#e5ded5] bg-white px-3.5 transition focus-within:border-[#b5452a] focus-within:ring-2 focus-within:ring-[#b5452a]/10 md:w-[165px]">
                <select
                    name="sort"
                    aria-label="Sort results"
                    className="h-full w-full cursor-pointer appearance-none border-none bg-transparent pr-6 text-sm text-[#1c1917] outline-none"
                    defaultValue="all"
                >
                    <option value="all">All prices</option>
                    <option value="low-to-high">Price: Low to High</option>
                    <option value="high-to-low">Price: High to Low</option>
                </select>

                <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3.5 text-[#57534e]"
                />
            </div>
            {/* Search Button */}
            <button
                type="submit"
                className="h-12 rounded-[10px] bg-[#a94331] px-6 font-semibold text-white transition hover:bg-[#873626]"
            >
                Search
            </button>
        </form>
    );
};

export default SearchFilter;