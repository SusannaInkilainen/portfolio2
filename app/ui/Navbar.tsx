import Link from "next/link";

import {
    HomeIcon,
    WrenchScrewdriverIcon,
    UserCircleIcon,
    EnvelopeIcon,
} from "@heroicons/react/24/solid";

export default function Navbar() {
    return (

        <nav className="rounded-full border border-neutral-800 bg-black/30  backdrop-blur relative flex items-center px-6 py-4">
            <div>
                Logo
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 flex gap-8">
                <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 transition-transform duration-200 hover:scale-110 hover:text-green-500">
                <HomeIcon className="h-5 w-5" />
                Home
            </Link>
            <Link
                href="/projects"
                className="flex items-center gap-2 transition-transform duration-200 hover:scale-110 hover:text-green-500"
            >
                <WrenchScrewdriverIcon className="h-5 w-5" />
                Projects
            </Link>
        <Link
            href="/about"
            className="flex items-center gap-2 transition-transform duration-200 hover:scale-110 hover:text-green-500"
            >
        <UserCircleIcon className="h-5 w-5" />
            Me
        </Link>
            <Link
                href="/contact"
                className="flex items-center gap-2 transition-transform duration-200 hover:scale-110 hover:text-green-500"
            >
                <EnvelopeIcon className="h-5 w-5" />
                Contact
            </Link>
        </div>
        </div>
        </nav>

);
}