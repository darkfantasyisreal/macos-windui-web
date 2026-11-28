# MacOS WindUI Web

Official documentation, live interactive showcase, and browser playground for **[MacOS WindUI](https://github.com/darkfantasyisreal/Macos-Windui)** — an Apple macOS Tahoe 26 & Sequoia UI library for Roblox Luau.

- **Live Website:** https://darkfantasyisreal.github.io/macos-windui-web/
- **Library Repo:** https://github.com/darkfantasyisreal/Macos-Windui
- **Stack:** Next.js 15 (`output: "export"`), Fumadocs MDX, Tailwind CSS v4, Radix UI, Lucide Icons, Geist Sans

## Local Development

```bash
npm ci
npm run dev
```

## Production Static Export (GitHub Pages)

```bash
NODE_ENV=production NEXT_PUBLIC_BASE_PATH=/macos-windui-web npm run build
```

Pushing to `main` automatically builds and publishes `./out` to the `gh-pages` branch via `.github/workflows/deploy.yml`.
