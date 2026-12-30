import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Resume Studio | CV Parser & Editor",
    description:
        "Upload, parse, edit and export your resume with a simple and accessible CV editor.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="min-h-screen antialiased">
                {children}
            </body>
        </html>
    );
}
