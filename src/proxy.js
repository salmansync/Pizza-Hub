import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function proxy(request) {
    const { pathname, search } = request.nextUrl;

    try {
        // Get Better Auth session
        const session = await auth.api.getSession({
            headers: request.headers,
        });

        // User is not logged in
        if (!session?.user) {
            const loginUrl = new URL("/login", request.url);

            loginUrl.searchParams.set(
                "callbackUrl",
                `${pathname}${search}`
            );

            return NextResponse.redirect(loginUrl);
        }

        const userRole = session.user.role;

        // Role-based dashboard routes
        const roleRoutes = {
            customer: "/dashboard/customer",
            vendor: "/dashboard/vendor",
            admin: "/dashboard/admin",
        };

        // Unknown role
        if (!roleRoutes[userRole]) {
            return NextResponse.redirect(
                new URL("/login", request.url)
            );
        }

        const userDashboard = roleRoutes[userRole];

        // Redirect /dashboard to user's own dashboard
        if (pathname === "/dashboard") {
            return NextResponse.redirect(
                new URL(userDashboard, request.url)
            );
        }

        // Protect Admin Dashboard
        if (pathname.startsWith("/dashboard/admin")) {
            if (userRole !== "admin") {
                return NextResponse.redirect(
                    new URL(userDashboard, request.url)
                );
            }
        }

        // Protect Vendor Dashboard
        if (pathname.startsWith("/dashboard/vendor")) {
            if (userRole !== "vendor") {
                return NextResponse.redirect(
                    new URL(userDashboard, request.url)
                );
            }
        }

        // Protect Customer Dashboard
        if (pathname.startsWith("/dashboard/customer")) {
            if (userRole !== "customer") {
                return NextResponse.redirect(
                    new URL(userDashboard, request.url)
                );
            }
        }

        // Allow authorized users
        return NextResponse.next();

    } catch (error) {
        console.error("Proxy authentication error:", error);

        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }
}

export const config = {
    matcher: [
        "/menu/:path*",
        "/cart/:path*",
        "/profile/:path*",
        "/dashboard/:path*",
    ],
};