import { skillGroups } from "@/app/data/content";
import Reveal from "@/app/ui/Reveal";
import SectionHeading from "@/app/ui/SectionHeading";

type Props = { id?: string; center?: boolean };

export default function Skills({ id, center }: Props) {
    return (
        <section id={id} className="scroll-mt-32">
            <SectionHeading eyebrow="Osaaminen" title="Taidot ja työkalut" center={center}>
                Teknologioita ja taitoja, joita olen käyttänyt opinnoissa, töissä ja omissa projekteissa.
            </SectionHeading>

            <div className="mt-14 grid gap-6 sm:grid-cols-2">
                {skillGroups.map((group, i) => (
                    <Reveal key={group.title} delay={i * 0.08}>
                        <div className="h-full rounded-3xl border border-neutral-800 bg-neutral-900/40 p-7">
                            <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                            <ul className="mt-5 flex flex-wrap gap-2">
                                {group.items.map((skill) => (
                                    <li
                                        key={skill}
                                        className="rounded-full border border-neutral-700/80 bg-neutral-950/60 px-3.5 py-1.5 text-sm text-neutral-300 transition hover:border-green-500/60 hover:text-green-300"
                                    >
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
