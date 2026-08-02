import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from"@vercel/analytics/react";
import { ClerkProvider } from "@clerk/nextjs";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Med With Fun",
  description: "High-Yield Medical Notes & Digital E-Books",
  verification: {
    google: "Iq96erdXxOuW3pR74NeLBDQ_A-blSAbuD1pDhcmg1Yg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="p-4 border-b bg-white flex items-center justify-between">
          <Link href="/library" className="text-gray-700 hover:text-blue-600 font-medium">
            Med With Fun
          </Link>
          </nav>
        {children}
        <Analytics/>
      </body>
    </html>
    </ClerkProvider>
  );
}
