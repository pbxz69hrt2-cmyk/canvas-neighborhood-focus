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

`example-vault/` recreates an **adversarial / easy-review** workflow: findings laid out on a **2×2 critical–urgent matrix** (Eisenhower-style) to prioritize work, plus `obs/` fichas, labeled edges, review dropdowns, and neighborhood focus.

**This plugin alone is not enough for that demo.** Open `example-vault/Home.md` for the full checklist. Summary:

### Core Obsidian (required for the example)

| Core / setting | Role |
| --- | --- |
| **Canvas** | The review graph |
| **Properties** | Frontmatter (`EstadoRevision`, tags, …) |
| **Page preview** | Hover previews on wikilinks |
| **Live Preview** (Editor → default editing mode) | Meta Bind dropdowns work properly |

### This plugin

| Plugin | Role |
| --- | --- |
| **Canvas Neighborhood Focus** (this repo, via BRAT) | Soft-focus neighborhood + inverted live edge labels |

### Automation (required for ficha → canvas loop)

| Dependency | Role |
| --- | --- |
| **Meta Bind** | Dropdown writes `EstadoRevision` |
| **Shell Commands** | Runs `sync_estado_canvas.py` on ficha save |
| **Python 3** on the host | Required by the sync script |

### UI improvements (recommended)

| Plugin | Role |
| --- | --- |
| **Advanced Canvas** | `[[Easy-Review#ID]]` deep links, richer edges/export |
| **Enhanced Canvas** | Canvas UX polish on dense boards |
| **Colored Tags** | Visual tag taxonomy (`sev/P0`, `urgente`, …) |

```text
example-vault/
  Home.md                 # full setup (Spanish) + 60s tour
  obs/*.md                # review fichas
  easy-review/
    Easy-Review.canvas
    OBSERVACIONES.md
    sync_estado_canvas.py
```

1. Obsidian → **Open folder as vault** → `example-vault/`.
2. Enable the core plugins / Live Preview above.
3. Install companions + this plugin (BRAT).
4. Follow `Home.md`.

## Requirements

- Obsidian `1.5.0+`
- Core **Canvas** (always). For the example vault, also **Properties**, **Page preview**, and editor **Live Preview**.
- Example automation: **Meta Bind**, **Shell Commands**, host **Python 3**.
- Example UI: **Advanced Canvas**, **Enhanced Canvas**, **Colored Tags** (recommended).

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
