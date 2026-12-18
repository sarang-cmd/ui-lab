/* ==========================================================================
   Meridian - page controller
   Loads three.js from a CDN with fallbacks, drives the scroll story, and
   switches to an illustrated edition if 3D cannot start.
   ========================================================================== */

import { createMeridianWatch } from "./watch.js";

const THREE_SOURCES = [
  "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js",
  "https://unpkg.com/three@0.169.0/build/three.module.js",
  "https://esm.sh/three@0.169.0",
];

const STRAPS = {
  saddle: { name: "Saddle", color: "#8b502c", dark: "#5b321b", stitch: "#e6d6b8" },
  ink: { name: "Ink", color: "#1d4154", dark: "#0f2532", stitch: "#e7dcc6" },
  moss: { name: "Moss", color: "#4b6342", dark: "#2b3a26", stitch: "#ece2c9" },
};

/* Copy visibility windows over the 0-1 scroll progress */
const CHAPTERS = [
  { id: "hero", in: [-0.1, -0.05], out: [0.074, 0.098] },
  { id: "crystal", in: [0.094, 0.123], out: [0.243, 0.265] },
  { id: "dial", in: [0.263, 0.291], out: [0.401, 0.423] },
  { id: "calibre", in: [0.421, 0.449], out: [0.575, 0.598] },
  { id: "strap", in: [0.598, 0.626], out: [0.745, 0.769] },
  { id: "finale", in: [0.79, 0.822], out: [2.0, 3.0] },
];

/* Each layer opens and closes on its own schedule: [start, open, close, end] */
const PART_WINDOWS = {
  crystal: [0.07, 0.155, 0.7, 0.8],
  bezel: [0.09, 0.175, 0.71, 0.81],
  dial: [0.215, 0.3, 0.7, 0.79],
  hands: [0.23, 0.315, 0.69, 0.78],
  movement: [0.17, 0.27, 0.75, 0.845],
  case: [0.14, 0.245, 0.77, 0.86],
  caseback: [0.12, 0.225, 0.79, 0.875],
  topStrap: [0.33, 0.45, 0.7, 0.79],
  bottomStrap: [0.33, 0.45, 0.7, 0.79],
};

/* Label visibility windows and leader offsets (desktop / compact) */
const LABEL_CONFIG = {
  crystal: { win: [0.092, 0.118, 0.24, 0.262], dx: 54, dy: -44, mdx: 16, mdy: -34 },
  bezel: { win: [0.092, 0.118, 0.24, 0.262], dx: 52, dy: 26, mdx: 16, mdy: 32 },
  dial: { win: [0.261, 0.289, 0.397, 0.419], dx: 60, dy: -36, mdx: 16, mdy: -30 },
  hands: { win: [0.27, 0.298, 0.397, 0.419], dx: 60, dy: -26, mdx: 16, mdy: -30 },
  calibre: { win: [0.419, 0.447, 0.57, 0.594], dx: 72, dy: 26, mdx: 16, mdy: 36 },
  balance: { win: [0.43, 0.46, 0.57, 0.594], dx: 64, dy: -8, mdx: 16, mdy: -26 },
  strap: { win: [0.598, 0.626, 0.738, 0.762], dx: 88, dy: -18, mdx: 16, mdy: -34 },
};

const FB_LAYERS = {
  topStrap: (e) => `translate(${(-30 * e).toFixed(2)} 0) rotate(${(-24 * e).toFixed(2)} 300 300)`,
  bottomStrap: (e) => `translate(${(30 * e).toFixed(2)} 0) rotate(${(-24 * e).toFixed(2)} 300 680)`,
  caseback: (e) => `translate(${(-10 * e).toFixed(2)} ${(245 * e).toFixed(2)})`,
  case: (e) => `translate(${(30 * e).toFixed(2)} ${(145 * e).toFixed(2)})`,
  movement: (e) => `translate(${(45 * e).toFixed(2)} ${(55 * e).toFixed(2)})`,
  dial: (e) => `translate(${(-50 * e).toFixed(2)} ${(-45 * e).toFixed(2)})`,
  hands: (e) => `translate(${(-45 * e).toFixed(2)} ${(-130 * e).toFixed(2)})`,
  bezel: (e) => `translate(${(-15 * e).toFixed(2)} ${(-235 * e).toFixed(2)})`,
  crystal: (e) => `translate(${(-8 * e).toFixed(2)} ${(-330 * e).toFixed(2)})`,
};

const FB_ANCHOR_IDS = {
  crystal: "fb-anchor-crystal",
  bezel: "fb-anchor-bezel",
  dial: "fb-anchor-dial",
  hands: "fb-anchor-hands",
  calibre: "fb-anchor-calibre",
  balance: "fb-anchor-balance",
  barrel: "fb-anchor-barrel",
  strap: "fb-anchor-strap",
};

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const env = (p, w) => smoothstep(w[0], w[1], p) * (1 - smoothstep(w[2], w[3], p));
const envWindow = (p, w) => smoothstep(w[0], w[1], p) * (1 - smoothstep(w[2], w[3], p));

/* --------------------------------------------------------------------------
   DOM
   -------------------------------------------------------------------------- */
const story = document.getElementById("story");
const sticky = document.getElementById("story-sticky");
const stage = document.getElementById("stage");
const canvas = document.getElementById("watch-canvas");
const loader = document.getElementById("loader");
const loaderSub = document.getElementById("loader-sub");
const fallbackEl = document.getElementById("fallback");
const fallbackMsg = document.getElementById("fallback-msg");
const fallbackArt = document.getElementById("fallback-art");
const fallbackRetry = document.getElementById("fallback-retry");
const leaders = document.getElementById("leaders");
const labelsRoot = document.getElementById("labels");
const orbit = document.getElementById("orbit");
const progressBar = document.getElementById("progress-bar");
const hudFill = document.getElementById("hud-fill");
const hudStep = document.getElementById("hud-step");
const hudHint = document.getElementById("hud-hint");
const topbar = document.getElementById("topbar");
const strapCurrent = document.getElementById("strap-current");

const chapterEls = {};
const labelEls = {};
const lbEls = {};
for (const key of Object.keys(FB_LAYERS)) {
  lbEls[key] = document.getElementById(key.startsWith("top") ? "fb-topstrap" : key.startsWith("bottom") ? "fb-bottomstrap" : `fb-${key}`);
}
document.querySelectorAll("[data-chapter]").forEach((el) => {
  chapterEls[el.dataset.chapter] = el;
});
document.querySelectorAll("[data-label]").forEach((el) => {
  labelEls[el.dataset.label] = el;
});

/* --------------------------------------------------------------------------
   State
   -------------------------------------------------------------------------- */
const state = {
  mode: "loading", // loading | 3d | fallback
  p: 0,
  targetP: 0,
  strap: "saddle",
  time: 0,
  start: 0,
  lastTs: 0,
  reducedMotion: false,
  pointerX: 0,
  pointerY: 0,
  smoothPX: 0,
  smoothPY: 0,
  visible: true,
  THREE: null,
};
let watch = null;
let layout = null;
let labelSizes = {};
let lastLeaderMarkup = "";
let lastHint = "";
const chapterState = CHAPTERS.map(() => ({ op: -1, active: null, vis: null }));

const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
state.reducedMotion = reduceQuery.matches;
if (reduceQuery.addEventListener) {
  reduceQuery.addEventListener("change", (e) => {
    state.reducedMotion = e.matches;
  });
}
const coarsePointer = window.matchMedia("(hover: none), (pointer: coarse)");

/* --------------------------------------------------------------------------
   Layout
   -------------------------------------------------------------------------- */
function computeLayout() {
  const W = Math.max(1, sticky.clientWidth || window.innerWidth);
  const H = Math.max(1, sticky.clientHeight || window.innerHeight);
  const headerH = topbar.offsetHeight || 74;
  const landscape = H < 520 && W > H * 1.25 && W < 1000;
  const phone = W < 820;
  const compact = phone || landscape || W < 1120;

  let cx, cy, regionTop, regionH, fitAssembled, fitExploded;
  let copyRight = 0;
  let labelBounds;

  if (landscape) {
    cx = W * 0.71;
    cy = headerH + (H - headerH) * 0.52;
    regionTop = headerH;
    regionH = H - headerH;
    fitAssembled = Math.min((H - headerH - 8) / 7.45, (W * 0.46) / 5.15);
    fitExploded = Math.min((H - headerH - 8) / 9.85, (W * 0.46) / 6.5);
    labelBounds = { left: W * 0.47 + 8, right: W - 10, top: headerH + 4, bottom: H - 10 };
  } else if (phone) {
    const short = H < 700;
    regionTop = headerH + 4;
    regionH = H * (short ? 0.495 : 0.47);
    cx = W * 0.5;
    cy = regionTop + regionH * 0.5;
    fitAssembled = Math.min((regionH * 0.99) / 7.45, (W * 0.93) / 5.15);
    // Shorter phones give the copy a little more room when the watch is fully open.
    fitExploded = Math.min((regionH * (short ? 0.9 : 1.0)) / 9.85, (W * 0.91) / 6.5);
    labelBounds = { left: 12, right: W - 12, top: headerH + 10, bottom: Math.min(regionTop + regionH + 28, H * 0.58) };
  } else {
    const narrow = W < 1120;
    cx = W * (narrow ? 0.695 : 0.675);
    cy = headerH + (H - headerH) * 0.52;
    regionTop = headerH;
    regionH = H - headerH;
    fitAssembled = Math.min(((H - headerH) * 0.86) / 7.4, (W * (narrow ? 0.32 : 0.35)) / 5.15);
    fitExploded = Math.min(((H - headerH) * 0.86) / 9.8, (W * (narrow ? 0.4 : 0.42)) / 6.5);
    const copyW = W > 1180 ? Math.min(W * 0.35, 478) : W > 1000 ? Math.min(W * 0.39, 450) : W * 0.42;
    copyRight = W * (W > 1000 ? 0.058 : 0.045) + copyW;
    const textSafe = W > 1180 ? Math.max(W * 0.37, W * 0.058 + 360) : W * (W > 1000 ? 0.058 : 0.045) + 360;
    labelBounds = { left: compact ? copyRight + 18 : textSafe, right: W - 26, top: headerH + 14, bottom: H - 42 };
  }

  return {
    W,
    H,
    headerH,
    landscape,
    phone,
    compact,
    cx,
    cy,
    regionTop,
    regionH,
    fitAssembled,
    fitExploded,
    labelBounds,
    copyRight,
    pxPerUnit: H / 17.201, // camera is 30 units away with a 32° vertical field of view
  };
}

function updateOrbit() {
  if (!orbit || !layout) return;
  const size = layout.compact
    ? Math.min(layout.W * 0.94, layout.H * 0.54)
    : Math.min(layout.W * 0.54, layout.H * 0.82);
  orbit.style.setProperty("--orbit-x", `${((layout.cx / layout.W) * 100).toFixed(2)}%`);
  orbit.style.setProperty("--orbit-y", `${((layout.cy / layout.H) * 100).toFixed(2)}%`);
  orbit.style.setProperty("--orbit-size", `${Math.round(size)}px`);
}

function measureLabels() {
  labelSizes = {};
  for (const id of Object.keys(labelEls)) {
    const el = labelEls[id];
    const hidden = layout.compact && el.dataset.priority === "low";
    labelSizes[id] = hidden ? { w: 0, h: 0 } : { w: el.offsetWidth, h: el.offsetHeight };
  }
}

function handleResize() {
  layout = computeLayout();
  if (layout.landscape) document.documentElement.style.setProperty("--header-h", `${layout.headerH}px`);
  if (watch) {
    const dpr = Math.min(window.devicePixelRatio || 1, layout.compact ? 1.85 : 2);
    watch.setSize(layout.W, layout.H, dpr);
  }
  updateOrbit();
  measureLabels();
}

/* --------------------------------------------------------------------------
   Strap picker
   -------------------------------------------------------------------------- */
function applyStrap(id, immediate = false) {
  const s = STRAPS[id];
  if (!s) return;
  state.strap = id;
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--strap-color", s.color);
  rootStyle.setProperty("--strap-dark", s.dark);
  rootStyle.setProperty("--strap-stitch", s.stitch);
  if (strapCurrent) strapCurrent.textContent = s.name;
  document.querySelectorAll("[data-strap]").forEach((btn) => {
    const on = btn.dataset.strap === id;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  if (watch) watch.setStrap(id, immediate);
  document.querySelectorAll("meta[name='theme-color']").forEach((m) => m.setAttribute("content", "#f1eee7"));
}

document.querySelectorAll("[data-strap]").forEach((btn) => {
  btn.addEventListener("click", () => applyStrap(btn.dataset.strap));
});

if (fallbackRetry) {
  fallbackRetry.addEventListener("click", () => window.location.reload());
}

/* --------------------------------------------------------------------------
   Pointer parallax
   -------------------------------------------------------------------------- */
window.addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType === "touch") return;
    state.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    state.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
  },
  { passive: true }
);
document.addEventListener("pointerleave", () => {
  state.pointerX = 0;
  state.pointerY = 0;
});
window.addEventListener("blur", () => {
  state.pointerX = 0;
  state.pointerY = 0;
});

/* --------------------------------------------------------------------------
   Copy, HUD and labels
   -------------------------------------------------------------------------- */
function chapterOpacity(p, ch) {
  const fin = smoothstep(ch.in[0], ch.in[1], p);
  const fout = 1 - smoothstep(ch.out[0], ch.out[1], p);
  return clamp(Math.min(fin, fout), 0, 1);
}

function updateCopyAndHud() {
  const p = state.p;
  let bestIdx = 0;
  let bestOp = -1;
  const ops = [];
  for (let i = 0; i < CHAPTERS.length; i++) {
    const ch = CHAPTERS[i];
    const el = chapterEls[ch.id];
    const op = chapterOpacity(p, ch);
    ops.push(op);
    if (op > bestOp) {
      bestOp = op;
      bestIdx = i;
    }
    const st = chapterState[i];
    if (Math.abs(op - st.op) > 0.002 || (op < 0.003 && st.op !== 0) || (op > 0.997 && st.op !== 1)) {
      st.op = op;
      el.style.opacity = op.toFixed(3);
      const vis = op > 0.003;
      if (vis !== st.vis) {
        st.vis = vis;
        el.style.visibility = vis ? "visible" : "hidden";
      }
      const shift = (1 - op) * (layout && layout.compact ? 14 : 24);
      el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
    }
  }
  for (let i = 0; i < CHAPTERS.length; i++) {
    const st = chapterState[i];
    const active = ops[i] > 0.5;
    if (active !== st.active) {
      st.active = active;
      chapterEls[CHAPTERS[i].id].classList.toggle("is-active", active);
      chapterEls[CHAPTERS[i].id].inert = !active;
    }
  }
  if (progressBar) progressBar.style.transform = `scaleX(${p.toFixed(4)})`;
  if (hudFill) hudFill.style.transform = `scaleX(${p.toFixed(4)})`;
  if (hudStep) {
    const stepText = String(bestIdx).padStart(2, "0");
    if (hudStep.textContent !== stepText) hudStep.textContent = stepText;
  }
  if (hudHint) {
    let hint = "Scroll to disassemble";
    if (p >= 0.864) hint = "Whole again";
    else if (p >= 0.68) hint = "Scroll to rebuild";
    else if (p >= 0.085) hint = "Layer by layer";
    if (hint !== lastHint) {
      lastHint = hint;
      hudHint.textContent = hint;
    }
  }
}

function updateLabelDom(ops, anchorGetter) {
  if (!layout) return;
  const mobile = layout.compact;
  const bounds = layout.labelBounds;
  const haloParts = [];
  const lineParts = [];
  const dotParts = [];
  const activeIds = Object.keys(LABEL_CONFIG);

  for (const id of activeIds) {
    const cfg = LABEL_CONFIG[id];
    const el = labelEls[id];
    if (!el) continue;
    const low = mobile && el.dataset.priority === "low";
    const op = low ? 0 : envWindow(state.p, cfg.win);
    if (op <= 0.004) {
      if (el.dataset.shown !== "0") {
        el.dataset.shown = "0";
        el.style.opacity = "0";
      }
      continue;
    }
    const size = labelSizes[id] || { w: 120, h: 30 };
    const [ax, ay] = anchorGetter(id);
    const side = el.dataset.side === "left" ? "left" : "right";
    let x;
    let y;
    if (mobile) {
      // Compact pill labels sit close to their anchor points.
      x = side === "left" ? ax - cfg.mdx : ax + cfg.mdx;
      y = ay + cfg.mdy;
      if (side === "left") {
        if (x - size.w < bounds.left) x = bounds.left + size.w;
        if (x > bounds.right) x = bounds.right;
      } else {
        if (x + size.w > bounds.right) x = bounds.right - size.w;
        if (x < bounds.left) x = bounds.left;
      }
    } else {
      // Wide screens: keep labels in clean side gutters beside the exploded stack.
      const zoom = computeZoom(state.p);
      const fitPx = lerp(layout.fitAssembled, layout.fitExploded, zoom);
      const halfW = fitPx * 3.12;
      if (side === "left") {
        x = layout.cx - halfW - 14;
        if (x > ax - 26) x = ax - 26;
        if (x - size.w < bounds.left) x = bounds.left + size.w;
        if (x > bounds.right) x = bounds.right;
      } else {
        x = layout.cx + halfW + 14;
        if (x < ax + 26) x = ax + 26;
        if (x + size.w > bounds.right) x = bounds.right - size.w;
        if (x < bounds.left) x = bounds.left;
      }
      y = ay + cfg.dy;
    }
    const halfH = size.h / 2;
    y = clamp(y, bounds.top + halfH, Math.max(bounds.top + halfH, bounds.bottom - halfH));

    const tx = side === "left" ? x - size.w : x;
    const ty = y - halfH;
    const inView = tx + size.w > bounds.left - 4 && tx < bounds.right + 4 && ty + size.h > bounds.top - 4 && ty < bounds.bottom + 4;

    if (!inView) {
      if (el.dataset.shown !== "0") {
        el.dataset.shown = "0";
        el.style.opacity = "0";
      }
      continue;
    }
    if (el.dataset.shown !== "1") el.dataset.shown = "1";
    el.style.opacity = op.toFixed(3);
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(${side === "left" ? "-100%" : "0"}, -50%)`;

    // Leader line: anchor → elbow → nearest edge of the label
    const edgeX = side === "left" ? x : x;
    const elbowX = side === "left" ? x + 14 : x - 14;
    const path = `M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${elbowX.toFixed(1)} ${y.toFixed(1)} L ${edgeX.toFixed(1)} ${y.toFixed(1)}`;
    haloParts.push(`<path class="leader-halo" d="${path}" opacity="${op.toFixed(2)}"/>`);
    lineParts.push(`<path d="${path}" opacity="${op.toFixed(2)}"/>`);
    dotParts.push(
      `<circle class="leader-ring" cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="6.5" opacity="${op.toFixed(2)}"/><circle class="leader-core" cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="2.6" opacity="${op.toFixed(2)}"/>`
    );
  }
  const markup = haloParts.length ? haloParts.join("") + lineParts.join("") + dotParts.join("") : "";
  if (markup !== lastLeaderMarkup) {
    lastLeaderMarkup = markup;
    leaders.innerHTML = markup;
  }
}

/* --------------------------------------------------------------------------
   Timeline helpers
   -------------------------------------------------------------------------- */
function computeParts(p) {
  const parts = {};
  for (const key of Object.keys(PART_WINDOWS)) parts[key] = env(p, PART_WINDOWS[key]);
  return parts;
}

function computeZoom(p) {
  return smoothstep(0.06, 0.4, p) * (1 - smoothstep(0.72, 0.88, p));
}

/* --------------------------------------------------------------------------
   3D frame
   -------------------------------------------------------------------------- */
const tmpVec = { v: null };
function anchor3D(id) {
  const THREE = state.THREE;
  if (!tmpVec.v) tmpVec.v = new THREE.Vector3();
  const a = watch.anchors[id];
  tmpVec.v.copy(a.local);
  a.object.localToWorld(tmpVec.v);
  tmpVec.v.project(watch.camera);
  return [(tmpVec.v.x * 0.5 + 0.5) * layout.W, (-tmpVec.v.y * 0.5 + 0.5) * layout.H];
}

function update3D(dt, elapsed) {
  const p = state.p;
  const partsE = computeParts(p);
  const zoom = computeZoom(p);
  watch.applyExplode(partsE);

  const fitPx = lerp(layout.fitAssembled, layout.fitExploded, zoom);
  const localCX = lerp(0.12, 0.0, zoom);
  const localCY = lerp(-0.04, -0.55, zoom);
  const originPxX = layout.cx - localCX * fitPx;
  const originPxY = layout.cy + localCY * fitPx;
  const pxPerUnit = layout.pxPerUnit;
  const worldX = (originPxX - layout.W / 2) / pxPerUnit;
  const worldY = (layout.H / 2 - originPxY) / pxPerUnit;
  const worldScale = fitPx / pxPerUnit;

  const reduced = state.reducedMotion;
  const wantPX = reduced || layout.compact ? 0 : clamp(state.pointerX, -1, 1);
  const wantPY = reduced || layout.compact ? 0 : clamp(state.pointerY, -1, 1);
  const pk = dt > 0 ? 1 - Math.exp(-dt * 3.5) : 1;
  state.smoothPX += (wantPX - state.smoothPX) * pk;
  state.smoothPY += (wantPY - state.smoothPY) * pk;

  watch.updateMotion(elapsed, dt, reduced);
  watch.setView({
    x: worldX,
    y: worldY,
    scale: worldScale,
    zoom,
    time: elapsed,
    parallaxX: state.smoothPX,
    parallaxY: state.smoothPY,
    reduced,
  });
  watch.root.updateMatrixWorld(true);
  watch.render();
  updateLabelDom(partsE, anchor3D);
}

/* --------------------------------------------------------------------------
   Fallback frame
   -------------------------------------------------------------------------- */
function updateFallback() {
  const partsE = computeParts(state.p);
  for (const key of Object.keys(FB_LAYERS)) {
    const el = lbEls[key];
    if (el) el.setAttribute("transform", FB_LAYERS[key](partsE[key]));
  }
  const stageRect = stage.getBoundingClientRect();
  const svg = fallbackArt;
  const anchorGetter = (id) => {
    const el = document.getElementById(FB_ANCHOR_IDS[id]);
    if (!el || !svg || !svg.createSVGPoint) return [0, 0];
    const pt = svg.createSVGPoint();
    pt.x = parseFloat(el.getAttribute("cx"));
    pt.y = parseFloat(el.getAttribute("cy"));
    const m = el.getScreenCTM();
    if (!m) return [0, 0];
    const p = pt.matrixTransform(m);
    return [p.x - stageRect.left, p.y - stageRect.top];
  };
  updateLabelDom(partsE, anchorGetter);
}

/* --------------------------------------------------------------------------
   Loader status
   -------------------------------------------------------------------------- */
function importWithTimeout(url, ms) {
  let timer;
  return Promise.race([
    import(/* webpackIgnore: true */ url),
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("Timed out")), ms);
    }),
  ]).finally(() => clearTimeout(timer));
}

async function loadThree() {
  const errors = [];
  for (let i = 0; i < THREE_SOURCES.length; i++) {
    const src = THREE_SOURCES[i];
    try {
      if (i > 0 && loaderSub) loaderSub.textContent = `Trying backup source ${i + 1} of ${THREE_SOURCES.length}…`;
      const mod = await importWithTimeout(src, 8000);
      if (mod && mod.WebGLRenderer) return mod;
      errors.push(`${src}: module has no WebGLRenderer`);
    } catch (err) {
      errors.push(`${src}: ${err && err.message ? err.message : "failed"}`);
      console.warn(`[Meridian] 3D source ${i + 1} unavailable.`, err);
    }
  }
  throw new Error(`All CDN sources failed. ${errors.join(" | ")}`);
}

function waitForFonts() {
  if (!document.fonts || !document.fonts.load) return Promise.resolve();
  const loads = [
    document.fonts.load('600 36px "DM Sans"'),
    document.fonts.load('400 15px "DM Mono"'),
    document.fonts.load('400 40px "Instrument Serif"'),
    document.fonts.load('italic 400 40px "Instrument Serif"'),
  ];
  return Promise.race([
    Promise.allSettled(loads),
    new Promise((resolve) => setTimeout(resolve, 1400)),
  ]);
}

/* --------------------------------------------------------------------------
   Mode switches
   -------------------------------------------------------------------------- */
function showFallback(reason, detail) {
  state.mode = "fallback";
  document.body.classList.remove("is-3d", "is-loading");
  document.body.classList.add("is-fallback");
  if (loader) loader.classList.add("is-hidden");
  if (fallbackMsg) {
    if (reason === "preview") fallbackMsg.textContent = "A preview of the illustrated edition.";
    else if (reason === "webgl") fallbackMsg.textContent = "This browser could not start WebGL. The drawing below still scrolls apart.";
    else fallbackMsg.textContent = "The 3D library could not be reached. The drawing below still scrolls apart.";
  }
  if (typeof console !== "undefined" && detail) console.warn("[Meridian] Using the illustrated edition:", detail);
  handleResize();
  lastLeaderMarkup = "";
  updateFallback();
  updateCopyAndHud();
}

async function boot() {
  if (typeof console !== "undefined") console.info("[Meridian] Loading three.js…");
  updateCopyAndHud();
  try {
    const THREE = await loadThree();
    state.THREE = THREE;
    if (loaderSub) loaderSub.textContent = "Setting the jewels…";
    await waitForFonts();
    if (loaderSub) loaderSub.textContent = "Assembling 94 parts…";
    // Let the loader paint before the synchronous model build
    await new Promise((resolve) => requestAnimationFrame(() => resolve()));
    watch = createMeridianWatch(THREE, canvas);
    handleResize();
    watch.setStrap(state.strap, true);
    state.mode = "3d";
    document.body.classList.remove("is-loading", "is-fallback");
    document.body.classList.add("is-3d");
    if (loader) loader.classList.add("is-hidden");
    lastLeaderMarkup = "";
    measureLabels();
    requestAnimationFrame(() => requestAnimationFrame(() => updateLabels3DOnce()));
  } catch (err) {
    const isWebgl = /webgl|context/i.test(String(err && err.message));
    showFallback(isWebgl ? "webgl" : "cdn", err);
  }
}

function updateLabels3DOnce() {
  if (state.mode !== "3d" || !watch) return;
  try {
    update3D(0, state.time);
  } catch (e) {
    // ignore transient frame errors during startup
  }
}

/* --------------------------------------------------------------------------
   Main loop
   -------------------------------------------------------------------------- */
function frame(ts) {
  window.requestAnimationFrame(frame);
  if (state.mode === "loading") {
    return;
  }
  if (!state.start) {
    state.start = ts;
    state.lastTs = ts;
  }
  const dt = clamp((ts - state.lastTs) / 1000, 0, 0.05);
  state.lastTs = ts;
  state.time = (ts - state.start) / 1000;

  // Scroll progress through the sticky story
  const rect = story.getBoundingClientRect();
  const viewH = sticky.clientHeight || window.innerHeight;
  const total = Math.max(1, story.offsetHeight - viewH);
  state.targetP = clamp(-rect.top / total, 0, 1);
  state.visible = rect.bottom > 0 && rect.top < window.innerHeight;
  const follow = state.reducedMotion ? 1 : 1 - Math.exp(-dt * 9.5);
  state.p += (state.targetP - state.p) * follow;
  if (Math.abs(state.targetP - state.p) < 0.00025) state.p = state.targetP;
  state.p = clamp(state.p, 0, 1);

  if (state.mode === "3d" && watch) {
    if (state.visible) {
      try {
        update3D(dt, state.time);
      } catch (err) {
        console.error("[Meridian] Render error:", err);
        showFallback("webgl", err);
        return;
      }
    }
  } else if (state.mode === "fallback") {
    if (state.visible) updateFallback();
  }
  updateCopyAndHud();
}

/* --------------------------------------------------------------------------
   Start
   -------------------------------------------------------------------------- */
function start() {
  applyStrap(state.strap, true);
  handleResize();
  window.addEventListener("resize", handleResize, { passive: true });
  window.addEventListener("orientationchange", () => setTimeout(handleResize, 120));
  if (window.ResizeObserver) {
    new ResizeObserver(handleResize).observe(sticky);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measureLabels();
      updateCopyAndHud();
    });
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get("fallback") === "1" || params.get("3d") === "off") {
    state.mode = "fallback";
    showFallback("preview");
    document.body.classList.remove("is-loading");
    window.requestAnimationFrame(frame);
    return;
  }
  window.requestAnimationFrame(frame);
  boot();
}

start();
