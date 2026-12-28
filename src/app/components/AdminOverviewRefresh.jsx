
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const AdminOverviewRefresh = () => {
    const router = useRouter();

    useEffect(() => {
        router.refresh();
    }, [router]);

    return null;
};

export default AdminOverviewRefresh;
