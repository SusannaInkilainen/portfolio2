import Socials from "@/app/ui/Socials";
import Reveal from "@/app/ui/Reveal";
import { about, hero, site } from "@/app/data/content";

export default function AboutHero() {
    return (
        <section id="about" className="scroll-mt-32 pt-8">
            <Reveal>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">{site.role}</p>
                <h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight md:text-7xl">{site.name}</h1>
                <p className="mt-6 max-w-3xl text-2xl leading-snug text-neutral-300">{hero.tagline}</p>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-400">{about.intro}</p>
                <div className="mt-10">
                    <Socials />
                </div>
            </Reveal>
        </section>
    );
}
