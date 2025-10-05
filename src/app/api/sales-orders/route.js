import { NextResponse } from "next/server";
import { getData, postData } from "@/lib/erpnext-client";

// Fetch Orders
export async function GET() {
    try {
        const salesOrders = await getData("/api/resource/Sales Order", {
            fields: ["name", "customer", "transaction_date", "grand_total"],
            limit_page_length: 10,
        });
        return NextResponse.json(salesOrders);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

// Create Order
export async function POST(req) {
    try {
        const body = await req.json();

        const newOrder = await postData("/api/resource/Sales Order", {
            customer: body.customer,
            transaction_date: new Date().toISOString().split("T")[0],
            items: body.items, // [{ item_code, qty, rate }]
        });

        return NextResponse.json(newOrder);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
