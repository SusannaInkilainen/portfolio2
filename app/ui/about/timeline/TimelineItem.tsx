import { AcademicCapIcon, BriefcaseIcon } from "@heroicons/react/24/outline";
import type { TimelineEvent } from "@/app/ui/about/timeline/timelineData";

export default function TimelineItem({ item }: { item: TimelineEvent }) {
    const Icon = item.type === "work" ? BriefcaseIcon : AcademicCapIcon;
    const [title, place] = item.title.split(", ");

    return (
        <div className="relative">
            <span className="absolute -left-[3.05rem] top-6 flex h-9 w-9 items-center justify-center rounded-full border border-green-500/40 bg-neutral-950 text-green-400 shadow-lg shadow-green-500/20 sm:-left-[3.55rem]">
                <Icon className="h-4 w-4" />
            </span>

            <article className="rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6 transition hover:border-green-500/40 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-xl font-semibold text-white">{title}</h3>
                    <span className="font-mono text-sm text-green-400">{item.year}</span>
                </div>
                {place && <p className="mt-1 text-neutral-500">{place}</p>}
                {item.meta && <p className="mt-1 text-xs uppercase tracking-wider text-neutral-600">{item.meta}</p>}
                <p className="mt-4 leading-7 text-neutral-300">{item.description}</p>
                {item.learning && (
                    <div className="mt-5">
                        <p className="text-xs font-semibold uppercase tracking-widest text-violet-300">Opitut taidot</p>
                        <ul className="mt-2 flex flex-wrap gap-2">
                            {item.learning.split(", ").map((skill) => (
                                <li key={skill} className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-200 ring-1 ring-violet-500/20">
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </article>
        </div>
    );
}
