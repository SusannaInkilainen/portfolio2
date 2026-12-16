import Image from "next/image";
import { highlights, quote } from "@/app/data/content";
import Reveal from "@/app/ui/Reveal";

export default function Introduction() {
    return (
        <section className="grid gap-6 md:grid-cols-5">
            <Reveal className="md:col-span-3">
                <div className="flex h-full flex-col justify-between gap-10 rounded-3xl border border-neutral-800 bg-neutral-900/40 p-8">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
                            Lempilainaukseni
                        </p>
                        <p className="mt-4 font-mono text-3xl font-semibold text-white">&quot;{quote}&quot;</p>
                    </div>
                    <ul className="space-y-5">
                        {highlights.map((item) => (
                            <li key={item.title} className="border-l-2 border-green-500/50 pl-4">
                                <p className="font-semibold text-white">{item.title}</p>
                                <p className="mt-1 text-neutral-400">{item.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-2">
                <figure className="relative h-full min-h-80 overflow-hidden rounded-3xl border border-neutral-800">
                    <Image
                        src="/images/profile.jpg"
                        alt="Kolme koiraa metsäpolulla"
                        fill
                        sizes="(min-width: 768px) 320px, 100vw"
                        className="object-cover"
                    />
                    <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-sm backdrop-blur-md">
                        <span className="font-semibold text-white">Hilpetööri</span>
                        <span className="block text-neutral-300">Vapaa-ajalla metsäpoluilla</span>
                    </figcaption>
                </figure>
            </Reveal>
        </section>
    );
}
