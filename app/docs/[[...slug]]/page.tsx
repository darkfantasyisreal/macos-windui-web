import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { source } from "@/lib/source";
import { DocsPage, DocsBody } from "fumadocs-ui/page";
import { notFound, redirect } from "next/navigation";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { getMDXComponents } from "@/mdx-components";
import { getPrevNextDoc } from "@/app/data/docsIndex";

export default async function Page(props: {
    params: Promise<{ slug?: string[] }>;
}) {
    const params = await props.params;

    if (!params.slug || params.slug.length === 0) {
        redirect("/docs/windui");
    }

    const page = source.getPage(params.slug);
    if (!page) notFound();

    const MDXContent = page.data.body;
    const currentUrl =
        params.slug.length === 1 && params.slug[0] === "windui"
            ? "/docs/windui"
            : `/docs/${params.slug.join("/")}`;
    const { prev, next, current } = getPrevNextDoc(currentUrl);

    return (
        <article className="flex flex-col gap-6">
            <header className="border-b border-border pb-6 flex flex-col gap-2">
                <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-1.5 text-xs text-muted-foreground"
                >
                    <Link href="/" className="hover:text-foreground transition-colors">
                        Home
                    </Link>
                    <span>/</span>
                    <Link
                        href="/docs/windui"
                        className="hover:text-foreground transition-colors"
                    >
                        Docs
                    </Link>
                    {current?.section && (
                        <>
                            <span>/</span>
                            <span className="text-foreground/80 font-medium">
                                {current.section}
                            </span>
                        </>
                    )}
                </nav>

                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                    {page.data.title}
                </h1>
                {page.data.description && (
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {page.data.description}
                    </p>
                )}
            </header>

            <div className="min-w-0">
                <DocsPage>
                    <DocsBody className="p-0 m-0 top-0">
                        <MDXContent
                            components={getMDXComponents({
                                a: createRelativeLink(source, page),
                            })}
                        />
                    </DocsBody>
                </DocsPage>
            </div>

            {(prev || next) && (
                <nav
                    aria-label="Documentation pagination"
                    className="mt-8 pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                    {prev ? (
                        <Link
                            href={prev.url}
                            className="group rounded-xl border border-border bg-card hover:bg-secondary/60 p-4 flex flex-col gap-1 transition-colors"
                        >
                            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                <ChevronLeft className="h-3.5 w-3.5" />
                                Previous
                            </span>
                            <span className="text-sm font-semibold text-foreground group-hover:text-brand transition-colors">
                                {prev.title}
                            </span>
                        </Link>
                    ) : (
                        <div />
                    )}

                    {next ? (
                        <Link
                            href={next.url}
                            className="group rounded-xl border border-border bg-card hover:bg-secondary/60 p-4 flex flex-col items-end text-right gap-1 transition-colors"
                        >
                            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                Next
                                <ChevronRight className="h-3.5 w-3.5" />
                            </span>
                            <span className="text-sm font-semibold text-foreground group-hover:text-brand transition-colors">
                                {next.title}
                            </span>
                        </Link>
                    ) : (
                        <div />
                    )}
                </nav>
            )}
        </article>
    );
}

export async function generateStaticParams() {
    return source.generateParams();
}

export async function generateMetadata(props: {
    params: Promise<{ slug?: string[] }>;
}) {
    const params = await props.params;
    if (!params.slug) return {};

    const page = source.getPage(params.slug);
    if (!page) return {};

    return {
        title: page.data.title,
        description: page.data.description,
    };
}
