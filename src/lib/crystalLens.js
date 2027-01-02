// Crystal lens bypass — phase 1.
//
// Browsers cannot refract live DOM in CSS: `backdrop-filter` offers blur /
// saturation / contrast, but no displacement. Chromium, however, honours an
// SVG filter reference in `backdrop-filter: url(#id)`, so we can bend the
// backdrop at each glass element's rim with an `feDisplacementMap` driven by
// a generated edge map (see `displacementMap` below) — the same read as the
// WebGL crystal tile on the Home hero, applied to live UI.
//
// Progressive enhancement, deliberately conservative:
// - Chromium-engine browsers only (Chrome / Edge / Android Chrome). Safari
//   and Firefox keep the plain CSS crystal materials untouched, because
//   their `url()` backdrop support is absent or unverified.
// - The element's computed backdrop-filter (from the .glass* classes) is
//   preserved verbatim after the url(); removing the class/inline style
//   restores the exact previous rendering.
// - `?lens=off` in the URL disables it entirely (on-device A/B check).
// - Mobile data-saver connections skip it (backdrop filters repaint on
//   scroll; start with persistent chrome — nav, top bar, home tiles, the
//   hero CTA — before considering scrolling card lists).
//
// Displacement maps are cached by bucketed size + radius, so route changes
// and scrolls reuse a small set of filters.

const SVG_NS = 'http://www.w3.org/2000/svg';
const BUCKET = 16;

function bypassSupported() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    if (new URLSearchParams(window.location.search).get('lens') === 'off') return false;
  } catch {
    return false;
  }
  if (window.navigator?.connection?.saveData) return false;
  const ua = window.navigator.userAgent || '';
  // Chromium engine only: Chrome, Edge and Android Chrome expose a working
  // `backdrop-filter: url(#id)` today. Everything else keeps the CSS glass.
  return /Chrom(e|ium)\//.test(ua) && !/OPR\/|YaBrowser/.test(ua);
}

const clamp01 = (v) => Math.min(1, Math.max(0, v));
// 1 at the edge, 0 once `edge` px inside, smooth at both ends.
const pull = (dist, edge) => {
  const t = clamp01(dist / edge);
  return 1 - t * t * (3 - 2 * t);
};

/**
 * Edge displacement map for a w×h box: neutral grey (128,128) in the clear
 * centre; inside the rim band the R/G channels offset sampling toward the
 * centre, pooling light at the edge like the crystal tile's bent rim.
 * Returns { url, scale } where scale is the feDisplacementMap scale whose
 * maximum shift equals maxShift px.
 */
function displacementMap(w, h) {
  const edge = Math.max(8, Math.min(w, h) * 0.24);
  const maxShift = Math.min(26, Math.max(5, edge * 0.55));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const { data } = img;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = pull(x, edge) - pull(w - 1 - x, edge);
      const ny = pull(y, edge) - pull(h - 1 - y, edge);
      const i = (y * w + x) * 4;
      data[i] = Math.round(128 + nx * 127);
      data[i + 1] = Math.round(128 + ny * 127);
      data[i + 2] = 0;
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return { url: canvas.toDataURL('image/png'), scale: maxShift * 2 };
}

const bucket = (v) => Math.max(BUCKET, Math.round(v / BUCKET) * BUCKET);

/**
 * Tag glass elements with the `lens` class; this module bends their
 * backdrop rim. Returns a cleanup function that restores the original
 * styles and removes the injected SVG.
 */
export function initCrystalLens() {
  if (!bypassSupported()) return () => {};

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  const defs = document.createElementNS(SVG_NS, 'defs');
  svg.appendChild(defs);
  document.body.appendChild(svg);

  const filters = new Map(); // key -> filter id
  let filterSeq = 0;

  function filterFor(w, h, radius) {
    const key = `${w}x${h}x${radius}`;
    const existing = filters.get(key);
    if (existing) return existing;

    const { url, scale } = displacementMap(w, h);
    const id = `crystal-lens-${filterSeq++}`;
    const filter = document.createElementNS(SVG_NS, 'filter');
    filter.setAttribute('id', id);
    filter.setAttribute('x', '-20%');
    filter.setAttribute('y', '-20%');
    filter.setAttribute('width', '140%');
    filter.setAttribute('height', '140%');
    filter.setAttribute('color-interpolation-filters', 'sRGB');

    const image = document.createElementNS(SVG_NS, 'feImage');
    image.setAttribute('href', url);
    image.setAttribute('x', '0');
    image.setAttribute('y', '0');
    image.setAttribute('width', String(w));
    image.setAttribute('height', String(h));
    image.setAttribute('preserveAspectRatio', 'none');
    image.setAttribute('result', 'crystal-map');

    const disp = document.createElementNS(SVG_NS, 'feDisplacementMap');
    disp.setAttribute('in', 'SourceGraphic');
    disp.setAttribute('in2', 'crystal-map');
    disp.setAttribute('scale', String(scale));
    disp.setAttribute('xChannelSelector', 'R');
    disp.setAttribute('yChannelSelector', 'G');

    filter.appendChild(image);
    filter.appendChild(disp);
    defs.appendChild(filter);
    filters.set(key, id);
    return id;
  }

  const originals = new Map(); // el -> computed backdrop-filter before override
  const tracked = new Set();

  function apply(el) {
    const rect = el.getBoundingClientRect();
    if (rect.width < 8 || rect.height < 8) return;
    if (!originals.has(el)) {
      const orig = getComputedStyle(el).backdropFilter;
      if (!orig || orig === 'none') return;
      originals.set(el, orig);
    }
    const radius = Math.round((parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0) / 4) * 4;
    const id = filterFor(bucket(rect.width), bucket(rect.height), radius);
    el.style.backdropFilter = `url(#${id}) ${originals.get(el)}`;
    el.dataset.lens = id;
  }

  const resizeObserver = typeof ResizeObserver !== 'undefined'
    ? new ResizeObserver((entries) => {
        for (const entry of entries) apply(entry.target);
      })
    : null;

  function track(el) {
    if (tracked.has(el)) return;
    tracked.add(el);
    apply(el);
    resizeObserver?.observe(el);
  }

  function scan(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    root.querySelectorAll('.lens').forEach(track);
  }

  scan(document);

  const mutationObserver = typeof MutationObserver !== 'undefined'
    ? new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) {
            if (node.nodeType !== 1) continue;
            if (node.classList?.contains('lens')) track(node);
            scan(node);
          }
        }
      })
    : null;
  mutationObserver?.observe(document.body, { childList: true, subtree: true });

  return function destroyCrystalLens() {
    mutationObserver?.disconnect();
    resizeObserver?.disconnect();
    for (const el of originals.keys()) {
      el.style.backdropFilter = '';
      delete el.dataset.lens;
    }
    originals.clear();
    tracked.clear();
    filters.clear();
    svg.remove();
  };
}
