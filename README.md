# WebTab Extension 🐾

A Chrome extension that replaces the default new tab page with a **cozy cat
theme** — a napping ginger cat, a dusk-window backdrop, and a second ginger cat
that strolls along the bottom. Includes a clock, weather, search, and quick
links.

## Features

- A hand-drawn (pure SVG/CSS) ginger cat that breathes, blinks, swishes its
  tail, and perks up when you start a search
- Cozy dusk palette with a glowing moon, twinkling stars, and drifting dust motes
- A second cat that strolls back and forth across the bottom of the page
- Real-time clock with date display
- Current city weather (auto-detected via IP, no API key required)
- Google search / URL navigation
- Top sites quick links with real site favicons (paw fallback — no generic
  letter chips)
- Respects `prefers-reduced-motion` (animations and the strolling cat pause)

## Development

1. Open `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked" and select this directory
4. Open a new tab to meet the cat

## Tech Stack

- Chrome Extension Manifest V3
- Vanilla HTML/CSS/JS (no build step) — the cat is inline SVG animated with CSS
- Chrome `topSites` API
- [ipapi.co](https://ipapi.co) for IP-based city lookup, [Open-Meteo](https://open-meteo.com) for weather (both free, no key)

## Project Structure

```
├── manifest.json      # Extension manifest (MV3)
├── newtab.html        # New tab page — backdrop, cat SVG, layout
├── newtab.css         # Cat theme tokens + animations
├── newtab.js          # Clock, search, quick links, ambient backdrop
├── weather.js         # Current-city weather widget (cached 30 min)
└── icons/             # Cat-paw extension icons (paw.svg → icon{16,48,128}.png)
```

## Customizing the look

All colors, timings, and easings live as CSS custom properties in the `:root`
block of `newtab.css` (`--ginger`, `--bg-top`, `--ease-cozy`, …). Tweak those to
restyle the whole theme. To regenerate the paw icons after editing
`icons/paw.svg`:

```bash
cd icons
for s in 16 48 128; do rsvg-convert -w $s -h $s paw.svg -o icon$s.png; done
```
