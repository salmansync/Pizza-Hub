
'use client';

import { ChevronDown, MapPin, Search } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

const SearchFilter = ({ menus }) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handleSearch = (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const searchData = Object.fromEntries(formData.entries());

        const params = new URLSearchParams(searchParams.toString());

        if (searchData.search.trim()) {
            params.set('search', searchData.search.trim());
        } else {
            params.delete('search');
        }

        if (searchData.location !== 'all') {
            params.set('location', searchData.location);
        } else {
            params.delete('location');
        }

        if (searchData.sort !== 'all') {
            params.set('sort', searchData.sort);
        } else {
            params.delete('sort');
        }

        router.push(`/menu?${params.toString()}`);
    };

    const locations = [
        ...new Set(menus.map(item => item.location).filter(Boolean))
    ];

    return (
        <form
            onSubmit={handleSearch}
            className="flex w-full flex-col items-stretch gap-3.5 md:flex-row md:items-center"
        >
            <div className="flex h-12 flex-1 items-center gap-3 rounded-[10px] border border-[#e5ded5] bg-white px-4 transition focus-within:border-[#b5452a] focus-within:ring-2 focus-within:ring-[#b5452a]/10">

                <Search size={17} className="shrink-0 text-[#8c857e]" />

                <input
                    type="text"
                    name="search"
                    defaultValue={searchParams.get('search') || ''}
                    placeholder="Search pizzas, sides, dessert..."
                    aria-label="Search pizzas, sides, dessert"
                    className="w-full border-none bg-transparent text-sm text-[#1c1917] outline-none placeholder:text-[#8c857e]"
                />
            </div>

            <div className="relative flex h-12 w-full items-center gap-2.5 rounded-[10px] border border-[#e5ded5] bg-white px-3.5 md:w-[185px]">

                <MapPin size={17} className="shrink-0 text-[#57534e]" />

                <select
                    name="location"
                    aria-label="Filter by location"
                    defaultValue={searchParams.get('location') || 'all'}
                    className="h-full w-full cursor-pointer appearance-none border-none bg-transparent pr-6 text-sm text-[#1c1917] outline-none"
                >
                    <option value="all">All locations</option>

                    {locations.map(location => (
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

            <div className="relative flex h-12 w-full items-center rounded-[10px] border border-[#e5ded5] bg-white px-3.5 md:w-[165px]">

                <select
                    name="sort"
                    aria-label="Sort results"
                    defaultValue={searchParams.get('sort') || 'all'}
                    className="h-full w-full cursor-pointer appearance-none border-none bg-transparent pr-6 text-sm text-[#1c1917] outline-none"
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
