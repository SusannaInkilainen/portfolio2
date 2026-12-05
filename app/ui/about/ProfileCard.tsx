import Image from "next/image";
import { MapPinIcon, LanguageIcon, BriefcaseIcon } from "@heroicons/react/24/outline";
import { site } from "@/app/data/content";

const facts = [
    { Icon: BriefcaseIcon, text: "IT-insinööri • Full Stack" },
    { Icon: MapPinIcon, text: site.location },
    { Icon: LanguageIcon, text: site.languages },
];

export default function ProfileCard() {
    return (
        <div>
            <div className="flex flex-col items-center lg:items-start">
                <div className="relative">
                    <div className="absolute -inset-1 rounded-full bg-linear-to-tr from-green-500 to-violet-500 opacity-70 blur" />
                    <Image
                        src="/images/naama.jpg"
                        alt={site.name}
                        width={180}
                        height={180}
                        className="relative aspect-square rounded-full border-2 border-neutral-950 object-cover object-top"
                    />
                </div>
            </div>

            <ul className="mt-8 space-y-3">
                {facts.map(({ Icon, text }) => (
                    <li
                        key={text}
                        className="flex items-center gap-4 rounded-xl border border-neutral-800 bg-neutral-900/40 px-4 py-2.5 transition-all hover:-translate-y-0.5 hover:border-green-500/50"
                    >
                        <Icon className="h-5 w-5 text-green-400" />
                        <span className="text-sm text-neutral-300">{text}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
