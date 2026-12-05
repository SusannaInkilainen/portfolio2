import type { Metadata } from "next";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MapPinIcon } from "@heroicons/react/24/outline";
import { site } from "@/app/data/content";
import ContactForm from "@/app/ui/contact/ContactForm";
import Reveal from "@/app/ui/Reveal";

export const metadata: Metadata = {
    title: "Yhteys",
};

const channels = [
    { label: "LinkedIn", text: "Verkostoidutaan", href: site.linkedin, Icon: FaLinkedin },
    { label: "GitHub", text: "Katso koodini", href: site.github, Icon: FaGithub },
];

export default function ContactPage() {
    return (
        <main className="mx-auto max-w-5xl px-6 pt-28">
            <Reveal className="mx-auto max-w-2xl text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">Yhteys</p>
                <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl">Ota yhteyttä!</h1>
                <p className="mt-6 text-lg leading-8 text-neutral-400">
                    Kiinnostaisiko yhteistyö, työpaikka tai pelkkä tekninen jutustelu? Laita viestiä, niin keskustellaan!
                </p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm text-neutral-500">
                    <MapPinIcon className="h-4 w-4 text-green-400" />
                    {site.location}
                </p>
            </Reveal>

            <div className="mx-auto mt-14 grid max-w-2xl gap-4 sm:grid-cols-2">
                {channels.map(({ label, text, href, Icon }, i) => (
                    <Reveal key={label} delay={i * 0.1}>
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-5 rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6 transition hover:-translate-y-1 hover:border-green-500/50"
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/10 text-green-400 ring-1 ring-green-500/30">
                                <Icon className="h-6 w-6" />
                            </span>
                            <span>
                                <span className="block font-semibold">{label}</span>
                                <span className="text-sm text-neutral-400">{text}</span>
                            </span>
                        </a>
                    </Reveal>
                ))}
            </div>

            {site.email && (
                <Reveal delay={0.2}>
                    <ContactForm email={site.email} />
                </Reveal>
            )}
        </main>
    );
}
