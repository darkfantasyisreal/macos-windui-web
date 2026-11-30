export const MAIN_LOADSTRING =
    'local WindUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/main.luau"))()';

export const EXAMPLES = [
    {
        id: "newform-full",
        label: "NewForm Full Demo",
        badge: "Recommended",
        description:
            "Full NewForm demo covering all elements, floating NavBar, search overlay, Keybind HUD, and Settings tab.",
        code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/examples/newform_full_elements.luau"))()',
    },
    {
        id: "super-settings",
        label: "Settings & Cursor",
        badge: "Visual",
        description:
            "Settings tab demo with theme previews, layout switcher, notification position map, and custom cursor presets.",
        code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/examples/super_settings_demo.luau"))()',
    },
    {
        id: "workspaces-4",
        label: "4-Hub Workspaces",
        badge: "Multi-Hub",
        description:
            "Runs 4 separate hubs together in the Workspace Switcher with cross-hub search.",
        code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/examples/workspace_4_full_elements.luau"))()',
    },
    {
        id: "workspaces-92",
        label: "92-Hub Stress Test",
        badge: "Stress Test",
        description:
            "Spawns 92 hubs to test Workspace Switcher filtering and switching under heavy load.",
        code: 'loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/examples/workspace_92_hubs.luau"))()',
    },
];

export default MAIN_LOADSTRING;
