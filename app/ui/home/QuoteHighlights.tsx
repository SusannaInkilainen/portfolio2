import { AcademicCapIcon, LightBulbIcon, PaintBrushIcon } from "@heroicons/react/24/outline";
import { highlights, quote } from "@/app/data/content";
import Reveal from "@/app/ui/Reveal";

const icons = [AcademicCapIcon, LightBulbIcon, PaintBrushIcon];

export default function QuoteHighlights() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
                <figure className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
                        Lempilainaukseni
                    </p>
                    <blockquote className="mt-6 font-mono text-2xl font-semibold text-white sm:text-4xl lg:text-5xl">
                        <span className="text-violet-400">console</span>.
                        <span className="text-green-400">log</span>(
                        <span className="text-amber-200">&quot;{quote}&quot;</span>)
                    </blockquote>
                </figure>
            </Reveal>

            <div className="mt-20 grid gap-6 md:grid-cols-3">
                {highlights.map((item, i) => {
                    const Icon = icons[i % icons.length];
                    return (
                        <Reveal key={item.title} delay={i * 0.1}>
                            <article className="group h-full rounded-3xl border border-neutral-800 bg-neutral-900/40 p-8 transition hover:-translate-y-1 hover:border-green-500/50 hover:bg-neutral-900/70">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/10 text-green-400 ring-1 ring-green-500/30 transition group-hover:bg-green-500/20">
                                    <Icon className="h-6 w-6" />
                                </div>
                                <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                                <p className="mt-3 leading-7 text-neutral-400">{item.text}</p>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}
