
import { getSignleMenu } from '@/lib/api/orders';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MapPin, Star, ShoppingCart } from 'lucide-react';
import React from 'react';

const MenuDetailsPage = async ({ params }) => {
    const { id } = await params;
    const singleMenu = await getSignleMenu(id);

    if (!singleMenu) {
        return <div className="py-20 text-center text-xl">Menu not found!</div>;
    }

    return (
        <div className="min-h-screen bg-[#fcfaf4] px-5 py-12">
            <div className="mx-auto max-w-6xl">

                <Link
                    href="/menu"
                    className="mb-8 inline-flex items-center gap-2 font-semibold text-[#a94331] hover:text-[#873626]"
                >
                    <ArrowLeft size={18} />
                    Back to Menu
                </Link>

                <div className="grid overflow-hidden rounded-3xl border border-[#eee5d9] bg-white shadow-sm md:grid-cols-2">

                    {/* Image */}
                    <div className="relative min-h-[350px] md:min-h-[550px]">
                        {singleMenu.imageUrl && (
                            <Image
                                src={singleMenu.imageUrl}
                                alt={singleMenu.name}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover"
                            />
                        )}

                        <span className="absolute left-6 top-6 rounded-full bg-[#a94331] px-5 py-2 text-sm font-semibold text-white">
                            {singleMenu.category}
                        </span>
                    </div>

                    {/* Details */}
                    <div className="flex flex-col justify-center p-7 md:p-12">

                        <div className="mb-5 flex items-center gap-2 text-sm">
                            <Star size={18} className="fill-[#e9a23b] text-[#e9a23b]" />
                            <span className="font-bold text-[#51483f]">4.9</span>
                            <span className="text-gray-400">Popular Choice</span>
                        </div>

                        <h1 className="mb-5 text-3xl font-bold leading-tight text-[#3e3028] md:text-4xl">
                            {singleMenu.name}
                        </h1>

                        <p className="mb-7 text-base leading-8 text-[#81766d]">
                            {singleMenu.description}
                        </p>

                        <div className="mb-8 flex items-center gap-3 text-[#81766d]">
                            <MapPin size={20} className="text-[#a94331]" />
                            <span>{singleMenu.location}</span>
                        </div>

                        <div className="mb-8 border-y border-[#eee5d9] py-6">
                            <p className="mb-1 text-sm text-[#91877d]">
                                Price
                            </p>
                            <p className="text-4xl font-bold text-[#a94331]">
                                ${Number(singleMenu.price).toFixed(2)}
                            </p>
                        </div>

                        <button className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#a94331] px-6 py-4 font-semibold text-white transition hover:bg-[#873626]">
                            <ShoppingCart size={20} />
                            Order Now
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default MenuDetailsPage;
