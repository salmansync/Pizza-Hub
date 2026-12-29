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

    console.log("MENU API URL:", url);

    const res = await fetch(url, {
        cache: "no-store",
    });

    if (!res.ok) {
        throw new Error(`Menu API Error: ${res.status}`);
    }

    const data = await res.json();

    console.log("MENU API DATA:", data);

    return data;
};
export const getSignleMenu = async (_id) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/menus/${_id}`
    );

    return res.json();
};

export const getCarts = async () => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/carts`
    );
    return res.json()
}
export const getUserCarts = async (email) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/carts/${email}`
    );
    return res.json()
}

export const getOrder = async () => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/orders`,
        {
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch orders");
    }

    return res.json();
};
export const getUser = async () => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/user`
    )
    return res.json()
}

export const getVendorMenu = async (email) => {
    if (!email) return [];

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/menus?email=${encodeURIComponent(email)}`,
        {
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch vendor menu items");
    }

    return res.json();
};

export const getVendorOrders = async (email) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/vendor/orders/${encodeURIComponent(email)}`,
        { cache: "no-store" }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch vendor orders");
    }

    return res.json();
};

export const getCustomerOrders = async (email) => {
    if (!email) return [];

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/orders?email=${encodeURIComponent(email)}`,
        {
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("Failed to fetch your orders");
    }

    return res.json();
};

export const getProfile = async (id) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/users/${id}/profile`,
        {
            cache: "no-store",
        }
    );

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to get profile");
    }

    return data.user;
};