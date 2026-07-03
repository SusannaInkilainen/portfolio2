import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Socials() {
    return (
        <div className="flex items-center gap-4">
            <Link
                href="https://github.com/SusannaInkilainen"
                target="_blank"
                aria-label="GitHub" className="flex items-center rounded-full border gap-2 border-green-700 px-5 py-3 transition hover:bg-green-900"
            >
                <FaGithub className="h-5 w-5 transition hover:scale-110" /> Github
            </Link>

            <Link
                href="https://www.linkedin.com/in/susanna-inkil%C3%A4inen/"
                target="_blank"
                aria-label="LinkedIn"
                className="flex items-center rounded-full border gap-2 border-green-700 px-5 py-3 transition hover:bg-green-900"
            >
                <FaLinkedin className="h-6 w-6 transition hover:scale-110" /> LinkedIn
            </Link>
        </div>
    );
}