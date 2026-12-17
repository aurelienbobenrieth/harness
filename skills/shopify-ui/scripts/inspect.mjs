/**
 * Rendered-UI probe for Shopify Admin fidelity.
 *
 * Reads the browser's computed style and geometry of one element chosen by the caller and compares it with
 * measurements recorded in `docs/shopify-admin` (visual-language, products) and reproduced by the peer examples
 * `products.html`, `draft.html` and `terms.html`. It never reads a kit stylesheet or relies on private markup:
 * every check is a property of the painted element, so any framework can be held to it.
 *
 * Out of scope: font family and loading, visibility and occlusion, element selection, pressed states,
 * motion trajectories. The caller owns those.
 *
 * @attribution Shopify Admin (independent measurements of the Harness reference examples)
 * @module
 */

/** Pattern names accepted by {@link inspect}. */
export const patterns = [
  "primary",
  "secondary",
  "title",
  "compact-title",
  "badge",
  "row",
  "record-row",
  "column",
  "field",
  "card",
  "switch",
];

const EASE = [0.2, 0.8, 0, 1];
const CURVES = {
  linear: [0, 0, 1, 1],
  ease: [0.25, 0.1, 0.25, 1],
  "ease-in": [0.42, 0, 1, 1],
  "ease-out": [0, 0, 0.58, 1],
  "ease-in-out": [0.42, 0, 0.58, 1],
};
const TONES = [
  ["Active", "#214b03", "#b3f782"],
  ["Draft", "#01596f", "#8ce1f8"],
  ["Unfulfilled", "#574100", "#ffe45c"],
  ["Neutral", "#4a4a4a", "#0000000d"],
];

/**
 * Inspect one rendered element against the named pattern.
 *
 * Hover and focus are driven through the locator; running transitions are finished, never waited on.
 * The pointer is moved to the viewport origin before rest samples and left there.
 *
 * @param locator Playwright locator for one visible and unobstructed element.
 * @param {string} pattern  One of {@link patterns}.
 * @returns {Promise<{pattern: string, checks: {name: string, expected: string, actual: string, pass: boolean}[]}>}
 */
export async function inspect(locator, pattern) {
  if (!patterns.includes(pattern)) throw new Error(`Unknown pattern "${pattern}". Choose from ${patterns.join(", ")}`);
  if ((await locator.count()) !== 1) throw new Error(`${pattern}: locator must match exactly one element`);
  const checks = [];
  const add = (name, expected, actual, pass) => checks.push({ name, expected, actual: String(actual), pass });
  const rest = await state(locator, pattern, "rest");
  const hovered = ["primary", "secondary", "row", "record-row", "switch"].includes(pattern)
    ? await state(locator, pattern, "hover")
    : null;
  if (hovered) await locator.page().mouse.move(0, 0);
  rules[pattern](rest, hovered, add);
  if (pattern === "field" && rest.typeable) {
    const focused = await state(locator, pattern, "focus");
    const ring = shadows(focused.style.boxShadow).some(
      (s) => !s.inset && near(s.spread, 1, 0.5) && same(s.color, "#5083f0"),
    );
    const outline = focused.style.outlineStyle !== "none" && same(color(focused.style.outlineColor), "#5083f0");
    add(
      "focus ring",
      "#5083f0 1px ring or outline",
      ring || outline ? "#5083f0" : focused.style.boxShadow,
      ring || outline,
    );
  }
  return { pattern, checks };
}

async function state(locator, pattern, mode) {
  const page = locator.page();
  if (mode === "hover") await locator.hover({ timeout: 5000 });
  else await page.mouse.move(0, 0);
  if (mode === "focus")
    await locator.evaluate((el) => (el.matches("input, textarea") ? el : el.querySelector("input, textarea")).focus());
  const sample = await locator.evaluate(measure, pattern);
  if (mode === "focus") await locator.evaluate(() => document.activeElement?.blur());
  if (mode === "rest" && sample.hovered) throw new Error(`${pattern}: element still hovered with the pointer at 0,0`);
  if (mode === "hover" && !sample.hovered) throw new Error(`${pattern}: hover did not reach the element`);
  return sample;
}

/** Runs in the page: finish running transitions, then read computed paint and geometry. */
function measure(el, pattern) {
  for (const a of el.getAnimations({ subtree: true })) if (a instanceof CSSTransition) a.finish();
  const cs = getComputedStyle(el);
  const box = (node) => {
    const { x, y, width, height } = (node ?? el).getBoundingClientRect();
    return { x, y, width, height };
  };
  const style = {};
  for (const key of [
    "fontSize",
    "lineHeight",
    "fontWeight",
    "color",
    "backgroundColor",
    "backgroundImage",
    "boxShadow",
    "borderTopLeftRadius",
    "cornerTopLeftShape",
    "transitionProperty",
    "transitionDuration",
    "transitionTimingFunction",
    "outlineStyle",
    "outlineColor",
  ])
    style[key] = cs[key];
  const sample = {
    style,
    box: box(),
    hovered: el.matches(":hover"),
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    phone: matchMedia("(max-width: 767px)").matches,
  };
  if (pattern === "primary" || pattern === "secondary") {
    const pieces = [];
    for (const icon of el.querySelectorAll("svg, img"))
      if (!icon.parentElement.closest("svg")) pieces.push({ icon: true, ...box(icon) });
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let node; (node = walker.nextNode());) {
      if (!node.textContent.trim() || node.parentElement.closest("svg")) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const r of range.getClientRects()) if (r.width) pieces.push({ icon: false, x: r.x, width: r.width });
    }
    const shown = pieces.filter((p) => p.width > 0).toSorted((a, b) => a.x - b.x);
    sample.label = shown.some((p) => !p.icon);
    if (shown.length)
      sample.insets = {
        leadingIcon: shown[0].icon,
        trailingIcon: shown.at(-1).icon,
        left: shown[0].x - sample.box.x,
        right: sample.box.x + sample.box.width - Math.max(...shown.map((p) => p.x + p.width)),
      };
  }
  if (pattern === "row" || pattern === "record-row") {
    const painted = [el, ...el.children].find(
      (node) => !/^rgba\(.*, 0\)$|^transparent$/.test(getComputedStyle(node).backgroundColor),
    );
    sample.paint = painted ? getComputedStyle(painted).backgroundColor : "transparent";
    const media = [...el.querySelectorAll("img, svg, picture, canvas, video, [style*=background-image]")].find(
      (node) => {
        const r = node.getBoundingClientRect();
        return !node.parentElement.closest("svg") && r.width >= 24 && Math.abs(r.width - r.height) <= 2;
      },
    );
    sample.media = media ? box(media) : null;
    const check = el.querySelector("input[type=checkbox], [role=checkbox]");
    sample.checkbox = check ? { ...box(check), shadow: getComputedStyle(check).boxShadow } : null;
    sample.selected =
      el.getAttribute("aria-selected") === "true" || !!check?.checked || check?.getAttribute("aria-checked") === "true";
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    sample.wrapped = false;
    for (let node; (node = walker.nextNode());) {
      if (!node.textContent.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const tops = new Set([...range.getClientRects()].filter((r) => r.width).map((r) => Math.round(r.top)));
      if (tops.size > 1) sample.wrapped = true;
    }
  }
  if (pattern === "card") {
    sample.narrow = sample.phone;
    for (let parent = el.parentElement; parent; parent = parent.parentElement) {
      const css = getComputedStyle(parent);
      if (css.containerName === "none" || !/^(inline-size|size)/.test(css.containerType)) continue;
      sample.narrow = parent.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight) < 768;
      break;
    }
  }
  if (pattern === "switch") sample.on = el.checked === true || el.getAttribute("aria-checked") === "true";
  if (pattern === "field") sample.typeable = el.matches("input, textarea") || !!el.querySelector("input, textarea");
  return sample;
}

const rules = {
  primary(rest, hover, add) {
    action(rest, add);
    tone(add, "rest", rest, "#ffffff", "#101010");
    const images = layers(rest.style.backgroundImage);
    const stops = images.map((image) => color(image.match(/(rgba?|color)\([^)]*\)/)?.[0] ?? ""));
    const lit =
      images.length === 2 &&
      images.every((i) => i.startsWith("radial-gradient")) &&
      same(stops[0], "#ffffff33") &&
      same(stops[1], "#ffffff26");
    add("reflections", "2 radial white highlights, 20% top then 15% bottom", rest.style.backgroundImage, lit);
    const list = shadows(rest.style.boxShadow);
    const drops = list.filter((s) => !s.inset && same(s.color, "#00000021", 0.01) && s.y >= 1 && s.y <= 4);
    add("depth", ">= 3 black 13% shadows 1-4px below", `${drops.length} matching`, drops.length >= 3);
    const edge = list.some((s) => s.inset && same(s.color, "#101010"));
    const light = list.some(
      (s) => s.inset && s.color && s.color[0] === 255 && s.color[1] === 255 && s.color[2] === 255,
    );
    add("bevel", "inset #101010 edge and inset white light", `edge ${edge}, light ${light}`, edge && light);
    tone(add, "hover", hover, "#dddddd", "#0a0a0a");
    motion(rest, add, ["background-color", "box-shadow", "transform"], 400, EASE);
  },
  secondary(rest, hover, add) {
    action(rest, add);
    tone(add, "rest", rest, "#101010", "#ffffff");
    const ring = shadows(rest.style.boxShadow).find(
      (s) => !s.inset && s.blur === 0 && near(s.spread, 1, 0.01) && s.color?.slice(0, 3).every((c) => c === 0),
    );
    const alpha = ring?.color[3];
    add("outline ring", "1px black ring at 5-14%", alpha ?? rest.style.boxShadow, alpha >= 0.05 && alpha <= 0.14);
    const fill = color(hover.style.backgroundColor);
    const neutral = fill && fill[3] === 1 && Math.max(...fill.slice(0, 3)) - Math.min(...fill.slice(0, 3)) <= 1;
    add("hover fill", "opaque neutral #ebebeb-#fafafa", hex(fill), neutral && fill[0] >= 0xeb && fill[0] <= 0xfa);
    add("hover text", "#101010", hex(color(hover.style.color)), same(color(hover.style.color), "#101010"));
    motion(rest, add, ["background-color", "box-shadow"], 400, EASE);
  },
  title(rest, _, add) {
    type(add, rest, 26, 32, [500]);
    add("text", "#101010", hex(color(rest.style.color)), same(color(rest.style.color), "#101010"));
  },
  "compact-title"(rest, _, add) {
    type(add, rest, 13, 28, [500]);
    add("text", "#101010", hex(color(rest.style.color)), same(color(rest.style.color), "#101010"));
  },
  badge(rest, _, add) {
    const shape = rest.style.cornerTopLeftShape;
    if (shape) add("corner shape", "superellipse(1.333)", shape, shape === "superellipse(1.333)");
    add("height", "20 ±1", round(rest.box.height), near(rest.box.height, 20, 1));
    add("radius", "8", rest.style.borderTopLeftRadius, near(px(rest.style.borderTopLeftRadius), 8, 0.5));
    type(add, rest, 12, 18, [500]);
    const pair = [color(rest.style.color), color(rest.style.backgroundColor)];
    const match = TONES.find(([, fg, bg]) => same(pair[0], fg) && same(pair[1], bg));
    add(
      "tone",
      TONES.map(([name, fg, bg]) => `${name} ${fg} on ${bg}`).join(" | "),
      match?.[0] ?? `${hex(pair[0])} on ${hex(pair[1])}`,
      !!match,
    );
  },
  column(rest, _, add) {
    add("height", "32 ±1", round(rest.box.height), near(rest.box.height, 32, 1));
    type(add, rest, 12, 18, [500]);
    tone(add, "heading", rest, "#4a4a4a", "#f7f7f7");
  },
  row(rest, hover, add) {
    rules["record-row"](rest, hover, add);
    rules.rowMedia(rest, add);
  },
  rowMedia(rest, add) {
    const m = rest.media;
    add(
      "thumbnail",
      "36×36 ±1",
      m ? `${round(m.width)}×${round(m.height)}` : "none",
      !!m && near(m.width, 36, 1) && near(m.height, 36, 1),
    );
    const offset = m ? m.y + m.height / 2 - (rest.box.y + rest.box.height / 2) : NaN;
    add("thumbnail centered", "0 ±1", round(offset), near(offset, 0, 1));
    const c = rest.checkbox;
    const edge =
      c && shadows(c.shadow).some((s) => !s.inset && !s.x && !s.y && !s.blur && s.spread === 1 && s.color?.[3] > 0)
        ? 2
        : 0;
    add(
      "checkbox",
      "16×16 ±1",
      c ? `${round(c.width + edge)}×${round(c.height + edge)}` : "none",
      !!c && near(c.width + edge, 16, 1) && near(c.height + edge, 16, 1),
    );
  },
  "record-row"(rest, hover, add) {
    const h = rest.box.height;
    add("height", rest.wrapped ? ">= 52 (wrapped)" : "52 ±1", round(h), rest.wrapped ? h >= 51 : near(h, 52, 1));
    add("font size", "13px", rest.style.fontSize, px(rest.style.fontSize) === 13);
    add("text", "#101010", hex(color(rest.style.color)), same(color(rest.style.color), "#101010"));
    const settled = rest.selected ? "#f2f2f2" : "#ffffff";
    add("rest fill", settled, hex(color(rest.paint)), same(color(rest.paint), settled));
    if (!rest.selected) add("hover fill", "#f7f7f7", hex(color(hover.paint)), same(color(hover.paint), "#f7f7f7"));
  },
  field(rest, _, add) {
    const sizes = rest.phone ? [40] : [30, 32];
    add(
      "height",
      sizes.join(" or ") + " ±1",
      round(rest.box.height),
      sizes.some((size) => near(rest.box.height, size, 1)),
    );
    add("radius", "12", rest.style.borderTopLeftRadius, near(px(rest.style.borderTopLeftRadius), 12, 0.5));
    const size = rest.phone ? "16px" : "13px";
    add("font size", size, rest.style.fontSize, rest.style.fontSize === size);
    add("weight", "400", rest.style.fontWeight, Number(rest.style.fontWeight) === 400);
    add("fill", "#ffffff", hex(color(rest.style.backgroundColor)), same(color(rest.style.backgroundColor), "#ffffff"));
    const ring = shadows(rest.style.boxShadow).find((s) => !s.inset && s.blur === 0 && near(s.spread, 1, 0.01));
    add(
      "ring",
      "1px black at 13% ±2%",
      ring ? hex(ring.color) : rest.style.boxShadow,
      !!ring && same(ring.color, "#00000021", 0.02),
    );
  },
  card(rest, _, add) {
    const radius = rest.narrow ? 16 : 20;
    add(
      "radius",
      String(radius),
      rest.style.borderTopLeftRadius,
      near(px(rest.style.borderTopLeftRadius), radius, 0.5),
    );
    add("fill", "#ffffff", hex(color(rest.style.backgroundColor)), same(color(rest.style.backgroundColor), "#ffffff"));
    const list = shadows(rest.style.boxShadow).filter((s) => !s.inset);
    const edge = list.some((s) => s.x === 0 && s.y === 0 && near(s.blur, 2, 0.01) && same(s.color, "#0000003d", 0.02));
    const soft = list.filter((s) => s.y > 0 && s.color?.[3] <= 0.03).length;
    add("elevation", "0 0 2px black 24% plus >= 3 shadows <= 3%", `edge ${edge}, ${soft} soft`, edge && soft >= 3);
  },
  switch(rest, hover, add) {
    add(
      "track",
      "32×16 ±1",
      `${round(rest.box.width)}×${round(rest.box.height)}`,
      near(rest.box.width, 32, 1) && near(rest.box.height, 16, 1),
    );
    add("radius", ">= 8", rest.style.borderTopLeftRadius, px(rest.style.borderTopLeftRadius) >= 8);
    const [settled, over] = rest.on ? ["#101010", "#0a0a0a"] : ["#dddddd", "#d0d0d0"];
    add(
      `rest fill (${rest.on ? "on" : "off"})`,
      settled,
      hex(color(rest.style.backgroundColor)),
      same(color(rest.style.backgroundColor), settled),
    );
    add(
      `hover fill (${rest.on ? "on" : "off"})`,
      over,
      hex(color(hover.style.backgroundColor)),
      same(color(hover.style.backgroundColor), over),
    );
    motion(rest, add, ["background-color"], 100, CURVES["ease-in-out"]);
  },
};

function action(rest, add) {
  add("height", "28 ±1", round(rest.box.height), near(rest.box.height, 28, 1));
  add(
    "pill",
    `radius >= ${round(rest.box.height / 2)}`,
    rest.style.borderTopLeftRadius,
    px(rest.style.borderTopLeftRadius) >= rest.box.height / 2,
  );
  type(add, rest, 12, 16, [500, 600]);
  const i = rest.insets;
  add("label", "visible text", rest.label, !!rest.label);
  if (!i) return;
  if (!i.trailingIcon) add("trailing inset", "12 ±1", round(i.right), near(i.right, 12, 1));
  if (i.leadingIcon) add("leading inset", "6-8 ±1 before icon", round(i.left), i.left >= 5 && i.left <= 9);
  else add("leading inset", "12 ±1", round(i.left), near(i.left, 12, 1));
}

function type(add, rest, size, line, weights) {
  add("font size", `${size}px`, rest.style.fontSize, px(rest.style.fontSize) === size);
  add("line height", `${line}px`, rest.style.lineHeight, px(rest.style.lineHeight) === line);
  add("weight", weights.join(" or "), rest.style.fontWeight, weights.includes(Number(rest.style.fontWeight)));
}

function tone(add, label, sample, fg, bg) {
  add(`${label} text`, fg, hex(color(sample.style.color)), same(color(sample.style.color), fg));
  add(`${label} fill`, bg, hex(color(sample.style.backgroundColor)), same(color(sample.style.backgroundColor), bg));
}

function motion(rest, add, properties, ms, curve) {
  const names = layers(rest.style.transitionProperty);
  const durations = layers(rest.style.transitionDuration);
  const curves = layers(rest.style.transitionTimingFunction);
  for (const property of properties) {
    const index = names.findLastIndex((name) => name === property || name === "all");
    const duration = index < 0 ? 0 : seconds(durations[index % durations.length]) * 1000;
    const timing = index < 0 ? "none" : curves[index % curves.length];
    if (rest.reduced) {
      add(`transition ${property}`, "0ms (reduced motion)", `${duration}ms`, duration === 0);
      continue;
    }
    const points = bezier(timing);
    const pass = near(duration, ms, 0.5) && !!points && points.every((v, k) => near(v, curve[k], 0.001));
    add(
      `transition ${property}`,
      `${ms}ms cubic-bezier(${curve.join(", ")})`,
      index < 0 ? "none" : `${duration}ms ${timing}`,
      pass,
    );
  }
}

/** Split a computed CSS list on top-level commas. */
function layers(value = "") {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === "(") depth++;
    else if (value[i] === ")") depth--;
    else if (value[i] === "," && !depth) {
      out.push(value.slice(start, i).trim());
      start = i + 1;
    }
  }
  const last = value.slice(start).trim();
  return last && last !== "none" ? [...out, last] : out;
}

function shadows(value) {
  return layers(value).map((layer) => {
    const paint = layer.match(/(rgba?|color)\([^)]*\)/)?.[0] ?? "";
    const [x = 0, y = 0, blur = 0, spread = 0] =
      layer
        .replace(paint, "")
        .match(/-?[\d.]+px/g)
        ?.map(parseFloat) ?? [];
    return { inset: /\binset\b/.test(layer), color: color(paint), x, y, blur, spread };
  });
}

/** Parse a computed color into [r, g, b, a] with channels 0-255. */
function color(value = "") {
  if (value.startsWith("#")) {
    const h = value.slice(1);
    const full = h.length <= 4 ? [...h].map((c) => c + c).join("") : h;
    const n = full.match(/../g).map((p) => parseInt(p, 16));
    return [n[0], n[1], n[2], n.length > 3 ? n[3] / 255 : 1];
  }
  if (value === "transparent") return [0, 0, 0, 0];
  const srgb = value.match(/^color\(srgb ([^)]*)\)/);
  if (srgb) {
    const [r, g, b, a = 1] = srgb[1].replace("/", " ").trim().split(/\s+/).map(Number);
    return [r * 255, g * 255, b * 255, a];
  }
  const rgb = value.match(/^rgba?\(([^)]*)\)/);
  if (!rgb) return null;
  const [r, g, b, a = 1] = rgb[1]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number);
  return [r, g, b, a];
}

/** Within one color level per channel and the given alpha tolerance. */
function same(actual, expected, alpha = 0.01) {
  const want = color(expected);
  return (
    !!actual && actual.slice(0, 3).every((c, i) => Math.abs(c - want[i]) <= 1) && Math.abs(actual[3] - want[3]) <= alpha
  );
}

const part = (n) => Math.round(n).toString(16).padStart(2, "0");

function hex(rgba) {
  if (!rgba) return "unparsed";
  return "#" + rgba.slice(0, 3).map(part).join("") + (rgba[3] < 1 ? part(rgba[3] * 255) : "");
}

function bezier(value = "") {
  if (CURVES[value]) return CURVES[value];
  return (
    value
      .match(/^cubic-bezier\(([^)]*)\)/)?.[1]
      .split(",")
      .map(Number) ?? null
  );
}

const seconds = (value = "0s") => (value.endsWith("ms") ? parseFloat(value) / 1000 : parseFloat(value));
const px = (value) => parseFloat(value);
const near = (actual, expected, tolerance) => Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance;
const round = (n) => Math.round(n * 100) / 100;
