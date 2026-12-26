
import React from "react";
import { getOrder } from "@/lib/api/orders";
import AllOrdersSection from "@/app/components/AllOrdersSection";

const AdminOrdersPage = async () => {
    const ordersData = await getOrder();
    const orders = Array.isArray(ordersData) ? ordersData : [];

    return <AllOrdersSection orders={orders} />;
};

export default AdminOrdersPage;
