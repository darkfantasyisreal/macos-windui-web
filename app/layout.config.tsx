import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import BrandName from "./data/BrandName";
import Logo from "@/components/Logo";

export interface NavLink {
    text: string;
    url: string;
    active?: string;
    external?: boolean;
}

export const baseOptions: BaseLayoutProps & { links: NavLink[] } = {
    nav: {
        title: (
            <div className="flex flex-row items-center gap-2">
                <Logo className="h-5 w-5" />
                <span className="font-semibold text-[16px] tracking-tight max-sm:hidden">
                    {BrandName}
                </span>
            </div>
        ),
    },
    links: [
        { text: "Docs", url: "/docs/windui", active: "nested-url" },
        { text: "Showcase", url: "/#showcase" },
        { text: "Examples", url: "/#examples" },
        { text: "Playground", url: "/playground/windui" },
        {
            text: "GitHub",
            url: "https://github.com/darkfantasyisreal/Macos-Windui",
            external: true,
        },
        { text: "Getting Started", url: "/getting-started" },
    ],
};
