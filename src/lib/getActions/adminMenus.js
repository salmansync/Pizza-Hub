"use server";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export const getAdminMenus = async () => {
    try {
        // Verify logged-in user
        const session = await auth.api.getSession({
            headers: await headers(),
        });

        if (!session?.user?.email) {
            throw new Error("Please login first");
        }

        // Only Admin can access all vendor menus
        if (session.user.role !== "admin") {
            throw new Error("Admin access required");
        }

        const baseUrl = process.env.NEXT_PUBLIC_API_KEY;
        const secret = process.env.INTERNAL_API_SECRET;

        if (!baseUrl || !secret) {
            throw new Error("API configuration is missing");
        }

        // Fetch all menus from Express Backend
        const res = await fetch(`${baseUrl}/menus`, {
            method: "GET",
            headers: {
                "x-internal-api-secret": secret,
                "x-user-email": session.user.email,
            },
            cache: "no-store",
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(
                data.message || "Failed to fetch all menus"
            );
        }

        return data;

    } catch (error) {
        console.error("Get Admin Menus Error:", error);

        throw new Error(
            error.message || "Failed to fetch admin menus"
        );
    }
};