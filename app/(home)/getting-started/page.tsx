"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Copy, Terminal } from "lucide-react";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { EXAMPLES, MAIN_LOADSTRING } from "@/lib/loadstring";
import example from "@/lib/windui/example";

export default function GettingStartedPage() {
    const [copied, setCopied] = useState<string | null>(null);

    const copyText = async (key: string, value: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(key);
            setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
        } catch {
            // noop
        }
    };

    return (
        <main className="flex flex-1 flex-col items-center w-full px-4 sm:px-6 pt-28 pb-20">
            <div className="w-full max-w-4xl flex flex-col gap-8">
                <div className="text-center flex flex-col items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mac-glass text-xs font-semibold text-brand">
                        <Terminal className="h-3.5 w-3.5" />
                        Quick Setup
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
                        Getting Started with MacOS WindUI
                    </h1>
                    <p className="text-muted-foreground max-w-2xl text-sm sm:text-base">
                        Load the latest pre-built Luau bundle directly from{" "}
                        <code className="text-foreground font-mono text-xs px-1.5 py-0.5 rounded bg-black/6 dark:bg-white/10">
                            darkfantasyisreal/Macos-Windui
                        </code>{" "}
                        or launch one of the ready-made live demos below.
                    </p>
                </div>

                {/* Core Library Loadstring */}
                <section className="rounded-3xl mac-glass p-5 sm:p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                        <div>
                            <h2 className="text-lg font-bold">1. Core Library Loadstring</h2>
                            <p className="text-xs text-muted-foreground">
                                Always fetches the latest built bundle (`main.luau`, v1.6.66)
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => copyText("core", MAIN_LOADSTRING)}
                            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-brand text-white text-xs font-semibold cursor-pointer hover:brightness-110 transition-all"
                        >
                            {copied === "core" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                            {copied === "core" ? "Copied" : "Copy"}
                        </button>
                    </div>
                    <DynamicCodeBlock lang="luau" code={MAIN_LOADSTRING} />
                </section>

                {/* Live Examples */}
                <section className="rounded-3xl mac-glass p-5 sm:p-6 flex flex-col gap-4">
                    <div>
                        <h2 className="text-lg font-bold">2. One-Line Live Showcases</h2>
                        <p className="text-xs text-muted-foreground">
                            Paste any of these straight into your executor to experience every feature immediately.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                        {EXAMPLES.map((ex) => (
                            <div
                                key={ex.id}
                                className="rounded-2xl border border-black/8 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-4 flex flex-col gap-2.5"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-sm">{ex.label}</span>
                                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-brand/12 text-brand">
                                            {ex.badge}
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => copyText(ex.id, ex.code)}
                                        className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-black/6 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-xs font-medium cursor-pointer"
                                    >
                                        {copied === ex.id ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                                        {copied === ex.id ? "Copied" : "Copy"}
                                    </button>
                                </div>
                                <p className="text-xs text-muted-foreground">{ex.description}</p>
                                <DynamicCodeBlock lang="luau" code={ex.code} />
                            </div>
                        ))}
                    </div>
                </section>

                {/* Starter Script */}
                <section className="rounded-3xl mac-glass p-5 sm:p-6 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                        <div>
                            <h2 className="text-lg font-bold">3. Full Starter Template</h2>
                            <p className="text-xs text-muted-foreground">
                                NewForm Dock + Liquid Glass Toggle + Custom Cursor + Keybind HUD + Advanced Settings
                            </p>
                        </div>
                        <Link
                            href="/docs/windui"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                        >
                            <BookOpen className="h-3.5 w-3.5" />
                            Full Docs
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                    <DynamicCodeBlock lang="luau" code={example} />
                </section>
            </div>
        </main>
    );
}
