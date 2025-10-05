"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";

export default function OrdersPage() {
    const queryClient = useQueryClient();

    const { data: orders = [], isLoading } = useQuery({
        queryKey: ["orders"],
        queryFn: async () => (await axios.get("/api/sales-orders")).data,
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            await axios.delete(`/api/sales-orders?id=${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["orders"]);
        },
    });

    if (isLoading) return <p className="p-4">Loading orders...</p>;

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Sales Orders</h1>
                <Link
                    href="/orders/create"
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg"
                >
                    + New Order
                </Link>
            </div>

            <div className="space-y-4">
                {orders.map((order) => (
                    <div
                        key={order.name}
                        className="p-4 bg-white rounded-lg shadow flex justify-between items-center"
                    >
                        <div>
                            <h3 className="font-semibold">Order {order.name}</h3>
                            <p className="text-sm">Customer: {order.customer}</p>
                            <p className="text-sm">Total: {order.grand_total}</p>
                        </div>
                        <div className="flex gap-3">
                            <Link
                                href={`/orders/${order.name}`}
                                className="text-blue-600 hover:underline"
                            >
                                View
                            </Link>
                            <Link
                                href={`/orders/${order.name}/update`}
                                className="text-green-600 hover:underline"
                            >
                                Update
                            </Link>
                            <button
                                onClick={() =>
                                    confirm("Are you sure you want to delete this order?") &&
                                    deleteMutation.mutate(order.name)
                                }
                                className="text-red-600 hover:underline"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
