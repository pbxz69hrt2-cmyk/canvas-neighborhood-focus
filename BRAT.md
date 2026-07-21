# BRAT beta checklist

Repo: `https://github.com/pbxz69hrt2-cmyk/canvas-neighborhood-focus`

## Tester install

1. Install BRAT.
2. **BRAT: Add a beta plugin for testing**
3. URL: `https://github.com/pbxz69hrt2-cmyk/canvas-neighborhood-focus`
4. Enable **Canvas Neighborhood Focus**.

## Publishing a new beta

1. Bump `version` in `manifest.json` (`x.y.z` only).
2. Commit and push to `main`.
3. Create a GitHub Release whose **tag** equals that version.
4. Attach `main.js`, `manifest.json`, `styles.css`.
5. Mark the release as **Pre-release** while in beta.
6. Testers: BRAT → Check for updates / reinstall.

Current beta tag: `0.1.0`


## Example vault

Open `example-vault/` as an Obsidian vault and follow `Home.md` for the minimum setup and a 60s tour of the easy-review demo canvas.
