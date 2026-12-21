/* @ds-bundle: {"format":3,"namespace":"SinaSchnebeltDesignSystem_a145a1","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"d3dae7fa5c95","components/core/Badge.jsx":"219a32688bfe","components/core/Button.jsx":"ec57bd167a94","components/core/Card.jsx":"44698b027e10","components/core/Input.jsx":"a71ca36e7333","ui_kits/website/image-slot.js":"9309434cb09c","ui_kits/website/page-angebot.jsx":"842bff4bc96a","ui_kits/website/page-home.jsx":"fbdca51a480f","ui_kits/website/page-kontakt.jsx":"387912ac8d0d","ui_kits/website/page-ueber.jsx":"6072ecf74a5e","ui_kits/website/shared.jsx":"be7899db2b65"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SinaSchnebeltDesignSystem_a145a1 = window.SinaSchnebeltDesignSystem_a145a1 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Avatar — circular profile image or initials.
 * Used in testimonials, author bylines, the about section.
 */
function Avatar({
  src,
  alt = '',
  name,
  size = 48,
  style = {},
  ...rest
}) {
  const initials = name ? name.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() : '';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: size,
      height: size,
      borderRadius: 'var(--radius-full, 9999px)',
      overflow: 'hidden',
      background: 'var(--primary-pale, #e2f6d5)',
      color: 'var(--ink-deep, #163300)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', system-ui, sans-serif",
      fontWeight: 600,
      fontSize: Math.round(size * 0.36),
      flexShrink: 0,
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small status pill.
 * Positive, negative, neutral and brand variants.
 */
function Badge({
  variant = 'positive',
  style = {},
  children,
  ...rest
}) {
  const variants = {
    positive: {
      background: 'var(--primary-pale, #e2f6d5)',
      color: 'var(--positive-deep, #054d28)'
    },
    negative: {
      background: 'var(--negative-bg, #320707)',
      color: '#fff'
    },
    neutral: {
      background: 'var(--canvas-soft, #e8ebe6)',
      color: 'var(--ink, #0e0f0c)'
    },
    brand: {
      background: 'var(--primary, #9fe870)',
      color: 'var(--on-primary, #0e0f0c)'
    },
    warning: {
      background: 'var(--warning, #ffd11a)',
      color: 'var(--warning-content, #4a3b1c)'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      fontFamily: "'Inter', system-ui, sans-serif",
      fontSize: '14px',
      lineHeight: '20px',
      fontWeight: 600,
      borderRadius: 'var(--radius-pill, 9999px)',
      padding: '4px 12px',
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the brand's primary action control.
 * Lime-green pill for primary, sage for secondary, ink-outline for tertiary.
 * Canonical 24px (radius-xl) pill geometry; never sharp corners.
 */
function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  children,
  style = {},
  ...rest
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: "'Inter', system-ui, sans-serif",
    fontWeight: 600,
    border: '1px solid transparent',
    borderRadius: 'var(--radius-xl, 24px)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.45 : 1,
    transition: 'background-color .15s ease, transform .08s ease, color .15s ease',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : 'auto'
  };
  const sizes = {
    sm: {
      fontSize: '14px',
      lineHeight: '20px',
      padding: '8px 16px'
    },
    md: {
      fontSize: '16px',
      lineHeight: '24px',
      padding: '12px 24px'
    },
    lg: {
      fontSize: '16px',
      lineHeight: '24px',
      padding: '16px 32px'
    }
  };
  const variants = {
    primary: {
      background: 'var(--primary, #3cb179)',
      color: 'var(--on-primary, #0e0f0c)'
    },
    secondary: {
      background: 'var(--canvas-soft, #e8ebe6)',
      color: 'var(--ink, #0e0f0c)'
    },
    tertiary: {
      background: 'var(--canvas, #fff)',
      color: 'var(--ink, #0e0f0c)',
      borderColor: 'var(--ink, #0e0f0c)'
    },
    dark: {
      background: 'var(--ink, #0e0f0c)',
      color: 'var(--primary, #9fe870)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    style: {
      ...base,
      ...sizes[size],
      ...variants[variant],
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.97)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the brand's surface primitive.
 * White by default; sage / pale-green / dark feature variants.
 * Canonical 24px radius; elevation comes from surface contrast, not shadow.
 */
function Card({
  variant = 'content',
  padding,
  style = {},
  children,
  ...rest
}) {
  const variants = {
    content: {
      background: 'var(--canvas, #fff)',
      color: 'var(--ink, #0e0f0c)'
    },
    sage: {
      background: 'var(--canvas-soft, #e8ebe6)',
      color: 'var(--ink, #0e0f0c)'
    },
    green: {
      background: 'var(--primary-pale, #e2f6d5)',
      color: 'var(--ink, #0e0f0c)'
    },
    dark: {
      background: 'var(--ink, #0e0f0c)',
      color: 'var(--primary, #9fe870)'
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderRadius: 'var(--radius-xl, 24px)',
      padding: padding || 'var(--space-xl, 24px)',
      fontFamily: "'Inter', system-ui, sans-serif",
      fontSize: '16px',
      lineHeight: '24px',
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — canonical text field. 1px ink border, 12px radius.
 * Optional label and helper text.
 */
function Input({
  label,
  helper,
  id,
  style = {},
  ...rest
}) {
  const inputId = id || (label ? `in-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: "'Inter', system-ui, sans-serif"
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: '14px',
      lineHeight: '20px',
      fontWeight: 600,
      color: 'var(--ink, #0e0f0c)'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    style: {
      background: 'var(--canvas, #fff)',
      color: 'var(--ink, #0e0f0c)',
      border: '1px solid var(--ink, #0e0f0c)',
      borderRadius: 'var(--radius-md, 12px)',
      padding: '12px 16px',
      fontSize: '16px',
      lineHeight: '24px',
      fontFamily: 'inherit',
      outline: 'none',
      width: '100%',
      boxSizing: 'border-box',
      ...style
    }
  }, rest)), helper && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '12px',
      lineHeight: '16px',
      color: 'var(--mute, #868685)'
    }
  }, helper));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/image-slot.js
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
/* BEGIN USAGE */
/**
 * <image-slot> — user-fillable image placeholder.
 *
 * Drop this into a deck, mockup, or page wherever you want the user to
 * supply an image. You control the slot's shape and size; the user fills it
 * by dragging an image file onto it (or clicking to browse). The dropped
 * image persists across reloads via a .image-slots.state.json sidecar —
 * same read-via-fetch / write-via-window.omelette pattern as
 * design_canvas.jsx, so the filled slot shows on share links, downloaded
 * zips, and PPTX export. Outside the omelette runtime the slot is read-only.
 *
 * The host bridge only allows sidecar writes at the project root, so the
 * HTML that uses this component is assumed to live at the project root too
 * (same constraint as design_canvas.jsx).
 *
 * Attributes:
 *   id           Persistence key. REQUIRED for the drop to survive reload —
 *                every slot on the page needs a distinct id.
 *   shape        'rect' | 'rounded' | 'circle' | 'pill'   (default 'rounded')
 *                'circle' applies 50% border-radius; on a non-square slot
 *                that's an ellipse — set equal width and height for a true
 *                circle.
 *   radius       Corner radius in px for 'rounded'.       (default 12)
 *   mask         Any CSS clip-path value. Overrides `shape` — use this for
 *                hexagons, blobs, arbitrary polygons.
 *   fit          object-fit: cover | contain | fill.       (default 'cover')
 *                With cover (the default) double-clicking the filled slot
 *                enters a reframe mode: the whole image spills past the mask
 *                (translucent outside, opaque inside), drag to reposition,
 *                corner-drag to scale. The crop persists alongside the image
 *                in the sidecar. contain/fill stay static.
 *   position     object-position for fit=contain|fill.     (default '50% 50%')
 *   placeholder  Empty-state caption.                      (default 'Drop an image')
 *   src          Optional initial/fallback image URL. A user drop overrides
 *                it; clearing the drop reveals src again.
 *
 * Size and layout come from ordinary CSS on the element — width/height
 * inline or from a parent grid — so it composes with any layout.
 *
 * Usage:
 *   <image-slot id="hero"   style="width:800px;height:450px" shape="rounded" radius="20"
 *               placeholder="Drop a hero image"></image-slot>
 *   <image-slot id="avatar" style="width:120px;height:120px" shape="circle"></image-slot>
 *   <image-slot id="kite"   style="width:300px;height:300px"
 *               mask="polygon(50% 0, 100% 50%, 50% 100%, 0 50%)"></image-slot>
 */
/* END USAGE */

(() => {
  const STATE_FILE = '.image-slots.state.json';
  // 2× a ~600px slot in a 1920-wide deck — retina-sharp without making the
  // sidecar enormous. A 1200px WebP at q=0.85 is ~150-300KB.
  const MAX_DIM = 1200;
  // Raster formats only. SVG is excluded (can carry script; createImageBitmap
  // on SVG blobs is inconsistent). GIF is excluded because the canvas
  // re-encode keeps only the first frame, so an animated GIF would silently
  // go still — better to reject than surprise.
  const ACCEPT = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];

  // ── Shared sidecar store ────────────────────────────────────────────────
  // One fetch + immediate write-on-change for every <image-slot> on the
  // page. Reads via fetch() so viewing works anywhere the HTML and sidecar
  // are served together; writes go through window.omelette.writeFile, which
  // the host allowlists to *.state.json basenames only.
  const subs = new Set();
  let slots = {};
  // ids explicitly cleared before the sidecar fetch resolved — otherwise
  // the merge below can't tell "never set" from "just deleted" and would
  // resurrect the sidecar's stale value.
  const tombstones = new Set();
  let loaded = false;
  let loadP = null;
  function load() {
    if (loadP) return loadP;
    loadP = fetch(STATE_FILE).then(r => r.ok ? r.json() : null).then(j => {
      // Merge: sidecar loses to any in-memory change that raced ahead of
      // the fetch (drop or clear) so neither is clobbered by hydration.
      if (j && typeof j === 'object') {
        const merged = Object.assign({}, j, slots);
        // A framing-only write that raced ahead of hydration must not
        // drop a user image that's only on disk — inherit u from the
        // sidecar for any in-memory entry that lacks one.
        for (const k in slots) {
          if (merged[k] && !merged[k].u && j[k]) {
            merged[k].u = typeof j[k] === 'string' ? j[k] : j[k].u;
          }
        }
        for (const id of tombstones) delete merged[id];
        slots = merged;
      }
      tombstones.clear();
    }).catch(() => {}).then(() => {
      loaded = true;
      subs.forEach(fn => fn());
    });
    return loadP;
  }

  // Serialize writes so two near-simultaneous drops on different slots
  // can't reorder at the backend and leave the sidecar with only the
  // first. A save requested mid-flight just marks dirty and re-fires on
  // completion with the then-current slots.
  let saving = false;
  let saveDirty = false;
  function save() {
    if (saving) {
      saveDirty = true;
      return;
    }
    const w = window.omelette && window.omelette.writeFile;
    if (!w) return;
    saving = true;
    Promise.resolve(w(STATE_FILE, JSON.stringify(slots))).catch(() => {}).then(() => {
      saving = false;
      if (saveDirty) {
        saveDirty = false;
        save();
      }
    });
  }
  const S_MAX = 5;
  const clampS = s => Math.max(1, Math.min(S_MAX, s));

  // Normalize a stored slot value. Pre-reframe sidecars stored a bare
  // data-URL string; newer ones store {u, s, x, y}. Either shape is valid.
  function getSlot(id) {
    const v = slots[id];
    if (!v) return null;
    return typeof v === 'string' ? {
      u: v,
      s: 1,
      x: 0,
      y: 0
    } : v;
  }
  function setSlot(id, val) {
    if (!id) return;
    if (val) {
      slots[id] = val;
      tombstones.delete(id);
    } else {
      delete slots[id];
      if (!loaded) tombstones.add(id);
    }
    subs.forEach(fn => fn());
    // A drop is rare + high-value — write immediately so nav-away can't lose
    // it. Gate on the initial read so we don't overwrite a sidecar we haven't
    // merged yet; the merge in load() keeps this change once the read lands.
    if (loaded) save();else load().then(save);
  }

  // ── Image downscale ─────────────────────────────────────────────────────
  // Encode through a canvas so the sidecar carries resized bytes, not the
  // raw upload. Longest side is capped at 2× the slot's rendered width
  // (retina) and at MAX_DIM. WebP keeps alpha and is ~10× smaller than PNG
  // for photos, so there's no need for per-image format picking.
  async function toDataUrl(file, targetW) {
    const bitmap = await createImageBitmap(file);
    try {
      const cap = Math.min(MAX_DIM, Math.max(1, Math.round(targetW * 2)) || MAX_DIM);
      const scale = Math.min(1, cap / Math.max(bitmap.width, bitmap.height));
      const w = Math.max(1, Math.round(bitmap.width * scale));
      const h = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
      return canvas.toDataURL('image/webp', 0.85);
    } finally {
      bitmap.close && bitmap.close();
    }
  }

  // ── Custom element ──────────────────────────────────────────────────────
  const stylesheet = ':host{display:inline-block;position:relative;vertical-align:top;' + '  font:13px/1.3 system-ui,-apple-system,sans-serif;color:rgba(0,0,0,.55);width:240px;height:160px}' + '.frame{position:absolute;inset:0;overflow:hidden;background:rgba(0,0,0,.04)}' +
  // .frame img (clipped) and .spill (unclipped ghost + handles) share the
  // same left/top/width/height in frame-%, computed by _applyView(), so the
  // inside-mask crop and the outside-mask spill stay pixel-aligned.
  '.frame img{position:absolute;max-width:none;transform:translate(-50%,-50%);' + '  -webkit-user-drag:none;user-select:none;touch-action:none}' +
  // Reframe mode (double-click): the full image spills past the mask. The
  // spill layer is sized to the IMAGE bounds so its corners are where the
  // resize handles belong. The ghost <img> inside is translucent; the real
  // clipped <img> underneath shows the opaque in-mask crop.
  '.spill{position:absolute;transform:translate(-50%,-50%);display:none;z-index:1;' + '  cursor:grab;touch-action:none}' + ':host([data-panning]) .spill{cursor:grabbing}' + '.spill .ghost{position:absolute;inset:0;width:100%;height:100%;opacity:.35;' + '  pointer-events:none;-webkit-user-drag:none;user-select:none;' + '  box-shadow:0 0 0 1px rgba(0,0,0,.2),0 12px 32px rgba(0,0,0,.2)}' + '.spill .handle{position:absolute;width:12px;height:12px;border-radius:50%;' + '  background:#fff;box-shadow:0 0 0 1.5px #c96442,0 1px 3px rgba(0,0,0,.3);' + '  transform:translate(-50%,-50%)}' + '.spill .handle[data-c=nw]{left:0;top:0;cursor:nwse-resize}' + '.spill .handle[data-c=ne]{left:100%;top:0;cursor:nesw-resize}' + '.spill .handle[data-c=sw]{left:0;top:100%;cursor:nesw-resize}' + '.spill .handle[data-c=se]{left:100%;top:100%;cursor:nwse-resize}' + ':host([data-reframe]){z-index:10}' + ':host([data-reframe]) .spill{display:block}' + ':host([data-reframe]) .frame{box-shadow:0 0 0 2px #c96442}' + '.empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;' + '  justify-content:center;gap:6px;text-align:center;padding:12px;box-sizing:border-box;' + '  cursor:pointer;user-select:none}' + '.empty svg{opacity:.45}' + '.empty .cap{max-width:90%;font-weight:500;letter-spacing:.01em}' + '.empty .sub{font-size:11px}' + '.empty .sub u{text-underline-offset:2px;text-decoration-color:rgba(0,0,0,.25)}' + '.empty:hover .sub u{color:rgba(0,0,0,.75);text-decoration-color:currentColor}' + ':host([data-over]) .frame{outline:2px solid #c96442;outline-offset:-2px;' + '  background:rgba(201,100,66,.10)}' + '.ring{position:absolute;inset:0;pointer-events:none;border:1.5px dashed rgba(0,0,0,.25);' + '  transition:border-color .12s}' + ':host([data-over]) .ring{border-color:#c96442}' + ':host([data-filled]) .ring{display:none}' +
  // Controls sit BELOW the mask (top:100%), absolutely positioned so the
  // author-declared slot height is unaffected. The gap is padding, not a
  // top offset, so the hover target stays contiguous with the frame.
  '.ctl{position:absolute;top:100%;left:50%;transform:translateX(-50%);padding-top:8px;' + '  display:flex;gap:6px;opacity:0;pointer-events:none;transition:opacity .12s;z-index:2;' + '  white-space:nowrap}' + ':host([data-filled][data-editable]:hover) .ctl,:host([data-reframe]) .ctl' + '  {opacity:1;pointer-events:auto}' + '.ctl button{appearance:none;border:0;border-radius:6px;padding:5px 10px;cursor:pointer;' + '  background:rgba(0,0,0,.65);color:#fff;font:11px/1 system-ui,-apple-system,sans-serif;' + '  backdrop-filter:blur(6px)}' + '.ctl button:hover{background:rgba(0,0,0,.8)}' + '.err{position:absolute;left:8px;bottom:8px;right:8px;color:#b3261e;font-size:11px;' + '  background:rgba(255,255,255,.85);padding:4px 6px;border-radius:5px;pointer-events:none}';
  const icon = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' + 'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>' + '<path d="m21 15-5-5L5 21"/></svg>';
  class ImageSlot extends HTMLElement {
    static get observedAttributes() {
      return ['shape', 'radius', 'mask', 'fit', 'position', 'placeholder', 'src', 'id'];
    }
    constructor() {
      super();
      const root = this.attachShadow({
        mode: 'open'
      });
      // .spill and .ctl sit OUTSIDE .frame so overflow:hidden + border-radius
      // on the frame (circle, pill, rounded) can't clip them.
      root.innerHTML = '<style>' + stylesheet + '</style>' + '<div class="frame" part="frame">' + '  <img part="image" alt="" draggable="false" style="display:none">' + '  <div class="empty" part="empty">' + icon + '    <div class="cap"></div>' + '    <div class="sub">or <u>browse files</u></div></div>' + '  <div class="ring" part="ring"></div>' + '</div>' + '<div class="spill">' + '  <img class="ghost" alt="" draggable="false">' + '  <div class="handle" data-c="nw"></div><div class="handle" data-c="ne"></div>' + '  <div class="handle" data-c="sw"></div><div class="handle" data-c="se"></div>' + '</div>' + '<div class="ctl"><button data-act="replace" title="Replace image">Replace</button>' + '  <button data-act="clear" title="Remove image">Remove</button></div>' + '<input type="file" accept="' + ACCEPT.join(',') + '" hidden>';
      this._frame = root.querySelector('.frame');
      this._ring = root.querySelector('.ring');
      this._img = root.querySelector('.frame img');
      this._empty = root.querySelector('.empty');
      this._cap = root.querySelector('.cap');
      this._sub = root.querySelector('.sub');
      this._spill = root.querySelector('.spill');
      this._ghost = root.querySelector('.ghost');
      this._err = null;
      this._input = root.querySelector('input');
      this._depth = 0;
      this._gen = 0;
      this._view = {
        s: 1,
        x: 0,
        y: 0
      };
      this._subFn = () => this._render();
      // Shadow-DOM listeners live with the shadow DOM — bound once here so
      // disconnect/reconnect (e.g. React remount) doesn't stack handlers.
      this._empty.addEventListener('click', () => this._input.click());
      root.addEventListener('click', e => {
        const act = e.target && e.target.getAttribute && e.target.getAttribute('data-act');
        if (act === 'replace') {
          this._exitReframe(true);
          this._input.click();
        }
        if (act === 'clear') {
          this._exitReframe(false);
          this._gen++;
          this._local = null;
          if (this.id) setSlot(this.id, null);else this._render();
        }
      });
      this._input.addEventListener('change', () => {
        const f = this._input.files && this._input.files[0];
        if (f) this._ingest(f);
        this._input.value = '';
      });
      // naturalWidth/Height aren't known until load — re-apply so the cover
      // baseline is computed from real dimensions, not the 100%×100% fallback.
      this._img.addEventListener('load', () => this._applyView());
      // Gated on editable + fit=cover so share links and contain/fill slots
      // stay static.
      this.addEventListener('dblclick', e => {
        if (!this.hasAttribute('data-editable') || !this._reframes()) return;
        e.preventDefault();
        if (this.hasAttribute('data-reframe')) this._exitReframe(true);else this._enterReframe();
      });
      // Pan + resize both originate on the spill layer. A handle pointerdown
      // drives an aspect-locked resize anchored at the opposite corner; any
      // other pointerdown on the spill pans. Offsets are frame-% so a
      // reframed slot survives responsive resize / PPTX export.
      this._spill.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        e.stopPropagation();
        this._spill.setPointerCapture(e.pointerId);
        const rect = this.getBoundingClientRect();
        const fw = rect.width || 1,
          fh = rect.height || 1;
        const corner = e.target.getAttribute && e.target.getAttribute('data-c');
        let move;
        if (corner) {
          // Resize about the OPPOSITE corner. Viewport-px throughout (rect
          // fw/fh, not clientWidth) so the math survives a transform:scale()
          // ancestor — deck_stage renders slides scaled-to-fit.
          const iw = this._img.naturalWidth || 1,
            ih = this._img.naturalHeight || 1;
          const base = Math.max(fw / iw, fh / ih);
          const sx = corner.includes('e') ? 1 : -1;
          const sy = corner.includes('s') ? 1 : -1;
          const s0 = this._view.s;
          const w0 = iw * base * s0,
            h0 = ih * base * s0;
          const cx0 = (50 + this._view.x) / 100 * fw;
          const cy0 = (50 + this._view.y) / 100 * fh;
          const ox = cx0 - sx * w0 / 2,
            oy = cy0 - sy * h0 / 2;
          const diag0 = Math.hypot(w0, h0);
          const ux = sx * w0 / diag0,
            uy = sy * h0 / diag0;
          move = ev => {
            const proj = (ev.clientX - rect.left - ox) * ux + (ev.clientY - rect.top - oy) * uy;
            const s = clampS(s0 * proj / diag0);
            const d = diag0 * s / s0;
            this._view.s = s;
            this._view.x = (ox + ux * d / 2) / fw * 100 - 50;
            this._view.y = (oy + uy * d / 2) / fh * 100 - 50;
            this._clampView();
            this._applyView();
          };
        } else {
          this.setAttribute('data-panning', '');
          const start = {
            px: e.clientX,
            py: e.clientY,
            x: this._view.x,
            y: this._view.y
          };
          move = ev => {
            this._view.x = start.x + (ev.clientX - start.px) / fw * 100;
            this._view.y = start.y + (ev.clientY - start.py) / fh * 100;
            this._clampView();
            this._applyView();
          };
        }
        const up = () => {
          try {
            this._spill.releasePointerCapture(e.pointerId);
          } catch {}
          this._spill.removeEventListener('pointermove', move);
          this._spill.removeEventListener('pointerup', up);
          this._spill.removeEventListener('pointercancel', up);
          this.removeAttribute('data-panning');
          this._dragUp = null;
        };
        // Stashed so _exitReframe (Escape / outside-click mid-drag) can
        // tear the capture + listeners down synchronously.
        this._dragUp = up;
        this._spill.addEventListener('pointermove', move);
        this._spill.addEventListener('pointerup', up);
        this._spill.addEventListener('pointercancel', up);
      });
      // Wheel zoom stays available inside reframe mode as a trackpad nicety —
      // zooms toward the cursor (offset' = cursor·(1-k) + offset·k).
      this.addEventListener('wheel', e => {
        if (!this.hasAttribute('data-reframe')) return;
        e.preventDefault();
        const r = this.getBoundingClientRect();
        const cx = (e.clientX - r.left) / r.width * 100 - 50;
        const cy = (e.clientY - r.top) / r.height * 100 - 50;
        const prev = this._view.s;
        const next = clampS(prev * Math.pow(1.0015, -e.deltaY));
        if (next === prev) return;
        const k = next / prev;
        this._view.s = next;
        this._view.x = cx * (1 - k) + this._view.x * k;
        this._view.y = cy * (1 - k) + this._view.y * k;
        this._clampView();
        this._applyView();
      }, {
        passive: false
      });
    }
    connectedCallback() {
      // Warn once per page — an id-less slot works for the session but
      // cannot persist, and two id-less slots would share nothing.
      if (!this.id && !ImageSlot._warned) {
        ImageSlot._warned = true;
        console.warn('<image-slot> without an id will not persist its dropped image.');
      }
      this.addEventListener('dragenter', this);
      this.addEventListener('dragover', this);
      this.addEventListener('dragleave', this);
      this.addEventListener('drop', this);
      subs.add(this._subFn);
      // width%/height% in _applyView encode the frame aspect at call time —
      // a host resize (responsive grid, pane divider) would stretch the
      // image until the next _render. Re-render on size change: _render()
      // re-seeds _view from stored before clamp/apply, so a shrink→grow
      // cycle round-trips instead of ratcheting x/y toward the narrower
      // frame's clamp range.
      this._ro = new ResizeObserver(() => this._render());
      this._ro.observe(this);
      load();
      this._render();
    }
    disconnectedCallback() {
      subs.delete(this._subFn);
      this.removeEventListener('dragenter', this);
      this.removeEventListener('dragover', this);
      this.removeEventListener('dragleave', this);
      this.removeEventListener('drop', this);
      if (this._ro) {
        this._ro.disconnect();
        this._ro = null;
      }
      this._exitReframe(false);
    }
    _enterReframe() {
      if (this.hasAttribute('data-reframe')) return;
      this.setAttribute('data-reframe', '');
      this._applyView();
      // Close on click outside (the spill handler stopPropagation()s so
      // in-image drags don't reach this) and on Escape. Listeners are held
      // on the instance so _exitReframe / disconnectedCallback can detach
      // exactly what was attached.
      this._outside = e => {
        if (e.composedPath && e.composedPath().includes(this)) return;
        this._exitReframe(true);
      };
      this._esc = e => {
        if (e.key === 'Escape') this._exitReframe(true);
      };
      document.addEventListener('pointerdown', this._outside, true);
      document.addEventListener('keydown', this._esc, true);
    }
    _exitReframe(commit) {
      if (!this.hasAttribute('data-reframe')) return;
      if (this._dragUp) this._dragUp();
      this.removeAttribute('data-reframe');
      this.removeAttribute('data-panning');
      if (this._outside) document.removeEventListener('pointerdown', this._outside, true);
      if (this._esc) document.removeEventListener('keydown', this._esc, true);
      this._outside = this._esc = null;
      if (commit) this._commitView();
    }
    attributeChangedCallback() {
      if (this.shadowRoot) this._render();
    }

    // handleEvent — one listener object for all four drag events keeps the
    // add/remove symmetric and the depth counter correct.
    handleEvent(e) {
      if (e.type === 'dragenter' || e.type === 'dragover') {
        // Without preventDefault the browser never fires 'drop'.
        e.preventDefault();
        e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
        if (e.type === 'dragenter') this._depth++;
        this.setAttribute('data-over', '');
      } else if (e.type === 'dragleave') {
        // dragenter/leave fire for every descendant crossing — count depth
        // so hovering the icon inside the empty state doesn't flicker.
        if (--this._depth <= 0) {
          this._depth = 0;
          this.removeAttribute('data-over');
        }
      } else if (e.type === 'drop') {
        e.preventDefault();
        e.stopPropagation();
        this._depth = 0;
        this.removeAttribute('data-over');
        const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) this._ingest(f);
      }
    }
    async _ingest(file) {
      this._setError(null);
      if (!file || ACCEPT.indexOf(file.type) < 0) {
        this._setError('Drop a PNG, JPEG, WebP, or AVIF image.');
        return;
      }
      // toDataUrl can take hundreds of ms on a large photo. A Clear or a
      // newer drop during that window would be clobbered when this await
      // resumes — bump + capture a generation so stale encodes bail.
      const gen = ++this._gen;
      try {
        const w = this.clientWidth || this.offsetWidth || MAX_DIM;
        const url = await toDataUrl(file, w);
        if (gen !== this._gen) return;
        // Only exit reframe once the new image is in hand — a rejected type
        // or decode failure leaves the in-progress crop untouched.
        this._exitReframe(false);
        const val = {
          u: url,
          s: 1,
          x: 0,
          y: 0
        };
        setSlot(this.id || '', val);
        // Keep a session-local copy for id-less slots so the drop still
        // shows, even though it cannot persist.
        if (!this.id) {
          this._local = val;
          this._render();
        }
      } catch (err) {
        if (gen !== this._gen) return;
        this._setError('Could not read that image.');
        console.warn('<image-slot> ingest failed:', err);
      }
    }
    _setError(msg) {
      if (this._err) {
        this._err.remove();
        this._err = null;
      }
      if (!msg) return;
      const d = document.createElement('div');
      d.className = 'err';
      d.textContent = msg;
      this.shadowRoot.appendChild(d);
      this._err = d;
      setTimeout(() => {
        if (this._err === d) {
          d.remove();
          this._err = null;
        }
      }, 3000);
    }

    // Reframing (pan/resize) is only meaningful for fit=cover — contain/fill
    // keep the old object-fit path and double-click is a no-op.
    _reframes() {
      return this.hasAttribute('data-filled') && (this.getAttribute('fit') || 'cover') === 'cover';
    }

    // Cover-baseline geometry, shared by clamp/apply/resize. Null until the
    // img has loaded (naturalWidth is 0 before that) or when the slot has no
    // layout box — ResizeObserver fires with a 0×0 rect under display:none,
    // and clamping against a degenerate 1×1 frame would silently pull the
    // stored pan toward zero.
    _geom() {
      const iw = this._img.naturalWidth,
        ih = this._img.naturalHeight;
      const fw = this.clientWidth,
        fh = this.clientHeight;
      if (!iw || !ih || !fw || !fh) return null;
      return {
        iw,
        ih,
        fw,
        fh,
        base: Math.max(fw / iw, fh / ih)
      };
    }
    _clampView() {
      // Pan range on each axis is half the overflow past the frame edge.
      const g = this._geom();
      if (!g) return;
      const mx = Math.max(0, (g.iw * g.base * this._view.s / g.fw - 1) * 50);
      const my = Math.max(0, (g.ih * g.base * this._view.s / g.fh - 1) * 50);
      this._view.x = Math.max(-mx, Math.min(mx, this._view.x));
      this._view.y = Math.max(-my, Math.min(my, this._view.y));
    }
    _applyView() {
      const g = this._geom();
      const fit = this.getAttribute('fit') || 'cover';
      if (fit !== 'cover' || !g) {
        // Non-cover, or dimensions not known yet (before img load).
        this._img.style.width = '100%';
        this._img.style.height = '100%';
        this._img.style.left = '50%';
        this._img.style.top = '50%';
        this._img.style.objectFit = fit;
        this._img.style.objectPosition = this.getAttribute('position') || '50% 50%';
        return;
      }
      // Cover baseline: img fills the frame on its tighter axis at s=1, so
      // pan works immediately on the overflowing axis without zooming first.
      // Width/height and left/top are all frame-% — depends only on the
      // frame aspect ratio, so a responsive resize keeps the same crop. The
      // spill layer mirrors the same box so its corners = image corners.
      const k = g.base * this._view.s;
      const w = g.iw * k / g.fw * 100 + '%';
      const h = g.ih * k / g.fh * 100 + '%';
      const l = 50 + this._view.x + '%';
      const t = 50 + this._view.y + '%';
      this._img.style.width = w;
      this._img.style.height = h;
      this._img.style.left = l;
      this._img.style.top = t;
      this._img.style.objectFit = '';
      this._spill.style.width = w;
      this._spill.style.height = h;
      this._spill.style.left = l;
      this._spill.style.top = t;
    }
    _commitView() {
      const v = {
        s: this._view.s,
        x: this._view.x,
        y: this._view.y
      };
      if (this._userUrl) v.u = this._userUrl;
      // Framing-only (no u) persists too so an author-src slot remembers its
      // crop; clearing the sidecar still falls through to src=.
      if (this.id) setSlot(this.id, v);else {
        this._local = v;
      }
    }
    _render() {
      // Shape / mask. Presets use border-radius so the dashed ring can
      // follow the rounded outline; clip-path is only applied for an
      // explicit `mask` (the ring is hidden there since a rectangle
      // dashed border chopped by an arbitrary polygon looks broken).
      const mask = this.getAttribute('mask');
      const shape = (this.getAttribute('shape') || 'rounded').toLowerCase();
      let radius = '';
      if (shape === 'circle') radius = '50%';else if (shape === 'pill') radius = '9999px';else if (shape === 'rounded') {
        const n = parseFloat(this.getAttribute('radius'));
        radius = (Number.isFinite(n) ? n : 12) + 'px';
      }
      this._frame.style.borderRadius = mask ? '' : radius;
      this._frame.style.clipPath = mask || '';
      this._ring.style.borderRadius = mask ? '' : radius;
      this._ring.style.display = mask ? 'none' : '';

      // Controls and reframe entry gate on this so share links stay read-only.
      const editable = !!(window.omelette && window.omelette.writeFile);
      this.toggleAttribute('data-editable', editable);
      this._sub.style.display = editable ? '' : 'none';

      // Content. The sidecar is also writable by the agent's write_file
      // tool, so its value isn't guaranteed canvas-originated — only accept
      // data:image/ URLs from it. The `src` attribute is author-controlled
      // (Claude wrote it into the HTML) so it passes through unchanged.
      let stored = this.id ? getSlot(this.id) : this._local;
      if (stored && stored.u && !/^data:image\//i.test(stored.u)) stored = null;
      const srcAttr = this.getAttribute('src') || '';
      this._userUrl = stored && stored.u || null;
      const url = this._userUrl || srcAttr;
      // Don't clobber an in-flight reframe with a store-triggered re-render.
      if (!this.hasAttribute('data-reframe')) {
        this._view = {
          s: stored && Number.isFinite(stored.s) ? clampS(stored.s) : 1,
          x: stored && Number.isFinite(stored.x) ? stored.x : 0,
          y: stored && Number.isFinite(stored.y) ? stored.y : 0
        };
      }
      this._cap.textContent = this.getAttribute('placeholder') || 'Drop an image';
      // Toggle via style.display — the [hidden] attribute alone loses to
      // the display:flex / display:block rules in the stylesheet above.
      if (url) {
        if (this._img.getAttribute('src') !== url) {
          this._img.src = url;
          this._ghost.src = url;
        }
        this._img.style.display = 'block';
        this._empty.style.display = 'none';
        this.setAttribute('data-filled', '');
        this._clampView();
        this._applyView();
      } else {
        this._img.style.display = 'none';
        this._img.removeAttribute('src');
        this._ghost.removeAttribute('src');
        this._empty.style.display = 'flex';
        this.removeAttribute('data-filled');
      }
    }
  }
  if (!customElements.get('image-slot')) {
    customElements.define('image-slot', ImageSlot);
  }
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/image-slot.js", error: String((e && e.message) || e) }); }

// ui_kits/website/page-angebot.jsx
try { (() => {
/* global React, ReactDOM */
const {
  useState
} = React;
function PageHeader({
  eyebrow,
  title,
  sub
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '64px 24px 56px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: 'var(--mute)',
      marginBottom: 14
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(40px, 6vw, 72px)',
      lineHeight: 1,
      color: 'var(--ink)',
      margin: '0 0 18px',
      letterSpacing: '-0.02em',
      maxWidth: 820
    }
  }, title), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 20,
      lineHeight: '30px',
      color: 'var(--body)',
      margin: 0,
      maxWidth: 640
    }
  }, sub)));
}

/* ── Three offerings, side by side ── */
const OFFERS = [{
  icon: 'user',
  tag: t('Einzelbegleitung', 'One-on-one'),
  title: t('Individuelles Coaching', 'One-on-one Coaching'),
  desc: t('1:1-Begleitung für deinen nächsten Schritt: vertraulich, praxisnah und ganz auf dich zugeschnitten.', '1:1 guidance for your next step: confidential, hands-on and fully tailored to you.'),
  listLabel: t('Schwerpunkte', 'Focus areas'),
  list: [t('Frauen in Tech', 'Women in Tech'), t('KI für Projektmanagement', 'AI for project management'), t('Agile Transformation', 'Agile transformation')]
}, {
  icon: 'refresh-cw',
  tag: t('Für Teams', 'For teams'),
  title: t('Agile Transformation', 'Agile Transformation'),
  desc: t('Für Teams, die ihre Prozesse schärfen und verlässlicher liefern wollen. Ich sehe mir eure Abläufe genau an und sorge für eine stabilere Auslieferung. Welches Framework passt, finden wir gemeinsam heraus: nicht nach Namen, sondern nach Wirkung.', 'For teams that want to sharpen their processes and deliver more reliably. I take a close look at how you work and make delivery more stable. Which framework fits, we find out together: not by name, but by impact.'),
  listLabel: t('Mögliche Wege', 'Possible paths'),
  list: ['OKRs', 'Scrum', 'SAFe', 'Kanban']
}, {
  icon: 'compass',
  tag: t('Für Führungskräfte', 'For leaders'),
  title: t('Agile Leadership', 'Agile Leadership'),
  desc: t('Coaching für Engineering-Führungskräfte, die ihre Teams klar ausrichten und nachhaltig liefern lassen wollen.', 'Coaching for engineering leaders who want to align their teams clearly and deliver sustainably.'),
  listLabel: t('Im Fokus', 'In focus'),
  list: [t('Ausrichtung über mehrere Teams', 'Alignment across teams'), t('Priorisierung & Fokus', 'Prioritization & focus'), t('Gesunde Lieferung im Maßstab', 'Healthy delivery at scale')]
}];
function OfferCard({
  o
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--canvas)',
      border: '1px solid var(--canvas-soft)',
      borderRadius: 'var(--radius-xl)',
      padding: 30,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 13,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--primary-pale)',
      color: 'var(--positive-deep)',
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: o.icon,
    size: 24
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 13,
      color: 'var(--positive-deep)',
      letterSpacing: '.04em',
      marginBottom: 6
    }
  }, o.tag), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 24,
      lineHeight: 1.1,
      color: 'var(--ink)',
      margin: '0 0 12px',
      letterSpacing: '-0.01em'
    }
  }, o.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      lineHeight: '23px',
      color: 'var(--body)',
      margin: '0 0 22px'
    }
  }, o.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.05em',
      textTransform: 'uppercase',
      color: 'var(--mute)',
      marginBottom: 12
    }
  }, o.listLabel), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 9
    }
  }, o.list.map(item => /*#__PURE__*/React.createElement("li", {
    key: item,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--ink)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--positive-deep)',
      flex: '0 0 auto'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16
  })), item)))));
}
function Offerings() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
      gap: 16,
      alignItems: 'stretch'
    }
  }, OFFERS.map(o => /*#__PURE__*/React.createElement(OfferCard, {
    key: o.title,
    o: o
  })))));
}

/* ── How a transformation runs ── */
function Approach() {
  const steps = [['01', t('Entdecken', 'Discover'), t('Ich setze mich mit Teams, Leads und Stakeholdern zusammen und kartiere, wie Lieferung heute wirklich funktioniert.', 'I sit down with teams, leads and stakeholders and map how delivery really works today.')], ['02', t('Ausrichten', 'Align'), t('Wir definieren gemeinsame Ziele und die kleinste Menge an Änderungen, die sie bewegt. Alle committen sich auf dasselbe Ergebnis.', 'We define shared goals and the smallest set of changes that moves them. Everyone commits to the same outcome.')], ['03', t('Coachen', 'Coach'), t('Praxisnah mit dem Team: Ceremonies, QA-Routinen, Schätzung und Flow. Ich arbeite mit.', 'Hands-on with the team: ceremonies, QA routines, estimation and flow. I work alongside you.')], ['04', t('Verankern', 'Embed'), t('Ich übergebe an eure Scrum Master und Leads, mit Playbook, Metriken und dem Selbstvertrauen, ohne mich weiterzumachen.', 'I hand over to your Scrum Masters and leads, with a playbook, metrics and the confidence to carry on without me.')]];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      flexWrap: 'wrap',
      gap: 16,
      marginBottom: 44
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(30px, 4.5vw, 48px)',
      lineHeight: 1.02,
      color: 'var(--ink)',
      margin: 0,
      letterSpacing: '-0.02em',
      maxWidth: 560
    }
  }, t('So läuft eine Transformation mit mir.', 'How a transformation runs with me.')), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      borderRadius: 9999,
      padding: '8px 16px',
      fontSize: 14,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "git-branch",
    size: 16
  }), " ", t('In vier Schritten', 'In four steps'))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: 16
    }
  }, steps.map(([n, title, d]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      background: 'var(--canvas)',
      borderRadius: 'var(--radius-xl)',
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 40,
      color: 'var(--primary)',
      lineHeight: 1,
      marginBottom: 14
    }
  }, n), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 20,
      color: 'var(--ink)',
      margin: '0 0 8px'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      lineHeight: '21px',
      color: 'var(--body)',
      margin: 0
    }
  }, d))))));
}

/* ── Reviews from colleagues (anonymous) ── */
function Reviews() {
  const filler = t('Platzhalter für eine Bewertung. Hier steht bald ein O-Ton aus der Zusammenarbeit.', 'Placeholder for a review. A quote from the collaboration will go here soon.');
  const reviews = [filler, filler, filler];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: 'var(--mute)',
      marginBottom: 14
    }
  }, t('Stimmen aus dem Team', 'Voices from the team')), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(30px, 4.5vw, 48px)',
      lineHeight: 1.02,
      color: 'var(--ink)',
      margin: '0 0 44px',
      letterSpacing: '-0.02em',
      maxWidth: 620
    }
  }, t('Was Kolleg:innen über die Zusammenarbeit sagen.', 'What colleagues say about working together.')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
      gap: 16
    }
  }, reviews.map((quote, i) => /*#__PURE__*/React.createElement("figure", {
    key: i,
    style: {
      margin: 0,
      background: 'var(--canvas-soft)',
      borderRadius: 'var(--radius-xl)',
      padding: 30,
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--primary)',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "quote",
    size: 26
  })), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: '25px',
      color: 'var(--ink)',
      flex: 1
    }
  }, quote), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 24,
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--mute)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--positive-deep)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "user",
    size: 16
  })), t('Anonyme Bewertung', 'Anonymous review')))))));
}

/* ── Which offering fits, simple role-based finder ── */
function OfferFinder() {
  const roles = [{
    key: t('Einzelperson', 'Individual'),
    offer: t('Individuelles Coaching', 'One-on-one Coaching'),
    desc: t('1:1-Begleitung: Frauen in Tech, KI im PM oder agile Praxis.', '1:1 guidance: women in tech, AI in PM or agile practice.')
  }, {
    key: t('Team', 'Team'),
    offer: t('Agile Transformation', 'Agile Transformation'),
    desc: t('Prozess-Audit, Best Practices und eine stabilere Auslieferung.', 'Process audit, best practices and more stable delivery.')
  }, {
    key: t('Führungskraft', 'Leader'),
    offer: t('Agile Leadership', 'Agile Leadership'),
    desc: t('Coaching für Engineering-Leads: Ausrichtung und gesunde Lieferung.', 'Coaching for engineering leads: alignment and healthy delivery.')
  }];
  const [role, setRole] = useState(roles[1].key);
  const r = roles.find(x => x.key === role);
  const chip = active => ({
    border: `1px solid ${active ? 'var(--ink)' : 'var(--canvas-soft)'}`,
    background: active ? 'var(--ink)' : 'var(--canvas)',
    color: active ? '#fff' : 'var(--ink)',
    borderRadius: 'var(--radius-pill)',
    padding: '10px 18px',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all .12s ease',
    fontFamily: 'var(--font-sans)'
  });
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px 80px',
      display: 'flex',
      gap: 48,
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 360px',
      maxWidth: 480
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(28px, 4vw, 40px)',
      lineHeight: 1.05,
      color: 'var(--ink)',
      margin: '0 0 16px',
      letterSpacing: '-0.02em'
    }
  }, t('Was passt zu dir?', 'What fits you?')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: '27px',
      color: 'var(--body)',
      margin: 0
    }
  }, t('Sag mir, für wen du suchst, und du siehst, mit welchem Format wir am besten starten.', 'Tell me who you’re looking for, and you’ll see which format we’d best start with.'))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 1 380px',
      background: 'var(--canvas)',
      border: '1px solid var(--ink)',
      borderRadius: 'var(--radius-xl)',
      padding: 24,
      width: '100%',
      maxWidth: 380,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.04em',
      textTransform: 'uppercase',
      color: 'var(--mute)',
      marginBottom: 14
    }
  }, t('Ich suche für …', 'I’m looking for …')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginBottom: 20
    }
  }, roles.map(x => /*#__PURE__*/React.createElement("button", {
    key: x.key,
    style: chip(role === x.key),
    onClick: () => setRole(x.key)
  }, x.key))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--primary-pale)',
      borderRadius: 'var(--radius-lg)',
      padding: 18,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 19,
      color: 'var(--ink)',
      marginBottom: 6
    }
  }, r.offer), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      lineHeight: '21px',
      color: 'var(--body)'
    }
  }, r.desc)), /*#__PURE__*/React.createElement("a", {
    href: "kontakt.html",
    style: {
      width: '100%',
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      textDecoration: 'none',
      borderRadius: 'var(--radius-xl)',
      padding: '14px',
      fontWeight: 600,
      fontSize: 16,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      boxSizing: 'border-box'
    }
  }, t('Gespräch vereinbaren', 'Arrange a call'), " ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginTop: 14,
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--positive-deep)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 16
  }), " ", t('Das erste Gespräch ist kostenlos.', 'The first conversation is free.')))));
}
function Page() {
  React.useEffect(() => {
    window.mountIcons();
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavBar, {
    active: "angebot.html"
  }), /*#__PURE__*/React.createElement(PageHeader, {
    eyebrow: t('Angebot', 'Services'),
    title: t('Coaching, gebaut für Lieferung.', 'Coaching, built for delivery.'),
    sub: t('Drei Wege, mit mir zu arbeiten: von der persönlichen 1:1-Begleitung bis zur agilen Transformation ganzer Teams.', 'Three ways to work with me: from personal 1:1 guidance to the agile transformation of whole teams.')
  }), /*#__PURE__*/React.createElement(Offerings, null), /*#__PURE__*/React.createElement(Approach, null), /*#__PURE__*/React.createElement(Reviews, null), /*#__PURE__*/React.createElement(OfferFinder, null), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(Page, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/page-angebot.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/page-home.jsx
try { (() => {
/* global React, ReactDOM */
function HeroSlider() {
  // Auto-advancing cross-fade slider. Each slide is its own <image-slot>:
  // drop your own image onto any of them and it persists.
  const slides = [{
    id: 'hero-slide-1',
    src: 'assets/hero-1.jpeg'
  }, {
    id: 'hero-slide-2',
    src: 'assets/hero-2.jpeg'
  }, {
    id: 'hero-slide-3',
    src: 'assets/hero-3.jpeg'
  }];
  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setActive(i => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0
    }
  }, slides.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: s.id,
    style: {
      position: 'absolute',
      inset: 0,
      opacity: i === active ? 1 : 0,
      transition: 'opacity 1.4s ease'
    }
  }, /*#__PURE__*/React.createElement("image-slot", {
    id: s.id,
    fit: "cover",
    src: s.src,
    placeholder: t('Bild hier ablegen', 'Drop image here'),
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      borderRadius: 0,
      background: 'var(--canvas-soft)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 20,
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: 8,
      zIndex: 2
    }
  }, slides.map((s, i) => /*#__PURE__*/React.createElement("button", {
    key: s.id,
    onClick: () => setActive(i),
    "aria-label": 'Slide ' + (i + 1),
    style: {
      width: i === active ? 26 : 9,
      height: 9,
      borderRadius: 9999,
      border: 'none',
      cursor: 'pointer',
      background: i === active ? 'var(--primary)' : 'rgba(14,15,12,0.25)',
      transition: 'all .3s ease',
      padding: 0
    }
  }))));
}
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    id: "top",
    style: {
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(HeroSlider, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(105deg, rgba(232,235,230,0.90) 0%, rgba(232,235,230,0.82) 50%, rgba(232,235,230,0.74) 100%)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '88px 24px 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 660
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: 'var(--primary-pale)',
      color: 'var(--positive-deep)',
      borderRadius: 9999,
      padding: '6px 14px',
      fontSize: 14,
      fontWeight: 600,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "badge-check",
    size: 16
  }), " ", t('Technische Projektmanagerin & Agile Coach', 'Technical Project Manager & Agile Coach')), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(44px, 7vw, 84px)',
      lineHeight: 0.98,
      color: 'var(--ink)',
      margin: '0 0 22px',
      letterSpacing: '-0.02em'
    }
  }, t('Agile, die', 'Agile that'), /*#__PURE__*/React.createElement("br", null), t('wirklich liefert.', 'actually ships.')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 20,
      lineHeight: '30px',
      color: 'var(--ink)',
      margin: '0 0 30px',
      maxWidth: 540,
      fontWeight: 500
    }
  }, t('Ich begleite Engineering-Teams von der Discovery bis zum Launch und richte Entwicklung, QA und Stakeholder auf gemeinsame Ziele aus. Scrum, agile Transformationen und Leadership-Coaching für Unternehmen.', 'I guide engineering teams from discovery to launch and align development, QA and stakeholders around shared goals. Scrum, agile transformations and leadership coaching for companies.')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "kontakt.html",
    style: {
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      borderRadius: 'var(--radius-xl)',
      padding: '14px 28px',
      fontWeight: 600,
      fontSize: 16,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, t('Transformation starten', 'Start a transformation'), " ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 18
  })), /*#__PURE__*/React.createElement("a", {
    href: "angebot.html",
    style: {
      background: 'var(--canvas)',
      color: 'var(--ink)',
      border: '1px solid var(--ink)',
      borderRadius: 'var(--radius-xl)',
      padding: '14px 28px',
      fontWeight: 600,
      fontSize: 16,
      textDecoration: 'none'
    }
  }, t('So arbeite ich', 'How I work'))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 36,
      marginTop: 44,
      flexWrap: 'wrap'
    }
  }, [['7+', t('Jahre in Softwarelieferung', 'years in software delivery')], ['5+', t('begleitete Teams', 'teams guided')], [t('München', 'Munich'), t('remote oder vor Ort', 'remote or on-site')]].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 32,
      color: 'var(--ink)'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--body)',
      maxWidth: 130
    }
  }, l)))))));
}
function ServicesPreview() {
  const items = [['user', t('Individuelles Coaching', 'One-on-one Coaching'), t('1:1-Begleitung für deinen nächsten Schritt: Frauen in Tech, KI für Projektmanagement und agile Praxis.', '1:1 guidance for your next step: women in tech, AI for project management and agile practice.')], ['refresh-cw', t('Agile Transformation', 'Agile Transformation'), t('Für Teams, die ihre Prozesse schärfen und verlässlicher liefern wollen. Welches Framework passt, finden wir gemeinsam heraus.', 'For teams that want to sharpen their processes and deliver more reliably. We figure out together which framework fits.')], ['compass', t('Agile Leadership', 'Agile Leadership'), t('Coaching für Engineering-Führungskräfte: Ausrichtung, Priorisierung und gesunde Lieferung im Maßstab.', 'Coaching for engineering leaders: alignment, prioritization and healthy delivery at scale.')]];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      flexWrap: 'wrap',
      gap: 16,
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 620
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: 'var(--mute)',
      marginBottom: 12
    }
  }, t('Was ich tue', 'What I do')), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(32px, 4.5vw, 48px)',
      lineHeight: 1.02,
      color: 'var(--ink)',
      margin: 0,
      letterSpacing: '-0.02em'
    }
  }, t('Drei Wege, mit mir zu arbeiten.', 'Three ways to work with me.'))), /*#__PURE__*/React.createElement("a", {
    href: "angebot.html",
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: 'var(--ink)',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      whiteSpace: 'nowrap'
    }
  }, t('Ganzes Angebot ansehen', 'See full services'), " ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: 16
    }
  }, items.map(([icon, title, desc]) => /*#__PURE__*/React.createElement("div", {
    key: title,
    style: {
      background: 'var(--canvas)',
      border: '1px solid var(--canvas-soft)',
      borderRadius: 'var(--radius-xl)',
      padding: 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--primary-pale)',
      color: 'var(--positive-deep)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 24
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 22,
      margin: 0,
      color: 'var(--ink)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      lineHeight: '22px',
      margin: 0,
      color: 'var(--body)'
    }
  }, desc))))));
}
function CtaBand() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--ink)',
      borderRadius: 'var(--radius-xl)',
      padding: 'clamp(32px, 5vw, 56px)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(30px, 4.5vw, 48px)',
      lineHeight: 1.02,
      color: '#fff',
      margin: '0 0 16px',
      letterSpacing: '-0.02em'
    }
  }, t('Bringen wir deine ', 'Let’s get your '), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--primary)'
    }
  }, t('Lieferung', 'delivery')), t(' in Bewegung.', ' moving.')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: '27px',
      color: 'rgba(255,255,255,0.75)',
      margin: '0 auto 28px',
      maxWidth: 540
    }
  }, t('Erzähl mir von deinem Team und wo es feststeckt. Ich melde mich mit einer ehrlichen Ersteinschätzung.', 'Tell me about your team and where it’s stuck. I’ll get back to you with an honest first assessment.')), /*#__PURE__*/React.createElement("a", {
    href: "kontakt.html",
    style: {
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      borderRadius: 'var(--radius-xl)',
      padding: '14px 30px',
      fontWeight: 600,
      fontSize: 16,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, t('Termin buchen', 'Book a call'), " ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 18
  })))));
}
function Page() {
  React.useEffect(() => {
    window.mountIcons();
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavBar, {
    active: "index.html"
  }), /*#__PURE__*/React.createElement(Hero, null), /*#__PURE__*/React.createElement(ServicesPreview, null), /*#__PURE__*/React.createElement(CtaBand, null), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(Page, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/page-home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/page-kontakt.jsx
try { (() => {
/* global React, ReactDOM */
const {
  useState
} = React;
function Contact() {
  const [sent, setSent] = useState(false);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '64px 24px 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--canvas)',
      borderRadius: 'var(--radius-xl)',
      padding: 'clamp(28px, 5vw, 56px)',
      display: 'flex',
      gap: 48,
      flexWrap: 'wrap',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 360px',
      maxWidth: 460
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      color: 'var(--mute)',
      marginBottom: 14
    }
  }, t('Kontakt', 'Contact')), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(34px, 5vw, 56px)',
      lineHeight: 1,
      color: 'var(--ink)',
      margin: '0 0 18px',
      letterSpacing: '-0.02em'
    }
  }, t('Bringen wir deine', 'Let’s get your'), /*#__PURE__*/React.createElement("br", null), t('Lieferung in Bewegung.', 'delivery moving.')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: '27px',
      color: 'var(--body)',
      margin: '0 0 24px'
    }
  }, t('Erzähl mir von deinem Team und wo es feststeckt. Ich melde mich mit einer ehrlichen Ersteinschätzung und ob ich helfen kann.', 'Tell me about your team and where it’s stuck. I’ll get back with an honest first assessment and whether I can help.')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, [['map-pin', t('München · vor Ort oder remote', 'Munich · on-site or remote')], ['clock', t('Antwort innerhalb von 1 Werktag', 'Reply within 1 business day')]].map(([ic, label]) => /*#__PURE__*/React.createElement("div", {
    key: label,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      fontSize: 15,
      color: 'var(--ink)',
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 9999,
      background: 'var(--primary-pale)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--positive-deep)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 18
  })), label))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      padding: 20,
      background: 'var(--primary-pale)',
      borderRadius: 'var(--radius-lg)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--positive-deep)',
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 17,
      color: 'var(--ink)'
    }
  }, t('Lieber direkt einen Termin?', 'Prefer to book directly?'))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      lineHeight: '21px',
      color: 'var(--body)',
      margin: '0 0 14px'
    }
  }, t('Buch dir ein unverbindliches Kennenlernen. Das erste Gespräch ist gratis.', 'Book a no-strings intro call. The first conversation is free.')), /*#__PURE__*/React.createElement("a", {
    href: "https://calendly.com/",
    target: "_blank",
    rel: "noopener",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      textDecoration: 'none',
      borderRadius: 'var(--radius-xl)',
      padding: '12px 22px',
      fontWeight: 600,
      fontSize: 15
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar",
    size: 17
  }), " ", t('Termin buchen', 'Book a call')))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 320px',
      maxWidth: 420
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--primary-pale)',
      borderRadius: 'var(--radius-lg)',
      padding: 32,
      textAlign: 'center',
      height: '100%',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 9999,
      background: 'var(--primary)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--on-primary)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 28
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 24,
      color: 'var(--ink)'
    }
  }, t('Danke, angekommen!', 'Thanks, received!')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: 'var(--body)'
    }
  }, t('Ich melde mich innerhalb von 1 Werktag. Das erste Gespräch ist gratis.', 'I’ll be in touch within 1 business day. The first conversation is free.'))) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: t('Name', 'Name'),
    placeholder: t('Dein Name', 'Your name'),
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    label: t('E-Mail', 'Email'),
    type: "email",
    placeholder: t('du@beispiel.de', 'you@example.com'),
    required: true
  }), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--ink)'
    }
  }, t('Worum geht es?', 'What’s it about?')), /*#__PURE__*/React.createElement("select", {
    defaultValue: "",
    style: {
      background: 'var(--canvas)',
      color: 'var(--ink)',
      border: '1px solid var(--ink)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 16px',
      fontSize: 16,
      fontFamily: 'var(--font-sans)',
      appearance: 'none'
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, t('Bitte wählen', 'Please choose')), /*#__PURE__*/React.createElement("option", null, t('Individuelles Coaching', 'One-on-one Coaching')), /*#__PURE__*/React.createElement("option", null, t('Agile Transformation', 'Agile Transformation')), /*#__PURE__*/React.createElement("option", null, t('Agile Leadership', 'Agile Leadership')), /*#__PURE__*/React.createElement("option", null, t('Etwas anderes', 'Something else')))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--ink)'
    }
  }, t('Deine Anfrage', 'Your message')), /*#__PURE__*/React.createElement("textarea", {
    rows: 3,
    placeholder: t('Ein paar Zeilen zu deinem Team und euren Zielen', 'A few lines about your team and your goals'),
    style: {
      background: 'var(--canvas)',
      color: 'var(--ink)',
      border: '1px solid var(--ink)',
      borderRadius: 'var(--radius-md)',
      padding: '12px 16px',
      fontSize: 16,
      fontFamily: 'var(--font-sans)',
      resize: 'vertical'
    }
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    type: "submit",
    fullWidth: true
  }, t('Nachricht senden', 'Send message')))))));
}
function Page() {
  React.useEffect(() => {
    window.mountIcons();
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavBar, {
    active: "kontakt.html"
  }), /*#__PURE__*/React.createElement(Contact, null), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(Page, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/page-kontakt.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/page-ueber.jsx
try { (() => {
/* global React, ReactDOM */

/* ── shared section heading ── */
function Eyebrow({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--mute)',
      marginBottom: 14
    }
  }, children);
}
function SectionTitle({
  children,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(28px, 4vw, 42px)',
      lineHeight: 1.04,
      color: 'var(--ink)',
      margin: 0,
      letterSpacing: '-0.02em',
      ...style
    }
  }, children);
}
function PageHeader() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '64px 24px 56px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t('Über mich', 'About')), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(40px, 6vw, 72px)',
      lineHeight: 1,
      color: 'var(--ink)',
      margin: '0 0 18px',
      letterSpacing: '-0.02em',
      maxWidth: 760
    }
  }, t('Hallo, ich bin Sina.', 'Hi, I’m Sina.')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 20,
      lineHeight: '30px',
      color: 'var(--body)',
      margin: 0,
      maxWidth: 620
    }
  }, t('Technische Projektmanagerin und Agile Coach. Ich führe komplexe Softwareprojekte von der Discovery bis zum Launch und richte Engineering, QA und Stakeholder auf gemeinsame Ziele aus.', 'Technical project manager and agile coach. I lead complex software projects from discovery to launch and align engineering, QA and stakeholders around shared goals.'))));
}
function Bio() {
  const chips = [t('Scrum', 'Scrum'), t('Agile Transformationen', 'Agile transformations'), t('QA & Lieferung', 'QA & delivery'), t('Stakeholder-Ausrichtung', 'Stakeholder alignment'), t('Leadership-Coaching', 'Leadership coaching')];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px',
      display: 'flex',
      gap: 56,
      alignItems: 'flex-start',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 280px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("image-slot", {
    id: "portrait",
    shape: "rounded",
    radius: "24",
    fit: "cover",
    src: "assets/portrait.jpeg",
    placeholder: "Portrait ablegen",
    style: {
      width: 280,
      height: 340,
      background: 'var(--primary-pale)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 420px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(28px, 3.6vw, 40px)',
      lineHeight: 1.05,
      color: 'var(--ink)',
      margin: '0 0 20px',
      letterSpacing: '-0.02em'
    }
  }, t('Technische PM mit Wurzeln im ', 'Technical PM with roots in '), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--primary)'
    }
  }, t('Engineering', 'engineering')), "."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: '28px',
      color: 'var(--body)',
      margin: '0 0 16px'
    }
  }, t('Ich habe als Software Engineer angefangen und bin über agiles Coaching ins Projektmanagement gewachsen. Diese Doppelrolle prägt meine Arbeit: Ich verstehe, was Entwicklungsteams brauchen, und kann es für Product und Business übersetzen.', 'I started out as a software engineer and grew into project management via agile coaching. This dual role shapes my work: I understand what development teams need and can translate it for product and business.')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: '25px',
      color: 'var(--body)',
      margin: '0 0 28px'
    }
  }, t('Mein Fokus liegt auf klaren Prozessen, messbaren Lieferzielen und Teams, die eigenverantwortlich arbeiten, damit gute Software verlässlich entsteht.', 'My focus is on clear processes, measurable delivery goals and teams that work autonomously, so good software gets built reliably.')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap'
    }
  }, chips.map(c => /*#__PURE__*/React.createElement("span", {
    key: c,
    style: {
      border: '1px solid var(--canvas-soft)',
      background: 'var(--canvas-soft)',
      color: 'var(--ink)',
      borderRadius: 9999,
      padding: '8px 16px',
      fontSize: 14,
      fontWeight: 600
    }
  }, c))))));
}

/* ── Werdegang / experience timeline ── */
const ROLES = [{
  role: 'Scrum Master / Technical Project Manager',
  org: 'IP Dynamics',
  period: '08.2024 – ' + t('heute', 'present'),
  points: [t('Lieferkennzahlen deutlich verbessert: 25 % weniger Refinement-Zeit, 24 % weniger Lead Time, 50 % weniger Cycle Time, für höhere Release-Qualität.', 'Significantly improved delivery metrics: 25% less refinement time, 24% less lead time, 50% less cycle time, for higher release quality.'), t('Gemeinsam mit dem CTO die technische Roadmap ausgerichtet und strategische Richtung in umsetzbare Lieferpläne über alle Teams übersetzt.', 'Aligned the technical roadmap with the CTO and translated strategic direction into actionable delivery plans across all teams.'), t('Zwei große Launches über Engineering, QA und Product koordiniert.', 'Coordinated two major launches across engineering, QA and product.'), t('Business und Engineering verbunden: Stakeholder-Anforderungen in strukturierte Tickets und Prozessdiagramme übersetzt.', 'Connected business and engineering: translated stakeholder requirements into structured tickets and process diagrams.')]
}, {
  role: 'Salesforce Software Engineer & Consultant',
  org: 'factory42 GmbH',
  period: '06.2021 – 11.2023',
  points: [t('Fullstack- und E-Mail-Lösungen für Marketing-Automation entwickelt.', 'Built full-stack and email solutions for marketing automation.'), t('Mit Kundenteams kundenorientierte Features ausgeliefert.', 'Delivered customer-focused features together with client teams.')]
}, {
  role: 'Agile Consultant',
  org: 'Hubert Burda Media',
  period: '09.2019 – 06.2021',
  points: [t('Agile Transformationen geführt und die Zusammenarbeit zwischen Engineering, Product und Business verbessert.', 'Led agile transformations and improved collaboration between engineering, product and business.'), t('Cross-funktionale Teams gecoacht für effizientere, nutzerzentrierte Lieferung.', 'Coached cross-functional teams for more efficient, user-centered delivery.')]
}, {
  role: 'Fullstack Software Engineer',
  org: 'Hubert Burda Media',
  period: '04.2019 – 09.2019',
  points: []
}];
function Werdegang() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t('Werdegang', 'Career')), /*#__PURE__*/React.createElement(SectionTitle, {
    style: {
      marginBottom: 40
    }
  }, t('Vom Code zur Lieferung.', 'From code to delivery.')), /*#__PURE__*/React.createElement("div", null, ROLES.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: r.role,
    style: {
      display: 'flex',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 18px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      borderRadius: 9999,
      background: 'var(--primary)',
      border: '3px solid var(--canvas-soft)',
      marginTop: 30,
      flex: '0 0 auto'
    }
  }), i < ROLES.length - 1 && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 2,
      flex: 1,
      background: 'var(--primary-neutral)',
      marginTop: 6
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: 'var(--canvas)',
      borderRadius: 'var(--radius-xl)',
      padding: 28,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 16,
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 'clamp(20px, 2.4vw, 24px)',
      color: 'var(--ink)',
      margin: 0,
      letterSpacing: '-0.01em'
    }
  }, r.role), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--primary-pale)',
      color: 'var(--positive-deep)',
      borderRadius: 9999,
      padding: '6px 14px',
      fontSize: 13,
      fontWeight: 600,
      whiteSpace: 'nowrap'
    }
  }, r.period)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: 'var(--body)',
      marginBottom: r.points.length ? 18 : 0
    }
  }, r.org), r.points.length > 0 && /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: 0,
      padding: 0,
      listStyle: 'none',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, r.points.map((p, j) => /*#__PURE__*/React.createElement("li", {
    key: j,
    style: {
      display: 'flex',
      gap: 12,
      fontSize: 15,
      lineHeight: '23px',
      color: 'var(--body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--primary)',
      flex: '0 0 auto',
      marginTop: 5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 16
  })), /*#__PURE__*/React.createElement("span", null, p))))))))));
}

/* ── Expertise: skills + tools ── */
const SKILL_GROUPS = [{
  icon: 'compass',
  title: t('Product & Strategie', 'Product & Strategy'),
  items: ['Requirement Engineering', 'OKR', t('Workshop-Facilitation', 'Workshop facilitation'), 'Prompt Engineering']
}, {
  icon: 'code',
  title: t('Tech & Prototyping', 'Tech & Prototyping'),
  items: ['MERN Stack', 'Python', 'C', 'SQL', 'Salesforce Marketing Cloud', t('Hardware-Prototyping', 'Hardware prototyping')]
}];
const TOOLS = ['Figma', 'Atlassian Suite', 'Azure DevOps', 'Miro', 'Mural', 'Lucidchart', 'Adobe Photoshop', 'InDesign'];
function Expertise() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t('Expertise', 'Expertise')), /*#__PURE__*/React.createElement(SectionTitle, {
    style: {
      marginBottom: 36
    }
  }, t('Was ich mitbringe.', 'What I bring.')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: 16,
      marginBottom: 16
    }
  }, SKILL_GROUPS.map(g => /*#__PURE__*/React.createElement("div", {
    key: g.title,
    style: {
      background: 'var(--canvas-soft)',
      borderRadius: 'var(--radius-xl)',
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      background: 'var(--canvas)',
      color: 'var(--positive-deep)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: g.icon,
    size: 24
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 20,
      color: 'var(--ink)',
      margin: '0 0 16px'
    }
  }, g.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, g.items.map(it => /*#__PURE__*/React.createElement("span", {
    key: it,
    style: {
      background: 'var(--canvas)',
      color: 'var(--ink)',
      borderRadius: 9999,
      padding: '8px 14px',
      fontSize: 14,
      fontWeight: 600
    }
  }, it)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--canvas-soft)',
      borderRadius: 'var(--radius-xl)',
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--mute)',
      marginBottom: 16
    }
  }, t('Tools', 'Tools')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, TOOLS.map(tool => /*#__PURE__*/React.createElement("span", {
    key: tool,
    style: {
      background: 'var(--canvas)',
      color: 'var(--ink)',
      borderRadius: 9999,
      padding: '8px 14px',
      fontSize: 14,
      fontWeight: 600
    }
  }, tool))))));
}

/* ── Ausbildung & Sprachen ── */
const EDU = [{
  degree: t('M.Sc. Medieninformatik', 'M.Sc. Media Informatics'),
  org: t('Ludwig-Maximilians-Universität München', 'Ludwig Maximilian University of Munich'),
  period: '2020 – 2023'
}, {
  degree: t('B.Sc. Medien- und Informationswesen', 'B.Sc. Media & Information Engineering'),
  org: t('Hochschule Offenburg', 'Offenburg University'),
  period: '2016 – 2020'
}, {
  degree: t('B.Sc. Medien- und Informationswesen', 'B.Sc. Media & Information Engineering'),
  org: 'Hong Kong Baptist University',
  period: '2018'
}];
const LANGS = [{
  name: t('Deutsch', 'German'),
  level: t('Muttersprache', 'Native'),
  dots: 5
}, {
  name: t('Englisch', 'English'),
  level: t('Verhandlungssicher', 'Business fluent'),
  dots: 5
}, {
  name: t('Spanisch', 'Spanish'),
  level: 'B1',
  dots: 3
}];
function Ausbildung() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: 48
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, t('Ausbildung', 'Education')), /*#__PURE__*/React.createElement(SectionTitle, {
    style: {
      fontSize: 'clamp(24px, 3vw, 32px)',
      marginBottom: 28
    }
  }, t('Akademischer Werdegang', 'Academic background')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, EDU.map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      background: 'var(--canvas)',
      borderRadius: 'var(--radius-xl)',
      padding: 22
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 18,
      color: 'var(--ink)',
      margin: '0 0 4px'
    }
  }, e.degree), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: 'var(--body)'
    }
  }, e.org, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--mute)'
    }
  }, "\xB7 ", e.period)))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, t('Sprachen', 'Languages')), /*#__PURE__*/React.createElement(SectionTitle, {
    style: {
      fontSize: 'clamp(24px, 3vw, 32px)',
      marginBottom: 28
    }
  }, t('Womit ich arbeite', 'What I work in')), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--canvas)',
      borderRadius: 'var(--radius-xl)',
      padding: 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 22
    }
  }, LANGS.map(l => /*#__PURE__*/React.createElement("div", {
    key: l.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 18,
      color: 'var(--ink)'
    }
  }, l.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--body)'
    }
  }, l.level)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, [1, 2, 3, 4, 5].map(n => /*#__PURE__*/React.createElement("span", {
    key: n,
    style: {
      width: 10,
      height: 10,
      borderRadius: 9999,
      background: n <= l.dots ? 'var(--primary)' : 'var(--canvas-soft)'
    }
  })))))))));
}

/* ── Zertifikate & Weiterbildungen ── */
const CERT_DOCS = [{
  id: 'leading-safe',
  title: 'Leading SAFe 6.0',
  sub: 'Scaled Agile · 2025'
}, {
  id: 'agile-coach',
  title: 'Agile Coach',
  sub: 'Haufe Akademie · 2026'
}, {
  id: 'agile-coaching-toolbox',
  title: 'Agile Coaching Toolbox',
  sub: 'Haufe Akademie · 2026'
}, {
  id: 'agiles-pm-advanced',
  title: t('Agiles Projektmanagement Advanced', 'Agile Project Management Advanced'),
  sub: 'Haufe Akademie · 2026'
}, {
  id: 'okr-praxis',
  title: t('OKR in der Praxis', 'OKR in Practice'),
  sub: 'Haufe Akademie · 2025'
}, {
  id: 'agile-orga',
  title: t('Agile Organisationsentwicklung', 'Agile Organizational Development'),
  sub: 'Haufe Akademie · 2025'
}];
function CertCard({
  c
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      margin: 0,
      background: 'var(--canvas-soft)',
      borderRadius: 'var(--radius-xl)',
      padding: 24,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("image-slot", {
    id: 'badge-' + c.id,
    fit: "contain",
    src: 'assets/certs/' + c.id + '-badge.png',
    placeholder: t('Batch ablegen', 'Drop badge'),
    style: {
      width: 132,
      height: 132,
      background: 'transparent',
      borderRadius: 0,
      marginBottom: 16
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 16,
      color: 'var(--ink)',
      lineHeight: 1.2,
      marginBottom: 6
    }
  }, c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--mute)'
    }
  }, c.sub));
}
function Zertifikate() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--canvas)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '72px 24px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, t('Zertifikate & Weiterbildung', 'Certificates & training')), /*#__PURE__*/React.createElement(SectionTitle, {
    style: {
      marginBottom: 36
    }
  }, t('Ich lerne weiter, laufend.', 'I keep learning, continuously.')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: 16
    }
  }, CERT_DOCS.map(c => /*#__PURE__*/React.createElement(CertCard, {
    key: c.id,
    c: c
  })))));
}
function Page() {
  React.useEffect(() => {
    window.mountIcons();
  });
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(NavBar, {
    active: "ueber-mich.html"
  }), /*#__PURE__*/React.createElement(PageHeader, null), /*#__PURE__*/React.createElement(Bio, null), /*#__PURE__*/React.createElement(Werdegang, null), /*#__PURE__*/React.createElement(Expertise, null), /*#__PURE__*/React.createElement(Ausbildung, null), /*#__PURE__*/React.createElement(Zertifikate, null), /*#__PURE__*/React.createElement(Footer, null));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(Page, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/page-ueber.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/shared.jsx
try { (() => {
/* global React */
// Shared chrome for all pages: Icon, NavBar (multi-page), Footer.

// ── Language ──────────────────────────────────────────────
const LANG = typeof localStorage !== 'undefined' && localStorage.getItem('siteLang') === 'en' ? 'en' : 'de';
function t(de, en) {
  return LANG === 'en' && en !== undefined ? en : de;
}
function setLang(l) {
  try {
    localStorage.setItem('siteLang', l);
  } catch (e) {}
  window.location.reload();
}
function Icon({
  name,
  size = 20,
  color = 'currentColor',
  style = {}
}) {
  return /*#__PURE__*/React.createElement("i", {
    "data-lucide": name,
    style: {
      width: size,
      height: size,
      color,
      display: 'inline-flex',
      ...style
    }
  });
}
const NAV = [[t('Über mich', 'About'), 'ueber-mich.html'], [t('Angebot', 'Services'), 'angebot.html']];
function LangToggle() {
  const opt = (code, label) => /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (LANG !== code) setLang(code);
    },
    style: {
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontWeight: 700,
      fontSize: 13,
      padding: '5px 10px',
      borderRadius: 9999,
      background: LANG === code ? 'var(--ink)' : 'transparent',
      color: LANG === code ? '#fff' : 'var(--body)'
    }
  }, label);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 2,
      background: 'var(--canvas-soft)',
      borderRadius: 9999,
      padding: 3
    }
  }, opt('de', 'DE'), opt('en', 'EN'));
}
function NavBar({
  active
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'var(--canvas)',
      borderBottom: '1px solid var(--canvas-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "index.html",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 9999,
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 19
    }
  }, "S"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 19,
      color: 'var(--ink)',
      letterSpacing: '-0.01em'
    }
  }, "Sina Schnebelt", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--primary)'
    }
  }, "."))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24
    }
  }, NAV.map(([label, href]) => {
    const on = active === href;
    return /*#__PURE__*/React.createElement("a", {
      key: href,
      href: href,
      style: {
        fontSize: 14,
        fontWeight: 600,
        textDecoration: 'none',
        color: on ? 'var(--ink)' : 'var(--body)',
        borderBottom: on ? '2px solid var(--primary)' : '2px solid transparent',
        paddingBottom: 2
      }
    }, label);
  })), /*#__PURE__*/React.createElement(LangToggle, null), /*#__PURE__*/React.createElement("a", {
    href: "kontakt.html",
    style: {
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      textDecoration: 'none',
      borderRadius: 'var(--radius-xl)',
      padding: '10px 20px',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 15
    }
  }, t('Termin buchen', 'Book a call')))));
}
function SocialIcon({
  name,
  size = 18
}) {
  if (name === 'mail') {
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("rect", {
      x: "2",
      y: "4",
      width: "20",
      height: "16",
      rx: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "m22 7-10 6L2 7"
    }));
  }
  const d = name === 'linkedin' ? 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' : 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'; // simple-icons
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: d
  }));
}
function SocialLinks({
  chipBg = 'rgba(255,255,255,0.08)',
  color = 'rgba(255,255,255,0.85)'
}) {
  const chip = {
    width: 36,
    height: 36,
    borderRadius: 9999,
    background: chipBg,
    color,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://linkedin.com/in/sina-schn",
    target: "_blank",
    rel: "noopener",
    title: "LinkedIn",
    style: chip
  }, /*#__PURE__*/React.createElement(SocialIcon, {
    name: "linkedin",
    size: 17
  })), /*#__PURE__*/React.createElement("a", {
    href: "https://github.com/",
    target: "_blank",
    rel: "noopener",
    title: "GitHub",
    style: chip
  }, /*#__PURE__*/React.createElement(SocialIcon, {
    name: "github",
    size: 17
  })));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--ink)',
      color: 'var(--canvas-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '48px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 24,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 9999,
      background: 'var(--primary)',
      color: 'var(--on-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 17
    }
  }, "S"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: 17,
      color: '#fff'
    }
  }, "Sina Schnebelt", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--primary)'
    }
  }, "."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      fontSize: 14,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "ueber-mich.html",
    style: {
      color: 'rgba(255,255,255,0.7)',
      textDecoration: 'none'
    }
  }, t('Über mich', 'About')), /*#__PURE__*/React.createElement("a", {
    href: "angebot.html",
    style: {
      color: 'rgba(255,255,255,0.7)',
      textDecoration: 'none'
    }
  }, t('Angebot', 'Services')), /*#__PURE__*/React.createElement("a", {
    href: "kontakt.html",
    style: {
      color: 'rgba(255,255,255,0.7)',
      textDecoration: 'none'
    }
  }, t('Kontakt', 'Contact'))), /*#__PURE__*/React.createElement(SocialLinks, null), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'rgba(255,255,255,0.5)'
    }
  }, "\xA9 2026 Sina Schnebelt \xB7 Agile Coaching")));
}
function mountIcons() {
  if (typeof document !== 'undefined') document.documentElement.lang = LANG;
  if (window.lucide) window.lucide.createIcons();
}
Object.assign(window, {
  Icon,
  SocialIcon,
  SocialLinks,
  NavBar,
  Footer,
  mountIcons,
  t,
  setLang,
  LANG,
  LangToggle
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/shared.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Input = __ds_scope.Input;

})();
