export const getMenu = async (query) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/menus?${query}`
    );

    return res.json();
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
        `${process.env.NEXT_PUBLIC_API_KEY}/orders`
    )
    return res.json()
}
export const getUser = async () => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/user`
    )
    return res.json()
}