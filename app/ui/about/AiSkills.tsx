import { SparklesIcon } from "@heroicons/react/24/outline";
import { aiSkills } from "@/app/data/content";
import Reveal from "@/app/ui/Reveal";
import SectionHeading from "@/app/ui/SectionHeading";

export default function AiSkills() {
    return (
        <section id="ai" className="scroll-mt-32">
            <SectionHeading eyebrow="Tekoäly" title="Agentit työparina">
                {aiSkills.intro}
            </SectionHeading>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
                {aiSkills.tools.map((tool, i) => (
                    <Reveal key={tool.name} delay={i * 0.08}>
                        <div className="h-full rounded-3xl border border-violet-500/25 bg-linear-to-br from-violet-500/10 to-transparent p-7">
                            <SparklesIcon className="h-6 w-6 text-violet-300" />
                            <h3 className="mt-4 text-lg font-semibold text-white">{tool.name}</h3>
                            <p className="mt-2 leading-7 text-neutral-400">{tool.text}</p>
                        </div>
                    </Reveal>
                ))}
            </div>

            <Reveal delay={0.1}>
                <div className="mt-6 rounded-3xl border border-neutral-800 bg-neutral-900/40 p-7">
                    <h3 className="text-lg font-semibold text-white">Miten työskentelen agenttien kanssa</h3>
                    <ol className="mt-5 grid gap-4 sm:grid-cols-2">
                        {aiSkills.practices.map((practice, i) => (
                            <li key={practice} className="flex gap-4">
                                <span className="font-mono text-sm text-green-400">{String(i + 1).padStart(2, "0")}</span>
                                <span className="text-sm leading-6 text-neutral-300">{practice}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </Reveal>
        </section>
    );
}
