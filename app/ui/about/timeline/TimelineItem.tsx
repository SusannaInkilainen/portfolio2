import {TimelineEvent} from "@/app/ui/about/timeline/timelineData";

interface TimelineItemProps {
    item: TimelineEvent;
    isLeft: boolean;
}


export default function TimelineItem({
                                         item,
                                         isLeft,
                                     }: TimelineItemProps) {
    const content = (
        <>
            <p className="text-sm text-neutral-500">
                {item.year}
            </p>

            <h3 className="mt-2 text-xl font-bold">
                {item.title}
            </h3>

            <p className="text-green-400">
                {item.description}
            </p>

            <p className="mt-3 text-neutral-400">
                {item.learning}
            </p>
        </>
    );

    return (
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-8">


            <div className="text-right">
                {isLeft && content}
            </div>

            {/* Piste */}
            <div className="relative z-10 flex justify-center">
                <div className="h-5 w-5 rounded-full bg-green-500 ring-4 ring-green-500/20 shadow-lg shadow-green-500/40" />
            </div>

            <div>
                {!isLeft && content}
            </div>

        </div>
    );
}