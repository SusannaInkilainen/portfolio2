"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRightIcon, CheckCircleIcon, ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/outline";
import type { Project } from "@/app/data/content";

export default function FeaturedProject({ project }: { project: Project }) {
    const gallery = project.gallery ?? [];
    const [active, setActive] = useState(0);
    const current = gallery[active];
    const fit = project.galleryFit === "contain" ? "object-contain" : "object-cover object-top";

    return (
        <article className="overflow-hidden rounded-[2rem] border border-green-500/25 bg-neutral-900/50 shadow-2xl shadow-green-950/40">
            <div className={current ? "grid lg:grid-cols-[1.15fr_1fr]" : undefined}>
                {/* Kuvagalleria */}
                {current && (
                    <div className="border-b border-neutral-800 bg-neutral-950/60 p-4 sm:p-6 lg:flex lg:flex-col lg:justify-center lg:border-b-0 lg:border-r">
                        <figure>
                            <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 ${project.galleryFit === "contain" ? "aspect-2/1" : "aspect-16/10"}`}>
                                <Image
                                    key={current.src}
                                    src={current.src}
                                    alt={current.alt}
                                    fill
                                    sizes="(min-width: 1024px) 640px, 100vw"
                                    className={`animate-[fadeIn_0.4s_ease-out] ${fit}`}
                                />
                            </div>
                            {current.caption && (
                                <figcaption className="mt-3 text-center text-sm text-neutral-400">{current.caption}</figcaption>
                            )}
                        </figure>

                        {gallery.length > 1 && (
                            <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(64px,1fr))] gap-3">
                                {gallery.map((img, i) => (
                                    <button
                                        key={img.src}
                                        type="button"
                                        onClick={() => setActive(i)}
                                        aria-label={`Näytä kuva: ${img.caption ?? img.alt}`}
                                        aria-pressed={i === active}
                                        className={`relative aspect-16/10 overflow-hidden rounded-lg border transition ${
                                            i === active
                                                ? "border-green-400 ring-2 ring-green-400/30"
                                                : "border-neutral-800 opacity-60 hover:opacity-100"
                                        }`}
                                    >
                                        <Image src={img.src} alt="" fill sizes="150px" className={fit} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Teksti */}
                <div className={`p-8 sm:p-10 ${current ? "flex flex-col" : "grid gap-10 lg:grid-cols-2 lg:gap-14"}`}>
                    <div>
                    <div className="flex items-center gap-3">
                        <span className="rounded-full bg-green-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-green-300 ring-1 ring-green-500/30">
                            Nostoprojekti
                        </span>
                        <span className="font-mono text-sm text-neutral-500">{project.year}</span>
                    </div>
                    <h3 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">{project.title}</h3>
                    {project.subtitle && <p className="mt-2 text-lg text-violet-300">{project.subtitle}</p>}
                    <p className="mt-5 leading-7 text-neutral-300">{project.description}</p>
                    {project.quote && (
                        <figure className="mt-6 rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5">
                            <ChatBubbleBottomCenterTextIcon className="h-5 w-5 text-violet-300" />
                            <blockquote className="mt-3 text-sm italic leading-6 text-neutral-200">
                                ”{project.quote.text}”
                            </blockquote>
                            <figcaption className="mt-3 text-xs uppercase tracking-wider text-violet-300">
                                {project.quote.source}
                            </figcaption>
                        </figure>
                    )}
                    {!current && <TagsAndLinks project={project} />}
                    </div>

                    {project.points && (
                        <ul className={current ? "mt-6 space-y-3" : "space-y-4 lg:border-l lg:border-neutral-800 lg:pl-10"}>
                            {project.points.map((point) => (
                                <li key={point} className="flex gap-3 text-sm leading-6 text-neutral-400">
                                    <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    )}

                    {current && <TagsAndLinks project={project} />}
                </div>
            </div>
        </article>
    );
}

function TagsAndLinks({ project }: { project: Project }) {
    return (
        <>
                    <ul className="mt-7 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                            <li key={tag} className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-300 ring-1 ring-green-500/20">
                                {tag}
                            </li>
                        ))}
                    </ul>

                    {project.links && (
                        <div className="mt-8 flex flex-wrap gap-4">
                            {project.links.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-green-400"
                                >
                                    {link.label}
                                    <ArrowUpRightIcon className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </a>
                            ))}
                        </div>
                    )}
        </>
    );
}
