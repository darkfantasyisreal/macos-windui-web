"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Command, Layers, Search, Settings, SlidersHorizontal, Sparkles } from "lucide-react";
import Logo from "@/components/Logo";

type DockEdge = "Bottom" | "Top" | "Left" | "Right";
type TabKey = "Sequoia" | "Navigate" | "Keybinds" | "Settings";

const PLAYGROUND_THEMES = {
    MacOS: {
        name: "MacOS Dark",
        bg: "#161820",
        card: "rgba(255,255,255,0.04)",
        border: "rgba(255,255,255,0.11)",
        text: "#F5F5F7",
        muted: "#9DA3B2",
        accent: "#0A84FF",
        green: "#30D158",
        light: false,
    },
    Light: {
        name: "MacOS Light",
        bg: "#F4F5F9",
        card: "#FFFFFF",
        border: "rgba(0,0,0,0.09)",
        text: "#1D1D1F",
        muted: "#6E6E73",
        accent: "#007AFF",
        green: "#34C759",
        light: true,
    },
    Midnight: {
        name: "Midnight",
        bg: "#0F1629",
        card: "rgba(56,189,248,0.06)",
        border: "rgba(125,211,252,0.16)",
        text: "#F0F9FF",
        muted: "#94A3B8",
        accent: "#38BDF8",
        green: "#34D399",
        light: false,
    },
    Rose: {
        name: "Rose",
        bg: "#241017",
        card: "rgba(251,113,133,0.08)",
        border: "rgba(251,113,133,0.18)",
        text: "#FFF1F2",
        muted: "#FDA4AF",
        accent: "#FB7185",
        green: "#34D399",
        light: false,
    },
} as const;

type ThemeKey = keyof typeof PLAYGROUND_THEMES;

export default function WindUIPlaygroundPage() {
    const [themeKey, setThemeKey] = useState<ThemeKey>("MacOS");
    const [activeTab, setActiveTab] = useState<TabKey>("Sequoia");
    const [glassToggle, setGlassToggle] = useState(true);
    const [glassPressed, setGlassPressed] = useState(false);
    const [walkSpeed, setWalkSpeed] = useState(48);
    const [dockEdge, setDockEdge] = useState<DockEdge>("Bottom");
    const [showKeybindHud, setShowKeybindHud] = useState(true);
    const [hudCollapsed, setHudCollapsed] = useState(false);

    const t = PLAYGROUND_THEMES[themeKey];

    return (
        <div
            className="min-h-dvh w-full flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden transition-colors duration-300"
            style={{
                background: t.light
                    ? "radial-gradient(circle at 20% 20%, #dce7fa, #e8edf7 50%, #d4dceb)"
                    : "radial-gradient(circle at 20% 20%, #141c31, #090b11 55%, #0d1018)",
            }}
        >
            {/* Top Playground Controls Bar */}
            <div className="w-full max-w-4xl flex flex-wrap items-center justify-between gap-3 mb-5">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full mac-glass text-xs font-semibold text-foreground hover:opacity-90 transition-opacity"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to MacOS WindUI
                </Link>

                <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full mac-glass">
                    {(Object.keys(PLAYGROUND_THEMES) as ThemeKey[]).map((key) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => setThemeKey(key)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                                themeKey === key
                                    ? "bg-brand text-white shadow-sm"
                                    : "text-foreground/75 hover:text-foreground"
                            }`}
                        >
                            {PLAYGROUND_THEMES[key].name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Interactive macOS NewForm Window */}
            <div className="relative w-full max-w-3xl flex flex-col items-center gap-4">
                <div
                    className="w-full rounded-[24px] p-5 sm:p-7 shadow-2xl transition-all duration-300"
                    style={{
                        backgroundColor: t.bg,
                        border: `1px solid ${t.border}`,
                        color: t.text,
                    }}
                >
                    {/* NewForm 3-dot Handle */}
                    <div className="flex justify-center mb-4">
                        <div
                            className="px-4 py-1.5 rounded-full flex items-center gap-1.5"
                            style={{
                                backgroundColor: t.card,
                                border: `1px solid ${t.border}`,
                            }}
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
                            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
                            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
                        </div>
                    </div>

                    {/* Header */}
                    <div className="flex items-start justify-between gap-4 mb-5">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                                {activeTab === "Sequoia" && "macOS Tahoe 26 Controls"}
                                {activeTab === "Navigate" && "4-Direction Navigate Bar"}
                                {activeTab === "Keybinds" && "Compact 204px Keybind HUD"}
                                {activeTab === "Settings" && "System Settings Preview"}
                            </h1>
                            <p className="text-xs sm:text-sm mt-0.5" style={{ color: t.muted }}>
                                Interactive browser sandbox — test live toggles, sliders, HUD &amp; theme switching.
                            </p>
                        </div>
                        <span
                            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                            style={{
                                backgroundColor: t.card,
                                border: `1px solid ${t.border}`,
                            }}
                        >
                            <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: t.green }}
                            />
                            NewForm · {dockEdge}
                        </span>
                    </div>

                    {/* Grouped Inset Section Card */}
                    <div
                        className="rounded-2xl overflow-hidden divide-y"
                        style={{
                            backgroundColor: t.card,
                            border: `1px solid ${t.border}`,
                            borderColor: t.border,
                        }}
                    >
                        {/* Row 1: Interactive Tahoe 26 Liquid Glass Toggle */}
                        <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                            <div>
                                <p className="text-sm font-semibold">Tahoe 26 Liquid Glass Toggle</p>
                                <p className="text-xs" style={{ color: t.muted }}>
                                    Press &amp; hold to preview crystal lens refraction optics
                                </p>
                            </div>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={glassToggle}
                                onPointerDown={() => setGlassPressed(true)}
                                onPointerUp={() => setGlassPressed(false)}
                                onPointerLeave={() => setGlassPressed(false)}
                                onClick={() => setGlassToggle((v) => !v)}
                                className="relative w-12 h-6 rounded-full transition-colors duration-200 cursor-pointer shrink-0 flex items-center px-0.5"
                                style={{
                                    backgroundColor: glassToggle
                                        ? t.green
                                        : t.light
                                          ? "#D1D5DE"
                                          : "#383B46",
                                }}
                            >
                                <span
                                    className="block rounded-full transition-all duration-200"
                                    style={{
                                        width: glassPressed ? 34 : 26,
                                        height: glassPressed ? 24 : 20,
                                        transform: glassToggle
                                            ? `translateX(${glassPressed ? 12 : 18}px)`
                                            : `translateX(${glassPressed ? -2 : 0}px)`,
                                        background: glassPressed
                                            ? "rgba(255,255,255,0.22)"
                                            : "#FFFFFF",
                                        backdropFilter: glassPressed ? "blur(8px)" : undefined,
                                        border: glassPressed
                                            ? "1.5px solid rgba(255,255,255,0.9)"
                                            : "1px solid rgba(255,255,255,0.8)",
                                        boxShadow: "0 2px 8px rgba(0,0,0,0.28)",
                                    }}
                                />
                            </button>
                        </div>

                        {/* Row 2: Tactile Slider */}
                        <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <p className="text-sm font-semibold">Walk Speed</p>
                                <p className="text-xs" style={{ color: t.muted }}>
                                    Liquid Glass capsule thumb with recessed readout pill
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold tabular-nums"
                                    style={{
                                        backgroundColor: t.card,
                                        border: `1px solid ${t.border}`,
                                    }}
                                >
                                    {walkSpeed}
                                </span>
                                <input
                                    type="range"
                                    min={16}
                                    max={120}
                                    value={walkSpeed}
                                    onChange={(e) => setWalkSpeed(Number(e.target.value))}
                                    aria-label="Walk Speed"
                                    className="w-36 accent-brand cursor-pointer"
                                />
                            </div>
                        </div>

                        {/* Row 3: 4-Direction Dock Edge Switcher */}
                        <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <p className="text-sm font-semibold">Navigate Bar Position</p>
                                <p className="text-xs" style={{ color: t.muted }}>
                                    Zero-lag 4-edge docking (`Bottom` / `Top` / `Left` / `Right`)
                                </p>
                            </div>
                            <div
                                className="inline-flex p-0.5 rounded-xl"
                                style={{
                                    backgroundColor: t.light
                                        ? "rgba(0,0,0,0.06)"
                                        : "rgba(255,255,255,0.06)",
                                }}
                            >
                                {(["Bottom", "Top", "Left", "Right"] as DockEdge[]).map((edge) => (
                                    <button
                                        key={edge}
                                        type="button"
                                        onClick={() => setDockEdge(edge)}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                                        style={{
                                            backgroundColor:
                                                dockEdge === edge
                                                    ? t.light
                                                        ? "#FFFFFF"
                                                        : "rgba(255,255,255,0.16)"
                                                    : "transparent",
                                            color: dockEdge === edge ? t.text : t.muted,
                                        }}
                                    >
                                        {edge}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Row 4: Toggle Floating 204px Keybind HUD */}
                        <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                            <div>
                                <p className="text-sm font-semibold">Compact 204px Keybind HUD</p>
                                <p className="text-xs" style={{ color: t.muted }}>
                                    Toggle the floating macOS utility panel preview below
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowKeybindHud((v) => !v)}
                                className="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all"
                                style={{
                                    backgroundColor: showKeybindHud ? t.accent : t.card,
                                    color: showKeybindHud ? "#FFFFFF" : t.text,
                                    border: `1px solid ${showKeybindHud ? t.accent : t.border}`,
                                }}
                            >
                                {showKeybindHud ? "Visible" : "Hidden"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* 3-Island Satin-Crystal Navigate Bar Preview */}
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <div className="h-11 px-3 rounded-full mac-glass flex items-center gap-3">
                        <Logo className="h-5 w-5" />
                        <Settings className="h-4 w-4 opacity-75" />
                        <button
                            type="button"
                            onClick={() => setShowKeybindHud((v) => !v)}
                            aria-label="Toggle Keybind HUD"
                            className="cursor-pointer opacity-80 hover:opacity-100"
                        >
                            <Command className="h-4 w-4" />
                        </button>
                    </div>

                    <div className="h-11 p-1 rounded-full mac-glass flex items-center gap-1">
                        {(["Sequoia", "Navigate", "Keybinds", "Settings"] as TabKey[]).map(
                            (tab) => (
                                <button
                                    key={tab}
                                    type="button"
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-3.5 h-9 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                                        activeTab === tab
                                            ? "bg-black/10 dark:bg-white/18 text-foreground shadow-sm"
                                            : "text-foreground/65 hover:text-foreground"
                                    }`}
                                >
                                    {tab}
                                </button>
                            ),
                        )}
                    </div>

                    <div className="h-11 px-3 rounded-full mac-glass flex items-center gap-3">
                        <Search className="h-4 w-4 opacity-75" />
                        <Layers className="h-4 w-4 opacity-75" />
                        <SlidersHorizontal className="h-4 w-4 opacity-75" />
                    </div>
                </div>

                {/* Floating Compact 204px Keybind HUD Preview */}
                {showKeybindHud && (
                    <div
                        className="w-[214px] rounded-[11px] mac-glass overflow-hidden text-left transition-all"
                        style={{
                            backgroundColor: t.light
                                ? "rgba(244,245,249,0.92)"
                                : "rgba(26,27,32,0.90)",
                            color: t.text,
                        }}
                    >
                        <div className="h-7 px-2.5 flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-1.5 font-semibold">
                                <Sparkles className="h-3 w-3 opacity-70" />
                                <span>Keybinds</span>
                                <span className="text-[10px] font-medium opacity-50">2/3</span>
                            </div>
                            <div className="flex items-center gap-1.5 opacity-70">
                                <button
                                    type="button"
                                    onClick={() => setHudCollapsed((c) => !c)}
                                    className="px-1 hover:opacity-100 cursor-pointer"
                                    aria-label="Collapse HUD"
                                >
                                    {hudCollapsed ? "⌄" : "⌃"}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowKeybindHud(false)}
                                    className="px-1 hover:opacity-100 cursor-pointer"
                                    aria-label="Close HUD"
                                >
                                    ×
                                </button>
                            </div>
                        </div>

                        {!hudCollapsed && (
                            <div className="border-t border-black/8 dark:border-white/10 p-1.5 flex flex-col gap-0.5 text-[11.5px]">
                                {[
                                    { title: "Menu Toggle", mode: "UI", key: "G", on: true },
                                    { title: "Silent Aim", mode: "TGL", key: "⇧R", on: glassToggle },
                                    { title: "Fly Boost", mode: "HLD", key: "Tab", on: false },
                                ].map((row) => (
                                    <div
                                        key={row.title}
                                        className="h-6 px-1.5 rounded-md flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/8"
                                    >
                                        <div className="flex items-center gap-1.5">
                                            <span
                                                className="h-1.5 w-1.5 rounded-full"
                                                style={{
                                                    backgroundColor: row.on ? t.green : "#8E8E93",
                                                    opacity: row.on ? 1 : 0.35,
                                                }}
                                            />
                                            <span
                                                className={
                                                    row.on ? "font-semibold" : "opacity-55 font-medium"
                                                }
                                            >
                                                {row.title}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <span className="text-[9.5px] font-semibold opacity-50">
                                                {row.mode}
                                            </span>
                                            <span className="min-w-5 px-1.5 h-[17px] rounded-[5px] border border-black/15 dark:border-white/20 bg-white/90 dark:bg-white/10 text-[10px] font-semibold flex items-center justify-center">
                                                {row.key}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
