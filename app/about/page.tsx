import AboutHero from "@/app/ui/about/AboutHero";
import Introduction from "@/app/ui/about/Introduction";
import GitHubContributions from "@/app/ui/GitHubContributions";

export default function AboutPage() {
    return (
        <main className="mx-auto max-w-5xl px-6 py-20">
            <AboutHero />
            <GitHubContributions />
            <Introduction />
        </main>
    );
}