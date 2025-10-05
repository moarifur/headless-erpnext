"use client";

import { useQuery } from "@tanstack/react-query";
import ProductGrid from "@/components/ProductGrid";
import axios from "axios";

const ProductsPage = () => {
    const { data, isLoading, error } = useQuery({
        queryKey: ["products"],
        queryFn: async () => {
            const res = await axios.get("/api/items");
            return res.data;
        },
    });

    if (isLoading) return <p className="p-4">Loading products...</p>;
    if (error) return <p className="p-4 text-red-500">Error loading products</p>;

    return (
        <div className="p-6 space-y-4">
            <h1 className="text-2xl font-bold">Products</h1>
            <ProductGrid items={data} />
        </div>
    );
}

export default ProductsPage