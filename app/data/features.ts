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
            Title: "Glass & Classic Controls",
            Description:
                "Animated glass toggles and sliders with live switching back to Classic style, plus checkboxes, dropdowns, and colorpickers.",
        },
        {
            Icon: Layers,
            Title: "4-Edge Navigate Bar",
            Description:
                "Dock the floating NewForm bar to Bottom, Top, Left, or Right with draggable edge pull-handles.",
        },
        {
            Icon: Search,
            Title: "Quick Search (⌘K)",
            Description:
                "Fuzzy search across open and background hubs, tabs, collapsed sections, and current control values.",
        },
        {
            Icon: Cpu,
            Title: "Multi-Hub Workspaces",
            Description:
                "Switch between multiple running WindUI scripts from one bar while background windows stay paused.",
        },
        {
            Icon: SlidersHorizontal,
            Title: "Built-in Settings Tab",
            Description:
                "Theme previews, layout and NavBar switching, notification position picker, and config profile management.",
        },
        {
            Icon: MousePointer2,
            Title: "Custom Cursor",
            Description:
                "macOS arrow, hand, and I-beam pointer presets with custom PNG URL and rbxassetid:// support.",
        },
        {
            Icon: Command,
            Title: "Keybind HUD",
            Description:
                "Compact floating keybind list with All/Active filter, right-click clear, and collapsible header.",
        },
        {
            Icon: Palette,
            Title: "Offline Icons & 18 Themes",
            Description:
                "Bundled Lucide, SF Symbols, and Solar icon packs with 18 dark and light themes.",
        },
    ];
}
