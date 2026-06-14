# WebTab Extension

A Chrome extension that replaces the default new tab page with a polished, glassmorphism interface — an animated aurora backdrop, a large clock, search, quick links, and a set of handy widgets.

## Features

- Time-aware greeting + real-time clock (with seconds) and date
- Current city weather (auto-detected via IP, no API key required)
- Multi-engine search (Google / Bing / DuckDuckGo) with URL navigation; the chosen engine is remembered
- Top sites quick links with real favicons (auto-populated from your browsing history)
- **Focus timer** — a 25-minute Pomodoro with an animated progress ring and a finish chime
- **Daily quote** — a fresh line each visit via [hitokoto](https://hitokoto.cn) (key-less, with offline fallback)
- **Notes** — an auto-saving scratchpad stored locally
- "Midnight Aurora" theme: animated gradient, subtle grain, layered glass cards, reduced-motion aware

## Development

1. Open `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked" and select this directory
4. Open a new tab to see the extension in action

## Tech Stack

- Chrome Extension Manifest V3
- Vanilla HTML/CSS/JS (no build step)
- Chrome `topSites` API
- [ipapi.co](https://ipapi.co) for IP-based city lookup, [Open-Meteo](https://open-meteo.com) for weather, [hitokoto](https://hitokoto.cn) for quotes (all free, no key)

## Project Structure

```
├── manifest.json      # Extension manifest (MV3)
├── newtab.html        # New tab page entry
├── newtab.css         # Styles + design tokens (Midnight Aurora theme)
├── newtab.js          # Greeting, clock, search, quick links logic
├── widgets.js         # Focus timer, daily quote, notes widgets
├── weather.js         # Current-city weather widget (cached 30 min)
└── icons/             # Extension icons
```
