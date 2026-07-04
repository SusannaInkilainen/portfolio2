import AboutHero from "@/app/ui/about/AboutHero";
import Introduction from "@/app/ui/about/Introduction";
import GitHubContributions from "@/app/ui/GitHubContributions";
import Timeline from "@/app/ui/about/timeline/Timeline";

export default function AboutPage() {
    return (
        <main className="mx-auto max-w-5xl px-6 py-20">
            <AboutHero />
            <GitHubContributions />
            <Introduction />
            <Timeline />
        </main>
    );
}