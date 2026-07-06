import Image from "next/image";
import { MapPinIcon, LanguageIcon } from "@heroicons/react/24/outline";

export default function ProfileCard() {
    return (
        <aside className="sticky top-24">
            <div className="flex flex-col items-center">
                <Image
                    src="/images/naama.jpg"
                    alt="Profile picture"
                    width={180}
                    height={180}
                    className="rounded-full aspect-square object-cover border-2 border-green-700"
                />
                <p className="m-2 text-neutral-400">
                    IT Engineer • Full Stack Developer
                </p>
            </div>

            <div className="flex items-center gap-5 rounded-xl border border-neutral-800 bg-neutral-900/40 px-4 py-2 m-4 hover:border-green-500/50 hover:-translate-y-0.5 transition-all">
                <MapPinIcon className="h-5 w-5 text-green-400" />
                <span className="text-sm text-neutral-300">Kuopio, Finland</span>
            </div>

            <div className="flex items-center gap-5 rounded-xl border border-neutral-800 bg-neutral-900/40 px-4 py-2 m-4 hover:border-green-500/50 hover:-translate-y-0.5 transition-all">
                <LanguageIcon className="h-5 w-5 text-green-400" />
                <span className="text-sm text-neutral-300">Finnish • English</span>
            </div>



        </aside>
    );
}

