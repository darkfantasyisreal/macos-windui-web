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
    Sparkles,
    Terminal,
    X,
} from "lucide-react";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { Marquee } from "@/components/Marquee";
import Logo from "@/components/Logo";
import BrandName from "../data/BrandName";
import aboutRow1 from "../data/about.treehub";
import aboutRow2 from "../data/about.treehub.2";
import features from "../data/features";
import { SHOWCASES, type ShowcaseItem } from "../data/showcases";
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
    const featureList = features();

    const handleCopy = async (id: string, text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            setTimeout(() => {
                setCopiedId((cur) => (cur === id ? null : cur));
            }, 1800);
        } catch {
            // Fallback copy if clipboard API is unavailable
            const ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            setCopiedId(id);
            setTimeout(() => {
                setCopiedId((cur) => (cur === id ? null : cur));
            }, 1800);
        }
    };

    return (
        <main className="relative flex flex-1 flex-col items-center w-full overflow-x-clip bg-background text-foreground">
            {/* Subtle ambient macOS Tahoe backdrop glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[720px] -z-0 overflow-hidden"
            >
                <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[920px] h-[520px] rounded-full bg-brand/15 dark:bg-brand/18 blur-[120px]" />
                <div className="absolute top-20 right-[12%] w-[420px] h-[420px] rounded-full bg-brand-2/12 dark:bg-brand-2/15 blur-[120px]" />
            </div>

            {/* 1. HERO SECTION */}
            <section className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-14 flex flex-col items-center text-center">
                <Link
                    href="/docs/windui/newform-navbar"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mac-glass text-xs sm:text-[13px] font-medium text-foreground/85 hover:text-foreground transition-all active:scale-[0.98] mb-7"
                >
                    <Sparkles className="h-3.5 w-3.5 text-brand" />
                    <span>Tahoe 26 Liquid Glass · 4-Direction Navigate Bar · Compact 204px Keybind HUD</span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                </Link>

                <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-tight leading-[1.06] max-w-4xl text-balance">
                    Native macOS UI,{" "}
                    <span className="bg-gradient-to-r from-[#0A84FF] via-[#64D2FF] to-[#BF5AF2] bg-clip-text text-transparent">
                        engineered for Roblox.
                    </span>
                </h1>

                <p className="mt-5 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed text-balance">
                    Zero-slop Apple macOS Tahoe 26 &amp; Sequoia library in Luau — featuring
                    ray-traced Liquid Glass toggles, a zero-lag 4-direction satin Navigate Bar,
                    draggable curved EdgeHandles, Spotlight ⌘K search, and Multi-Hub Virtual Workspaces.
                </p>

                {/* Primary CTAs */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        href="/getting-started"
                        className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-brand text-white font-semibold text-sm sm:text-[15px] hover:brightness-110 transition-all active:scale-[0.97] shadow-lg shadow-brand/25"
                    >
                        <Terminal className="h-4 w-4" />
                        Get Started
                    </Link>
                    <Link
                        href="/docs/windui"
                        className="inline-flex items-center gap-2 h-11 px-6 rounded-full mac-glass font-semibold text-sm sm:text-[15px] text-foreground hover:bg-black/6 dark:hover:bg-white/12 transition-all active:scale-[0.97]"
                    >
                        <BookOpen className="h-4 w-4 opacity-75" />
                        Documentation
                    </Link>
                    <Link
                        href="/playground/windui"
                        className="inline-flex items-center gap-2 h-11 px-5 rounded-full mac-glass font-medium text-sm sm:text-[15px] text-foreground/85 hover:text-foreground hover:bg-black/6 dark:hover:bg-white/12 transition-all active:scale-[0.97]"
                    >
                        <Play className="h-3.5 w-3.5 opacity-75" />
                        Playground
                    </Link>
                    <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full mac-glass font-medium text-sm sm:text-[15px] text-foreground/85 hover:text-foreground hover:bg-black/6 dark:hover:bg-white/12 transition-all active:scale-[0.97]"
                    >
                        GitHub
                        <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                    </a>
                </div>

                {/* Quick 1-click Copy Loadstring Pill */}
                <div className="mt-7 w-full max-w-2xl rounded-2xl mac-glass p-2 pl-4 flex items-center justify-between gap-3 text-left">
                    <code className="text-xs sm:text-[13px] font-mono text-foreground/85 truncate select-all">
                        {MAIN_LOADSTRING}
                    </code>
                    <button
                        type="button"
                        onClick={() => handleCopy("hero-loadstring", MAIN_LOADSTRING)}
                        className="shrink-0 inline-flex items-center gap-1.5 h-8 px-3 rounded-xl bg-black/8 dark:bg-white/10 hover:bg-black/14 dark:hover:bg-white/16 text-xs font-semibold text-foreground transition-all active:scale-[0.96] cursor-pointer"
                    >
                        {copiedId === "hero-loadstring" ? (
                            <>
                                <Check className="h-3.5 w-3.5 text-emerald-500" />
                                Copied
                            </>
                        ) : (
                            <>
                                <Copy className="h-3.5 w-3.5 opacity-75" />
                                Copy
                            </>
                        )}
                    </button>
                </div>

                {/* Hero LCP Banner */}
                <div className="mt-12 w-full rounded-[26px] p-2 mac-glass shadow-2xl">
                    <img
                        src={assetUrl("/windui/main-banner.png")}
                        alt="MacOS WindUI NewForm Sequoia & Tahoe 26 Liquid Glass Hero Showcase"
                        fetchPriority="high"
                        width={1920}
                        height={1080}
                        className="w-full h-auto rounded-[20px] block"
                    />
                </div>

                {/* Performance Telemetry Strip */}
                <div className="mt-6 w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {[
                        { label: "Cold Startup", value: "0.25s", accent: "text-emerald-500" },
                        { label: "Idle CPU", value: "0.0%", accent: "text-sky-400" },
                        { label: "NavBar & HUD FBOs", value: "0 CanvasGroups", accent: "text-violet-400" },
                        { label: "Bundled Icons", value: "18,200+", accent: "text-brand" },
                        { label: "Built-in Themes", value: "18 Themes", accent: "text-rose-400" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-2xl mac-glass px-4 py-3.5 text-left flex flex-col gap-0.5"
                        >
                            <span className="text-[11.5px] font-medium text-muted-foreground">
                                {stat.label}
                            </span>
                            <span
                                className={`text-lg sm:text-xl font-bold tracking-tight ${stat.accent}`}
                            >
                                {stat.value}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* 2. INTERACTIVE FEATURE SHOWCASE SPOTLIGHT */}
            <section
                id="showcase"
                className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24"
            >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-2">
                            Visual Feature Showcase
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                            Crafted pixel by pixel for macOS lovers.
                        </h2>
                    </div>
                    <p className="text-sm sm:text-[15px] text-muted-foreground max-w-md">
                        Switch tabs below or scroll the gallery to inspect every real MacOS WindUI
                        subsystem in full Retina detail.
                    </p>
                </div>

                {/* Swipeable macOS Segmented Tab Pills */}
                <div
                    role="tablist"
                    aria-label="MacOS WindUI Feature Showcases"
                    className="mac-snap-row gap-2 pb-3 mb-6"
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
                                className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-[13.5px] font-semibold transition-all active:scale-[0.97] cursor-pointer border ${
                                    isActive
                                        ? "bg-brand text-white border-brand shadow-md shadow-brand/25"
                                        : "mac-glass text-foreground/75 hover:text-foreground border-transparent"
                                }`}
                            >
                                {item.title.split("&")[0].trim()}
                            </button>
                        );
                    })}
                </div>

                {/* Active Spotlight Card */}
                <div className="rounded-[28px] mac-glass p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-7 relative group">
                        <img
                            src={assetUrl(activeShowcase.image)}
                            alt={activeShowcase.alt}
                            loading="lazy"
                            decoding="async"
                            width={1600}
                            height={960}
                            className="w-full h-auto rounded-2xl border border-black/10 dark:border-white/10 shadow-xl"
                        />
                        <button
                            type="button"
                            onClick={() => setLightboxItem(activeShowcase)}
                            aria-label={`Inspect ${activeShowcase.title} full screen`}
                            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 hover:bg-black/85 text-white text-xs font-medium backdrop-blur-md border border-white/15 transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                        >
                            <Maximize2 className="h-3.5 w-3.5" />
                            Zoom
                        </button>
                    </div>

                    <div className="lg:col-span-5 flex flex-col gap-4">
                        <div>
                            <span className="inline-block text-[11.5px] font-semibold uppercase tracking-wider text-brand mb-1.5">
                                {activeShowcase.eyebrow}
                            </span>
                            <h3 className="text-2xl font-bold tracking-tight leading-snug">
                                {activeShowcase.title}
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                                {activeShowcase.subtitle}
                            </p>
                        </div>

                        <ul className="space-y-2 text-[13.5px] text-foreground/90">
                            {activeShowcase.highlights.map((pt) => (
                                <li key={pt} className="flex items-start gap-2.5">
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="text-xs [&_pre]:max-h-48">
                            <DynamicCodeBlock lang="luau" code={activeShowcase.snippet} />
                        </div>

                        <div className="flex items-center gap-3 pt-1">
                            <Link
                                href={activeShowcase.docsHref}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                            >
                                Read full API docs
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* All 6 Visual Showcases Bento Grid */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {SHOWCASES.map((item) => {
                        const isSelected = item.id === activeShowcase.id;
                        return (
                            <article
                                key={item.id}
                                className={`group rounded-3xl mac-glass overflow-hidden flex flex-col transition-all duration-200 ${
                                    isSelected
                                        ? "ring-2 ring-brand"
                                        : "hover:-translate-y-0.5"
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setLightboxItem(item)}
                                    className="relative overflow-hidden text-left cursor-pointer"
                                    aria-label={`Open full preview of ${item.title}`}
                                >
                                    <img
                                        src={assetUrl(item.image)}
                                        alt={item.alt}
                                        loading="lazy"
                                        decoding="async"
                                        width={1600}
                                        height={960}
                                        className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                    />
                                </button>
                                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                                    <div>
                                        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                                            {item.eyebrow}
                                        </p>
                                        <h3 className="mt-1 text-base font-bold tracking-tight">
                                            {item.title}
                                        </h3>
                                        <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                                            {item.subtitle}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between pt-2 border-t border-black/6 dark:border-white/8">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setActiveShowcaseId(item.id);
                                                document
                                                    .getElementById("showcase")
                                                    ?.scrollIntoView({ behavior: "smooth" });
                                            }}
                                            className="text-xs font-semibold text-foreground/80 hover:text-brand transition-colors cursor-pointer"
                                        >
                                            View snippet
                                        </button>
                                        <Link
                                            href={item.docsHref}
                                            className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                                        >
                                            Docs
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* 3. CORE CAPABILITIES GRID */}
            <section className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
                <div className="text-center max-w-2xl mx-auto mb-10">
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-2">
                        Built for Performance &amp; Craft
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                        Everything modern Roblox hubs need.
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {featureList.map((feat) => {
                        const Icon = feat.Icon;
                        return (
                            <div
                                key={feat.Title}
                                className="rounded-3xl mac-glass p-5 flex flex-col gap-3"
                            >
                                <div className="h-10 w-10 rounded-2xl bg-brand/12 border border-brand/20 text-brand flex items-center justify-center">
                                    <Icon className="h-5 w-5" />
                                </div>
                                <h3 className="text-[16px] font-semibold tracking-tight">
                                    {feat.Title}
                                </h3>
                                <p className="text-[13px] text-muted-foreground leading-relaxed">
                                    {feat.Description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* 4. LIVE LOADSTRING EXAMPLES SECTION */}
            <section
                id="examples"
                className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20"
            >
                <div className="rounded-[28px] mac-glass p-5 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-1.5">
                                Instant Test Scripts
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                Try MacOS WindUI in one line.
                            </h2>
                        </div>
                        <button
                            type="button"
                            onClick={() => handleCopy(activeExample.id, activeExample.code)}
                            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-brand text-white text-sm font-semibold hover:brightness-110 transition-all active:scale-[0.97] cursor-pointer"
                        >
                            {copiedId === activeExample.id ? (
                                <>
                                    <Check className="h-4 w-4" />
                                    Copied Loadstring
                                </>
                            ) : (
                                <>
                                    <Copy className="h-4 w-4" />
                                    Copy Example
                                </>
                            )}
                        </button>
                    </div>

                    <div className="mac-snap-row gap-2 pb-3 mb-4">
                        {EXAMPLES.map((ex) => {
                            const selected = ex.id === activeExample.id;
                            return (
                                <button
                                    key={ex.id}
                                    type="button"
                                    onClick={() => setActiveExampleId(ex.id)}
                                    className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                                        selected
                                            ? "bg-foreground text-background border-foreground"
                                            : "bg-black/5 dark:bg-white/6 text-foreground/75 hover:text-foreground border-black/8 dark:border-white/10"
                                    }`}
                                >
                                    <span>{ex.label}</span>
                                    <span className="text-[10.5px] opacity-75 px-1.5 py-0.5 rounded-full bg-black/10 dark:bg-white/12">
                                        {ex.badge}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <p className="text-sm text-muted-foreground mb-4">
                        {activeExample.description}
                    </p>

                    <DynamicCodeBlock lang="luau" code={activeExample.code} />
                </div>
            </section>

            {/* 5. CAPABILITY MARQUEE */}
            <section className="relative z-10 w-full py-10 overflow-hidden">
                <div className="space-y-2.5 w-full">
                    <Marquee speed={45} gap={2}>
                        <div className="flex flex-row items-center gap-2.5">
                            {aboutRow1().map((info, index) => (
                                <span
                                    key={index}
                                    className="text-sm sm:text-[15px] font-medium text-foreground/80 tracking-tight mac-glass px-4 py-2 rounded-full"
                                >
                                    {info.title}
                                </span>
                            ))}
                        </div>
                    </Marquee>
                    <Marquee speed={45} gap={2} reverse={true}>
                        <div className="flex flex-row items-center gap-2.5">
                            {aboutRow2().map((info, index) => (
                                <span
                                    key={index}
                                    className="text-sm sm:text-[15px] font-medium text-foreground/80 tracking-tight mac-glass px-4 py-2 rounded-full"
                                >
                                    {info.title}
                                </span>
                            ))}
                        </div>
                    </Marquee>
                </div>
            </section>

            {/* 6. FOOTER */}
            <footer className="relative z-10 mt-14 w-full border-t border-black/8 dark:border-white/8 bg-black/[0.02] dark:bg-white/[0.02]">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row justify-between gap-10">
                    <div className="flex flex-col gap-3 max-w-sm">
                        <div className="flex items-center gap-2.5">
                            <Logo className="h-6 w-6" />
                            <span className="font-bold text-lg tracking-tight">
                                {BrandName}
                            </span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Open-source macOS Tahoe 26 &amp; Sequoia UI library for Roblox Luau.
                            Built upon WindUI with zero-slop Liquid Glass optics and desktop-grade performance.
                        </p>
                        <p className="text-xs text-muted-foreground/75">
                            © {new Date().getFullYear()} darkfantasyisreal · MacOS WindUI
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
                        <div className="flex flex-col gap-2">
                            <p className="font-semibold text-foreground mb-1">Explore</p>
                            <Link href="/#showcase" className="text-muted-foreground hover:text-foreground transition-colors">
                                Feature Showcase
                            </Link>
                            <Link href="/getting-started" className="text-muted-foreground hover:text-foreground transition-colors">
                                Getting Started
                            </Link>
                            <Link href="/playground/windui" className="text-muted-foreground hover:text-foreground transition-colors">
                                Web Playground
                            </Link>
                            <Link href="/about/windui" className="text-muted-foreground hover:text-foreground transition-colors">
                                About
                            </Link>
                        </div>

                        <div className="flex flex-col gap-2">
                            <p className="font-semibold text-foreground mb-1">Documentation</p>
                            <Link href="/docs/windui" className="text-muted-foreground hover:text-foreground transition-colors">
                                Overview
                            </Link>
                            <Link href="/docs/windui/newform-navbar" className="text-muted-foreground hover:text-foreground transition-colors">
                                4-Dir Navigate Bar
                            </Link>
                            <Link href="/docs/windui/super-settings" className="text-muted-foreground hover:text-foreground transition-colors">
                                Super Settings &amp; Cursor
                            </Link>
                            <Link href="/docs/windui/spotlight-workspaces" className="text-muted-foreground hover:text-foreground transition-colors">
                                Spotlight &amp; Workspaces
                            </Link>
                        </div>

                        <div className="flex flex-col gap-2">
                            <p className="font-semibold text-foreground mb-1">Source</p>
                            <a
                                href={GITHUB_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground transition-colors"
                            >
                                GitHub Library
                            </a>
                            <a
                                href="https://github.com/darkfantasyisreal/macos-windui-web"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Website Repo
                            </a>
                            <Link href="/docs/windui/themes" className="text-muted-foreground hover:text-foreground transition-colors">
                                18 Built-in Themes
                            </Link>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Full-Resolution Showcase Lightbox */}
            {lightboxItem && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={lightboxItem.title}
                    onClick={() => setLightboxItem(null)}
                    className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-xl p-4 sm:p-8 flex items-center justify-center"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-5xl rounded-3xl mac-glass p-3 sm:p-4 flex flex-col gap-3"
                    >
                        <div className="flex items-center justify-between gap-3 px-2">
                            <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                                    {lightboxItem.eyebrow}
                                </p>
                                <h3 className="text-base sm:text-lg font-bold text-foreground">
                                    {lightboxItem.title}
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setLightboxItem(null)}
                                aria-label="Close preview"
                                className="h-9 w-9 rounded-full bg-black/10 dark:bg-white/12 hover:bg-black/20 dark:hover:bg-white/20 flex items-center justify-center text-foreground cursor-pointer"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <img
                            src={assetUrl(lightboxItem.image)}
                            alt={lightboxItem.alt}
                            className="w-full h-auto max-h-[78vh] object-contain rounded-2xl border border-white/10"
                        />
                    </div>
                </div>
            )}
        </main>
    );
}
