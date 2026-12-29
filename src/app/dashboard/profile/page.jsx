
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

import {
    User,
    Mail,
    Phone,
    ShieldCheck,
    Camera,
    Save,
    RefreshCw,
    Loader2,
    UserRound,
} from "lucide-react";

import { toast } from "react-toastify";
import { useSession } from "@/lib/auth-client";
import {
    updateProfile,
} from "@/lib/getActions/orders";
import {
    getProfile
} from "@/lib/api/orders";

const ProfilePage = () => {
    const { data: session, isPending } = useSession();

    const user = session?.user;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        image: "",
        phone: "",
    });

    const [originalData, setOriginalData] = useState({
        name: "",
        email: "",
        image: "",
        phone: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Fetch Profile From MongoDB
    useEffect(() => {
        const fetchProfile = async () => {
            const userId = user?._id || user?.id;

            if (!userId) return;

            try {
                setLoading(true);

                const profile = await getProfile(userId);

                const profileData = {
                    name: profile.name || "",
                    email: profile.email || user.email || "",
                    image: profile.image || "",
                    phone: profile.phone || "",
                };

                setFormData(profileData);
                setOriginalData(profileData);

            } catch (error) {
                console.error("Fetch profile error:", error);
                toast.error("Failed to load profile!");
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchProfile();
        }
    }, [user]);

    // Handle Input Change
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Reset Form
    const handleReset = () => {
        setFormData(originalData);
        toast.info("Profile changes reset!");
    };

    // Update Profile
    const handleSubmit = async (e) => {
        e.preventDefault();

        const userId = user?._id || user?.id;

        if (!userId) {
            toast.error("User information not found!");
            return;
        }

        if (!formData.name.trim()) {
            toast.error("Please enter your name!");
            return;
        }

        try {
            setSaving(true);

            await updateProfile(userId, {
                name: formData.name.trim(),
                image: formData.image.trim(),
                phone: formData.phone.trim(),
            });

            const updatedData = {
                ...formData,
                name: formData.name.trim(),
                phone: formData.phone.trim(),
                image: formData.image.trim(),
            };

            setFormData(updatedData);
            setOriginalData(updatedData);

            toast.success("Profile updated successfully!");

        } catch (error) {
            console.error("Profile update error:", error);
            toast.error(error.message || "Failed to update profile!");
        } finally {
            setSaving(false);
        }
    };

    // Loading Session
    if (isPending || (user && loading)) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#fcf9f3]">
                <Loader2
                    size={35}
                    className="animate-spin text-[#cf4632]"
                />
            </div>
        );
    }

    // Not Logged In
    if (!user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#fcf9f3] p-5">
                <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
                    <UserRound
                        size={45}
                        className="mx-auto mb-4 text-[#cf4632]"
                    />

                    <h2 className="text-xl font-bold text-[#51483f]">
                        Please Login
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        You need to login to view your profile.
                    </p>
                </div>
            </div>
        );
    }

    const role = user.role || "customer";

    return (
        <div className="min-h-screen bg-[#fcf9f3] p-5 md:p-8">

            {/* Header */}
            <div className="mb-8">
                <p className="mb-2 text-sm font-bold tracking-[0.15em] text-[#cf4632] uppercase">
                    Account Settings
                </p>

                <h1 className="text-3xl font-extrabold text-[#51483f]">
                    My Profile
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Manage your personal information and account details.
                </p>
            </div>

            <div className="mx-auto max-w-4xl">

                <form onSubmit={handleSubmit}>

                    <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">

                        {/* Profile Banner */}
                        <div className="h-36 bg-linear-to-r from-[#cf4632] to-[#e88954]" />

                        {/* Profile Content */}
                        <div className="px-6 pb-6 md:px-8">

                            {/* Profile Image */}
                            <div className="-mt-16 mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-end">

                                <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-orange-50 shadow-md">

                                    {formData.image ? (
                                        <Image
                                            src={formData.image}
                                            alt="Profile"
                                            className="h-full w-full object-cover"
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none";
                                            }}
                                        />
                                    ) : (
                                        <UserRound
                                            size={55}
                                            className="text-[#cf4632]"
                                        />
                                    )}

                                </div>

                                <div className="pb-2">
                                    <h2 className="text-2xl font-extrabold text-[#51483f]">
                                        {formData.name || "Your Name"}
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {formData.email}
                                    </p>
                                </div>

                            </div>

                            {/* Form Fields */}
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                                {/* Name */}
                                <div>
                                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#51483f]">
                                        <User size={17} className="text-[#cf4632]" />
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        required
                                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#cf4632] focus:ring-2 focus:ring-orange-100"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#51483f]">
                                        <Mail size={17} className="text-[#cf4632]" />
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#cf4632] focus:ring-2 focus:ring-orange-100"
                                    />

                                    <p className="mt-1 text-xs text-gray-400">
                                        Email changes require verification.
                                    </p>
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#51483f]">
                                        <Phone size={17} className="text-[#cf4632]" />
                                        Phone Number
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter phone number"
                                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#cf4632] focus:ring-2 focus:ring-orange-100"
                                    />
                                </div>

                                {/* Image URL */}
                                <div>
                                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#51483f]">
                                        <Camera size={17} className="text-[#cf4632]" />
                                        Profile Image URL
                                    </label>

                                    <input
                                        type="url"
                                        name="image"
                                        value={formData.image}
                                        onChange={handleChange}
                                        placeholder="https://example.com/profile.jpg"
                                        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#cf4632] focus:ring-2 focus:ring-orange-100"
                                    />
                                </div>

                                {/* Role */}
                                <div className="md:col-span-2">
                                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#51483f]">
                                        <ShieldCheck size={17} className="text-[#cf4632]" />
                                        Account Role
                                    </label>

                                    <input
                                        type="text"
                                        value={role}
                                        readOnly
                                        className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 capitalize text-gray-500 outline-none"
                                    />

                                    <p className="mt-1 text-xs text-gray-400">
                                        Your account role cannot be changed from profile settings.
                                    </p>
                                </div>

                            </div>

                            {/* Buttons */}
                            <div className="mt-8 flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-6 sm:flex-row">

                                <button
                                    type="button"
                                    onClick={handleReset}
                                    disabled={saving}
                                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 font-semibold text-[#51483f] transition hover:bg-gray-50 disabled:opacity-50"
                                >
                                    <RefreshCw size={18} />
                                    Reset
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-[#cf4632] px-7 py-3 font-bold text-white shadow-sm transition hover:bg-[#b93625] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {saving ? (
                                        <Loader2
                                            size={19}
                                            className="animate-spin"
                                        />
                                    ) : (
                                        <Save size={19} />
                                    )}

                                    {saving ? "Saving..." : "Save Changes"}
                                </button>

                            </div>

                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProfilePage;
