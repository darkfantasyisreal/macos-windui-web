import {
    Command,
    Cpu,
    Layers,
    MousePointer2,
    Palette,
    Search,
    SlidersHorizontal,
    Sparkles,
} from "lucide-react";

export default function features() {
    return [
        {
            Icon: Sparkles,
            Title: "Tahoe 26 Liquid Glass",
            Description:
                "32-frame ray-traced curved refraction toggles, 4× crystal Fresnel optics, and spotless satin-crystal 3-island docks.",
        },
        {
            Icon: Layers,
            Title: "4-Direction Navigate Bar",
            Description:
                "Dock cleanly to Bottom, Top, Left, or Right with zero CanvasGroups, 0.0% idle CPU, and draggable quarter-corner EdgeHandles.",
        },
        {
            Icon: Search,
            Title: "Spotlight Search (⌘K)",
            Description:
                "Instant fuzzy search across active and parked hubs, tabs, collapsed sections, and live control values.",
        },
        {
            Icon: Cpu,
            Title: "Multi-Hub Workspaces",
            Description:
                "Virtual Desktop switcher managing 90+ independent hubs simultaneously with 0% CPU when parked.",
        },
        {
            Icon: SlidersHorizontal,
            Title: "Advanced System Settings",
            Description:
                "Visual Display Theme Gallery, live Layout/Topbar morph stage, Notification 6-anchor map, and config profiles.",
        },
        {
            Icon: MousePointer2,
            Title: "Native macOS Cursor",
            Description:
                "64×64 Retina Apple Arrow with automatic Hand & I-Beam morphing plus custom PNG URL and rbxassetid:// support.",
        },
        {
            Icon: Command,
            Title: "Compact 204px Keybind HUD",
            Description:
                "Zero-slop macOS utility HUD with Magic Keyboard keycaps, All/Active filter, right-click clear, and smooth collapse.",
        },
        {
            Icon: Palette,
            Title: "18,200+ Icons & 18 Themes",
            Description:
                "Bundled Apple SF Symbols 7, Lucide, and Solar icons with zero-AST sub-0.5s startup and adaptive Dark/Light themes.",
        },
    ];
}
