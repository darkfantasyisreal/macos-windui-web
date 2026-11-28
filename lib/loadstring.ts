export const MAIN_LOADSTRING =
    'local WindUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/main.luau"))()';

export const EXAMPLES = [
    {
        id: "newform-full",
        label: "NewForm Full Showcase",
        badge: "Recommended",
        description:
            "Complete macOS Tahoe 26 & Sequoia NewForm showcase with 3-Island Navigate Bar, Liquid Glass Toggle, Spotlight ⌘K, Compact Keybind HUD, and Advanced Settings.",
        code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/examples/newform_full_elements.luau"))()',
    },
    {
        id: "super-settings",
        label: "Super Settings & Cursor",
        badge: "Visual",
        description:
            "Interactive Display Theme Gallery, live-morphing Topbar/NavBar stage, Dynamic Island 6-Anchor Map, 64×64 macOS Custom Cursor, and Tahoe 26 Liquid Glass Toggle.",
        code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/examples/super_settings_demo.luau"))()',
    },
    {
        id: "workspaces-4",
        label: "4-Hub Workspaces",
        badge: "Multi-Hub",
        description:
            "Launches 4 distinct hubs side-by-side inside the macOS Virtual Desktop Workspace Switcher with 0% parked CPU and cross-workspace Spotlight Search.",
        code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/examples/workspace_4_full_elements.luau"))()',
    },
    {
        id: "workspaces-92",
        label: "92-Hub Stress Test",
        badge: "Extreme",
        description:
            "Benchmarks 92 concurrent independent hubs running cleanly inside the Workspace Switcher with live search filtering and instant zero-lag switching.",
        code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/examples/workspace_92_hubs.luau"))()',
    },
];

export default MAIN_LOADSTRING;
