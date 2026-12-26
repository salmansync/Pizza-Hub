
import React from "react";
import AdminRecentOrders from "./AdminRecentOrders";

const AdminOrderSection = ({ orders = [] }) => {
    return (
        <div className="w-full">
            <AdminRecentOrders orders={orders} />
        </div>
    );
};

export default AdminOrderSection;
