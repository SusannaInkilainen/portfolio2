import Link from "next/link";

export default function Footer() {
    return (
        <footer className="mt-16 bg-black/70 px-3 py-4 text-white">
            <div className="container mx-auto flex flex-wrap items-center justify-between">
                <div className="mb-8 w-full md:mb-0 md:w-1/2 md:text-center">
                    <p className="text-xs text-gray-400 md:text-sm">
                        © {new Date().getFullYear()} All Rights Reserved
                    </p>
                </div>
            </div>
        </footer>
    );
}