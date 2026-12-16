import type { Metadata } from "next";
import AboutHero from "@/app/ui/about/AboutHero";
import Introduction from "@/app/ui/about/Introduction";
import GitHubContributions from "@/app/ui/GitHubContributions";
import Timeline from "@/app/ui/about/timeline/Timeline";
import AboutSidebar from "@/app/ui/about/AboutSidebar";
import ProfileCard from "@/app/ui/about/ProfileCard";
import Skills from "@/app/ui/Skills";
import AiSkills from "@/app/ui/about/AiSkills";
import { about } from "@/app/data/content";

export const metadata: Metadata = {
    title: "Minä",
};

export default function AboutPage() {
    return (
        <main className="mx-auto max-w-7xl px-6 pt-16">
            <div className="grid gap-16 lg:grid-cols-[280px_1fr] lg:gap-20">
                {/* Vasen paneeli */}
                <aside className="h-fit space-y-10 lg:sticky lg:top-32">
                    <ProfileCard />
                    <AboutSidebar />
                </aside>

                {/* Oikea sisältö */}
                <div className="min-w-0 space-y-32">
                    <AboutHero />
                    <Introduction />
                    <Timeline
                        id="experience"
                        eyebrow="Työhistoria"
                        title="Työkokemus"
                        intro={about.work}
                        type="work"
                        footnote={about.workExtra}
                    />
                    <Timeline
                        id="education"
                        eyebrow="Hieman syvemmin"
                        title="Koulutus"
                        intro={about.education}
                        type="education"
                    />
                    <Skills id="skills" />
                    <AiSkills />
                    <GitHubContributions />
                </div>
            </div>
        </main>
    );
}
