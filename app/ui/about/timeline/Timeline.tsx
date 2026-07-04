import TimelineItem from "./TimelineItem";
import {timelineData} from "@/app/ui/about/timeline/timelineData";

export default function Timeline() {
    return (
        <section className="py-24">
            <h2 className="mb-12 text-4xl font-bold">
                Experience
            </h2>

            {timelineData.map((item) => (
                <TimelineItem
                    key={item.id}
                    item={item}
                />
            ))}
        </section>
    );
}