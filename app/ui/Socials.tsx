import { FaGithub, FaLinkedin } from "react-icons/fa";
import { site } from "@/app/data/content";

const links = [
    { label: "GitHub", href: site.github, Icon: FaGithub },
    { label: "LinkedIn", href: site.linkedin, Icon: FaLinkedin },
];

export default function Socials() {
    return (
        <div className="flex flex-wrap items-center gap-4">
            {links.map(({ label, href, Icon }) => (
                <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 rounded-full border border-green-700/60 px-5 py-3 transition hover:border-green-400 hover:bg-green-900/40"
                >
                    <Icon className="h-5 w-5 transition group-hover:scale-110" />
                    {label}
                </a>
            ))}
        </div>
    );
}
