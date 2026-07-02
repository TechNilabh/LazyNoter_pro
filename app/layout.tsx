import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "LazyNoter | Effortlessly Sophisticated AI",
  description: "The Chrome extension that captures visual context, builds timelines, and injects structured wisdom into Notion while you nap.",
};

import { NotificationProvider } from "@/components/ui/NotificationProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0" />
      </head>
      <body className="min-h-full flex flex-col bg-[#F9F9F7]">
        <NotificationProvider>
          {/* Global Navbar */}
          <Navbar />
          
          {/* Main Content Router */}
          <main className="flex-grow pt-[88px]">
            {children}
          </main>

          {/* Global Footer */}
          <Footer />
        </NotificationProvider>
      </body>
    </html>
  );
}
