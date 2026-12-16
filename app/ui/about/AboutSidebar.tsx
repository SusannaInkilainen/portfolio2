"use client";

import { useEffect, useState } from "react";

const links = [
    { id: "about", label: "Minä" },
    { id: "experience", label: "Työkokemus" },
    { id: "education", label: "Koulutus" },
    { id: "skills", label: "Taidot" },
    { id: "ai", label: "Tekoäly" },
    { id: "github", label: "GitHub" },
];

export default function AboutSidebar() {
    const [activeSection, setActiveSection] = useState("about");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { rootMargin: "-40% 0px -55% 0px" },
        );

        links.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <nav aria-label="Sivun osiot" className="hidden lg:block">
            <ul className="space-y-4">
                {links.map((link) => {
                    const active = activeSection === link.id;
                    return (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                className={`group flex items-center gap-3 text-sm font-medium uppercase tracking-widest transition-colors ${
                                    active ? "text-green-400" : "text-neutral-500 hover:text-white"
                                }`}
                            >
                                <span
                                    className={`h-px transition-all ${
                                        active ? "w-12 bg-green-400" : "w-6 bg-neutral-700 group-hover:w-10 group-hover:bg-white"
                                    }`}
                                />
                                {link.label}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
