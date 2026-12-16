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
  title: {
    default: "Susanna Inkiläinen – IT-insinööri",
    template: "%s | Susanna Inkiläinen",
  },
  description:
    "Susanna Inkiläisen portfolio. IT-insinööri ja full stack -kehittäjä Kuopiosta. Learning everything about anything.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fi"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-screen overflow-x-hidden bg-neutral-950 text-white selection:bg-green-500/30">
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -left-40 -top-40 h-150 w-150 rounded-full bg-green-500/15 blur-3xl" />
          <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        </div>
        <header className="sticky top-4 z-50 md:top-6">
          <div className="mx-auto max-w-5xl px-4">
            <Navbar />
          </div>
        </header>

        {children}

        <Footer />
      </body>
    </html>
  );
}
