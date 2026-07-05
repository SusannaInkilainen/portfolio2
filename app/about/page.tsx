import AboutHero from "@/app/ui/about/AboutHero";
import Introduction from "@/app/ui/about/Introduction";
import GitHubContributions from "@/app/ui/GitHubContributions";
import Timeline from "@/app/ui/about/timeline/Timeline";
import AboutSidebar from "@/app/ui/about/AboutSidebar";

export default function AboutPage() {
    return (
        <main className="mx-auto max-w-7xl px-6 py-20">

            <div className="grid gap-16 lg:grid-cols-[220px_1fr]">
                {/*TODO: kuva + puhutut kielet
                 */}

                {/* Vasen navigaatio */}
                <aside>

                    <AboutSidebar />
                </aside>

                {/* Sisältö */}
                <div>
                    <AboutHero />
                    <GitHubContributions />
                    <Introduction />
                    <Timeline />
                </div>

            </div>

        </main>
    );
}
