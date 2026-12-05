type Props = {
    eyebrow: string;
    title: string;
    children?: React.ReactNode;
    center?: boolean;
};

export default function SectionHeading({ eyebrow, title, children, center }: Props) {
    return (
        <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">
                {eyebrow}
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {title}
            </h2>
            {children && (
                <p className="mt-6 text-lg leading-8 text-neutral-400">{children}</p>
            )}
        </div>
    );
}
