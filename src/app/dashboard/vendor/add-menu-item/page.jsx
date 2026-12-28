'use client'
import React from "react";
import { ImagePlus, ArrowRight } from "lucide-react";
import { createMenu } from "@/lib/getActions/orders";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

const AddMenuItemPage = () => {
    const {data: session} = useSession()
    const email = session?.user?.email
    const categories = [
        "Classic Pizzas",
        "Vegetarian Pizzas",
        "Meat Lovers",
        "Specialty / Gourmet Pizzas",
        "Sides & Appetizers",
        "Beverages & Desserts",
    ];
    const router = useRouter()
    const handleSubmit = async (e) => {
        e.preventDefault();
        // Connect your API here
        const formData = new FormData(e.currentTarget)
        const menuData = Object.fromEntries(formData.entries())
        const menuDetails = {
            menuData,
            email
        }
        const res = await createMenu(menuDetails)
        console.log('menudata', res);

        if (res.insertedId) {
            router.refresh()
            toast.success(
                <div>
                    <div style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        marginBottom: "4px"
                    }}>
                        Menu Added Successfully!
                    </div>

                    <div style={{
                        fontSize: "13px",
                        opacity: 0.9
                    }}>
                        Your new menu item has been added to PizzaHub successfully.
                    </div>
                </div>,
                {
                    position: "bottom-center",
                    autoClose: 4000,
                    style: {
                        width: "420px",
                        minHeight: "65px",
                        background: "#166534",
                        color: "#ffffff",
                        borderRadius: "12px",
                        border: "1px solid #22c55e",
                        padding: "14px 20px",
                        fontSize: "15px",
                        fontWeight: "500",
                    },
                }
            );
        }
    };

    return (
        <div className="min-h-screen bg-[#fcfaf4] border border-[#e9e5dc] px-6 md:px-11 py-10">

            <div className="max-w-275 mx-auto">

                {/* Header */}
                <div className="mb-9 text-center">
                    <p className="text-[#a64b37] text-xs font-bold tracking-[2.5px] uppercase mb-3">
                        Your Pizzeria
                    </p>

                    <h1 className="font-serif text-3xl md:text-[34px] text-[#29231e] leading-tight">
                        Add Menu Item
                    </h1>

                    <p className="text-sm text-[#817a70] mt-1">
                        Here’s what’s happening at your shop today.
                    </p>
                </div>

                {/* Form Section */}
                <div className="max-w-212.5 mx-auto">

                    <div className="bg-white border border-[#e7e2d8] rounded-xl p-6 md:p-8">

                        <div className="mb-7">
                            <h2 className="font-serif text-2xl font-bold text-[#29231e]">
                                Add something delicious
                            </h2>

                            <p className="text-sm text-[#817a70] mt-2">
                                Your menu item will be reviewed before it appears to customers.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {/* Item Name */}
                            <div>
                                <label className="block text-sm font-semibold text-[#51483f] mb-2">
                                    Item name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="e.g. Margherita Pizza"
                                    required
                                    className="w-full h-11 px-4 rounded-lg border border-[#e1ddd4] bg-[#fffefa] text-sm text-[#29231e] outline-none focus:border-[#a94331] transition placeholder:text-[#aaa398]"
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-sm font-semibold text-[#51483f] mb-2">
                                    Category
                                </label>

                                <select
                                    name="category"
                                    required
                                    defaultValue=""
                                    className="w-full h-11 px-4 rounded-lg border border-[#e1ddd4] bg-[#fffefa] text-sm text-[#51483f] outline-none focus:border-[#a94331] transition"
                                >
                                    <option value="" disabled>
                                        Select a category
                                    </option>

                                    {categories.map((category) => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-semibold text-[#51483f] mb-2">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    rows={4}
                                    required
                                    placeholder="Describe your delicious menu item..."
                                    className="w-full p-2 rounded-lg border border-[#e1ddd4] bg-[#fffefa] text-sm text-[#29231e] outline-none focus:border-[#a94331] transition resize-none placeholder:text-[#aaa398]"
                                />
                            </div>

                            {/* Price & Location */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                <div>
                                    <label className="block text-sm font-semibold text-[#51483f] mb-2">
                                        Price ($)
                                    </label>

                                    <input
                                        type="number"
                                        name="price"
                                        min="0"
                                        step="0.01"
                                        required
                                        placeholder="e.g. 12.99"
                                        className="w-full h-11 px-4 rounded-lg border border-[#e1ddd4] bg-[#fffefa] text-sm text-[#29231e] outline-none focus:border-[#a94331] transition placeholder:text-[#aaa398]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-[#51483f] mb-2">
                                        Location
                                    </label>

                                    <input
                                        type="text"
                                        name="location"
                                        required
                                        placeholder="e.g. New York"
                                        className="w-full h-11 px-4 rounded-lg border border-[#e1ddd4] bg-[#fffefa] text-sm text-[#29231e] outline-none focus:border-[#a94331] transition placeholder:text-[#aaa398]"
                                    />
                                </div>

                            </div>

                            {/* Image URL */}
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <label className="text-sm font-semibold text-[#51483f]">
                                        Image URL
                                    </label>

                                    <span className="text-[11px] text-[#9a9185]">
                                        (optional)
                                    </span>
                                </div>

                                <div className="relative">
                                    <ImagePlus
                                        size={17}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a69c90]"
                                    />

                                    <input
                                        type="url"
                                        name="imageUrl"
                                        placeholder="https://example.com/image.jpg"
                                        className="w-full h-11 pl-11 pr-4 rounded-lg border border-[#e1ddd4] bg-[#fffefa] text-sm text-[#29231e] outline-none focus:border-[#a94331] transition placeholder:text-[#aaa398]"
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-3">
                                <button
                                    type="submit"
                                    className="w-full h-12 bg-[#a94331] hover:bg-[#913a2b] text-[#fff8e9] rounded-lg flex items-center justify-center gap-3 font-semibold text-sm transition"
                                >
                                    Submit for review
                                    <ArrowRight size={17} />
                                </button>
                            </div>

                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AddMenuItemPage;
