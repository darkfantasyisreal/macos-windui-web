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
        eyebrow: "NewForm Layout",
        title: "4-Edge Navigate Bar & EdgeHandle",
        subtitle:
            "Dock the floating NewForm bar to Bottom, Top, Left, or Right. Drag the curved edge handle along the bezel or into a corner to keep it out of the way.",
        image: "/windui/showcase/showcase-navbar-4dir.png",
        alt: "MacOS WindUI 4-Edge Navigate Bar and EdgeHandle",
        docsHref: "/docs/windui/newform-navbar",
        highlights: [
            "Renders with plain Frames (no CanvasGroup FBO overhead)",
            "RenderStepped loop pauses when animations settle",
            "Axis-locked edge drag with corner snapping",
            "Automatic PNG fallback when EditableImage is unavailable",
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
        eyebrow: "Controls",
        title: "Glass Toggle & Grouped Sections",
        subtitle:
            "Animated glass switches paired with Classic switches, checkboxes, sliders, segmented controls, and grouped section cards.",
        image: "/windui/showcase/showcase-liquid-glass-toggle.png",
        alt: "MacOS WindUI Toggle and Section Controls",
        docsHref: "/docs/windui/toggle",
        highlights: [
            "Tinted to match dark and light themes automatically",
            "Live switching between LiquidGlass and Classic toggle styles",
            "Supports inline keybinds and draggable floating pin buttons",
            "Includes single and dual-thumb RangeSliders",
        ],
        snippet: `WindUI:SetToggleStyle("LiquidGlass") -- or "Classic"

Section:Toggle({
    Title = "Auto Farm",
    Desc = "Enable farming loop",
    Value = true,
    Callback = function(v) end,
})`,
    },
    {
        id: "super-settings",
        eyebrow: "Settings & Cursor",
        title: "Built-in Settings Tab & Custom Cursor",
        subtitle:
            "Add a full Settings tab with theme previews, layout switcher, notification anchor picker, config manager, and optional custom cursor.",
        image: "/windui/showcase/showcase-super-settings.png",
        alt: "MacOS WindUI Settings Tab and Custom Cursor",
        docsHref: "/docs/windui/super-settings",
        highlights: [
            "Visual theme picker covering all 18 built-in themes",
            "Live Classic Sidebar / NewForm NavBar switcher",
            "Banner vs Dynamic Island toggle and 6-corner anchor picker",
            "Arrow, hand, and I-beam cursor presets plus custom image URLs",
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
        eyebrow: "Search & Multi-Hub",
        title: "Quick Search (⌘K) & Workspaces",
        subtitle:
            "Run multiple WindUI hubs at once in the Workspace Switcher while background windows pause, and press Ctrl+K / Cmd+K to jump to any control across hubs.",
        image: "/windui/showcase/showcase-spotlight-workspaces.png",
        alt: "MacOS WindUI Search Overlay and Workspace Switcher",
        docsHref: "/docs/windui/spotlight-workspaces",
        highlights: [
            "Only one hub renders at a time; parked hubs preserve state",
            "Fuzzy matching (e.g. 'ws' -> Walk Speed) with tab breadcrumbs",
            "Automatically switches hub, opens tab, and expands collapsed sections",
            "Keyboard navigation (↑/↓/↵/Esc) plus topbar and NavBar buttons",
        ],
        snippet: `Window:OpenSearch()              -- or press Ctrl+K / Cmd+K
Window:ToggleWorkspaceSwitcher() -- switch between running hubs
local hits = Window:SearchElements("ws")`,
    },
    {
        id: "keybind-hud",
        eyebrow: "HUD & Alerts",
        title: "Keybind HUD & Notifications",
        subtitle:
            "Compact draggable keybind list showing bound shortcuts and active states, alongside macOS banner and Dynamic Island notifications.",
        image: "/windui/showcase/showcase-keybind-hud.png",
        alt: "MacOS WindUI Keybind HUD and Notifications",
        docsHref: "/docs/windui/keybind",
        highlights: [
            "204px draggable panel with collapsible header",
            "Short keycap labels (⇧R, Tab, MB1) and right-click to clear",
            "All / Active filter toggle; hidden by default on touch-only mobile",
            "Banner and Dynamic Island notifications across 6 screen anchors",
        ],
        snippet: `Window:CreateKeybindMenu({ Visible = true })

WindUI:Notify({
    Title = "Config Saved",
    Content = "5 keybinds synced to profile",
    Style = "DynamicIsland", -- or "MacOS"
    Position = "TopCenter",
    Duration = 3,
})`,
    },
    {
        id: "themes-suite",
        eyebrow: "18 Themes",
        title: "Dark & Light Themes",
        subtitle:
            "Switch at runtime between MacOS, MacOSLight, Dark, Light, Midnight, Rose, Emerald, Monokai Pro, Violet, and more, or register custom themes.",
        image: "/windui/main-banner-2.png",
        alt: "MacOS WindUI Built-In Dark and Light Themes",
        docsHref: "/docs/windui/themes",
        highlights: [
            "18 built-in dark and light palettes",
            "Live theme updates across windows, NavBar, HUD, and notifications",
            "Custom palettes and gradients via WindUI:AddTheme()",
            "Saved automatically with config profiles",
        ],
        snippet: `WindUI:SetTheme("MacOS") -- "MacOSLight", "Dark", "Light", "Midnight"...

WindUI:AddTheme({
    Name = "Obsidian",
    Accent = Color3.fromHex("#0A84FF"),
    Background = Color3.fromHex("#0E1016"),
    Text = Color3.fromHex("#F5F5F7"),
})`,
    },
];
