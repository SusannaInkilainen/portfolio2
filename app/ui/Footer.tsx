import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { site } from "@/app/data/content";
import { navLinks } from "@/app/ui/navLinks";

export default function Footer() {
    return (
        <footer className="mt-32 border-t border-neutral-800/80 bg-black/40 backdrop-blur">
            <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="font-semibold text-white">{site.name}</p>
                    <p className="text-sm text-neutral-500">{site.role} • {site.location}</p>
                </div>

                <nav className="flex flex-wrap gap-6 text-sm text-neutral-400">
                    {navLinks.map((link) => (
                        <Link key={link.href} href={link.href} className="transition hover:text-green-400">
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex gap-4 text-neutral-400">
                    <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-green-400">
                        <FaGithub className="h-6 w-6" />
                    </a>
                    <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-green-400">
                        <FaLinkedin className="h-6 w-6" />
                    </a>
                </div>
            </div>
            <p className="pb-8 text-center text-xs text-neutral-600">
                © {new Date().getFullYear()} {site.name}. Kaikki oikeudet pidätetään.
            </p>
        </footer>
    );
}
