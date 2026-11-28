const FALLBACK_VERSION = "1.6.66";

export async function getLatestVersion(): Promise<string> {
    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 3500);
        const res = await fetch(
            "https://api.github.com/repos/darkfantasyisreal/Macos-Windui/releases/latest",
            {
                headers: { Accept: "application/vnd.github.v3+json" },
                signal: controller.signal,
            },
        );
        clearTimeout(timeout);
        if (!res.ok) return FALLBACK_VERSION;
        const data = await res.json();
        return typeof data?.tag_name === "string" && data.tag_name.length > 0
            ? data.tag_name
            : FALLBACK_VERSION;
    } catch {
        return FALLBACK_VERSION;
    }
}
