import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/ui/Navbar";
import Footer from "@/app/ui/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Susanna Inkiläinen",
  description: "Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
    <body className="relative min-h-screen overflow-x-hidden bg-neutral-950 text-white">
        <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-0 top-0 h-150 w-150 rounded-full bg-green-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
    </div>
    <header className="sticky top-6 z-50">
        <div className="mx-auto max-w-5xl px-4">
            <Navbar />
        </div>
    </header>

      {children}

    <footer><Footer /></footer></body>

    </html>
  );
}
