import TimelineItem from "./TimelineItem";
import {timelineData} from "@/app/ui/about/timeline/timelineData";

export default function Timeline() {
    return (
        <section id="experience" className="relative py-24">

            <h2 className="mb-16 text-4xl font-bold">
                Experience
            </h2>

            <div className="absolute left-1/2 top-32 bottom-0 w-px -translate-x-1/2 bg-neutral-700" />

            <div className="space-y-16">
                {timelineData.map((item, index) => (
                    <TimelineItem
                        key={item.id}
                        item={item}
                        isLeft={index % 2 === 0}
                    />
                ))}
            </div>

        </section>
    );
}