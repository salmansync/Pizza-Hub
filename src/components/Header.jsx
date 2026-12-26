
import React from 'react';
import Link from 'next/link';
import { Pizza } from 'lucide-react';
import HeadButton from './HeadButton';
import HeadMenu from './HeadMenu';
import { getUserCarts } from '@/lib/api/orders';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';

const Header = async () => {
    const session = await auth.api.getSession({
        headers: await headers() // you need to pass the headers object.
    })
    const email = session?.user?.email
    const carts = await getUserCarts(email)
    return (
        <header className="w-full bg-[#fffaf4] border-b border-[#f0e9e1]">
            <div className="max-w-330 mx-auto px-5 h-24 flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                    <div className="w-12.75 h-12.75 bg-[#cf4632] rounded-2xl flex items-center justify-center -rotate-6">
                        <Pizza className="w-8 h-8 text-white rotate-6" />
                    </div>

                    <div>
                        <h1 className="text-[28px] leading-6.25 font-black tracking-tight text-[#171717]">
                            pizza
                            <span className="block text-[#cf4632]">hub</span>
                        </h1>
                        <p className="text-[9px] tracking-[2px] text-[#51483f] mt-2">
                            LOCAL PIZZA. BIG LOVE.
                        </p>
                    </div>
                </Link>

                {/* Navigation */}
                <HeadMenu />

                {/* Right Actions */}
                <HeadButton carts={carts}/>
            </div>
        </header>
    );
};

export default Header;
