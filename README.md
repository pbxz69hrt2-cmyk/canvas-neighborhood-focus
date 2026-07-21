# Canvas Neighborhood Focus

Blur distant Obsidian Canvas nodes and invert edge labels around the current selection. Soft-focus for dense canvases (neighborhood of degree N).

> **Status:** public **beta**. Install with [BRAT](https://github.com/TfTHacker/obsidian42-brat). Not yet in the official Community Plugins directory.

## Install with BRAT (recommended for beta)

1. Install **BRAT** from Obsidian → Settings → Community plugins.
2. Enable BRAT.
3. Command palette → **BRAT: Add a beta plugin for testing**.
4. Paste this repository URL:

   `https://github.com/pbxz69hrt2-cmyk/canvas-neighborhood-focus`

5. Open Settings → Community plugins and enable **Canvas Neighborhood Focus**.
6. (Optional) In BRAT settings, enable automatic updates for beta plugins.

To pin a version: BRAT → frozen version → `0.1.0`.

## Manual install

1. Download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/pbxz69hrt2-cmyk/canvas-neighborhood-focus/releases).
2. Create the folder `<vault>/.obsidian/plugins/canvas-neighborhood-focus/`.
3. Copy the three files into that folder.
4. Reload Obsidian and enable the plugin.

## Usage

1. Open a Canvas.
2. Command palette → **Toggle neighborhood focus** (or enable it in plugin settings).
3. Select a text or file card.
4. Nodes outside the neighborhood blur; labels on edges of the selected node invert for contrast.

### Commands

| Command | Action |
| --- | --- |
| Toggle neighborhood focus | Enable / disable |
| Set neighborhood degree to 1 / 2 / 3 | Hops from selection |
| Neighborhood focus: status (debug) | Notice with seed / live edge counts |

### Settings

- **Enabled** — master switch
- **Degree (hops)** — `1` = direct neighbors only
- **Keep containing groups** — keep group frames that contain hot nodes



## Example vault

A minimal Obsidian vault that mirrors an **easy-review** workflow (2×2 matrix, `obs/` fichas, labeled edges):

```text
example-vault/
  Home.md                 # minimum setup + 60s tour
  easy-review/
    Easy-Review.canvas
    OBSERVACIONES.md
    obs/*.md
```

1. Obsidian → **Open folder as vault** → `example-vault/`.
2. Install this plugin via BRAT (see above).
3. Follow [[Home]] inside the vault.

Optional companions: **Meta Bind**, **Advanced Canvas** (deep links `[[Easy-Review#ID]]`).

## Requirements

- Obsidian `1.5.0+`
- Works with core Canvas; compatible with Advanced Canvas focus styling

## Privacy

Runs entirely locally. No network calls, no telemetry.

## Development

Plain JavaScript Obsidian plugin (no build step).

```text
main.js        plugin logic
styles.css     focus / label styles
manifest.json  plugin metadata
```

After editing, copy into your vault plugin folder or reinstall via BRAT, then reload Obsidian (`Cmd+R` / `Ctrl+R`).

## License

MIT — see [LICENSE](LICENSE).

## Roadmap

- [x] Beta via BRAT
- [ ] Submit to Obsidian Community Plugins directory
