# WebTab Extension · 猫咪主题

A Chrome extension that replaces the default new tab page with a cozy, hand-drawn **cat-themed** interface — a friendly ginger cat mascot, soft ambient animations, and the everyday essentials: clock, weather, search, and quick links.

## Features

- Hand-drawn SVG cat mascot that breathes, blinks, twitches its ears, and purrs when you pet it
- Ambient drifting paw prints in the background
- Real-time clock with date display
- Current city weather (auto-detected via IP, no API key required)
- Google search / URL navigation
- Top sites quick links using real site favicons (no generic letter badges)
- Warm cream day theme with a cozy plum night theme (follows system appearance)
- Respects `prefers-reduced-motion` — animations gracefully turn off

## Design Notes

- Color, type, and spacing are driven by CSS custom properties in `newtab.css`
- All motion stays on compositor-friendly properties (`transform` / `opacity`)
- Cat artwork is inline SVG, animated entirely with CSS

## Development

1. Open `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked" and select this directory
4. Open a new tab to see the extension in action

## Tech Stack

- Chrome Extension Manifest V3
- Vanilla HTML/CSS/JS (no build step)
- Chrome `topSites` API
- [ipapi.co](https://ipapi.co) for IP-based city lookup, [Open-Meteo](https://open-meteo.com) for weather (both free, no key)

## Project Structure

```
├── manifest.json      # Extension manifest (MV3)
├── newtab.html        # New tab page entry
├── newtab.css         # Styles
├── newtab.js          # Clock, search, quick links logic
├── weather.js         # Current-city weather widget (cached 30 min)
└── icons/             # Extension icons
```
