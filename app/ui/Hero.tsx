import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section
            className="mx-auto flex min-h-[80vh] max-w-6xl flex-col items-center justify-between gap-12 px-6 lg:flex-row">

            {/* Vasen puoli */}
            <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-widest text-gray-400">
                    IT Engineer • Full Stack Developer
                </p>

                <h1 className="mt-4 text-5xl font-bold">
                    Learning everything about anything
                </h1>

                <p className="mt-6 text-lg text-gray-400">
                    Tämä on tosi tarttuva täyteteksti.
                </p>

                <div className="mt-8 flex gap-4">
                    <Link
                        href="/projects"
                        className="rounded-full bg-white px-5 py-3 text-black transition hover:scale-105"
                    >
                        View Projects
                    </Link>

                    <Link
                        href="/contact"
                        className="rounded-full border border-gray-700 px-5 py-3 transition hover:bg-gray-900"
                    >
                        Contact Me
                    </Link>
                </div>
            </div>

            {/* Oikea puoli */}
            <div>
                <Image
                    src="/images/profile.jpg"
                    alt="Kuva"
                    width={320}
                    height={320}
                    className="rounded-xl object-cover shadow-2xl"
                />
            </div>

        </section>
    );
}