import { NextResponse } from "next/server";
import { getData } from "@/lib/erpnext-client";

export async function GET() {
    try {
        const items = await getData("/api/resource/Item", {
            fields: ["name", "item_code", "item_name", "standard_rate"],
            limit_page_length: 10,
        });
        return NextResponse.json(items);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
