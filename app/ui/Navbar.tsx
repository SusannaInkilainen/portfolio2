"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { navLinks } from "@/app/ui/navLinks";

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
        <nav className="relative rounded-full border border-neutral-800 bg-black/40 px-5 py-3 shadow-lg shadow-black/30 backdrop-blur-md md:px-6">
            <div className="flex items-center justify-between">
                <Link href="/" aria-label="Etusivu" className="shrink-0" onClick={() => setOpen(false)}>
                    <Image
                        src="/images/logo.png"
                        alt="Susanna Inkiläinen"
                        width={442}
                        height={69}
                        priority
                        className="h-5 w-32 brightness-150 md:h-6 md:w-[154px]"
                    />
                </Link>

                <ul className="hidden items-center gap-1 md:flex">
                    {navLinks.map(({ href, label, Icon }) => (
                        <li key={href}>
                            <Link
                                href={href}
                                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                                    isActive(href)
                                        ? "bg-green-500/15 text-green-400"
                                        : "text-neutral-300 hover:bg-white/5 hover:text-white"
                                }`}
                            >
                                <Icon className="h-4 w-4" />
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <button
                    type="button"
                    onClick={() => setOpen((o) => !o)}
                    className="rounded-full p-2 text-neutral-300 hover:bg-white/5 md:hidden"
                    aria-label={open ? "Sulje valikko" : "Avaa valikko"}
                    aria-expanded={open}
                >
                    {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
                </button>
            </div>

            {open && (
                <ul className="absolute inset-x-0 top-full mt-3 space-y-1 rounded-3xl border border-neutral-800 bg-neutral-950 p-3 shadow-2xl shadow-black/60 md:hidden">
                    {navLinks.map(({ href, label, Icon }) => (
                        <li key={href}>
                            <Link
                                href={href}
                                onClick={() => setOpen(false)}
                                className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-medium transition ${
                                    isActive(href)
                                        ? "bg-green-500/15 text-green-400"
                                        : "text-neutral-300 hover:bg-white/5"
                                }`}
                            >
                                <Icon className="h-5 w-5" />
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </nav>
    );
}
