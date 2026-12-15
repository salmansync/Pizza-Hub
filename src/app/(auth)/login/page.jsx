
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter()
    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const loginData = Object.fromEntries(formData.entries());
        const { data, error } = await signIn.email({
            name: loginData.name,
            email: loginData.email,
            password: loginData.password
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
                        Account Login Successfully!
                    </div>

                    <div style={{
                        fontSize: "13px",
                        opacity: 0.9
                    }}>
                        Welcome to PizzaHub. Your account is ready.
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
        if (error) {
            console.log(error.message);
        }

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
                            Fresh Pizza,
                            <br />
                            Happy Moments!
                        </h1>

                        <p className="text-white/80 text-lg">
                            Your favorite pizza is just a few clicks away.
                            Sign in and enjoy delicious food delivered to
                            your doorstep.
                        </p>
                    </div>

                    <p className="text-sm text-white/70">
                        © 2026 PizzaHub. All rights reserved.
                    </p>
                </div>

                {/* Right Side */}
                <div className="p-7 sm:p-12">
                    <div className="mb-8">
                        <Link href="/" className="md:hidden text-2xl font-extrabold text-[#B9271B]">
                            🍕 PizzaHub
                        </Link>

                        <h2 className="text-3xl font-bold text-gray-900 mt-5">
                            Welcome Back!
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Sign in to continue your delicious journey.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">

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
                                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-[#B9271B] focus:ring-2 focus:ring-[#B9271B]/10"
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
                                    placeholder="Enter your password"
                                    required
                                    className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-[#B9271B] focus:ring-2 focus:ring-[#B9271B]/10"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                                >
                                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                </button>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Link href="/forgot-password" className="text-sm font-semibold text-[#B9271B] hover:underline">
                                Forgot Password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#B9271B] hover:bg-[#981D14] text-white font-bold py-3.5 rounded-xl transition duration-300"
                        >
                            Sign In
                        </button>
                    </form>

                    <div className="relative my-7">
                        <div className="border-t border-gray-200"></div>
                        <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-4 text-sm text-gray-400">
                            OR
                        </span>
                    </div>

                    {/* <button
                        type="button"
                        className="w-full border border-gray-200 hover:bg-gray-50 py-3 rounded-xl font-semibold text-gray-700 transition flex items-center justify-center gap-3"
                    >
                        <span className="font-bold text-lg">G</span>
                        Continue with Google
                    </button> */}

                    <p className="text-center text-sm text-gray-500 mt-8">
                        Dont have an account?{" "}
                        <Link href="/register" className="font-bold text-[#B9271B] hover:underline">
                            Create Account
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
