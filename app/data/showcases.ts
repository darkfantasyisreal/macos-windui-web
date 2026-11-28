export interface ShowcaseItem {
    id: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    image: string;
    alt: string;
    docsHref: string;
    highlights: string[];
    snippet: string;
}

export const SHOWCASES: ShowcaseItem[] = [
    {
        id: "navbar-4dir",
        eyebrow: "NewForm · Zero CanvasGroup",
        title: "4-Direction Navigate Bar & Curved EdgeHandle",
        subtitle:
            "Dock the 3-island Tahoe 26 satin-crystal dock to Bottom, Top, Left, or Right. Slide the curved EditableImage handle along any bezel and watch it organically morph into a 45° quarter-corner ear.",
        image: "/windui/showcase/showcase-navbar-4dir.png",
        alt: "MacOS WindUI 4-Direction Navigate Bar and EditableImage Curved EdgeHandle",
        docsHref: "/docs/windui/newform-navbar",
        highlights: [
            "Zero CanvasGroup FBOs & 0.0% idle RenderStepped CPU",
            "Axis-locked drag along screen edge + auto quarter-corner ear morph",
            "Single-pass sidebar relayout eliminating collapse stutter",
            "4× Retina PNG fallback (5 KB) when EditableImage is restricted",
        ],
        snippet: `local Window = WindUI:CreateWindow({
    Title = "My Hub",
    LayoutMode = "NewForm",
    NavBarPosition = "Bottom", -- "Bottom" | "Top" | "Left" | "Right"
})
Window:SetNavBarPosition("Left", true)`,
    },
    {
        id: "liquid-glass-toggle",
        eyebrow: "Tahoe 26 Optics · 32-Frame Refraction",
        title: "Liquid Glass Toggle & Sequoia Inset Controls",
        subtitle:
            "Ray-traced 32-frame curved optical waist refraction layered under a spotless 4× crystal Fresnel droplet lens (0% center haze), paired with authentic macOS Sequoia grouped inset sections.",
        image: "/windui/showcase/showcase-liquid-glass-toggle.png",
        alt: "MacOS WindUI Tahoe 26 Liquid Glass Toggle and Sequoia Controls",
        docsHref: "/docs/windui/toggle",
        highlights: [
            "32-frame pure-white alpha mask live-tinted to any Dark or Light theme",
            "1.500:1 crystal Fresnel glass lens with 60 FPS tap flight sweep",
            "Live global switching between LiquidGlass and Classic Sequoia",
            "Refractive capsule Slider thumbs, NSPopUpButton & NSSegmentedControl",
        ],
        snippet: `WindUI:SetToggleStyle("LiquidGlass") -- or "Classic"

Section:Toggle({
    Title = "Tahoe 26 Liquid Glass",
    Desc = "Curved optical refraction & live drag bloom",
    Value = true,
    Callback = function(v) end,
})`,
    },
    {
        id: "super-settings",
        eyebrow: "Visual System Preferences · 64×64 Cursor",
        title: "Advanced System Settings & Native macOS Cursor",
        subtitle:
            "Upgrade your Settings tab into a visual macOS System Settings hub with a live Display Theme Preview Gallery, morphing Topbar/NavBar stage, 6-Anchor Notification Map, and 64×64 Retina macOS Custom Cursor.",
        image: "/windui/showcase/showcase-super-settings.png",
        alt: "MacOS WindUI Advanced System Settings and Native macOS Custom Cursor",
        docsHref: "/docs/windui/super-settings",
        highlights: [
            "Live Display Theme thumbnails for all 18 built-in themes",
            "Live-morphing Layout & 4-Direction Navigate Bar preview stage",
            "macOS Banner vs Dynamic Island cards + 6-Anchor Screen Position Map",
            "Native macOS Arrow/Hand/I-Beam cursor + custom PNG URL & rbxassetid://",
        ],
        snippet: `WindUI:SetCustomCursor({
    Enabled = true,
    Preset = "MacOS", -- "MacOS" | "MacOSWhite" | "Crosshair" | "Ring" | "Custom"
    Size = 24,
    OnlyOverUI = false,
})

Window:CreateSettingsTab({ Title = "Settings" })`,
    },
    {
        id: "spotlight-workspaces",
        eyebrow: "Cross-Hub Virtual Desktops · ⌘K",
        title: "Universal Spotlight Search & Multi-Hub Workspaces",
        subtitle:
            "Run multiple independent hubs side-by-side inside the macOS Virtual Desktop Workspace Switcher at 0% parked CPU, and press Ctrl+K / Cmd+K to fuzzy-jump straight to any element across hubs.",
        image: "/windui/showcase/showcase-spotlight-workspaces.png",
        alt: "MacOS WindUI Spotlight Search and Multi-Hub Virtual Workspaces",
        docsHref: "/docs/windui/spotlight-workspaces",
        highlights: [
            "Tested at 92+ concurrent hubs with live search & instant switching",
            "Fuzzy abbreviation matching (e.g. 'ws' -> Walk Speed) with breadcrumbs",
            "Auto-switches workspace, opens tab, expands collapsed sections & highlights",
            "Keyboard navigation (↑/↓/↵/Esc) + mobile-friendly Spotlight button",
        ],
        snippet: `Window:OpenSearch()            -- or press Ctrl+K / Cmd+K
Window:ToggleWorkspaceSwitcher() -- view & switch running hubs
local hits = Window:SearchElements("ws")`,
    },
    {
        id: "keybind-hud",
        eyebrow: "Compact 204px HUD · Dynamic Island",
        title: "Compact Keybind Menu HUD & Notifications",
        subtitle:
            "Ultra-clean 204px floating macOS Tahoe 26 Keybind HUD with zero CanvasGroups, SF Symbols, Magic Keyboard keycaps, right-click clear, and adaptive Dynamic Island & glass banner notifications.",
        image: "/windui/showcase/showcase-keybind-hud.png",
        alt: "MacOS WindUI Compact 204px Keybind HUD and Dynamic Island Notifications",
        docsHref: "/docs/windui/keybind",
        highlights: [
            "204px compact footprint, 28px draggable titlebar, 23px transparent rows",
            "Magic Keyboard keycaps (⇧R, Tab, 1, MB1, —) + right-click clear",
            "Borderless All / Active filter, smooth collapse strip & NavBar sync",
            "Dynamic Island pill & macOS glass banner notifications with 6 anchors",
        ],
        snippet: `Window:CreateKeybindMenu({ Visible = true })

WindUI:Notify({
    Title = "Config Saved",
    Content = "5 keybinds synced to profile",
    Style = "DynamicIsland", -- or "Banner"
    Position = "TopCenter",
    Duration = 3,
})`,
    },
    {
        id: "themes-suite",
        eyebrow: "18 Built-In Palettes · Custom Gradients",
        title: "18+ Adaptive Dark & Light macOS Themes",
        subtitle:
            "Switch live between MacOS, MacOSLight, Dark, Light, Midnight, Rose, Emerald, Monokai Pro, Violet, Cotton Candy, and more — every glass surface, shadow, cursor, and toggle adapts instantly.",
        image: "/windui/main-banner-2.png",
        alt: "MacOS WindUI 18 Built-In Dark and Light Themes Showcase",
        docsHref: "/docs/windui/themes",
        highlights: [
            "18 curated Dark & Light themes with crisp Apple HIG contrast",
            "Zero-lag live theme reactivity across Window, NavBar, HUD & Settings",
            "Custom themes & multi-stop gradients via WindUI:AddTheme()",
            "Full config persistence across game sessions",
        ],
        snippet: `WindUI:SetTheme("MacOS") -- "Dark", "Light", "Midnight", "Rose", "Emerald"...

WindUI:AddTheme({
    Name = "ObsidianGlass",
    Accent = Color3.fromHex("#0A84FF"),
    Background = Color3.fromHex("#0E1016"),
    Text = Color3.fromHex("#F5F5F7"),
})`,
    },
];
