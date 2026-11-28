"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, Menu, Moon, Sun, X } from "lucide-react";
import Logo from "@/components/Logo";
import BrandName from "@/app/data/BrandName";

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
    const [isDark, setIsDark] = useState(true);
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const getSaved = () => localStorage.getItem("theme");
        const prefersDark = () =>
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches;

        // Default cleanly to dark macOS theme if user has no explicit preference
        const saved = getSaved();
        const shouldBeDark = saved ? saved === "dark" : prefersDark() || true;
        document.documentElement.classList.toggle("dark", shouldBeDark);
        setIsDark(shouldBeDark);

        const handleScroll = () => setIsScrolled(window.scrollY > 16);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (
        pathname === "/playground" ||
        pathname.startsWith("/playground/")
    ) {
        return null;
    }

    const toggleTheme = () => {
        const next = !isDark;
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
        setIsDark(next);
    };

    const primaryLinks = links.filter((l) => l.url !== "/getting-started");

    return (
        <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
            <nav
                aria-label="Primary"
                className={`pointer-events-auto mx-auto max-w-6xl h-13 px-2.5 sm:px-3 rounded-full mac-glass flex items-center justify-between transition-all duration-300 ${
                    isScrolled ? "shadow-xl" : "shadow-md"
                }`}
            >
                <Link
                    href="/"
                    className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full hover:bg-black/5 dark:hover:bg-white/8 transition-colors active:scale-[0.98]"
                >
                    <Logo className="h-6 w-6 shrink-0" />
                    <span className="font-semibold text-[15px] tracking-tight text-foreground whitespace-nowrap">
                        {BrandName}
                    </span>
                    <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-brand/12 text-brand border border-brand/20">
                        v1.6.66
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-1">
                    {primaryLinks.map((link) => {
                        const isExternal =
                            link.external || link.url.startsWith("http");
                        const active =
                            !isExternal &&
                            (pathname === link.url ||
                                (link.url !== "/" &&
                                    !link.url.includes("#") &&
                                    pathname.startsWith(link.url)));
                        return isExternal ? (
                            <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13.5px] font-medium text-foreground/75 hover:text-foreground hover:bg-black/6 dark:hover:bg-white/10 transition-all active:scale-[0.97]"
                            >
                                {link.text}
                                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                            </a>
                        ) : (
                            <Link
                                key={link.url}
                                href={link.url}
                                className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-medium transition-all active:scale-[0.97] ${
                                    active
                                        ? "bg-black/8 dark:bg-white/14 text-foreground"
                                        : "text-foreground/75 hover:text-foreground hover:bg-black/6 dark:hover:bg-white/10"
                                }`}
                            >
                                {link.text}
                            </Link>
                        );
                    })}
                </div>

                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        className="h-9 w-9 rounded-full flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-black/6 dark:hover:bg-white/10 transition-all active:scale-[0.94] cursor-pointer"
                    >
                        {isDark ? (
                            <Sun className="h-4 w-4" />
                        ) : (
                            <Moon className="h-4 w-4" />
                        )}
                    </button>

                    <Link
                        href="/getting-started"
                        className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-full text-[13.5px] font-semibold bg-brand text-white hover:brightness-110 transition-all active:scale-[0.97] shadow-sm shadow-brand/30"
                    >
                        Get Script
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((v) => !v)}
                        aria-label="Toggle Menu"
                        aria-expanded={mobileOpen}
                        className="md:hidden h-9 w-9 rounded-full flex items-center justify-center text-foreground/75 hover:text-foreground hover:bg-black/6 dark:hover:bg-white/10 transition-all cursor-pointer"
                    >
                        {mobileOpen ? (
                            <X className="h-4 w-4" />
                        ) : (
                            <Menu className="h-4 w-4" />
                        )}
                    </button>
                </div>
            </nav>

            {mobileOpen && (
                <div className="pointer-events-auto md:hidden mx-auto max-w-6xl mt-2 p-2 rounded-3xl mac-glass flex flex-col gap-1">
                    {primaryLinks.map((link) => {
                        const isExternal =
                            link.external || link.url.startsWith("http");
                        return isExternal ? (
                            <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-medium text-foreground/85 hover:bg-black/6 dark:hover:bg-white/10"
                            >
                                <span>{link.text}</span>
                                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                            </a>
                        ) : (
                            <Link
                                key={link.url}
                                href={link.url}
                                onClick={() => setMobileOpen(false)}
                                className="px-4 py-2.5 rounded-2xl text-sm font-medium text-foreground/85 hover:bg-black/6 dark:hover:bg-white/10"
                            >
                                {link.text}
                            </Link>
                        );
                    })}
                    <Link
                        href="/getting-started"
                        onClick={() => setMobileOpen(false)}
                        className="mt-1 px-4 py-2.5 rounded-2xl text-sm font-semibold text-center bg-brand text-white"
                    >
                        Get Script
                    </Link>
                </div>
            )}
        </header>
    );
}
