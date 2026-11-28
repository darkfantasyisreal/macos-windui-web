"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    BookOpen,
    Check,
    Copy,
    ExternalLink,
    Maximize2,
    Play,
    Terminal,
    X,
} from "lucide-react";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import Logo from "@/components/Logo";
import BrandName from "../data/BrandName";
import { SHOWCASES, type ShowcaseItem } from "../data/showcases";
import { HOME_DOC_GROUPS } from "../data/docsIndex";
import { EXAMPLES, MAIN_LOADSTRING } from "@/lib/loadstring";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const GITHUB_URL = "https://github.com/darkfantasyisreal/Macos-Windui";

function assetUrl(path: string) {
    if (!BASE_PATH) return path;
    return path.startsWith(`${BASE_PATH}/`) ? path : `${BASE_PATH}${path}`;
}

export default function HomePage() {
    const [activeShowcaseId, setActiveShowcaseId] = useState(SHOWCASES[0].id);
    const [activeExampleId, setActiveExampleId] = useState(EXAMPLES[0].id);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [lightboxItem, setLightboxItem] = useState<ShowcaseItem | null>(null);

    const activeShowcase =
        SHOWCASES.find((s) => s.id === activeShowcaseId) || SHOWCASES[0];
    const activeExample =
        EXAMPLES.find((e) => e.id === activeExampleId) || EXAMPLES[0];

    const handleCopy = async (id: string, text: string) => {
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
        }
        setCopiedId(id);
        setTimeout(() => {
            setCopiedId((cur) => (cur === id ? null : cur));
        }, 1800);
    };

    return (
        <main className="flex flex-1 flex-col w-full bg-background text-foreground">
            {/* 1. CLEAN TRADITIONAL HERO */}
            <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-14">
                <div className="max-w-3xl">
                    <p className="text-xs font-mono text-muted-foreground mb-3">
                        v1.6.66 · Roblox Luau UI Library
                    </p>
                    <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-foreground leading-[1.12]">
                        Native macOS interface for Roblox scripts.
                    </h1>
                    <p className="mt-4 text-base sm:text-[17px] text-muted-foreground leading-relaxed max-w-2xl">
                        MacOS WindUI brings clean Sequoia &amp; Tahoe 26 design to Roblox Luau —
                        with Liquid Glass switches, a 4-direction Navigate Bar, draggable curved
                        EdgeHandles, Spotlight search, Multi-Hub Workspaces, and a compact 204px
                        Keybind HUD.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                        <Link
                            href="/docs/windui"
                            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-foreground text-background text-sm font-semibold hover:opacity-90 transition-opacity"
                        >
                            <BookOpen className="h-4 w-4" />
                            Read Documentation
                        </Link>
                        <Link
                            href="/getting-started"
                            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-border bg-card hover:bg-secondary text-sm font-medium text-foreground transition-colors"
                        >
                            <Terminal className="h-4 w-4 text-muted-foreground" />
                            Quick Start
                        </Link>
                        <Link
                            href="/playground/windui"
                            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-border bg-card hover:bg-secondary text-sm font-medium text-foreground transition-colors"
                        >
                            <Play className="h-3.5 w-3.5 text-muted-foreground" />
                            Playground
                        </Link>
                        <a
                            href={GITHUB_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 h-10 px-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                            GitHub
                            <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                    </div>

                    {/* Clean single-line copyable loadstring */}
                    <div className="mt-6 rounded-lg border border-border bg-secondary/60 px-3.5 py-2 flex items-center justify-between gap-3">
                        <code className="text-xs sm:text-[13px] font-mono text-foreground/90 truncate select-all">
                            {MAIN_LOADSTRING}
                        </code>
                        <button
                            type="button"
                            onClick={() => handleCopy("hero-loadstring", MAIN_LOADSTRING)}
                            className="shrink-0 inline-flex items-center gap-1.5 h-7.5 px-2.5 rounded-md border border-border bg-background hover:bg-secondary text-xs font-medium text-foreground transition-colors cursor-pointer"
                        >
                            {copiedId === "hero-loadstring" ? (
                                <>
                                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                                    Copied
                                </>
                            ) : (
                                <>
                                    <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                                    Copy
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Cleanly framed Hero Screenshot (LCP image) */}
                <div className="mt-10 rounded-xl border border-border bg-card p-1.5 shadow-sm">
                    <img
                        src={assetUrl("/windui/main-banner.png")}
                        alt="MacOS WindUI NewForm Sequoia & Tahoe 26 Preview"
                        fetchPriority="high"
                        width={1920}
                        height={1080}
                        className="w-full h-auto rounded-lg block"
                    />
                </div>

                {/* Modest factual specifications bar */}
                <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-border text-sm">
                    <div>
                        <dt className="text-xs text-muted-foreground">Startup &amp; Idle</dt>
                        <dd className="mt-0.5 font-semibold text-foreground">
                            ~0.25s load · 0.0% idle CPU
                        </dd>
                    </div>
                    <div>
                        <dt className="text-xs text-muted-foreground">Rendering</dt>
                        <dd className="mt-0.5 font-semibold text-foreground">
                            0 CanvasGroups on NavBar &amp; HUD
                        </dd>
                    </div>
                    <div>
                        <dt className="text-xs text-muted-foreground">Icons &amp; Themes</dt>
                        <dd className="mt-0.5 font-semibold text-foreground">
                            18,200+ Icons · 18 Built-in Themes
                        </dd>
                    </div>
                    <div>
                        <dt className="text-xs text-muted-foreground">Compatibility</dt>
                        <dd className="mt-0.5 font-semibold text-foreground">
                            PC &amp; Mobile Executors (Luau)
                        </dd>
                    </div>
                </dl>
            </section>

            {/* 2. QUICK DOCUMENTATION DIRECTORY (EASY ACCESS RIGHT ON HOME) */}
            <section
                id="docs-directory"
                className="w-full border-t border-border bg-secondary/35"
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                                Documentation
                            </h2>
                            <p className="mt-1.5 text-sm text-muted-foreground">
                                Browse guides by category below, or press{" "}
                                <kbd className="px-1.5 py-0.5 text-[11px] font-mono rounded border border-border bg-background text-foreground">
                                    ⌘K
                                </kbd>{" "}
                                anytime to search all 33 pages.
                            </p>
                        </div>
                        <Link
                            href="/docs/windui"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline shrink-0"
                        >
                            View all documentation
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {HOME_DOC_GROUPS.map((group) => (
                            <div
                                key={group.title}
                                className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3"
                            >
                                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    {group.title}
                                </h3>
                                <ul className="flex flex-col divide-y divide-border">
                                    {group.items.map((item) => (
                                        <li key={item.href} className="py-2.5 first:pt-0 last:pb-0">
                                            <Link
                                                href={item.href}
                                                className="group block"
                                            >
                                                <span className="text-sm font-medium text-foreground group-hover:text-brand transition-colors flex items-center justify-between gap-2">
                                                    <span>{item.title}</span>
                                                    <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 text-brand transition-opacity shrink-0" />
                                                </span>
                                                <span className="block text-xs text-muted-foreground mt-0.5 leading-snug">
                                                    {item.desc}
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. CLEAN FEATURE SHOWCASE */}
            <section id="showcase" className="w-full border-t border-border bg-background">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
                    <div className="max-w-2xl mb-6">
                        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                            Feature Showcase
                        </h2>
                        <p className="mt-1.5 text-sm text-muted-foreground">
                            Inspect each subsystem visually with its matching Luau snippet and
                            documentation link.
                        </p>
                    </div>

                    {/* Classic underline tabs */}
                    <div
                        role="tablist"
                        aria-label="MacOS WindUI Features"
                        className="flex overflow-x-auto border-b border-border gap-1 mb-6"
                    >
                        {SHOWCASES.map((item) => {
                            const isActive = item.id === activeShowcase.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveShowcaseId(item.id)}
                                    className={`shrink-0 px-3.5 py-2.5 text-sm transition-colors cursor-pointer border-b-2 -mb-px ${
                                        isActive
                                            ? "border-foreground font-semibold text-foreground"
                                            : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                                    }`}
                                >
                                    {item.title.split("&")[0].trim()}
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Showcase Stage */}
                    <div className="rounded-xl border border-border bg-card p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-7 relative group">
                            <img
                                src={assetUrl(activeShowcase.image)}
                                alt={activeShowcase.alt}
                                loading="lazy"
                                decoding="async"
                                width={1600}
                                height={960}
                                className="w-full h-auto rounded-lg border border-border block"
                            />
                            <button
                                type="button"
                                onClick={() => setLightboxItem(activeShowcase)}
                                aria-label={`Inspect ${activeShowcase.title} full size`}
                                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-black/75 hover:bg-black/90 text-white text-xs font-medium transition-opacity opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                            >
                                <Maximize2 className="h-3.5 w-3.5" />
                                Full size
                            </button>
                        </div>

                        <div className="lg:col-span-5 flex flex-col gap-4">
                            <div>
                                <p className="text-xs font-medium text-muted-foreground mb-1">
                                    {activeShowcase.eyebrow}
                                </p>
                                <h3 className="text-xl font-semibold tracking-tight">
                                    {activeShowcase.title}
                                </h3>
                                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                    {activeShowcase.subtitle}
                                </p>
                            </div>

                            <ul className="space-y-1.5 text-sm text-foreground/90">
                                {activeShowcase.highlights.map((pt) => (
                                    <li key={pt} className="flex items-start gap-2">
                                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-muted-foreground shrink-0" />
                                        <span>{pt}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="text-xs [&_pre]:max-h-48">
                                <DynamicCodeBlock lang="luau" code={activeShowcase.snippet} />
                            </div>

                            <div className="pt-1">
                                <Link
                                    href={activeShowcase.docsHref}
                                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
                                >
                                    Open documentation
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Compact visual thumbnail strip for all 6 showcases */}
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                        {SHOWCASES.map((item) => {
                            const selected = item.id === activeShowcase.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setActiveShowcaseId(item.id)}
                                    className={`text-left rounded-lg border p-1.5 transition-colors cursor-pointer bg-card ${
                                        selected
                                            ? "border-brand ring-1 ring-brand"
                                            : "border-border hover:border-foreground/30"
                                    }`}
                                >
                                    <img
                                        src={assetUrl(item.image)}
                                        alt={item.title}
                                        loading="lazy"
                                        decoding="async"
                                        width={320}
                                        height={192}
                                        className="w-full aspect-[16/10] object-cover rounded"
                                    />
                                    <p className="mt-1.5 px-0.5 text-xs font-medium text-foreground truncate">
                                        {item.title.split("&")[0].trim()}
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 4. READY-TO-RUN EXAMPLES */}
            <section
                id="examples"
                className="w-full border-t border-border bg-secondary/35"
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
                    <div className="max-w-4xl">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                                    Ready-to-Run Examples
                                </h2>
                                <p className="mt-1.5 text-sm text-muted-foreground">
                                    Copy any live demo script below to preview MacOS WindUI directly
                                    in your executor.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => handleCopy(activeExample.id, activeExample.code)}
                                className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg bg-foreground text-background text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
                            >
                                {copiedId === activeExample.id ? (
                                    <>
                                        <Check className="h-3.5 w-3.5" />
                                        Copied
                                    </>
                                ) : (
                                    <>
                                        <Copy className="h-3.5 w-3.5" />
                                        Copy Script
                                    </>
                                )}
                            </button>
                        </div>

                        <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {EXAMPLES.map((ex) => {
                                    const selected = ex.id === activeExample.id;
                                    return (
                                        <button
                                            key={ex.id}
                                            type="button"
                                            onClick={() => setActiveExampleId(ex.id)}
                                            className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                                                selected
                                                    ? "bg-secondary text-foreground border-foreground/25 font-semibold"
                                                    : "bg-transparent text-muted-foreground border-border hover:text-foreground hover:bg-secondary/50"
                                            }`}
                                        >
                                            {ex.label}
                                        </button>
                                    );
                                })}
                            </div>

                            <p className="text-sm text-muted-foreground mb-3">
                                {activeExample.description}
                            </p>

                            <DynamicCodeBlock lang="luau" code={activeExample.code} />
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. TRADITIONAL SIMPLE FOOTER */}
            <footer className="w-full border-t border-border bg-background">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row justify-between gap-8">
                    <div className="max-w-sm flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <Logo className="h-5 w-5" />
                            <span className="font-semibold text-base tracking-tight">
                                {BrandName}
                            </span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Open-source macOS-inspired UI library for Roblox Luau. Built for
                            clarity, responsiveness, and clean code.
                        </p>
                        <p className="text-xs text-muted-foreground/80 mt-1">
                            © {new Date().getFullYear()} darkfantasyisreal
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs sm:text-sm">
                        <div className="flex flex-col gap-2">
                            <p className="font-semibold text-foreground">Documentation</p>
                            <Link href="/docs/windui" className="text-muted-foreground hover:text-foreground">
                                Overview
                            </Link>
                            <Link href="/docs/windui/loadstring" className="text-muted-foreground hover:text-foreground">
                                Loadstring
                            </Link>
                            <Link href="/docs/windui/newform-navbar" className="text-muted-foreground hover:text-foreground">
                                Navigate Bar
                            </Link>
                            <Link href="/docs/windui/super-settings" className="text-muted-foreground hover:text-foreground">
                                Settings &amp; Cursor
                            </Link>
                        </div>

                        <div className="flex flex-col gap-2">
                            <p className="font-semibold text-foreground">Pages</p>
                            <Link href="/getting-started" className="text-muted-foreground hover:text-foreground">
                                Quick Start
                            </Link>
                            <Link href="/playground/windui" className="text-muted-foreground hover:text-foreground">
                                Playground
                            </Link>
                            <Link href="/docs/windui/themes" className="text-muted-foreground hover:text-foreground">
                                Themes
                            </Link>
                            <Link href="/about/windui" className="text-muted-foreground hover:text-foreground">
                                About
                            </Link>
                        </div>

                        <div className="flex flex-col gap-2">
                            <p className="font-semibold text-foreground">GitHub</p>
                            <a
                                href={GITHUB_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground"
                            >
                                Library Repo
                            </a>
                            <a
                                href="https://github.com/darkfantasyisreal/macos-windui-web"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground"
                            >
                                Website Repo
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Clean Lightbox Dialog */}
            {lightboxItem && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightboxItem.title}
                    onClick={() => setLightboxItem(null)}
                    className="fixed inset-0 z-[110] bg-black/75 p-4 sm:p-8 flex items-center justify-center"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-5xl rounded-xl border border-border bg-card p-3 sm:p-4 shadow-2xl flex flex-col gap-3"
                    >
                        <div className="flex items-center justify-between gap-3 px-1">
                            <div>
                                <h3 className="text-sm sm:text-base font-semibold text-foreground">
                                    {lightboxItem.title}
                                </h3>
                                <p className="text-xs text-muted-foreground">
                                    {lightboxItem.eyebrow}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setLightboxItem(null)}
                                aria-label="Close full-size preview"
                                className="h-8 w-8 rounded-md border border-border bg-secondary hover:bg-accent flex items-center justify-center text-foreground cursor-pointer"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <img
                            src={assetUrl(lightboxItem.image)}
                            alt={lightboxItem.alt}
                            className="w-full h-auto max-h-[80vh] object-contain rounded-lg border border-border"
                        />
                    </div>
                </div>
            )}
        </main>
    );
}
