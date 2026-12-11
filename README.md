# Scratching Post Zil

A Firefox extension that reskins [Scratch](https://scratch.mit.edu) in dark green and replaces the Scratch logo with an animated cat.

## Features

- **Dark theme** — navigation, footer, boxes, cards, modals, and inputs switch to a dark palette on scratch.mit.edu.
- **Green effect** — green accents everywhere: glowing links and buttons, green selection color, green scrollbars, and a subtle green tint overlay across the page.
- **Animated cat logo** — every Scratch logo is swapped for an animated SVG cat (blinking eyes, swishing tail, pulsing glow).
- **Popup toggle** — the toolbar button opens a switch to turn the theme on/off per browser; logos restore to the originals when off.
- **Editor aware** — on `/projects/editor` the scratch-gui chrome (menu bar, panels, tabs, workspace background) is themed separately and the stage, blocks, and their text keep their native colors so projects render exactly as intended.

## Install (temporary, for testing)

1. Open Firefox and go to `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…**.
3. Select `manifest.json` from this folder.

## Install (permanent)

Package the folder as a ZIP (excluding `.git`) and sign it on [addons.mozilla.org](https://addons.mozilla.org/developers/) or install with `web-ext run`:

```bash
npx web-ext run --source-dir .
```

## Files

| File | Purpose |
| --- | --- |
| `manifest.json` | Firefox WebExtension manifest (MV2) |
| `theme.css` | Dark green theme, gated on `html[data-spz="on"]` |
| `content.js` | Applies the theme state and swaps logos for the animated cat |
| `assets/cat.svg` | Animated cat logo (SMIL: blink, tail wag, glow) |
| `popup/` | Toolbar popup with the on/off switch |
| `icons/` | Toolbar / store icons |
