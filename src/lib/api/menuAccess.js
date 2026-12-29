import "server-only";

import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const getSecureHeaders = async () => {
    const secret = process.env.INTERNAL_API_SECRET;

    if (!secret) {
        throw new Error("INTERNAL_API_SECRET is missing");
    }

    // Get the authenticated user from Better Auth
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    const requestHeaders = {
        "x-internal-api-secret": secret,
    };

    if (session?.user?.email) {
        requestHeaders["x-user-email"] = session.user.email;
    }

    return requestHeaders;
};


// Get menus according to user access
export const getMenu = async (query = "") => {
    const baseUrl = process.env.NEXT_PUBLIC_API_KEY;

    if (!baseUrl) {
        throw new Error("API URL is missing");
    }

    const params = new URLSearchParams(
        query.startsWith("?") ? query.slice(1) : query
    );

    const url = params.toString()
        ? `${baseUrl}/menus?${params.toString()}`
        : `${baseUrl}/menus`;

    const res = await fetch(url, {
        headers: await getSecureHeaders(),
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error(`Menu API Error: ${res.status}`);
    }

    return await res.json();
};


// Get single menu with access verification
export const getSignleMenu = async (id) => {
    const baseUrl = process.env.NEXT_PUBLIC_API_KEY;

    if (!baseUrl) {
        throw new Error("API URL is missing");
    }

    const res = await fetch(
        `${baseUrl}/menus/${id}`,
        {
            headers: await getSecureHeaders(),
            cache: "no-store",
        }
    );

    const data = await res.json();

    if (!res.ok) {
        const error = new Error(
            data.message || "Failed to fetch menu"
        );

        error.status = res.status;

        throw error;
    }

    return data;
};

// Get all categories without exposing menu data
export const getMenuCategories = async () => {
    const baseUrl = process.env.NEXT_PUBLIC_API_KEY;

    if (!baseUrl) {
        throw new Error("API URL is missing");
    }

    const res = await fetch(`${baseUrl}/menu-categories`, {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error("Failed to fetch menu categories");
    }

    return await res.json();
};