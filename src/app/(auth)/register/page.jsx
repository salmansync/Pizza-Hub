
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    Store,
    ShoppingBag,
    Camera
} from "lucide-react";
import { signUp } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

const RegisterPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState("customer");
    const router = useRouter()
    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const registerData = Object.fromEntries(formData.entries());

        registerData.role = role;

        const { data, error } = await signUp.email({
            name: registerData.name,
            email: registerData.email,
            password: registerData.password,
            callbackURL: '/',
            role: role,
        })
        if (data) {
            router.push('/')
            toast.success(
                <div>
                    <div style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        marginBottom: "4px"
                    }}>
                        Account Created Successfully!
                    </div>

                    <div style={{
                        fontSize: "13px",
                        opacity: 0.9
                    }}>
                        Welcome to PizzaHub. Your account has been created successfully.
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
        console.log("Register done", data);

    };

    return (
        <div className="min-h-screen bg-[#FFF9F2] flex items-center justify-center p-5">
            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

                {/* Left Side */}
                <div className="hidden md:flex flex-col justify-between bg-[#B9271B] text-white p-12">
                    <Link href="/" className="text-3xl font-extrabold">
                        🍕 PizzaHub
                    </Link>

                    <div>
                        <h1 className="text-5xl font-extrabold leading-tight mb-5">
                            Join Our
                            <br />
                            Pizza Family!
                        </h1>

                        <p className="text-white/80 text-lg">
                            Create your account today. Discover delicious
                            pizzas or grow your restaurant business with
                            PizzaHub.
                        </p>
                    </div>

                    <p className="text-sm text-white/70">
                        © 2026 PizzaHub. All rights reserved.
                    </p>
                </div>

                {/* Right Side */}
                <div className="p-7 sm:p-12">
                    <div className="mb-7">
                        <Link href="/" className="md:hidden text-2xl font-extrabold text-[#B9271B]">
                            🍕 PizzaHub
                        </Link>

                        <h2 className="text-3xl font-bold text-gray-900 mt-5">
                            Create Account
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Join PizzaHub and get started today.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Full Name */}
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-gray-700">
                                Full Name
                            </label>

                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    required
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#B9271B]"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-gray-700">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    required
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#B9271B]"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-gray-700">
                                Password
                            </label>

                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Create a password"
                                    required
                                    minLength={6}
                                    pattern="(?=.*[a-z])(?=.*[A-Z]).{6,}"
                                    title="Password must contain at least 6 characters, one uppercase and one lowercase letter."
                                    className="w-full pl-12 pr-12 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#B9271B]"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>

                            <p className="text-xs text-gray-400 mt-1">
                                Minimum 6 characters, one uppercase and one lowercase letter.
                            </p>
                        </div>

                        {/* Profile Image */}
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-gray-700">
                                Profile Image (Optional)
                            </label>

                            <div className="relative">
                                <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

                                <input
                                    type="file"
                                    name="image"
                                    accept="image/*"
                                    className="w-full pl-12 pr-3 py-2.5 rounded-xl border border-gray-200 text-sm file:mr-3 file:border-0 file:bg-orange-50 file:text-[#B9271B] file:rounded-lg file:px-3 file:py-1"
                                />
                            </div>
                        </div>

                        {/* Account Role */}
                        <div>
                            <label className="block text-sm font-semibold mb-2 text-gray-700">
                                Select Account Type
                            </label>

                            <div className="grid grid-cols-2 gap-3">

                                <button
                                    type="button"
                                    onClick={() => setRole("customer")}
                                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition ${role === "customer"
                                        ? "border-[#B9271B] bg-orange-50 text-[#B9271B]"
                                        : "border-gray-200 text-gray-500"
                                        }`}
                                >
                                    <ShoppingBag size={22} />
                                    <span className="font-semibold text-sm">
                                        Customer
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    
                                    onClick={() => setRole("vendor")}
                                    className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition ${role === "vendor"
                                        ? "border-[#B9271B] bg-orange-50 text-[#B9271B]"
                                        : "border-gray-200 text-gray-500"
                                        }`}
                                >
                                    <Store size={22} />
                                    <span className="font-semibold text-sm">
                                        Vendor
                                    </span>
                                </button>

                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full bg-[#B9271B] hover:bg-[#981D14] text-white font-bold py-3.5 rounded-xl transition duration-300"
                        >
                            Create Account
                        </button>
                    </form>

                    <p className="text-center text-sm text-gray-500 mt-6">
                        Already have an account?{" "}
                        <Link href="/login" className="font-bold text-[#B9271B] hover:underline">
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
