"use client";
import { ul } from "motion/react-client";
import Link from "next/link";
import {useEffect, useState} from "react";



export default function AboutSidebar() {

    const [activeSection, setActiveSection] = useState("about");
    const sections = [
        "about",
        "experience",
        "education",
        "skills",
    ];
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                threshold: 0.4,
            }
        );

        sections.forEach((section) => {
            const element = document.getElementById(section);

            if (element) {
                observer.observe(element);
            }
        });

        return () => observer.disconnect();
    }, []);

    const links = [
        {
            id: "about",
            label: "About",
        },
        {
            id: "experience",
            label: "Experience",
        },
        {
            id: "education",
            label: "Education",
        },
        {
            id: "skills",
            label: "Skills",
        },
    ];

    return (
        <nav className="fixed top-1/2 -translate-y-1/2 inset-y-0 left-0">
            <ul className="space-y-5">
                {links.map((link) => (
                    <li key={link.id}>
                        <Link
                            href={`#${link.id}`}
                            className={`flex items-center gap-3 transition-colors ${
                                activeSection === link.id
                                    ? "text-green-400"
                                    : "text-neutral-500 hover:text-white"
                            }`}
                        >
    <span
        className={`h-px transition-all ${
            activeSection === link.id
                ? "w-8 bg-green-400"
                : "w-4 bg-neutral-700"
        }`}
    />
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}