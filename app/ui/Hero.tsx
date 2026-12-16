import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { hero, site } from "@/app/data/content";
import Reveal from "@/app/ui/Reveal";

export default function Hero() {
    return (
        <section className="mx-auto flex min-h-[85vh] max-w-6xl flex-col items-center justify-center gap-16 px-6 pt-16 lg:flex-row lg:justify-between">
            <Reveal className="max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-green-500/30 bg-green-500/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-green-300">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                    </span>
                    {hero.eyebrow}
                </p>

                <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
                    {hero.title.before}
                    <span className="bg-linear-to-r from-green-300 to-emerald-500 bg-clip-text text-transparent">
                        {hero.title.first}
                    </span>
                    {hero.title.middle}
                    <span className="bg-linear-to-r from-emerald-400 to-violet-400 bg-clip-text text-transparent">
                        {hero.title.second}
                    </span>
                </h1>

                <p className="mt-6 text-xl leading-8 text-neutral-400">{hero.tagline}</p>

                <p className="mt-4 flex items-center gap-2 text-sm text-neutral-500">
                    <MapPinIcon className="h-4 w-4 text-green-400" />
                    {site.location}
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <Link
                        href="/projects"
                        className="group inline-flex items-center gap-2 rounded-full bg-green-500 px-6 py-3 font-semibold text-neutral-950 shadow-lg shadow-green-500/25 transition hover:bg-green-400"
                    >
                        Katso projektit
                        <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                    </Link>
                    <Link
                        href="/contact"
                        className="rounded-full border border-neutral-700 px-6 py-3 font-semibold transition hover:border-neutral-500 hover:bg-white/5"
                    >
                        Ota yhteyttä
                    </Link>
                </div>
            </Reveal>

            <Reveal delay={0.15} className="relative">
                <div className="absolute -inset-4 rounded-[2.5rem] bg-linear-to-tr from-green-500/30 via-emerald-400/10 to-violet-500/30 blur-2xl" />
                <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
                    <Image
                        src="/images/naama.jpg"
                        alt={site.name}
                        width={360}
                        height={450}
                        priority
                        className="aspect-4/5 w-72 object-cover sm:w-80"
                    />
                    <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-black/50 px-4 py-3 backdrop-blur-md">
                        <p className="font-semibold">{site.name}</p>
                        <p className="text-sm text-green-300">{site.role}</p>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
