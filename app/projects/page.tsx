import type { Metadata } from "next";
import { FaGithub } from "react-icons/fa";
import { projects, site } from "@/app/data/content";
import ProjectCard from "@/app/ui/ProjectCard";
import FeaturedProject from "@/app/ui/FeaturedProject";
import Reveal from "@/app/ui/Reveal";
import SectionHeading from "@/app/ui/SectionHeading";
import ContactCTA from "@/app/ui/ContactCTA";

export const metadata: Metadata = {
    title: "Projektit",
};

export default function ProjectsPage() {
    return (
        <main>
            <section className="mx-auto max-w-6xl px-6 pt-28">
                <SectionHeading eyebrow="Projektit" title="Töitä ja kokeiluja">
                    Kokoelma projekteja opinnoista, työelämästä ja omalta ajalta. Lisää koodia löytyy GitHubistani.
                </SectionHeading>

                {projects
                    .filter((project) => project.featured)
                    .map((project) => (
                        <Reveal key={project.title} className="mt-16">
                            <FeaturedProject project={project} />
                        </Reveal>
                    ))}

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    {projects.filter((project) => !project.featured).map((project, i) => (
                        <Reveal key={project.title} delay={(i % 2) * 0.1}>
                            <ProjectCard project={project} />
                        </Reveal>
                    ))}

                    <Reveal delay={0.1}>
                        <a
                            href={site.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex h-full min-h-64 flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-neutral-700 p-8 text-center transition hover:border-green-500/60 hover:bg-green-500/5"
                        >
                            <FaGithub className="h-10 w-10 text-neutral-400 transition group-hover:scale-110 group-hover:text-green-400" />
                            <span className="text-lg font-semibold">Lisää projekteja GitHubissa</span>
                            <span className="text-sm text-neutral-500">github.com/SusannaInkilainen</span>
                        </a>
                    </Reveal>
                </div>
            </section>
            <ContactCTA />
        </main>
    );
}
