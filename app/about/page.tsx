import AboutHero from "@/app/ui/about/AboutHero";
import Introduction from "@/app/ui/about/Introduction";
import Socials from "@/app/ui/Socials";

export default function AboutPage() {
    return (
        <main className="mx-auto max-w-5xl px-6 py-20">
            <AboutHero />

            <Introduction />
        </main>
    );
}