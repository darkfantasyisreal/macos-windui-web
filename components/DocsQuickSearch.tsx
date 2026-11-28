"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Search, X } from "lucide-react";
import { DOCS_INDEX } from "@/app/data/docsIndex";

interface DocsQuickSearchProps {
    compact?: boolean;
}

export default function DocsQuickSearch({ compact = false }: DocsQuickSearchProps) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [selectedIdx, setSelectedIdx] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return DOCS_INDEX.slice(0, 10);
        return DOCS_INDEX.filter((item) => {
            const hay = `${item.title} ${item.section} ${item.description} ${item.keywords || ""}`.toLowerCase();
            return hay.includes(q);
        }).slice(0, 12);
    }, [query]);

    useEffect(() => {
        setSelectedIdx(0);
    }, [query, open]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setOpen((v) => !v);
            } else if (e.key === "Escape" && open) {
                setOpen(false);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [open]);

    useEffect(() => {
        if (open) {
            setTimeout(() => inputRef.current?.focus(), 10);
        } else {
            setQuery("");
        }
    }, [open]);

    const goTo = (url: string) => {
        setOpen(false);
        router.push(url);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIdx((i) => (results.length ? (i + 1) % results.length : 0));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIdx((i) =>
                results.length ? (i - 1 + results.length) % results.length : 0,
            );
        } else if (e.key === "Enter" && results[selectedIdx]) {
            e.preventDefault();
            goTo(results[selectedIdx].url);
        }
    };

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Search documentation"
                className={`inline-flex items-center justify-between gap-2 h-8.5 rounded-lg border border-border bg-secondary/70 hover:bg-secondary text-muted-foreground hover:text-foreground text-xs transition-colors cursor-pointer ${
                    compact ? "px-2.5 w-auto" : "px-3 w-48 lg:w-56"
                }`}
            >
                <span className="inline-flex items-center gap-2 truncate">
                    <Search className="h-3.5 w-3.5 shrink-0" />
                    <span className={compact ? "hidden sm:inline" : ""}>
                        Search docs...
                    </span>
                </span>
                <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono rounded border border-border bg-background text-muted-foreground">
                    ⌘K
                </kbd>
            </button>

            {open && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Search documentation"
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-xs p-4 sm:pt-20 flex items-start justify-center"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-lg rounded-xl bg-card border border-border shadow-2xl overflow-hidden"
                    >
                        <div className="flex items-center gap-2.5 px-3.5 h-12 border-b border-border">
                            <Search className="h-4 w-4 text-muted-foreground shrink-0" />
                            <input
                                ref={inputRef}
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder="Search components, features, or APIs..."
                                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none!"
                            />
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                aria-label="Close search"
                                className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="max-h-80 overflow-y-auto p-1.5">
                            {results.length === 0 ? (
                                <p className="py-8 text-center text-sm text-muted-foreground">
                                    No documentation pages found for &ldquo;{query}&rdquo;.
                                </p>
                            ) : (
                                <ul role="listbox" className="flex flex-col gap-0.5">
                                    {results.map((item, idx) => {
                                        const isSelected = idx === selectedIdx;
                                        return (
                                            <li key={item.url}>
                                                <button
                                                    type="button"
                                                    onMouseEnter={() => setSelectedIdx(idx)}
                                                    onClick={() => goTo(item.url)}
                                                    className={`w-full text-left px-3 py-2.5 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer ${
                                                        isSelected
                                                            ? "bg-secondary text-foreground"
                                                            : "text-foreground/85 hover:bg-secondary/60"
                                                    }`}
                                                >
                                                    <FileText className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" />
                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-sm font-medium truncate">
                                                                {item.title}
                                                            </span>
                                                            <span className="text-[11px] text-muted-foreground shrink-0">
                                                                {item.section}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-muted-foreground truncate mt-0.5">
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>

                        <div className="px-3.5 py-2 border-t border-border bg-secondary/40 text-[11px] text-muted-foreground flex items-center justify-between">
                            <span>↑↓ Navigate · ↵ Open · Esc Close</span>
                            <span>{DOCS_INDEX.length} docs indexed</span>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
