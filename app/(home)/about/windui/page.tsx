"use client";

import Link from "next/link";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import GithubInfo from "@/components/GithubInfo";
import example from "@/lib/windui/example";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function WindUIPage() {
    return (
        <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col gap-12">
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 rounded-xl border border-border bg-card p-1.5 shadow-sm">
                    <img
                        src={`${BASE_PATH}/windui/main-banner-2.png`}
                        alt="MacOS WindUI 18 Themes Preview"
                        className="w-full h-auto rounded-lg block"
                    />
                </div>
                <div className="lg:col-span-5 flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <p className="text-xs font-mono text-muted-foreground">
                            Luau · Roblox UI Library
                        </p>
                        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                            MacOS WindUI
                        </h1>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                            A focused Apple macOS Sequoia &amp; Tahoe 26 edition of WindUI —
                            engineered for zero-lag native frames, Liquid Glass controls, 4-direction
                            Navigate Bars, Spotlight ⌘K search, and Multi-Hub Workspaces.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link
                            href="/docs/windui"
                            className="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-foreground text-background text-sm font-semibold hover:opacity-90"
                        >
                            Documentation
                        </Link>
                        <Link
                            href="/getting-started"
                            className="inline-flex items-center justify-center h-9 px-4 rounded-lg border border-border bg-card hover:bg-secondary text-sm font-medium"
                        >
                            Quick Start
                        </Link>
                        <a
                            href="https://github.com/darkfantasyisreal/Macos-Windui"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center h-9 px-4 rounded-lg border border-border bg-card hover:bg-secondary text-sm font-medium"
                        >
                            GitHub
                        </a>
                    </div>
                    <GithubInfo owner="darkfantasyisreal" repo="Macos-Windui" />
                </div>
            </section>

            <section className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold tracking-tight">Quick Example</h2>
                <DynamicCodeBlock lang="luau" code={example} />
            </section>
        </main>
    );
}
