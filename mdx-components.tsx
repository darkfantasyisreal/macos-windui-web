import defaultComponents from "fumadocs-ui/mdx";
import { Tabs, Tab } from "fumadocs-ui/components/tabs";
import type { MDXComponents } from "mdx/types";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function getMDXComponents(components?: MDXComponents): MDXComponents {
    return {
        ...defaultComponents,
        pre: ({ ref: _ref, ...props }) => (
            <CodeBlock {...props}>
                <Pre>{props.children}</Pre>
            </CodeBlock>
        ),
        img: ({ src, alt, className, ...props }) => {
            const resolvedSrc =
                typeof src === "string" &&
                src.startsWith("/") &&
                BASE_PATH &&
                !src.startsWith(`${BASE_PATH}/`)
                    ? `${BASE_PATH}${src}`
                    : src;
            return (
                <img
                    src={resolvedSrc}
                    alt={alt || ""}
                    loading="lazy"
                    decoding="async"
                    {...props}
                    className={`rounded-2xl border border-black/10 dark:border-white/10 shadow-lg my-4 w-full h-auto ${className || ""}`}
                />
            );
        },
        Tabs,
        Tab,
        ...components,
    };
}
