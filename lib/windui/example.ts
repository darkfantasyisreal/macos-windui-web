export default `local WindUI = loadstring(game:HttpGet("https://raw.githubusercontent.com/darkfantasyisreal/Macos-Windui/main/main.luau"))()

-- Enable native 64x64 Retina macOS Custom Cursor & Tahoe 26 Liquid Glass Toggle
WindUI:SetToggleStyle("LiquidGlass")
WindUI:SetCustomCursor({ Enabled = true, Preset = "MacOS", Size = 24 })

local Window = WindUI:CreateWindow({
    Title = "MacOS WindUI",
    Author = "Tahoe 26 Edition",
    Icon = "sfsymbols:sparkles",
    Folder = "MacOSWindUI",
    Theme = "MacOS",
    LayoutMode = "NewForm",
    NavBarPosition = "Bottom", -- "Bottom" | "Top" | "Left" | "Right"
    ToggleKey = Enum.KeyCode.RightShift,
    KeybindMenu = { Visible = true },
    Welcome = true,
})

local MainTab = Window:Tab({
    Title = "Sequoia",
    Icon = "sfsymbols:macwindow",
})

local Controls = MainTab:Section({ Title = "Liquid Glass Controls", Opened = true })

Controls:Toggle({
    Title = "Tahoe 26 Liquid Glass",
    Desc = "32-frame ray-traced curved refraction & 4x crystal lens",
    Value = true,
    Callback = function(state)
        print("Liquid Glass:", state)
    end,
})

Controls:Slider({
    Title = "Walk Speed",
    Desc = "Tactile refractive capsule thumb with live value pill",
    Value = { Min = 16, Max = 120, Default = 48 },
    Callback = function(val) end,
})

Controls:Keybind({
    Title = "Silent Aim",
    Value = "RightShift",
    Mode = "Toggle",
    Callback = function(key, active) end,
})

-- Built-in Advanced macOS System Settings Tab (Theme Gallery, NavBar Stage, Notifications, Cursor)
Window:CreateSettingsTab({ Title = "Settings" })`;
