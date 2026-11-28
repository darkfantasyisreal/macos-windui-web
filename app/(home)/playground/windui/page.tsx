"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    BookOpen,
    Command,
    Layers,
    Search,
    Settings,
    SlidersHorizontal,
} from "lucide-react";
import Logo from "@/components/Logo";

type DockEdge = "Bottom" | "Top" | "Left" | "Right";
type TabKey = "Sequoia" | "Navigate" | "Keybinds" | "Settings";

const PLAYGROUND_THEMES = {
    MacOS: {
        name: "MacOS Dark",
        pageBg: "#0e1014",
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
        pageBg: "#f3f4f6",
        bg: "#ffffff",
        card: "#f7f8fa",
        border: "rgba(0,0,0,0.09)",
        text: "#111318",
        muted: "#5c6370",
        accent: "#0066CC",
        green: "#34C759",
        light: true,
    },
    Midnight: {
        name: "Midnight",
        pageBg: "#0b1120",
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
        pageBg: "#1b0c12",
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
    const [themeKey, setThemeKey] = useState<ThemeKey>("Light");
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
            className="min-h-dvh w-full flex flex-col transition-colors duration-200"
            style={{ backgroundColor: t.pageBg, color: t.text }}
        >
            {/* Clean traditional toolbar */}
            <header
                className="w-full h-14 px-4 sm:px-6 border-b flex items-center justify-between gap-3"
                style={{ backgroundColor: t.bg, borderColor: t.border }}
            >
                <div className="flex items-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium hover:opacity-80 transition-opacity"
                        style={{ borderColor: t.border, color: t.text }}
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Home
                    </Link>
                    <Link
                        href="/docs/windui"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium hover:opacity-80 transition-opacity"
                        style={{ borderColor: t.border, color: t.text }}
                    >
                        <BookOpen className="h-3.5 w-3.5" />
                        Docs
                    </Link>
                </div>

                <div
                    className="flex flex-wrap items-center gap-1 p-1 rounded-lg border"
                    style={{ borderColor: t.border, backgroundColor: t.card }}
                >
                    {(Object.keys(PLAYGROUND_THEMES) as ThemeKey[]).map((key) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => setThemeKey(key)}
                            className="px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer"
                            style={{
                                backgroundColor:
                                    themeKey === key ? t.accent : "transparent",
                                color: themeKey === key ? "#FFFFFF" : t.muted,
                            }}
                        >
                            {PLAYGROUND_THEMES[key].name}
                        </button>
                    ))}
                </div>
            </header>

            <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 gap-5">
                <div
                    className="w-full max-w-3xl rounded-2xl p-5 sm:p-7 shadow-lg transition-all duration-200"
                    style={{
                        backgroundColor: t.bg,
                        border: `1px solid ${t.border}`,
                        color: t.text,
                    }}
                >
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

                    <div className="flex items-start justify-between gap-4 mb-5">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
                                {activeTab === "Sequoia" && "macOS Tahoe 26 Controls"}
                                {activeTab === "Navigate" && "4-Direction Navigate Bar"}
                                {activeTab === "Keybinds" && "Compact 204px Keybind HUD"}
                                {activeTab === "Settings" && "System Settings Preview"}
                            </h1>
                            <p className="text-xs sm:text-sm mt-0.5" style={{ color: t.muted }}>
                                Interactive browser sandbox — preview controls, dock edge, themes &amp; Keybind HUD.
                            </p>
                        </div>
                        <span
                            className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium"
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

                    <div
                        className="rounded-xl overflow-hidden divide-y"
                        style={{
                            backgroundColor: t.card,
                            border: `1px solid ${t.border}`,
                            borderColor: t.border,
                        }}
                    >
                        <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                            <div>
                                <p className="text-sm font-medium">Tahoe 26 Liquid Glass Toggle</p>
                                <p className="text-xs" style={{ color: t.muted }}>
                                    Press &amp; hold to preview crystal lens refraction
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
                                            ? "rgba(255,255,255,0.25)"
                                            : "#FFFFFF",
                                        backdropFilter: glassPressed ? "blur(8px)" : undefined,
                                        border: "1px solid rgba(255,255,255,0.85)",
                                        boxShadow: "0 2px 6px rgba(0,0,0,0.22)",
                                    }}
                                />
                            </button>
                        </div>

                        <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <p className="text-sm font-medium">Walk Speed</p>
                                <p className="text-xs" style={{ color: t.muted }}>
                                    Tactile capsule slider with readout pill
                                </p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span
                                    className="px-2.5 py-1 rounded-md text-xs font-semibold tabular-nums"
                                    style={{
                                        backgroundColor: t.bg,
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

                        <div className="px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <p className="text-sm font-medium">Navigate Bar Position</p>
                                <p className="text-xs" style={{ color: t.muted }}>
                                    4-direction edge docking (`Bottom` / `Top` / `Left` / `Right`)
                                </p>
                            </div>
                            <div
                                className="inline-flex p-0.5 rounded-lg border"
                                style={{ borderColor: t.border, backgroundColor: t.bg }}
                            >
                                {(["Bottom", "Top", "Left", "Right"] as DockEdge[]).map((edge) => (
                                    <button
                                        key={edge}
                                        type="button"
                                        onClick={() => setDockEdge(edge)}
                                        className="px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer"
                                        style={{
                                            backgroundColor:
                                                dockEdge === edge ? t.accent : "transparent",
                                            color: dockEdge === edge ? "#FFFFFF" : t.muted,
                                        }}
                                    >
                                        {edge}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                            <div>
                                <p className="text-sm font-medium">Compact 204px Keybind HUD</p>
                                <p className="text-xs" style={{ color: t.muted }}>
                                    Toggle the floating macOS utility panel preview below
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowKeybindHud((v) => !v)}
                                className="px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors"
                                style={{
                                    backgroundColor: showKeybindHud ? t.accent : t.bg,
                                    color: showKeybindHud ? "#FFFFFF" : t.text,
                                    border: `1px solid ${showKeybindHud ? t.accent : t.border}`,
                                }}
                            >
                                {showKeybindHud ? "Visible" : "Hidden"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* 3-Island Navigate Bar Preview */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                    <div
                        className="h-11 px-3 rounded-full border flex items-center gap-3 shadow-sm"
                        style={{ backgroundColor: t.bg, borderColor: t.border }}
                    >
                        <Logo className="h-5 w-5" />
                        <Settings className="h-4 w-4 opacity-70" />
                        <button
                            type="button"
                            onClick={() => setShowKeybindHud((v) => !v)}
                            aria-label="Toggle Keybind HUD"
                            className="cursor-pointer opacity-75 hover:opacity-100"
                        >
                            <Command className="h-4 w-4" />
                        </button>
                    </div>

                    <div
                        className="h-11 p-1 rounded-full border flex items-center gap-1 shadow-sm"
                        style={{ backgroundColor: t.bg, borderColor: t.border }}
                    >
                        {(["Sequoia", "Navigate", "Keybinds", "Settings"] as TabKey[]).map(
                            (tab) => (
                                <button
                                    key={tab}
                                    type="button"
                                    onClick={() => setActiveTab(tab)}
                                    className="px-3.5 h-9 rounded-full text-xs font-medium transition-colors cursor-pointer"
                                    style={{
                                        backgroundColor:
                                            activeTab === tab ? t.card : "transparent",
                                        color: activeTab === tab ? t.text : t.muted,
                                    }}
                                >
                                    {tab}
                                </button>
                            ),
                        )}
                    </div>

                    <div
                        className="h-11 px-3 rounded-full border flex items-center gap-3 shadow-sm"
                        style={{ backgroundColor: t.bg, borderColor: t.border }}
                    >
                        <Search className="h-4 w-4 opacity-70" />
                        <Layers className="h-4 w-4 opacity-70" />
                        <SlidersHorizontal className="h-4 w-4 opacity-70" />
                    </div>
                </div>

                {/* Compact 204px Keybind HUD Preview */}
                {showKeybindHud && (
                    <div
                        className="w-[214px] rounded-[11px] border shadow-lg overflow-hidden text-left"
                        style={{
                            backgroundColor: t.bg,
                            borderColor: t.border,
                            color: t.text,
                        }}
                    >
                        <div className="h-7 px-2.5 flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-1.5 font-semibold">
                                <span>⌘</span>
                                <span>Keybinds</span>
                                <span className="text-[10px] font-medium opacity-50">
                                    {glassToggle ? "2/3" : "1/3"}
                                </span>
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
                            <div
                                className="border-t p-1.5 flex flex-col gap-0.5 text-[11.5px]"
                                style={{ borderColor: t.border }}
                            >
                                {[
                                    { title: "Menu Toggle", mode: "UI", key: "G", on: true },
                                    { title: "Silent Aim", mode: "TGL", key: "⇧R", on: glassToggle },
                                    { title: "Fly Boost", mode: "HLD", key: "Tab", on: false },
                                ].map((row) => (
                                    <div
                                        key={row.title}
                                        className="h-6 px-1.5 rounded-md flex items-center justify-between"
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
                                            <span
                                                className="min-w-5 px-1.5 h-[17px] rounded-[5px] border text-[10px] font-semibold flex items-center justify-center"
                                                style={{
                                                    borderColor: t.border,
                                                    backgroundColor: t.card,
                                                }}
                                            >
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
