"use client";

import Link from "next/link";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import GithubInfo from "@/components/GithubInfo";
import example from "@/lib/windui/example";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function WindUIPage() {
    return (
        <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-20 flex flex-col gap-16">
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 rounded-3xl p-2 mac-glass">
                    <img
                        src={`${BASE_PATH}/windui/main-banner-2.png`}
                        alt="MacOS WindUI 18 Themes Preview"
                        className="w-full h-auto rounded-2xl block"
                    />
                </div>
                <div className="lg:col-span-5 flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                        <span className="text-xs font-semibold uppercase tracking-widest text-brand">
                            Luau · Roblox UI Library
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                            MacOS WindUI
                        </h1>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                            A ground-up Apple macOS Tahoe 26 &amp; Sequoia re-engineering of WindUI —
                            crafted with zero-CanvasGroup glass architecture, ray-traced Liquid Glass
                            toggles, 4-direction Navigate Bars, Curved EdgeHandles, Spotlight ⌘K, and
                            Multi-Hub Virtual Workspaces.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                        <Link
                            href="/docs/windui"
                            className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-brand text-white text-sm font-semibold hover:brightness-110 transition-all"
                        >
                            Documentation
                        </Link>
                        <Link
                            href="/getting-started"
                            className="inline-flex items-center justify-center h-10 px-5 rounded-full mac-glass text-sm font-semibold hover:bg-black/6 dark:hover:bg-white/12 transition-all"
                        >
                            Get Script
                        </Link>
                        <a
                            href="https://github.com/darkfantasyisreal/Macos-Windui"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center h-10 px-5 rounded-full mac-glass text-sm font-semibold hover:bg-black/6 dark:hover:bg-white/12 transition-all"
                        >
                            GitHub
                        </a>
                    </div>
                    <GithubInfo owner="darkfantasyisreal" repo="Macos-Windui" />
                </div>
            </section>

            <section className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold tracking-tight">Quick Example</h2>
                <DynamicCodeBlock lang="luau" code={example} />
            </section>
        </main>
    );
}
