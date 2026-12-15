"use client"
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const HeadMenu = () => {
    const pathName = usePathname()
    return (
        <nav className="hidden md:flex items-center gap-10">
            <Link
                href="/"
                className={`font-semibold transition ${pathName === "/"
                    ? "text-[#d3422d]"
                    : "text-[#51483f] hover:text-[#d3422d]"
                    }`}
            >
                Home
            </Link>

            <Link
                href="/menu"
                className={`font-semibold transition ${pathName === "/menu"
                    ? "text-[#d3422d]"
                    : "text-[#51483f] hover:text-[#d3422d]"
                    }`}
            >
                Browse menu
            </Link>
        </nav>
    );
};

export default HeadMenu;