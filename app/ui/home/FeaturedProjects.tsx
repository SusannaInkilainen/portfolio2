import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { projects } from "@/app/data/content";
import ProjectCard from "@/app/ui/ProjectCard";
import FeaturedProject from "@/app/ui/FeaturedProject";
import Reveal from "@/app/ui/Reveal";
import SectionHeading from "@/app/ui/SectionHeading";

export default function FeaturedProjects() {
    return (
        <section className="mx-auto max-w-6xl px-6 py-24">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <SectionHeading eyebrow="Projektit" title="Mitä olen tehnyt" />
                <Link href="/projects" className="group inline-flex items-center gap-2 font-semibold text-green-400 hover:text-green-300">
                    Kaikki projektit
                    <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
            </div>
            {projects
                .filter((project) => project.featured)
                .map((project) => (
                    <Reveal key={project.title} className="mt-14">
                        <FeaturedProject project={project} />
                    </Reveal>
                ))}
            <div className="mt-6 grid gap-6 md:grid-cols-2">
                {projects.filter((project) => !project.featured).slice(0, 2).map((project, i) => (
                    <Reveal key={project.title} delay={i * 0.1}>
                        <ProjectCard project={project} />
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
