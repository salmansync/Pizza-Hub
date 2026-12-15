'use client'
import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Pizza, LayoutDashboard, Heart } from 'lucide-react';
import { authClient, useSession } from '@/lib/auth-client';
import Image from 'next/image';
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { useRouter } from 'next/navigation';
const HeadButton = () => {
    const [openProfile, setOpenProfile] = useState(false);
    const router = useRouter()
    const { data: session } = useSession()
    const user = session?.user
    console.log('login user', user);
    return (
        <div className="flex items-center gap-7">
            <Link href="/favourites" className="relative text-[#51483f] transition hover:text-[#cf4632]">
                <Heart size={26} strokeWidth={2} />

                <span className="absolute -top-2 -right-2 w-4.25 h-4.25 rounded-full bg-[#cf4632] text-white text-[10px] font-bold flex items-center justify-center">
                    0
                </span>
            </Link>
            <Link href="/cart" className="relative text-[#51483f]">
                <ShoppingBag size={26} strokeWidth={2} />
                <span className="absolute -top-2 -right-2 w-4.25 h-4.25 rounded-full bg-[#cf4632] text-white text-[10px] font-bold flex items-center justify-center">
                    0
                </span>
            </Link>

            {
                user ? (
                    <div className="relative">

                        {/* Profile Trigger */}
                        <button
                            onClick={() => setOpenProfile(!openProfile)}
                            className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#cf4632]/5 transition duration-200"
                        >
                            <div className="w-11 h-11 rounded-full overflow-hidden bg-[#cf4632] flex items-center justify-center text-white font-bold text-lg">
                                {user.image ? (
                                    <Image
                                        src={user.image}
                                        alt={user.name || "User"}
                                        width={44}
                                        height={44}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    user.name?.charAt(0).toUpperCase()
                                )}
                            </div>

                            <span className="text-[#51483f] font-semibold hidden sm:block">
                                {user.name?.split(" ").slice(0, 2).join(" ")}
                            </span>

                            <ChevronDown
                                size={18}
                                className={`text-[#51483f] transition-transform duration-200 ${openProfile ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {/* Dropdown Card */}
                        {openProfile && (
                            <div className="absolute right-0 top-full mt-3 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50">

                                {/* User Information */}
                                <div className="flex items-center gap-3 pb-4 border-b border-gray-100">

                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-[#cf4632] flex items-center justify-center text-white text-lg font-bold shrink-0">
                                        {user.image ? (
                                            <Image
                                                src={user.image}
                                                alt={user.name || "User"}
                                                width={48}
                                                height={48}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            user.name?.charAt(0).toUpperCase()
                                        )}
                                    </div>

                                    <div className="min-w-0">
                                        <h3 className="font-bold text-[#51483f] truncate">
                                            {user.name}
                                        </h3>

                                        <p className="text-sm text-gray-500 truncate">
                                            {user.email}
                                        </p>
                                    </div>
                                </div>
                                {/* Profile Link */}
                                <Link
                                    href="/profile"
                                    onClick={() => setOpenProfile(false)}
                                    className="flex items-center gap-3 w-full mt-3 px-4 py-3 rounded-xl text-[#51483f] font-semibold hover:bg-[#cf4632]/10 hover:text-[#cf4632] transition duration-200"
                                >
                                    <UserRound size={18} />
                                    My Profile
                                </Link>
                                <Link
                                    href={`/dashboard/${user.role}`}
                                    onClick={() => setOpenProfile(false)}
                                    className="flex items-center gap-3 w-full mt-3 px-4 py-3 rounded-xl text-[#51483f] font-semibold hover:bg-[#cf4632]/10 hover:text-[#cf4632] transition-all duration-200"
                                >
                                    <LayoutDashboard size={18} />
                                    Dashboard
                                </Link>
                                {/* Logout Button */}
                                <button
                                    onClick={async () => {
                                        await authClient.signOut();
                                        setOpenProfile(false);
                                        router.push("/login");
                                    }}
                                    className="flex items-center gap-3 w-full mt-3 px-4 py-3 rounded-xl text-red-600 font-semibold hover:bg-red-50 transition duration-200"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </button>

                            </div>
                        )}

                    </div>
                ) : (
                    <>
                        <Link
                            href="/login"
                            className="hidden sm:block text-[#51483f] font-semibold px-5 py-3 rounded-[11px] hover:text-[#cf4632] transition"
                        >
                            Sign in
                        </Link>

                        <Link
                            href="/register"
                            className="bg-[#cf4632] hover:bg-[#b93625] text-white px-6 py-3.5 rounded-[11px] font-bold transition duration-200"
                        >
                            Join free
                        </Link>
                    </>
                )
            }

        </div>
    );
};

export default HeadButton;