import TimelineItem from "./TimelineItem";
import { timelineData, type TimelineEvent } from "@/app/ui/about/timeline/timelineData";
import SectionHeading from "@/app/ui/SectionHeading";
import Reveal from "@/app/ui/Reveal";

type Props = {
    id: string;
    eyebrow: string;
    title: string;
    intro: string;
    type: TimelineEvent["type"];
    footnote?: string;
};

export default function Timeline({ id, eyebrow, title, intro, type, footnote }: Props) {
    const items = timelineData.filter((item) => item.type === type);

    return (
        <section id={id} className="scroll-mt-32">
            <SectionHeading eyebrow={eyebrow} title={title}>
                {intro}
            </SectionHeading>

            <div className="relative mt-14 space-y-10 border-l border-neutral-800 pl-8 sm:pl-10">
                {items.map((item, i) => (
                    <Reveal key={item.id} delay={i * 0.05}>
                        <TimelineItem item={item} />
                    </Reveal>
                ))}
            </div>

            {footnote && (
                <p className="mt-12 rounded-2xl border border-dashed border-neutral-800 p-6 leading-7 text-neutral-400">
                    {footnote}
                </p>
            )}
        </section>
    );
}
