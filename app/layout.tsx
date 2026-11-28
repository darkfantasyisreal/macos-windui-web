import { RootProvider } from "fumadocs-ui/provider";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./global.css";
import { Body } from "./body";
import { GeistSans } from "geist/font/sans";
import { SquircleNoScript } from "@squircle-js/react";

const SITE_URL = "https://darkfantasyisreal.github.io/macos-windui-web";

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        template: "%s — MacOS WindUI",
        default: "MacOS WindUI — Native macOS Tahoe 26 & Sequoia UI Library for Roblox",
    },
    description:
        "Modern Apple macOS Tahoe 26 & Sequoia UI Library for Roblox Luau featuring Liquid Glass optics, 4-Direction Navigate Bar, Curved EdgeHandle, Multi-Hub Workspaces, Spotlight Search, Advanced Settings, Custom Cursor, and Compact 204px Keybind HUD.",
    openGraph: {
        title: "MacOS WindUI — Native macOS UI Library for Roblox",
        description:
            "Liquid Glass toggles, 4-direction satin-crystal Navigate Bar, EditableImage EdgeHandle, Spotlight ⌘K search, Multi-Hub Workspaces, and 18+ themes.",
        images: ["/windui/main-banner.png"],
    },
};

export default function Layout({ children }: { children: ReactNode }) {
    return (
        <html
            lang="en"
            className={GeistSans.className}
            suppressHydrationWarning
        >
            <Body>
                <SquircleNoScript />
                <RootProvider search={{ enabled: false }}>
                    {children}
                </RootProvider>
            </Body>
        </html>
    );
}
