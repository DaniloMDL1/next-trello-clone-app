import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";
import CardDialogProvider from "@/components/providers/CardDialogProvider";
import QueryProvider from "@/components/providers/QueryProvider";

const roboto = Roboto({
    subsets: ["latin"]
})

export const metadata: Metadata = {
    title: "Next Trello Clone",
    description: "Trello Clone with Next.js",
    icons: { icon: "/logo.svg" }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <QueryProvider>
                <html lang="en">
                    <body
                        className={`${roboto.className} antialiased`}
                    >
                        {children}
                        <Toaster theme="light" richColors position="top-right"/>
                        <CardDialogProvider />
                    </body>
                </html>
            </QueryProvider>
        </ClerkProvider>
    );
}
