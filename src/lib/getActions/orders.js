

export const createMenu = async (menuData) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_KEY}/menus`, {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(menuData)
    })
    return res.json()
}

export const createCart = async (cartDetails) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_KEY}/carts`, {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(cartDetails)
    })
    return res.json()
}


// Update quantity
export const updateCart = async (id, quantity) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/carts/${id}`,
        {
            method: 'PATCH',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({ quantity })
        }
    );

    return res.json();
};


// Delete cart item
export const deleteCart = async (id) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/carts/${id}`,
        {
            method: 'DELETE'
        }
    );

    return res.json();
};