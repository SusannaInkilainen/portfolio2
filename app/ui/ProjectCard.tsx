import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import type { Project } from "@/app/data/content";

export default function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900/40 p-8 transition hover:-translate-y-1 hover:border-green-500/50">
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-green-500/10 blur-3xl transition group-hover:bg-green-500/20" />

            <p className="font-mono text-sm text-green-400">{project.year}</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">{project.title}</h3>
            <p className="mt-4 flex-1 leading-7 text-neutral-400">{project.description}</p>

            <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-300 ring-1 ring-green-500/20">
                        {tag}
                    </li>
                ))}
            </ul>

            {project.links && (
                <div className="mt-6 flex flex-wrap gap-5 border-t border-neutral-800 pt-5">
                    {project.links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-semibold text-neutral-200 transition hover:text-green-400"
                        >
                            {link.label}
                            <ArrowUpRightIcon className="h-4 w-4" />
                        </a>
                    ))}
                </div>
            )}
        </article>
    );
}
