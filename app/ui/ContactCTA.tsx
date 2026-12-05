import Link from "next/link";
import Reveal from "@/app/ui/Reveal";

export default function ContactCTA() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
                <div className="relative overflow-hidden rounded-[2.5rem] border border-green-500/20 bg-linear-to-br from-green-500/15 via-neutral-900/60 to-violet-500/15 px-8 py-16 text-center sm:px-16">
                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Ota yhteyttä!</h2>
                    <p className="mx-auto mt-4 max-w-xl text-lg text-neutral-300">
                        Etsitkö innokasta IT-insinööriä tiimiisi tai haluatko vain vaihtaa ajatuksia? Keskustellaan!
                    </p>
                    <Link
                        href="/contact"
                        className="mt-10 inline-flex rounded-full bg-white px-7 py-3 font-semibold text-neutral-950 transition hover:scale-105"
                    >
                        Keskustellaan!
                    </Link>
                </div>
            </Reveal>
        </section>
    );
}
