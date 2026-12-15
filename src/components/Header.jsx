
import React from 'react';
import Link from 'next/link';
import { ShoppingBag, Pizza } from 'lucide-react';

const Header = () => {
    return (
        <header className="w-full bg-[#fffaf4] border-b border-[#f0e9e1]">
            <div className="max-w-[1320px] mx-auto px-5 h-24 flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-[51px] h-[51px] bg-[#cf4632] rounded-2xl flex items-center justify-center -rotate-6">
                        <Pizza className="w-8 h-8 text-white rotate-6" />
                    </div>

                    <div>
                        <h1 className="text-[28px] leading-[25px] font-black tracking-tight text-[#171717]">
                            pizza
                            <span className="block text-[#cf4632]">hub</span>
                        </h1>
                        <p className="text-[9px] tracking-[2px] text-[#51483f] mt-2">
                            LOCAL PIZZA. BIG LOVE.
                        </p>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-10">
                    <Link href="/" className="text-[#d3422d] font-semibold hover:text-[#b93625] transition">
                        Home
                    </Link>

                    <Link href="/menu" className="text-[#51483f] font-semibold hover:text-[#d3422d] transition">
                        Browse menu
                    </Link>
                </nav>

                {/* Right Actions */}
                <div className="flex items-center gap-7">

                    <Link href="/cart" className="relative text-[#51483f]">
                        <ShoppingBag size={26} strokeWidth={2} />
                        <span className="absolute -top-2 -right-2 w-[17px] h-[17px] rounded-full bg-[#cf4632] text-white text-[10px] font-bold flex items-center justify-center">
                            0
                        </span>
                    </Link>

                    <Link href="/login" className="hidden sm:block text-[#51483f] font-semibold hover:text-[#cf4632] transition">
                        Sign in
                    </Link>

                    <Link href="/register" className="bg-[#cf4632] hover:bg-[#b93625] text-white px-6 py-[18px] rounded-[11px] font-bold transition duration-200">
                        Join free
                    </Link>

                </div>
            </div>
        </header>
    );
};

export default Header;
