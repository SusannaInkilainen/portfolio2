"use client";

import { GitHubCalendar } from "react-github-calendar";
import SectionHeading from "@/app/ui/SectionHeading";

export default function GitHubContributions() {
    return (
        <section id="github" className="scroll-mt-32">
            <SectionHeading eyebrow="GitHub" title="Aktiivisuus">
                Viimeisen vuoden commitit GitHubissa.
            </SectionHeading>
            <div className="mt-10 overflow-x-auto rounded-3xl border border-neutral-800 bg-neutral-900/40 p-6 text-neutral-300">
                <GitHubCalendar
                    username="SusannaInkilainen"
                    colorScheme="dark"
                    theme={{ dark: ["#1f1f1f", "#14532d", "#15803d", "#22c55e", "#86efac"] }}
                    labels={{ totalCount: "{{count}} kontribuutiota viimeisen vuoden aikana" }}
                    errorMessage="GitHub-tietoja ei voitu ladata."
                />
            </div>
        </section>
    );
}
