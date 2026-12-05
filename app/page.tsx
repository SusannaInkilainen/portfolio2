import Hero from "@/app/ui/Hero";
import QuoteHighlights from "@/app/ui/home/QuoteHighlights";
import FeaturedProjects from "@/app/ui/home/FeaturedProjects";
import Skills from "@/app/ui/Skills";
import ContactCTA from "@/app/ui/ContactCTA";

export default function Home() {
    return (
        <main>
            <Hero />
            <QuoteHighlights />
            <div className="mx-auto max-w-6xl px-6 py-24">
                <Skills center />
            </div>
            <FeaturedProjects />
            <ContactCTA />
        </main>
    );
}
