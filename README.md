# WebTab Extension

A Chrome extension that replaces the default new tab page with a clean, minimal interface featuring a clock, search bar, and quick links to your most visited sites.

## Features

- Real-time clock with date display
- Current city weather (auto-detected via IP, no API key required)
- Google search / URL navigation
- Top sites quick links (auto-populated from your browsing history)
- Dark gradient theme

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
