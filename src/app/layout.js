import "./globals.css";
import Link from "next/link";
import QueryProvider from "@/providers/QueryProvider";

export const metadata = {
    title: "ERPNext Client Portal",
    description: "Headless ERPNext with Next.js",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body className="bg-gray-50 text-gray-800">
        <header className="p-4 bg-blue-600 text-white font-bold flex gap-6">
            <span>ERPNext Client Portal</span>
            <nav className="flex gap-4 text-sm font-normal">
                <Link href="/">Dashboard</Link>
                <Link href="/orders">Orders</Link>
                <Link href="/products">Products</Link>
            </nav>
        </header>
        <main className="max-w-5xl mx-auto">
            <QueryProvider>{children}</QueryProvider>
        </main>
        </body>
        </html>
    );
}
