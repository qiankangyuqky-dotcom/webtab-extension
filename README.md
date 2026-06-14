# WebTab Extension

A Chrome extension that replaces the default new tab page with a clean, minimal interface featuring a clock, search bar, and quick links to your most visited sites.

## Features

- Real-time clock with date display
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

## Project Structure

```
├── manifest.json      # Extension manifest (MV3)
├── newtab.html        # New tab page entry
├── newtab.css         # Styles
├── newtab.js          # Clock, search, quick links logic
└── icons/             # Extension icons
```
