import Socials from "@/app/ui/Socials";

export default function AboutHero(){
    return (
        <section className="mb-24">
            <section id="about" className="py-24">
                <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
                    Susanna Inkiläinen
                </h1>
                <h2 className="uppercase tracking-[0.3em]  text-neutral-500">IT Engineer</h2>
                <div className="mt-8">
                    <Socials />
                </div>

                <div className="mt-12 max-w-3xl space-y-6 text-lg leading-8 text-neutral-400">
                    <p>
                        I graduated as an IT Engineer in 2024 and enjoy developing
                        applications that combine clean code, thoughtful design, and a great
                        user experience.
                    </p>
                </div>
            </section>
        </section>
    );
}