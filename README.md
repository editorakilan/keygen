# KeyWeave — Offline Password Pattern Studio

A 100% offline, client-side password generator web application (`file://` ready — no server required) built with Web Crypto (`crypto.getRandomValues` + SHA-256).

**Repository:** https://github.com/editorakilan/keygen

## Features
- **Auto Pattern Engine**: Dynamically synthesizes irregular, non-clustered high-entropy masks (18–28 chars) across 6 profiles (`Adaptive Hardened`, `Syllable + Entropy`, `Vault Ultra`, `Segmented Key`, `Mixed Alphanumeric`, `Surprise Mix`).
- **1Password Style**:
  - **Memorable**: Word count slider (`3–10`), separators (`Hyphens`, `Random Numbers 0–9`, `Periods`, `Underscores`, `Spaces`, `None`), capitalization, and **Word Pool** choices (`English + Tanglish`, `English + Tamil (தமிழ்)`, `Tamil Only (தமிழ்)`, `All Mix`, `Tanglish Only`, `English Only`).
  - **Random**: Length (`8–64`), Numbers, Symbols, and Easy-to-Read mode.
  - **PIN**: Numeric `4–12` digit PINs.
- **From User Text (Live Auto-Generate & Combos)**:
  - Always-accessible **User Text Combo** bar (e.g. `Thalaiva` or Tamil `தலைவா`) that weaves grapheme-safe fragments with CSPRNG blocks.
  - Supports **Text Combo Mix**, **Smart Transform**, and deterministic **SHA-256 Derive**.
- **Pattern Mask Builder**: Positional token mask editor (`U`, `l`, `L`, `d`/`9`, `s`/`!`, `A`, `H`, `h`, `C`, `c`, `V`, `v`, `*`, `{literal}`) with presets.
- **Copy, Batch & History**: Color-coded password display, 1-click Copy, `×5` batch generator, real-time entropy & crack-time meter, and searchable/pinnable local history with JSON export.

## Usage (Offline)
Open `index.html` directly in any modern browser (Chrome, Edge, Firefox) — no build step or localhost server required.

## Development & Tests
```bash
npm run build   # Rebuilds app.bundle.js from src/
npm test        # Runs unit tests via node --test
```
