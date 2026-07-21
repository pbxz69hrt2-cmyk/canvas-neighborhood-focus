/*
  Canvas Neighborhood Focus
  -------------------------
  When a canvas node is selected, blur everything outside its
  undirected neighborhood and invert labels on edges of the seed.
*/

const { Plugin, PluginSettingTab, Setting, Notice } = require("obsidian");

const DEFAULT_SETTINGS = {
  enabled: true,
  degree: 1,
  dimWhenNothingSelected: false,
  includeGroups: true,
  pollMs: 150,
};

const STYLE_ID = "hex-nb-focus-style";

const INJECTED_CSS = `
.canvas-wrapper.hex-nb-focus-on.hex-nb-has-selection .canvas-node:not(.hex-focus-hot){
  filter:blur(8px) saturate(.35) brightness(.72)!important;opacity:.45!important}
.canvas-wrapper.hex-nb-focus-on.hex-nb-has-selection .canvas-edges>g:not(.hex-focus-hot){
  filter:blur(8px)!important;opacity:.25!important}
.canvas-wrapper.hex-nb-focus-on.hex-nb-has-selection .canvas-path-label-wrapper>.canvas-path-label:not(.hex-focus-hot):not(.hex-focus-edge-live),
.canvas-wrapper.hex-nb-focus-on.hex-nb-has-selection .canvas-path-label:not(.hex-focus-hot):not(.hex-focus-edge-live){
  filter:blur(8px)!important;opacity:.2!important}
.canvas-wrapper.hex-nb-focus-on .canvas-node.hex-focus-hot,
.canvas-wrapper.hex-nb-focus-on .canvas-edges>g.hex-focus-hot{
  filter:none!important;opacity:1!important}
.canvas-wrapper.hex-nb-focus-on .canvas-node.hex-focus-seed{
  box-shadow:0 0 0 2px var(--interactive-accent),0 0 22px color-mix(in srgb,var(--interactive-accent) 55%,transparent);
  z-index:6}
.canvas-wrapper.hex-nb-focus-on.hex-nb-has-selection .canvas-path-label.hex-focus-edge-live,
.canvas-wrapper.hex-nb-focus-on.hex-nb-has-selection .canvas-path-label-wrapper.hex-focus-edge-live>.canvas-path-label,
.canvas-wrapper.hex-nb-focus-on.hex-nb-has-selection textarea.canvas-path-label.hex-focus-edge-live,
.canvas-wrapper.hex-nb-focus-on.hex-nb-has-selection .canvas-path-label-wrapper.hex-focus-edge-live textarea{
  filter:none!important;opacity:1!important;
  background-color:var(--text-normal)!important;
  color:var(--background-primary)!important;
  -webkit-text-fill-color:var(--background-primary)!important;
  border:1px solid var(--text-normal)!important;
  border-radius:4px!important;font-weight:700!important;
  box-shadow:0 0 0 1px var(--background-primary),0 0 12px color-mix(in srgb,var(--text-normal) 35%,transparent);
  z-index:8}
`.trim();

function isCanvasView(view) {
  return !!(view && (view.getViewType?.() === "canvas" || view.canvas));
}

function getActiveCanvasView(app) {
  try {
    const leaf = app.workspace.activeLeaf ?? app.workspace.getMostRecentLeaf?.();
    if (leaf && isCanvasView(leaf.view)) return leaf.view;
  } catch (_) {
    /* ignore */
  }

  try {
    for (const l of app.workspace.getLeavesOfType("canvas")) {
      if (isCanvasView(l.view)) return l.view;
    }
  } catch (_) {
    /* ignore */
  }

  let found = null;
  try {
    app.workspace.iterateAllLeaves((l) => {
      if (!found && isCanvasView(l.view)) found = l.view;
    });
  } catch (_) {
    /* ignore */
  }
  return found;
}

function nodeId(n) {
  if (n == null) return null;
  if (typeof n === "string") return n;
  return n.id ?? n?.node?.id ?? n?.unknownData?.id ?? null;
}

function listFromMap(maybeMap) {
  if (!maybeMap) return [];
  if (typeof maybeMap.values === "function") return [...maybeMap.values()];
  if (Array.isArray(maybeMap)) return maybeMap;
  return Object.values(maybeMap);
}

function edgeData(e) {
  try {
    if (typeof e?.getData === "function") return e.getData() || {};
  } catch (_) {
    /* ignore */
  }
  return e?.unknownData || e?.data || {};
}

function edgeEndpoints(e) {
  const data = edgeData(e);
  const from =
    e?.from?.node?.id ??
    e?.fromNode ??
    data.fromNode ??
    e?.from?.id ??
    e?.side1?.node?.id ??
    null;
  const to =
    e?.to?.node?.id ??
    e?.toNode ??
    data.toNode ??
    e?.to?.id ??
    e?.side2?.node?.id ??
    null;
  return [from, to];
}

function buildAdjacency(canvas) {
  const adj = new Map();
  const add = (a, b) => {
    if (!a || !b) return;
    if (!adj.has(a)) adj.set(a, new Set());
    if (!adj.has(b)) adj.set(b, new Set());
    adj.get(a).add(b);
    adj.get(b).add(a);
  };
  for (const e of listFromMap(canvas.edges)) {
    const [from, to] = edgeEndpoints(e);
    add(from, to);
  }
  return adj;
}

function neighborhood(adj, seeds, degree) {
  const keep = new Set(seeds);
  let frontier = new Set(seeds);
  for (let d = 0; d < degree; d++) {
    const next = new Set();
    for (const id of frontier) {
      const neigh = adj.get(id);
      if (!neigh) continue;
      for (const n of neigh) {
        if (!keep.has(n)) {
          keep.add(n);
          next.add(n);
        }
      }
    }
    frontier = next;
    if (frontier.size === 0) break;
  }
  return keep;
}

function edgeEl(e) {
  return e?.lineGroupEl ?? e?.path ?? e?.line ?? null;
}

function nodeEl(n, wrapper) {
  if (!n) return null;
  if (n.nodeEl) return n.nodeEl;
  if (n.containerEl) return n.containerEl;
  if (n.el) return n.el;
  const id = n.id;
  if (!id) return null;
  const root = wrapper || document;
  return (
    root.querySelector?.(`.canvas-node[data-node-id="${CSS.escape(id)}"]`) ||
    root.querySelector?.(`.canvas-node[data-id="${CSS.escape(id)}"]`) ||
    document.querySelector(`.canvas-node[data-node-id="${id}"]`) ||
    null
  );
}

function collectSelection(canvas, wrapper) {
  const seedIds = new Set();

  const selection = canvas.selection;
  let items = [];
  try {
    if (selection) {
      if (typeof selection.values === "function") items = [...selection.values()];
      else if (typeof selection[Symbol.iterator] === "function") items = [...selection];
      else if (Array.isArray(selection)) items = selection;
    }
  } catch (_) {
    items = [];
  }

  for (const item of items) {
    const id = nodeId(item);
    if (!id) continue;
    // Selected edge → use its endpoints as seeds
    if (item?.from?.node || item?.to?.node || typeof item?.getData === "function") {
      const [a, b] = edgeEndpoints(item);
      if (a && canvas.nodes?.get?.(a)) seedIds.add(a);
      if (b && canvas.nodes?.get?.(b)) seedIds.add(b);
      // If it really is a node, also keep id
      if (canvas.nodes?.get?.(id)) seedIds.add(id);
      continue;
    }
    seedIds.add(id);
  }

  // DOM fallback: Obsidian marks selection with .is-selected / .is-focused
  if (seedIds.size === 0 && wrapper) {
    wrapper
      .querySelectorAll(".canvas-node.is-selected, .canvas-node.is-focused")
      .forEach((el) => {
        const id =
          el.getAttribute("data-node-id") ||
          el.getAttribute("data-id") ||
          el.id;
        if (id) seedIds.add(id);
      });
  }

  return [...seedIds];
}

function labelElsForEdge(e, wrapper) {
  const out = [];
  const push = (el) => {
    if (el && el.classList && !out.includes(el)) out.push(el);
  };
  push(e?.labelElement?.textareaEl);
  push(e?.labelElement?.wrapperEl);
  push(e?.labelElement?.labelEl);
  if (e?.labelElement?.wrapperEl?.querySelectorAll) {
    e.labelElement.wrapperEl
      .querySelectorAll(".canvas-path-label, textarea")
      .forEach(push);
  }
  // Global fallback: match by label text
  const data = edgeData(e);
  const label = data.label || e?.label;
  if (label && wrapper) {
    wrapper.querySelectorAll(".canvas-path-label").forEach((el) => {
      const text = (el.value != null ? el.value : el.textContent || "").trim();
      if (text === String(label).trim()) push(el);
      const wrap = el.closest?.(".canvas-path-label-wrapper");
      if (wrap) push(wrap);
    });
  }
  return out;
}

function applyLiveLabelStyle(el, on) {
  if (!el?.style) return;
  if (on) {
    el.style.setProperty("filter", "none", "important");
    el.style.setProperty("opacity", "1", "important");
    el.style.setProperty("background-color", "var(--text-normal)", "important");
    el.style.setProperty("color", "var(--background-primary)", "important");
    el.style.setProperty("-webkit-text-fill-color", "var(--background-primary)", "important");
    el.style.setProperty("border", "1px solid var(--text-normal)", "important");
    el.style.setProperty("border-radius", "4px", "important");
    el.style.setProperty("font-weight", "700", "important");
    el.style.setProperty("z-index", "8", "important");
  } else {
    for (const prop of [
      "filter",
      "opacity",
      "background-color",
      "color",
      "-webkit-text-fill-color",
      "border",
      "border-radius",
      "font-weight",
      "z-index",
    ]) {
      el.style.removeProperty(prop);
    }
  }
}

class CanvasNeighborhoodFocusPlugin extends Plugin {
  async onload() {
    const saved = (await this.loadData()) || {};
    this.settings = Object.assign({}, DEFAULT_SETTINGS, saved);
    // Heal stuck-off installs from earlier sessions
    if (saved.enabled === false && saved._userDisabled !== true) {
      this.settings.enabled = true;
      await this.saveData({ ...this.settings, _userDisabled: false });
    }
    this._lastSig = "";

    this.addCommand({
      id: "toggle-neighborhood-focus",
      name: "Toggle neighborhood focus",
      callback: async () => {
        this.settings.enabled = !this.settings.enabled;
        await this.saveData({
          ...this.settings,
          _userDisabled: !this.settings.enabled,
        });
        const report = this.refresh(true);
        new Notice(
          this.settings.enabled
            ? `Neighborhood focus ON · seeds=${report.seeds} liveEdges=${report.live} (degree ${this.settings.degree})`
            : "Neighborhood focus OFF"
        );
      },
    });

    this.addCommand({
      id: "neighborhood-focus-status",
      name: "Neighborhood focus: status (debug)",
      callback: () => {
        const report = this.refresh(true);
        new Notice(
          `enabled=${this.settings.enabled} canvas=${report.hasCanvas} seeds=${report.seeds} hot=${report.hot} live=${report.live}`,
          8000
        );
        console.info("[canvas-neighborhood-focus]", report);
      },
    });

    for (const d of [1, 2, 3]) {
      this.addCommand({
        id: `set-degree-${d}`,
        name: `Set neighborhood degree to ${d}`,
        callback: async () => {
          this.settings.degree = d;
          await this.saveData(this.settings);
          const report = this.refresh(true);
          new Notice(`Degree=${d} · seeds=${report.seeds} live=${report.live}`);
        },
      });
    }

    this.addSettingTab(new NeighborhoodSettingTab(this.app, this));

    this.registerDomEvent(document, "pointerup", () => this.refresh());
    this.registerDomEvent(document, "keyup", () => this.refresh());
    this.registerDomEvent(document, "click", () => {
      window.setTimeout(() => this.refresh(true), 0);
    });
    this.registerEvent(
      this.app.workspace.on("active-leaf-change", () => this.refresh(true))
    );
    this.registerEvent(
      this.app.workspace.on("layout-change", () => this.refresh(true))
    );
    try {
      this.registerEvent(
        this.app.workspace.on("advanced-canvas:selection-changed", () =>
          this.refresh(true)
        )
      );
    } catch (_) {
      /* Advanced Canvas optional */
    }

    this.registerInterval(
      window.setInterval(() => this.refresh(), this.settings.pollMs)
    );

    this._ensureInjectedCss();
    this.refresh(true);
    console.info(
      "[canvas-neighborhood-focus] loaded · enabled=",
      this.settings.enabled
    );
  }

  onunload() {
    this.clearAll();
    document.getElementById(STYLE_ID)?.remove();
  }

  _ensureInjectedCss() {
    let el = document.getElementById(STYLE_ID);
    if (!el) {
      el = document.createElement("style");
      el.id = STYLE_ID;
      document.head.appendChild(el);
    }
    el.textContent = INJECTED_CSS;
  }

  clearAll() {
    document
      .querySelectorAll(
        ".hex-focus-dim, .hex-focus-hot, .hex-focus-seed, .hex-focus-edge-live"
      )
      .forEach((el) => {
        el.classList.remove(
          "hex-focus-dim",
          "hex-focus-hot",
          "hex-focus-seed",
          "hex-focus-edge-live"
        );
        applyLiveLabelStyle(el, false);
      });
    document.querySelectorAll(".canvas-wrapper.hex-nb-focus-on").forEach((el) => {
      el.classList.remove("hex-nb-focus-on", "hex-nb-has-selection");
      delete el.dataset.hexNbFocus;
    });
    this._lastSig = "";
  }

  refresh(force = false) {
    const report = {
      hasCanvas: false,
      seeds: 0,
      hot: 0,
      live: 0,
      error: null,
    };
    try {
      return this._refreshInner(force, report);
    } catch (err) {
      report.error = String(err?.message || err);
      console.error("[canvas-neighborhood-focus] refresh failed", err);
      return report;
    }
  }

  _refreshInner(force, report) {
    this._ensureInjectedCss();

    const view = getActiveCanvasView(this.app);
    if (!view || !view.canvas) {
      if (force) this.clearAll();
      return report;
    }
    report.hasCanvas = true;
    const canvas = view.canvas;
    const wrapper =
      canvas.wrapperEl ??
      view.containerEl?.querySelector?.(".canvas-wrapper") ??
      view.contentEl?.querySelector?.(".canvas-wrapper") ??
      document.querySelector(".workspace-leaf.mod-active .canvas-wrapper");

    if (!this.settings.enabled) {
      this.clearAll();
      return report;
    }

    if (wrapper) {
      wrapper.classList.add("hex-nb-focus-on");
      wrapper.dataset.hexNbFocus = "true";
    }

    const seedIds = collectSelection(canvas, wrapper);
    report.seeds = seedIds.length;

    const sig = `${this.settings.enabled}|${this.settings.degree}|${seedIds
      .slice()
      .sort()
      .join(",")}`;
    if (!force && sig === this._lastSig) {
      return report;
    }
    this._lastSig = sig;

    const nodes = listFromMap(canvas.nodes);

    if (wrapper) {
      wrapper.classList.toggle(
        "hex-nb-has-selection",
        seedIds.length > 0 || this.settings.dimWhenNothingSelected
      );
    }

    if (seedIds.length === 0) {
      if (!this.settings.dimWhenNothingSelected) {
        for (const n of nodes) {
          const el = nodeEl(n, wrapper);
          if (!el) continue;
          el.classList.remove(
            "hex-focus-dim",
            "hex-focus-hot",
            "hex-focus-seed",
            "hex-focus-edge-live"
          );
        }
        this._clearEdges(canvas, wrapper);
        return report;
      }
    }

    const adj = buildAdjacency(canvas);
    const keep =
      seedIds.length === 0
        ? new Set()
        : neighborhood(adj, seedIds, this.settings.degree);
    for (const id of seedIds) keep.add(id);

    if (this.settings.includeGroups) {
      for (const n of nodes) {
        const type = n?.unknownData?.type ?? n?.getData?.()?.type;
        const isGroup = type === "group" || n?.isGroup;
        if (!isGroup) continue;
        const gx = n.x,
          gy = n.y,
          gw = n.width,
          gh = n.height;
        if (gx == null) continue;
        for (const m of nodes) {
          if (!keep.has(m.id) || m.id === n.id) continue;
          const mx = m.x + (m.width || 0) / 2;
          const my = m.y + (m.height || 0) / 2;
          if (mx >= gx && mx <= gx + gw && my >= gy && my <= gy + gh) {
            keep.add(n.id);
            break;
          }
        }
      }
    }

    report.hot = keep.size;

    for (const n of nodes) {
      const el = nodeEl(n, wrapper);
      if (!el) continue;
      const id = n.id;
      const isSeed = seedIds.includes(id);
      const isHot = keep.has(id);
      el.classList.toggle("hex-focus-seed", isSeed);
      el.classList.toggle("hex-focus-hot", isHot);
      el.classList.toggle("hex-focus-dim", !isHot);
    }

    const seedSet = new Set(seedIds);
    let liveCount = 0;
    for (const e of listFromMap(canvas.edges)) {
      const [a, b] = edgeEndpoints(e);
      const hot = !!(a && b && keep.has(a) && keep.has(b));
      const live = !!(a && b && (seedSet.has(a) || seedSet.has(b)));
      if (live) liveCount += 1;

      const structural = [edgeEl(e), e?.lineGroupEl, e?.lineEndGroupEl].filter(
        Boolean
      );
      for (const el of structural) {
        el.classList.toggle("hex-focus-hot", hot || live);
        el.classList.toggle("hex-focus-dim", !(hot || live));
        el.classList.toggle("hex-focus-edge-live", live);
      }

      for (const lab of labelElsForEdge(e, wrapper)) {
        lab.classList.toggle("hex-focus-hot", hot || live);
        lab.classList.toggle("hex-focus-dim", !(hot || live));
        lab.classList.toggle("hex-focus-edge-live", live);
        // Inline backup: Obsidian often rewrites path-label classes on render
        applyLiveLabelStyle(lab, live);
      }
    }
    report.live = liveCount;
    return report;
  }

  _clearEdges(canvas, wrapper) {
    for (const e of listFromMap(canvas.edges)) {
      const els = [
        edgeEl(e),
        e?.lineGroupEl,
        e?.lineEndGroupEl,
        ...labelElsForEdge(e, wrapper),
      ].filter(Boolean);
      for (const el of els) {
        el.classList?.remove(
          "hex-focus-hot",
          "hex-focus-dim",
          "hex-focus-edge-live"
        );
        applyLiveLabelStyle(el, false);
      }
    }
  }
}

class NeighborhoodSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "Canvas Neighborhood Focus" });
    containerEl.createEl("p", {
      text: "Must be Enabled, then select a text/file card on the canvas. Use command “Neighborhood focus: status” if nothing happens.",
    });

    new Setting(containerEl)
      .setName("Enabled")
      .setDesc("Blur nodes outside the neighborhood of the selection.")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enabled).onChange(async (v) => {
          this.plugin.settings.enabled = v;
          await this.plugin.saveData({
            ...this.plugin.settings,
            _userDisabled: !v,
          });
          this.plugin.refresh(true);
        })
      );

    new Setting(containerEl)
      .setName("Degree (hops)")
      .setDesc("1 = only direct neighbors · 2 = wider · 3 = widest.")
      .addSlider((s) =>
        s
          .setLimits(1, 3, 1)
          .setValue(this.plugin.settings.degree)
          .setDynamicTooltip()
          .onChange(async (v) => {
            this.plugin.settings.degree = v;
            await this.plugin.saveData(this.plugin.settings);
            this.plugin.refresh(true);
          })
      );

    new Setting(containerEl)
      .setName("Keep containing groups")
      .setDesc("If a hot node sits inside a group, keep the group visible.")
      .addToggle((t) =>
        t.setValue(this.plugin.settings.includeGroups).onChange(async (v) => {
          this.plugin.settings.includeGroups = v;
          await this.plugin.saveData(this.plugin.settings);
          this.plugin.refresh(true);
        })
      );
  }
}

module.exports = CanvasNeighborhoodFocusPlugin;
