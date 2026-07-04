import {TimelineEvent} from "@/app/ui/about/timeline/timelineData";

interface TimelineItemProps {
    item: TimelineEvent;
}

export default function TimelineItem({
                                         item,
                                     }: TimelineItemProps) {
    return (
        <div className="relative flex gap-8 pb-12">

            {/* Piste */}
            <div className="relative flex flex-col items-center">
                <div
                    className={`h-5 w-5 rounded-full ${
                        item.type === "education"
                            ? "bg-green-500"
                            : "bg-blue-500"
                    }`}
                />

                <div className="mt-2 h-full w-px bg-neutral-700" />
            </div>

            {/* Sisältö */}
            <div>
                <p className="text-sm text-neutral-500">{item.year}</p>

                <h3 className="mt-2 text-xl font-semibold">
                    {item.title}
                </h3>

                <p className="text-green-400">
                    {item.description}
                </p>

                <p className="mt-3 max-w-2xl text-neutral-400">
                    {item.learning}
                </p>
            </div>
        </div>
    );
}