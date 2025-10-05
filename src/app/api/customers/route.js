import { NextResponse } from "next/server";
import { getData } from "@/lib/erpnext-client";

export async function GET() {
    try {
        const customers = await getData("/api/resource/Customer", {
            fields: ["name", "customer_name", "customer_type"],
            limit_page_length: 10,
        });
        return NextResponse.json(customers);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
