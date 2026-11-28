"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu, Moon, Sun, X } from "lucide-react";
import Logo from "@/components/Logo";
import BrandName from "@/app/data/BrandName";
import DocsQuickSearch from "@/components/DocsQuickSearch";

interface NavLinkItem {
    text: string;
    url: string;
    external?: boolean;
}

interface NavbarProps {
    links: NavLinkItem[];
}

export default function Navbar({ links }: NavbarProps) {
    const pathname = usePathname();
    const [isDark, setIsDark] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("theme");
        const prefersDark =
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches;
        const shouldBeDark = saved ? saved === "dark" : prefersDark;
        document.documentElement.classList.toggle("dark", shouldBeDark);
        setIsDark(shouldBeDark);

        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const onChange = (e: MediaQueryListEvent) => {
            if (localStorage.getItem("theme") !== null) return;
            document.documentElement.classList.toggle("dark", e.matches);
            setIsDark(e.matches);
        };
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);

    if (pathname === "/playground" || pathname.startsWith("/playground/")) {
        return null;
    }

    const toggleTheme = () => {
        const next = !isDark;
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
        setIsDark(next);
    };

    const navItems = links.filter((l) => l.url !== "/getting-started");

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md">
            <div className="mx-auto max-w-6xl h-14 px-4 sm:px-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-6 min-w-0">
                    <Link
                        href="/"
                        className="flex items-center gap-2 shrink-0 text-foreground hover:opacity-85 transition-opacity"
                    >
                        <Logo className="h-6 w-6" />
                        <span className="font-semibold text-[15px] tracking-tight whitespace-nowrap">
                            {BrandName}
                        </span>
                        <span className="hidden sm:inline-block text-[11px] font-mono text-muted-foreground px-1.5 py-0.5 rounded bg-secondary border border-border">
                            v1.6.66
                        </span>
                    </Link>

                    <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
                        {navItems.map((link) => {
                            const isExternal =
                                link.external || link.url.startsWith("http");
                            const isCurrent =
                                !isExternal &&
                                !link.url.includes("#") &&
                                (pathname === link.url ||
                                    (link.url !== "/" &&
                                        pathname.startsWith(link.url)));

                            return isExternal ? (
                                <a
                                    key={link.url}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
                                >
                                    {link.text}
                                    <ExternalLink className="h-3 w-3 opacity-60" />
                                </a>
                            ) : (
                                <Link
                                    key={link.url}
                                    href={link.url}
                                    aria-current={isCurrent ? "page" : undefined}
                                    className={`px-2.5 py-1.5 rounded-md text-sm transition-colors ${
                                        isCurrent
                                            ? "font-semibold text-foreground bg-secondary"
                                            : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                                    }`}
                                >
                                    {link.text}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                <div className="flex items-center gap-2">
                    <DocsQuickSearch compact />

                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                        className="h-8.5 w-8.5 rounded-lg border border-border bg-background hover:bg-secondary text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors cursor-pointer"
                    >
                        {isDark ? (
                            <Sun className="h-4 w-4" />
                        ) : (
                            <Moon className="h-4 w-4" />
                        )}
                    </button>

                    <Link
                        href="/docs/windui"
                        className="hidden sm:inline-flex items-center justify-center h-8.5 px-3.5 rounded-lg bg-foreground text-background text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                        Read Docs
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((v) => !v)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileOpen}
                        className="md:hidden h-8.5 w-8.5 rounded-lg border border-border bg-background hover:bg-secondary text-foreground flex items-center justify-center cursor-pointer"
                    >
                        {mobileOpen ? (
                            <X className="h-4 w-4" />
                        ) : (
                            <Menu className="h-4 w-4" />
                        )}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="md:hidden border-t border-border bg-background px-4 py-3 flex flex-col gap-1">
                    {navItems.map((link) => {
                        const isExternal =
                            link.external || link.url.startsWith("http");
                        return isExternal ? (
                            <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-foreground/85 hover:bg-secondary"
                            >
                                <span>{link.text}</span>
                                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                            </a>
                        ) : (
                            <Link
                                key={link.url}
                                href={link.url}
                                onClick={() => setMobileOpen(false)}
                                className="px-3 py-2 rounded-lg text-sm text-foreground/85 hover:bg-secondary"
                            >
                                {link.text}
                            </Link>
                        );
                    })}
                    <Link
                        href="/getting-started"
                        onClick={() => setMobileOpen(false)}
                        className="mt-1 px-3 py-2 rounded-lg text-sm font-semibold text-center bg-foreground text-background"
                    >
                        Getting Started
                    </Link>
                </div>
            )}
        </header>
    );
}
