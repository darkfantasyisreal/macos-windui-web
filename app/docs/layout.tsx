"use client";

import { ReactNode } from "react";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions } from "@/app/layout.config";
import DocsNavbarWrapper from "@/components/DocsNavbarWrapper";
import DocsSidebar from "@/components/DocsSidebar";
import { source } from "@/lib/source";

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <DocsLayout
            {...baseOptions}
            tree={source.pageTree}
            nav={{
                component: <DocsNavbarWrapper />,
            }}
        >
            <div className="flex flex-col flex-1 min-h-dvh bg-background">
                <DocsSidebar />
                <main className="flex-1 mt-14 md:ml-64 bg-background">
                    <div className="w-full max-w-4xl mx-auto px-4 sm:px-8 lg:px-10 py-8 sm:py-10">
                        {children}
                    </div>
                </main>
            </div>
        </DocsLayout>
    );
}
