"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu, Moon, Search, Sun, X } from "lucide-react";
import Logo from "@/components/Logo";
import BrandName from "@/app/data/BrandName";
import DocsQuickSearch from "@/components/DocsQuickSearch";
import { DOCS_INDEX } from "@/app/data/docsIndex";

export default function DocsNavbar() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileFilter, setMobileFilter] = useState("");
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("theme");
        const prefersDark =
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches;
        const shouldBeDark = saved ? saved === "dark" : prefersDark;
        document.documentElement.classList.toggle("dark", shouldBeDark);
        setIsDark(shouldBeDark);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    const toggleTheme = () => {
        const next = !isDark;
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
        setIsDark(next);
    };

    const groupedDocs = useMemo(() => {
        const q = mobileFilter.trim().toLowerCase();
        const filtered = q
            ? DOCS_INDEX.filter((d) =>
                  `${d.title} ${d.section} ${d.description} ${d.keywords || ""}`
                      .toLowerCase()
                      .includes(q),
              )
            : DOCS_INDEX;

        const map = new Map<string, typeof DOCS_INDEX>();
        for (const item of filtered) {
            const list = map.get(item.section) || [];
            list.push(item);
            map.set(item.section, list);
        }
        return Array.from(map.entries());
    }, [mobileFilter]);

    const cleanPath = pathname.replace(/\/$/, "");

    return (
        <>
            <header className="fixed top-0 inset-x-0 z-50 h-14 border-b border-border bg-background/95 backdrop-blur-md">
                <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <button
                            type="button"
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-label="Toggle documentation menu"
                            aria-expanded={mobileOpen}
                            className="md:hidden h-8.5 w-8.5 rounded-lg border border-border flex items-center justify-center text-foreground hover:bg-secondary cursor-pointer"
                        >
                            {mobileOpen ? (
                                <X className="h-4 w-4" />
                            ) : (
                                <Menu className="h-4 w-4" />
                            )}
                        </button>

                        <Link
                            href="/"
                            className="flex items-center gap-2 text-foreground hover:opacity-85 transition-opacity shrink-0"
                        >
                            <Logo className="h-6 w-6" />
                            <span className="font-semibold text-[15px] tracking-tight">
                                {BrandName}
                            </span>
                        </Link>

                        <span className="text-muted-foreground/50 select-none">/</span>

                        <Link
                            href="/docs/windui"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors truncate"
                        >
                            Docs
                        </Link>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <DocsQuickSearch />

                        <nav
                            aria-label="Utility links"
                            className="hidden lg:flex items-center gap-1 text-sm"
                        >
                            <Link
                                href="/"
                                className="px-2.5 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                            >
                                Home
                            </Link>
                            <Link
                                href="/getting-started"
                                className="px-2.5 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                            >
                                Examples
                            </Link>
                            <Link
                                href="/playground/windui"
                                className="px-2.5 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                            >
                                Playground
                            </Link>
                            <a
                                href="https://github.com/darkfantasyisreal/Macos-Windui"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                            >
                                GitHub
                                <ExternalLink className="h-3 w-3 opacity-60" />
                            </a>
                        </nav>

                        <button
                            type="button"
                            onClick={toggleTheme}
                            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                            className="h-8.5 w-8.5 rounded-lg border border-border bg-background hover:bg-secondary text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        >
                            {isDark ? (
                                <Sun className="h-4 w-4" />
                            ) : (
                                <Moon className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Docs Navigation Drawer */}
            {mobileOpen && (
                <div className="md:hidden fixed inset-0 top-14 z-40 bg-black/40 backdrop-blur-xs">
                    <aside
                        aria-label="Documentation navigation"
                        className="w-72 max-w-[85vw] h-full bg-background border-r border-border flex flex-col"
                    >
                        <div className="p-3 border-b border-border">
                            <div className="relative">
                                <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                <input
                                    type="search"
                                    value={mobileFilter}
                                    onChange={(e) => setMobileFilter(e.target.value)}
                                    placeholder="Filter pages..."
                                    className="w-full h-8.5 pl-8 pr-3 rounded-lg border border-border bg-secondary/60 text-xs text-foreground placeholder:text-muted-foreground"
                                />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-3 space-y-5">
                            {groupedDocs.map(([section, items]) => (
                                <div key={section}>
                                    <p className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                        {section}
                                    </p>
                                    <div className="flex flex-col gap-0.5">
                                        {items.map((item) => {
                                            const active = cleanPath === item.url;
                                            return (
                                                <Link
                                                    key={item.url}
                                                    href={item.url}
                                                    aria-current={active ? "page" : undefined}
                                                    onClick={() => setMobileOpen(false)}
                                                    className={`px-2.5 py-1.5 rounded-md text-sm transition-colors ${
                                                        active
                                                            ? "bg-secondary font-semibold text-foreground border-l-2 border-brand"
                                                            : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                                                    }`}
                                                >
                                                    {item.title}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </aside>
                </div>
            )}
        </>
    );
}
