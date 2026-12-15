
import React from "react";
import Link from "next/link";
import {
    Pizza,
    Instagram,
    Globe,
    Music2,
} from "lucide-react";

const Footer = () => {
    return (
        <footer className="border-t-[5px] border-[#a94030] bg-[#281d17] px-5 text-[#e8dcd0] sm:px-8">

            <div className="mx-auto max-w-330">

                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16">

                    {/* Brand */}
                    <div>
                        <Link href="/" className="inline-flex items-center gap-3">
                            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#cf4632] p-3 text-white">
                                <Pizza size={30} />
                            </div>

                            <div>
                                <h2 className="font-serif text-xl font-bold leading-none text-white">
                                    pizza
                                    <span className="block text-[#cf6b50]">
                                        hub
                                    </span>
                                </h2>

                                <p className="mt-1 text-[9px] tracking-[2px] text-[#d8bda8]">
                                    LOCAL PIZZA. BIG LOVE.
                                </p>
                            </div>
                        </Link>

                        <p className="mt-6 max-w-260 text-sm leading-6 text-[#c4b4a7]">
                            Good pizza from good neighbors.
                            <br />
                            That’s the whole idea.
                        </p>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="mb-6 text-sm font-bold text-white">
                            Explore
                        </h3>

                        <div className="flex flex-col gap-4 text-sm text-[#c4b4a7]">
                            <Link href="/" className="transition hover:text-[#e58b6b]">
                                Home
                            </Link>

                            <Link href="/menu" className="transition hover:text-[#e58b6b]">
                                Browse the menu
                            </Link>
                        </div>
                    </div>

                    {/* For Pizzerias */}
                    <div>
                        <h3 className="mb-6 text-sm font-bold text-white">
                            For pizzerias
                        </h3>

                        <div className="flex flex-col gap-4 text-sm text-[#c4b4a7]">
                            <Link href="/register" className="transition hover:text-[#e58b6b]">
                                Partner with us
                            </Link>

                            <Link href="/login" className="transition hover:text-[#e58b6b]">
                                Vendor sign in
                            </Link>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-6 text-sm font-bold text-white">
                            Say hello
                        </h3>

                        <div className="flex flex-col gap-4 text-sm text-[#c4b4a7]">
                            <a
                                href="mailto:hello@pizzahub.demo"
                                className="transition hover:text-[#e58b6b]"
                            >
                                hello@pizzahub.demo
                            </a>

                            <p>Brooklyn, New York</p>
                        </div>

                        {/* Social Links */}
                        <div className="mt-6 flex gap-3">

                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#66564a] transition hover:border-[#e58b6b] hover:bg-[#a94030]"
                            >
                               <Globe size={15} />
                            </a>

                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#66564a] transition hover:border-[#e58b6b] hover:bg-[#a94030]"
                            >
                               <Globe size={15} />
                            </a>

                            <a
                                href="https://tiktok.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#66564a] transition hover:border-[#e58b6b] hover:bg-[#a94030]"
                            >
                                <Music2 size={15} />
                            </a>

                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="flex flex-col justify-between gap-4 border-t border-[#514037] py-6 text-xs text-[#bba99a] sm:flex-row sm:items-center">
                    <p>
                        © 2026 PizzaHub. Made with a little extra cheese.
                    </p>

                    <p>
                        Local pizza. Big love.
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
