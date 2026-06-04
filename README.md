# RMIT Chess Club Poster

A self-contained A4 HTML poster for the RMIT Chess Club, covering weekly meetup sessions and the monthly "Battle of Kings" tournament.

## Files

| File | Description |
|------|-------------|
| `rmit_chess_club_poster.html` | The poster (open in a browser to preview) |
| `screenshot.mjs` | Puppeteer script to regenerate the PNG |
| `tr-ee-9Tva1Z-qrcode-white.png` | QR code image (white, links to Linktree) |

## Exporting to PNG

Requires [Node.js](https://nodejs.org/) (v18+).

1. Install dependencies (first time only):
   ```bash
   npm install
   ```

2. Generate the PNG:
   ```bash
   node screenshot.mjs
   ```

This outputs `rmit_chess_club_poster.png` at 1588 × 2246 px (A4 @ 2× device scale).
