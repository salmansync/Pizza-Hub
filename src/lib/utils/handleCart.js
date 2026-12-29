import { createCart } from "@/lib/getActions/orders";
import { toast } from "react-toastify";

export const handleCart = async (menu, user, router) => {
    if (!user?.email) {
        toast.error("Please login first to add items to cart!");
        return;
    }

    if (user.role === "vendor") {
        toast.error("Vendors cannot add items to cart!");
        return;
    }

    const menuDetails = menu?.menuData || menu;

    const cartDetails = {
        menuId: menu._id.toString(),

        name: menuDetails.name || "",
        price: Number(menuDetails.price) || 0,
        imageUrl: menuDetails.imageUrl || "",
        category: menuDetails.category || "",
        description: menuDetails.description || "",
        location: menuDetails.location || "",

        email: user.email,
        quantity: 1,
    };

    try {
        const res = await createCart(cartDetails);

        if (res.insertedId || res.success) {
            router.refresh();

            toast.success("Added to Cart Successfully!", {
                position: "bottom-center",
                autoClose: 4000,
                style: {
                    background: "#166534",
                    color: "#ffffff",
                    border: "1px solid #22c55e",
                    borderRadius: "12px",
                    width: "420px",
                    minHeight: "65px",
                },
            });
        }

    } catch (error) {
        console.error("Cart error:", error);

        toast.error(
            error.message || "Failed to add item to cart!"
        );
    }
};