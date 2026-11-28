"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Copy } from "lucide-react";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { EXAMPLES, MAIN_LOADSTRING } from "@/lib/loadstring";
import example from "@/lib/windui/example";

export default function GettingStartedPage() {
    const [copied, setCopied] = useState<string | null>(null);

    const copyText = async (key: string, value: string) => {
        try {
            await navigator.clipboard.writeText(value);
        } catch {
            const ta = document.createElement("textarea");
            ta.value = value;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
        }
        setCopied(key);
        setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
    };

    return (
        <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col gap-8">
            <header className="border-b border-border pb-6">
                <p className="text-xs font-mono text-muted-foreground mb-2">
                    Quick Start
                </p>
                <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                    Getting Started
                </h1>
                <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                    Load the pre-built Luau bundle directly from{" "}
                    <code className="text-foreground font-mono text-xs px-1.5 py-0.5 rounded bg-secondary border border-border">
                        darkfantasyisreal/Macos-Windui
                    </code>{" "}
                    or run one of the ready-made examples below.
                </p>
            </header>

            <section className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                    <div>
                        <h2 className="text-base font-semibold">1. Core Library Loadstring</h2>
                        <p className="text-xs text-muted-foreground">
                            Fetches the latest built `main.luau` release bundle (v1.6.66)
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => copyText("core", MAIN_LOADSTRING)}
                        className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-foreground text-background text-xs font-semibold cursor-pointer hover:opacity-90"
                    >
                        {copied === "core" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied === "core" ? "Copied" : "Copy"}
                    </button>
                </div>
                <DynamicCodeBlock lang="luau" code={MAIN_LOADSTRING} />
            </section>

            <section className="rounded-xl border border-border bg-card p-5 flex flex-col gap-4">
                <div>
                    <h2 className="text-base font-semibold">2. Ready-to-Run Examples</h2>
                    <p className="text-xs text-muted-foreground">
                        Test MacOS WindUI features immediately with a single line.
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    {EXAMPLES.map((ex) => (
                        <div
                            key={ex.id}
                            className="rounded-lg border border-border bg-secondary/40 p-4 flex flex-col gap-2"
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-semibold text-sm">{ex.label}</span>
                                <button
                                    type="button"
                                    onClick={() => copyText(ex.id, ex.code)}
                                    className="inline-flex items-center gap-1 h-7 px-2.5 rounded-md border border-border bg-background hover:bg-secondary text-xs font-medium cursor-pointer"
                                >
                                    {copied === ex.id ? (
                                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                                    ) : (
                                        <Copy className="h-3 w-3 text-muted-foreground" />
                                    )}
                                    {copied === ex.id ? "Copied" : "Copy"}
                                </button>
                            </div>
                            <p className="text-xs text-muted-foreground">{ex.description}</p>
                            <DynamicCodeBlock lang="luau" code={ex.code} />
                        </div>
                    ))}
                </div>
            </section>

            <section className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                    <div>
                        <h2 className="text-base font-semibold">3. Starter Script Template</h2>
                        <p className="text-xs text-muted-foreground">
                            NewForm Dock, Liquid Glass Toggle, Custom Cursor, Keybind HUD, and Settings Tab
                        </p>
                    </div>
                    <Link
                        href="/docs/windui"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline"
                    >
                        <BookOpen className="h-3.5 w-3.5" />
                        Browse full docs
                        <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                </div>
                <DynamicCodeBlock lang="luau" code={example} />
            </section>
        </main>
    );
}
