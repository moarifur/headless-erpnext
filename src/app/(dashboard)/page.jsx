"use client";

import { useQuery } from "@tanstack/react-query";
import CustomerCard from "@/components/CustomerCard";
import axios from "axios";

const Dashboard = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ["customers"],
        queryFn: async () => {
            const res = await axios.get("/api/customers");
            return res.data;
        },
    });

    if (isLoading) return <p className="p-4">Loading customers...</p>;
    if (error) return <p className="p-4 text-red-500">Error loading customers</p>;

    return (
        <div className="p-6 space-y-4">
            <h1 className="text-2xl font-bold">Customers</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.map((customer) => (
                    <CustomerCard key={customer.name} customer={customer} />
                ))}
            </div>
        </div>
    );
}

export default Dashboard