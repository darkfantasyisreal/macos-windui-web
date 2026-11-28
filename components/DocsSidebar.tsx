"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { DOCS_INDEX } from "@/app/data/docsIndex";

export default function DocsSidebar() {
    const pathname = usePathname();
    const [filter, setFilter] = useState("");

    const cleanPath = pathname.replace(/\/$/, "");

    const groupedDocs = useMemo(() => {
        const q = filter.trim().toLowerCase();
        const items = q
            ? DOCS_INDEX.filter((d) =>
                  `${d.title} ${d.section} ${d.description} ${d.keywords || ""}`
                      .toLowerCase()
                      .includes(q),
              )
            : DOCS_INDEX;

        const map = new Map<string, typeof DOCS_INDEX>();
        for (const item of items) {
            const list = map.get(item.section) || [];
            list.push(item);
            map.set(item.section, list);
        }
        return Array.from(map.entries());
    }, [filter]);

    return (
        <aside
            aria-label="Documentation sidebar"
            className="hidden md:flex flex-col w-64 fixed top-14 bottom-0 left-0 border-r border-border bg-sidebar/70"
        >
            <div className="p-3 border-b border-border">
                <div className="relative">
                    <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="search"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        placeholder="Filter sidebar..."
                        aria-label="Filter documentation sidebar"
                        className="w-full h-8 pl-8 pr-2.5 rounded-md border border-border bg-background text-xs text-foreground placeholder:text-muted-foreground"
                    />
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
                {groupedDocs.length === 0 ? (
                    <p className="px-2 text-xs text-muted-foreground">
                        No matching pages.
                    </p>
                ) : (
                    groupedDocs.map(([section, items]) => (
                        <div key={section}>
                            <p className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                {section}
                            </p>
                            <ul className="flex flex-col gap-0.5">
                                {items.map((item) => {
                                    const isActive = cleanPath === item.url;
                                    return (
                                        <li key={item.url}>
                                            <Link
                                                href={item.url}
                                                aria-current={isActive ? "page" : undefined}
                                                className={`block px-2.5 py-1.5 rounded-md text-[13.5px] leading-snug transition-colors ${
                                                    isActive
                                                        ? "bg-secondary font-semibold text-foreground border-l-2 border-brand"
                                                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                                                }`}
                                            >
                                                {item.title}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))
                )}
            </nav>
        </aside>
    );
}
