
// create menu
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

//update menu
export const updateMenu = async (id, menuData) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/menus/${id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(menuData),
        }
    );

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update menu");
    }

    return data;
};
// delete menu
export const deleteMenu = async (id) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_KEY}/menus/${id}`, {
        method: "DELETE",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to delete menu item");
    }

    return data;
};
//create cart 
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

// Orders 

export const createOrder = async (orderDetails) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/orders`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderDetails)
        }
    );

    return res.json();
};

//update order 
export const updateOrderStatus = async (id, orderStatus) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_KEY}/orders/${id}`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ orderStatus }),
        }
    );

    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to update order status");
    }

    return res.json();
};

// update user
export const updateUser = async (id, role) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_KEY}/users/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ role }),
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to update user");
    }

    return data;
};

// Delete user
export const deleteUser = async (id) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_KEY}/users/${id}`, {
        method: "DELETE",
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || "Failed to delete user");
    }

    return data;
};