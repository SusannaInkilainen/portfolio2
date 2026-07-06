import AboutHero from "@/app/ui/about/AboutHero";
import Introduction from "@/app/ui/about/Introduction";
import GitHubContributions from "@/app/ui/GitHubContributions";
import Timeline from "@/app/ui/about/timeline/Timeline";
import AboutSidebar from "@/app/ui/about/AboutSidebar";
import ProfileCard from "@/app/ui/about/ProfileCard";

export default function AboutPage() {
    return (

        <main className="mx-auto max-w-7xl px-6 py-20">

            <div className="grid gap-20 lg:grid-cols-[320px_1fr]">

                {/* Vasen paneeli */}
                <aside className="sticky top-24 h-fit space-y-8">
                    <ProfileCard />
                    <AboutSidebar />
                </aside>

                {/* Oikea sisältö */}
                <div className="space-y-32">
                    <AboutHero />
                    <GitHubContributions />
                    <Introduction />
                    <Timeline />
                </div>

            </div>

        </main>
    );
}
