const INK = "#28231c";
const PAPER_WARM = "#f5f1e6";
const PAPER_COOL = "#e9ebee";
const TAU = Math.PI * 2;
let FM = 24, FM2 = 29, PAD_TOP = 136, PAD_BOT = 92, LS = 1;
let TOP = 170, BOT = 92;
const PER_PLATE = 10;
const KINGDOMS = ["animal", "vegetable", "mineral"];
const ROMAN = n => {
  const m = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let s = "";
  m.forEach(([v, r]) => { while (n >= v) { s += r; n -= v; } });
  return s;
};

const PALETTE = [
  {
    id: 1, name: "Snow White", group: "The Whites", hex: "#f1e9cd", char: true,
    u: 0.115, v: 0.315, label: "below",
    src: { type: "bird", species: "gull", label: "black-headed gull", hint: "Click the gull — it mews twice and settles." },
    creature: { dx: -66, dy: -58, s: 1 },
    witnesses: { animal: "Breast of the black-headed Gull.", vegetable: "Snow-Drop.", mineral: "Carara Marble and Calc Sinter." },
    living: "animal",
    recipe: null,
    pure: "A character colour — pure, the reference itself. Every white on Werner’s page descends from this chip."
  },
  {
    id: 31, name: "Berlin Blue", group: "The Blues", hex: "#7994b5", char: true,
    u: 0.33, v: 0.15, label: "below",
    src: { type: "plant", species: "hepatica", label: "hepatica", hint: "Click the hepatica — it shivers and rustles.", stemH: 48,
      petals: { n: 6, len: 16, w: 11, c1: "#93a4c4", c2: "#7f93b8", pointed: false }, center: "#ddd3b4",
      leaves: [{ at: 0.34, len: 15 }, { at: 0.52, len: 13 }, { at: 0.7, len: 11 }] },
    creature: { dx: 58, dy: 6, s: 1 },
    witnesses: { animal: "Wing Feathers of Jay.", vegetable: "Hepatica.", mineral: "Blue Sapphire." },
    living: "vegetable",
    recipe: null,
    pure: "A character colour — the pure blue of Werner, parent of half the blues and, strangely, of greens and purples too."
  },
  {
    id: 66, name: "Gamboge Yellow", group: "The Yellows", hex: "#e6d058", char: true,
    u: 0.59, v: 0.135, label: "below",
    src: { type: "plant", species: "jasmine", label: "yellow jasmine", hint: "Click the jasmine — it sways on the vine, leaves rustling.", stemH: 62,
      petals: { n: 5, len: 19, w: 7, c1: "#ecd05e", c2: "#d9b93f", pointed: true }, center: "#c9a53f",
      leaves: [{ at: 0.3, len: 16 }, { at: 0.48, len: 14 }, { at: 0.66, len: 12 }], tendril: true },
    creature: { dx: -68, dy: 6, s: 1 },
    witnesses: { animal: "Wings of Goldfinch. Canary Bird.", vegetable: "Yellow Jasmine.", mineral: "High coloured Sulphur." },
    living: "vegetable",
    recipe: null,
    pure: "A character colour — the purest yellow, adopted instead of lemon yellow, which proved to be a mixture."
  },
  {
    id: 87, name: "Arterial Blood Red", group: "The Reds", hex: "#711518", char: true,
    u: 0.875, v: 0.29, label: "below",
    src: { type: "bird", species: "goldfinch", label: "goldfinch", hint: "Click the goldfinch — it trills from the twig." },
    creature: { dx: -62, dy: -4, s: 1 },
    witnesses: { animal: "Head of the Cock Gold-finch.", vegetable: "Corn Poppy Cherry.", mineral: "" },
    living: "animal",
    recipe: null,
    pure: "A character colour — the red of the red series, parent of carmine, lake, scarlet and every blush between."
  },
  {
    id: 53, name: "Emerald Green", group: "The Greens", hex: "#93b778", char: true,
    u: 0.455, v: 0.4, label: "above",
    src: { type: "mineral", species: "emerald", label: "emerald", hint: "Drag the crystal — it turns in the light and sings.",
      shades: ["#4e6e4e", "#93b778", "#d4e5c6"] },
    creature: { dx: 2, dy: 68, s: 1 },
    witnesses: { animal: "Beauty Spot on Wing of Teal Drake.", vegetable: "", mineral: "Emerald." },
    living: "mineral",
    recipe: {
      html: "Emerald Green is the characteristic colour of Werner — “composed of about equal parts of <span class=\"ing\" data-id=\"31\"><i style=\"background:#7994b5\"></i>Berlin blue</span> and <span class=\"ing\" data-id=\"66\"><i style=\"background:#e6d058\"></i>gamboge yellow</span>.”",
      parts: [{ id: 31, w: 0.5 }, { id: 66, w: 0.5 }]
    },
    pure: null
  },
  {
    id: 91, name: "Carmine Red", group: "The Reds", hex: "#ce536b", char: true,
    u: 0.8, v: 0.62, label: "above",
    src: { type: "mineral", species: "ruby", label: "oriental ruby", hint: "Drag the ruby — each facet throws a different light.",
      shades: ["#6e1f33", "#ce536b", "#f2c9d0"] },
    creature: { dx: -2, dy: 72, s: 0.92 },
    witnesses: { animal: "", vegetable: "Raspberry. Cocks Comb. Carnation Pink.", mineral: "Oriental Ruby." },
    living: "mineral",
    recipe: {
      html: "Carmine Red, the characteristic colour of Werner, is <span class=\"ing ghost\" title=\"Lake Red — not on this plate\"><i style=\"border-style:dashed\"></i>lake red</span>, with a little <span class=\"ing\" data-id=\"87\"><i style=\"background:#711518\"></i>arterial blood red</span>.",
      parts: [{ id: 92, w: 0.8, ghost: true }, { id: 87, w: 0.2 }]
    },
    pure: null
  },
  {
    id: 25, name: "Prussian Blue", group: "The Blues", hex: "#1c1949", char: false,
    u: 0.225, v: 0.6, label: "above",
    src: { type: "bird", species: "mallard", label: "mallard drake", hint: "Click the mallard — three quacks across the water." },
    creature: { dx: 34, dy: 74, s: 1 },
    witnesses: { animal: "Beauty Spot on Wing of Mallard Drake.", vegetable: "Stamina of Bluish Purple Anemone.", mineral: "Blue Copper Ore." },
    living: "animal",
    recipe: {
      html: "Prussian Blue is <span class=\"ing\" data-id=\"31\"><i style=\"background:#7994b5\"></i>Berlin blue</span>, with a considerable portion of <span class=\"ing ghost\" title=\"Velvet Black — not on this plate\"><i style=\"border-style:dashed\"></i>velvet black</span>, and a small quantity of <span class=\"ing ghost\" title=\"Indigo Blue — not on this plate\"><i style=\"border-style:dashed\"></i>indigo blue</span>.",
      parts: [{ id: 31, w: 0.55 }, { id: 23, w: 0.3, ghost: true }, { id: 26, w: 0.15, ghost: true }]
    },
    pure: null
  },
  {
    id: 37, name: "Violet Purple", group: "The Purples", hex: "#3a2f52", char: false,
    u: 0.665, v: 0.45, label: "below",
    src: { type: "mineral", species: "amethyst", label: "amethyst", hint: "Drag the amethyst — watch the light walk across its facets.",
      shades: ["#231c38", "#3a2f52", "#a89ac9"] },
    creature: { dx: 66, dy: 16, s: 1 },
    witnesses: { animal: "", vegetable: "Purple Aster.", mineral: "Amethyst." },
    living: "mineral",
    recipe: {
      html: "Violet Purple, the violet blue of Werner, is <span class=\"ing\" data-id=\"31\"><i style=\"background:#7994b5\"></i>Berlin blue</span> mixed with <span class=\"ing\" data-id=\"87\"><i style=\"background:#711518\"></i>red</span>, and a little <span class=\"ing ghost\" title=\"Chestnut Brown — not on this plate\"><i style=\"border-style:dashed\"></i>brown</span>.",
      parts: [{ id: 31, w: 0.5 }, { id: 87, w: 0.4 }, { id: 103, w: 0.1, ghost: true }]
    },
    pure: null
  },
  {
    id: 89, name: "Rose Red", group: "The Reds", hex: "#eedac3", char: false,
    u: 0.145, v: 0.82, label: "below",
    src: { type: "plant", species: "rose", label: "garden rose", hint: "Click the rose — it shivers, petal by petal.", stemH: 66,
      petals: { rings: [{ n: 8, len: 15, w: 10, c: "#e6c6c9" }, { n: 6, len: 12, w: 8, c: "#ddadb4" }, { n: 4, len: 9, w: 6.5, c: "#c97f8c" }] },
      center: "#b25e70", thorns: true,
      leaves: [{ at: 0.32, len: 16 }, { at: 0.5, len: 14 }, { at: 0.68, len: 12 }] },
    creature: { dx: 70, dy: 4, s: 1 },
    witnesses: { animal: "", vegetable: "Common Garden Rose.", mineral: "Figure Stone." },
    living: "vegetable",
    recipe: {
      html: "Rose Red is <span class=\"ing\" data-id=\"91\"><i style=\"background:#ce536b\"></i>carmine red</span>, with a great quantity of <span class=\"ing\" data-id=\"1\"><i style=\"background:#f1e9cd\"></i>snow white</span>, and a very small portion of <span class=\"ing ghost\" title=\"Cochineal Red — not on this plate\"><i style=\"border-style:dashed\"></i>cochineal red</span>.",
      parts: [{ id: 1, w: 0.6 }, { id: 91, w: 0.3 }, { id: 95, w: 0.1, ghost: true }]
    },
    pure: null
  },
  {
    id: 76, name: "Dutch Orange", group: "The Oranges", hex: "#dfa837", char: false,
    u: 0.52, v: 0.785, label: "below",
    src: { type: "bird", species: "wren", label: "golden-crested wren", hint: "Click the wren — a rattling trill, tail flicking." },
    creature: { dx: 64, dy: 2, s: 1 },
    witnesses: { animal: "Crest of Golden crested Wren.", vegetable: "Common Marigold. Seedpod of Spindle-tree.", mineral: "Streak of Red Orpiment." },
    living: "animal",
    recipe: {
      html: "Dutch Orange, the orange yellow of Werner, is <span class=\"ing\" data-id=\"66\"><i style=\"background:#e6d058\"></i>gamboge yellow</span>, with <span class=\"ing\" data-id=\"91\"><i style=\"background:#ce536b\"></i>carmine red</span>.",
      parts: [{ id: 66, w: 0.62 }, { id: 91, w: 0.38 }]
    },
    pure: null
  }
];

// ---------- the full dataset (werner-data.js) ----------
const ALL = [];
const byId = {};
const BESPOKE = {};
PALETTE.forEach(p => { BESPOKE[p.id] = p; });

function normName(s) {
  return s.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ").trim();
}

function buildDataset() {
  WERNER.forEach(r => {
    const b = BESPOKE[r.id] || {};
    const d = {
      id: r.id,
      name: r.name,
      group: "The " + r.group,
      family: r.group,
      hex: r.hex,
      char: r.char,
      comps: r.comps,
      alias: r.alias,
      desc: r.desc,
      witnesses: { animal: r.animal, vegetable: r.vegetable, mineral: r.mineral },
      src: b.src || null,
      creature: b.creature || null,
      u: b.u, v: b.v, label: b.label,
      living: b.living || null,
      pure: null,
      recipe: null
    };
    ALL.push(d);
    byId[d.id] = d;
  });
  ALL.forEach(d => {
    if (!d.comps.length) {
      d.pure = (BESPOKE[d.id] && BESPOKE[d.id].pure) ||
        "A character colour — Werner gives no recipe. It is the reference itself; other colours are measured against it.";
    } else {
      d.recipe = parseRecipe(d);
    }
  });
}

function findByWords(words) {
  const w = normName(words);
  return ALL.find(c => normName(c.name) === w) ||
    ALL.find(c => c.alias.includes(w)) ||
    ALL.find(c => normName(c.name) === w.replace(/^light /, "")) || null;
}

// Turn Syme's description into linked ingredients, and read the
// quantity words ("much", "a little", "a minute portion") as mixing weights.
function parseRecipe(d) {
  const equal = /equal parts/i.test(d.desc);
  const parts = [];
  let k = 0, last = 0;
  const html = d.desc.replace(/\[([^\]]+)\]/g, (m, words, offset) => {
    const before = d.desc.slice(last, offset).toLowerCase();
    last = offset + m.length;
    let c = findByWords(words);
    if (!c && d.comps[k] && byId[d.comps[k]] && d.comps[k] !== d.id) c = byId[d.comps[k]];
    k++;
    if (!c || c.id === d.id) {
      return `<span class="ing ghost" title="Not among Werner’s 110"><i style="border-style:dashed"></i>${words}</span>`;
    }
    let w = 0.35;
    if (equal || parts.length === 0) w = 1;
    else if (/(very little|minute|slight|tinge|hardly|very small|imperceptible)/.test(before)) w = 0.08;
    else if (/(much|great quantity|considerable)/.test(before)) w = 0.6;
    else if (/(little|small)/.test(before)) w = 0.2;
    if (parts.length === 0 && !equal) w = 1;
    if (!parts.find(p => p.id === c.id)) parts.push({ id: c.id, w });
    return `<span class="ing" data-id="${c.id}"><i style="background:${c.hex}"></i>${words}</span>`;
  });
  return { html, parts, mix: parts.length ? mixHex(parts) : d.hex };
}

function anyColor(id) {
  return byId[id];
}

// ---------- views & plates ----------
let view = { kind: "ten", key: null, plate: 0 };
let plates = [];
let randomDraw = [];

function shuffled(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function computePlates() {
  let items = [];
  if (view.kind === "ten") {
    items = PALETTE.map(p => ({ data: byId[p.id], unwitnessed: false }));
  } else if (view.kind === "all") {
    items = ALL.map(d => ({ data: d, unwitnessed: false }));
  } else if (view.kind === "family") {
    items = ALL.filter(d => d.family === view.key).map(d => ({ data: d, unwitnessed: false }));
  } else if (view.kind === "kingdom") {
    const k = view.key;
    const seen = ALL.filter(d => d.witnesses[k]);
    const unseen = ALL.filter(d => !d.witnesses[k]);
    // the colours with no witness in this kingdom get plates of their own, at the end
    plates = chunk(seen.map(d => ({ data: d, unwitnessed: false })));
    chunk(unseen.map(d => ({ data: d, unwitnessed: true }))).forEach(p => plates.push(p));
    return;
  } else if (view.kind === "random") {
    if (!randomDraw.length) randomDraw = shuffled(ALL).slice(0, PER_PLATE);
    items = randomDraw.map(d => ({ data: d, unwitnessed: false }));
  }
  plates = chunk(items);
}

function chunk(items) {
  const out = [];
  for (let i = 0; i < items.length; i += PER_PLATE) out.push(items.slice(i, i + PER_PLATE));
  return out;
}

function currentPlate() {
  return plates[Math.min(view.plate, plates.length - 1)] || [];
}

function plateCaption() {
  const n = ROMAN(view.plate + 1);
  const cur = currentPlate();
  if (view.kind === "ten") return "Plate I. — Bloodlines of ten colours, after Werner & Syme, 1814–1821.";
  if (view.kind === "random") return "A chance plate — ten colours drawn at random from Werner’s 110.";
  if (view.kind === "family") return `Plate ${n}. — ${view.key}, after Werner & Syme, 1814–1821.`;
  if (view.kind === "kingdom") {
    if (cur[0] && cur[0].unwitnessed) return `Plate ${n}. — Colours with no ${view.key} witness. Only a number remains.`;
    return `Plate ${n}. — Colours as witnessed in the ${view.key} kingdom.`;
  }
  return `Plate ${n}. — Werner’s Nomenclature, in full.`;
}

function hexRgb(h) {
  const s = h.replace("#", "");
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
}

function lin(v) {
  v /= 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function unlin(v) {
  return v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
}

function mixHex(parts) {
  let r = 0, g = 0, b = 0, s = 0;
  parts.forEach(p => {
    const c = hexRgb(anyColor(p.id).hex);
    r += lin(c[0]) * p.w;
    g += lin(c[1]) * p.w;
    b += lin(c[2]) * p.w;
    s += p.w;
  });
  return "#" + [r / s, g / s, b / s].map(v =>
    Math.round(Math.max(0, Math.min(1, unlin(v))) * 255).toString(16).padStart(2, "0")
  ).join("");
}

const Sound = (() => {
  let ctx = null, master = null, noiseBuf = null;
  let muted = false, silenced = true;
  function ensure() {
    if (ctx) {
      if (ctx.state === "suspended") ctx.resume();
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 22;
    comp.ratio.value = 5;
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(comp);
    comp.connect(ctx.destination);
    const len = 2 * ctx.sampleRate;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  function gate() {
    return ctx && !silenced && !muted;
  }
  function ramp(v, tau) {
    master.gain.setTargetAtTime(v, ctx.currentTime, tau);
  }
  function wake() {
    if (!ensure()) return;
    silenced = false;
    ramp(muted ? 0.0001 : 0.9, 0.4);
  }
  function silence() {
    if (!ctx) return;
    silenced = true;
    ramp(0.0001, 0.12);
  }
  function restore() {
    if (!ctx) return;
    silenced = false;
    ramp(muted ? 0.0001 : 0.9, 0.35);
  }
  function setMuted(m) {
    muted = m;
    if (ctx) ramp(m || silenced ? 0.0001 : 0.9, 0.15);
  }
  function gull() {
    if (!gate()) return;
    [[0, 1300], [0.32, 1080]].forEach(([dt, f]) => {
      const t = ctx.currentTime + 0.02 + dt;
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.28);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(f * 0.9, t);
      bp.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.28);
      bp.Q.value = 2.4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(bp); bp.connect(g); g.connect(master);
      o.start(t); o.stop(t + 0.36);
    });
  }
  function goldfinch() {
    if (!gate()) return;
    for (let i = 0; i < 6; i++) {
      const t = ctx.currentTime + 0.02 + i * (0.085 + Math.random() * 0.05);
      const f = 2500 + Math.random() * 700;
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(f * 0.8, t);
      o.frequency.exponentialRampToValueAtTime(f * 1.25, t + 0.035);
      o.frequency.exponentialRampToValueAtTime(f * 0.85, t + 0.08);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.075, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + 0.12);
    }
  }
  function mallard() {
    if (!gate()) return;
    [0, 0.26, 0.55].forEach((dt, i) => {
      const t = ctx.currentTime + 0.02 + dt;
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(285 - i * 25, t);
      o.frequency.exponentialRampToValueAtTime(180, t + 0.17);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(1600, t);
      lp.frequency.exponentialRampToValueAtTime(650, t + 0.17);
      const am = ctx.createOscillator();
      am.frequency.value = 26;
      const amg = ctx.createGain();
      amg.gain.value = 0.5;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.15, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      am.connect(amg); amg.connect(g.gain);
      o.connect(lp); lp.connect(g); g.connect(master);
      o.start(t); o.stop(t + 0.26);
      am.start(t); am.stop(t + 0.26);
    });
  }
  function wren() {
    if (!gate()) return;
    const t = ctx.currentTime + 0.02;
    const o = ctx.createOscillator();
    o.type = "triangle";
    const lfo = ctx.createOscillator();
    lfo.frequency.setValueAtTime(26, t);
    lfo.frequency.linearRampToValueAtTime(34, t + 0.55);
    const lg = ctx.createGain();
    lg.gain.value = 300;
    lfo.connect(lg); lg.connect(o.frequency);
    o.frequency.setValueAtTime(3400, t);
    o.frequency.setValueAtTime(4200, t + 0.45);
    o.frequency.exponentialRampToValueAtTime(2900, t + 0.62);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.1);
    g.gain.setValueAtTime(0.07, t + 0.42);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.64);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + 0.7);
    lfo.start(t); lfo.stop(t + 0.7);
  }
  function chime(idx) {
    if (!gate()) return;
    const base = 620 * Math.pow(2, (idx % 6) / 12);
    const t = ctx.currentTime + 0.01;
    [[1, 0.15], [2.756, 0.06], [5.404, 0.025]].forEach(([r, v]) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = base * r;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.9 + r * 0.15);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + 2.5);
    });
  }
  function rustle(v) {
    if (!gate()) return;
    const t = ctx.currentTime + 0.01;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 3000;
    bp.Q.value = 0.7;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 7 + Math.random() * 4;
    const lg = ctx.createGain();
    lg.gain.value = 900;
    lfo.connect(lg); lg.connect(bp.frequency);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.045 * v, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
    src.connect(bp); bp.connect(g); g.connect(master);
    src.start(t); src.stop(t + 0.8);
    lfo.start(t); lfo.stop(t + 0.8);
  }
  function tick() {
    if (!gate()) return;
    const t = ctx.currentTime + 0.01;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 2600;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.028, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    src.connect(hp); hp.connect(g); g.connect(master);
    src.start(t); src.stop(t + 0.07);
  }
  const birds = { gull, goldfinch, mallard, wren };
  return { wake, silence, restore, setMuted, birds, chime, rustle, tick };
})();

let nodes = [], threads = [];
let selected = null, hovered = null, dragC = null;
let s = 0, sTarget = 0, T = 0;
let grain = null;
let started = false, muted = false, stripped = false;

const PAPER_W = [245, 241, 230];
const PAPER_C = [233, 235, 238];
const INK_C = [40, 35, 28];

function setup() {
  const cv = createCanvas(windowWidth, windowHeight);
  cv.parent("stage");
  buildDataset();
  buildGrain();
  wireDOM();
  setView("ten", null);
}

function setView(kind, key) {
  if (kind === "random") randomDraw = [];
  view = { kind, key, plate: 0 };
  computePlates();
  selected = null;
  hovered = null;
  renderCard();
  buildNodes();
  updateIndexUI();
}

function goPlate(delta) {
  if (view.kind === "random") {
    randomDraw = [];
    computePlates();
  } else {
    const n = plates.length;
    if (n <= 1) return;
    view.plate = (view.plate + delta + n) % n;
  }
  selected = null;
  renderCard();
  buildNodes();
  updateIndexUI();
}

function updateIndexUI() {
  document.querySelectorAll("#index [data-view]").forEach(b => {
    const on = b.dataset.view === view.kind && (b.dataset.key || null) === (view.key || null);
    b.classList.toggle("on", on);
  });
  const pager = document.getElementById("pager");
  const label = document.getElementById("plate-label");
  const isRandom = view.kind === "random";
  pager.classList.toggle("hidden", view.kind === "ten");
  document.getElementById("prev").style.visibility = isRandom || plates.length < 2 ? "hidden" : "visible";
  document.getElementById("next").textContent = isRandom ? "Draw again ↻" : "›";
  document.getElementById("next").style.visibility = !isRandom && plates.length < 2 ? "hidden" : "visible";
  label.textContent = isRandom ? "" : `Plate ${ROMAN(view.plate + 1)} of ${ROMAN(plates.length)}`;
  const hint = document.getElementById("hint");
  if (!stripped) {
    hint.textContent = view.kind === "ten"
      ? "Touch a colour to wake its witness — the gull calls, the crystal turns in the light, the rose unfurls."
      : "Touch a colour to read its witnesses. Threads run back to the colours it was mixed from.";
  }
}

function buildNodes() {
  const plate = currentPlate();
  const isTen = view.kind === "ten";
  const n = plate.length;
  const cols = width < 760 ? 2 : width < 1100 ? 4 : Math.min(5, n);
  const rows = Math.ceil(n / cols);
  threads = [];
  nodes = plate.map((item, i) => {
    const p = item.data;
    const pts = [];
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * TAU;
      const sd = isTen ? i : p.id;
      const r = 40 * (1 + (noise(sd * 7.3 + k * 0.9, 3.7) - 0.5) * 0.18);
      pts.push({ x: Math.cos(a) * r * 1.12, y: Math.sin(a) * r * 0.9 });
    }
    let u, v, label;
    if (isTen) {
      u = p.u; v = p.v; label = p.label;
    } else {
      const c = i % cols, r = Math.floor(i / cols);
      const rowCount = (r === rows - 1) ? n - r * cols : cols;
      const off = (cols - rowCount) / 2;
      u = 0.1 + 0.8 * ((c + off + 0.5) / cols) + (noise(p.id * 0.7, 1.1) - 0.5) * 0.03;
      v = (r + 0.42) / rows + (noise(p.id * 0.7, 9.4) - 0.5) * (rows > 1 ? 0.08 : 0.04);
      label = "below";
    }
    return {
      data: p,
      u, v, label,
      unwitnessed: item.unwitnessed,
      living: isTen,
      seed: i * 13.7 + 2.1,
      nsx: i * 4.4 + 1.3,
      nsy: i * 6.1 + 8.2,
      pts,
      x: 0, y: 0,
      lift: 0,
      pulse: 0,
      sway: 0,
      grown: 0,
      growTarget: 0,
      bloomed: false,
      theta: 0.4 + i * 0.7,
      facet: -1,
      chimeTheta: 0
    };
  });
  // threads: every ingredient that sits on the same plate gets a thread to its child
  const onPlate = new Set(nodes.map(n => n.data.id));
  nodes.forEach(n => {
    if (!n.data.recipe) return;
    n.data.recipe.parts.forEach(pt => {
      if (onPlate.has(pt.id) && pt.id !== n.data.id) threads.push({ a: pt.id, b: n.data.id, p: 0 });
    });
  });
  positionNodes();
}

function positionNodes() {
  const hd = document.querySelector("header");
  TOP = hd ? hd.getBoundingClientRect().bottom + 50 : 170;
  BOT = 110;
  nodes.forEach(n => {
    n.x = n.u * width;
    n.y = TOP + n.v * (height - TOP - BOT);
  });
}

function nodeOf(id) {
  return nodes.find(n => n.data.id === id) || null;
}

function buildGrain() {
  grain = createGraphics(width, height);
  grain.pixelDensity(1);
  const g = grain;
  g.noStroke();
  const n = (width * height) / 900;
  for (let i = 0; i < n; i++) {
    g.fill(90 + Math.random() * 80, 8 + Math.random() * 9);
    g.circle(Math.random() * width, Math.random() * height, Math.random() * 1.6 + 0.4);
  }
  g.stroke(80, 5);
  g.strokeWeight(1);
  for (let i = 0; i < 34; i++) {
    const x = Math.random() * width, y = Math.random() * height;
    const a = Math.random() * TAU, l = 14 + Math.random() * 46;
    g.line(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l);
  }
  const ctx = g.drawingContext;
  const grad = ctx.createRadialGradient(width / 2, height / 2, Math.min(width, height) * 0.35, width / 2, height / 2, Math.max(width, height) * 0.72);
  grad.addColorStop(0, "rgba(58,48,30,0)");
  grad.addColorStop(1, "rgba(58,48,30,0.085)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
}

function wireDOM() {
  const veil = document.getElementById("veil");
  veil.addEventListener("pointerdown", () => {
    if (!started) {
      started = true;
      Sound.wake();
    }
    veil.classList.add("gone");
  });
  document.getElementById("btn-strip").addEventListener("click", () => {
    stripped = !stripped;
    sTarget = stripped ? 1 : 0;
    const b = document.getElementById("btn-strip");
    b.textContent = stripped ? "Restore the names" : "Strip the names";
    b.classList.toggle("active", stripped);
    document.body.classList.toggle("stripped", stripped);
    const hint = document.getElementById("hint");
    if (stripped) hint.textContent = "The plate remembers only numbers.";
    if (stripped) Sound.silence();
    else if (started) Sound.restore();
    updateIndexUI();
    renderCard();
  });
  document.querySelectorAll("#index [data-view]").forEach(b => {
    b.addEventListener("click", () => {
      Sound.tick();
      setView(b.dataset.view, b.dataset.key || null);
    });
  });
  document.getElementById("prev").addEventListener("click", () => { Sound.tick(); goPlate(-1); });
  document.getElementById("next").addEventListener("click", () => { Sound.tick(); goPlate(1); });
  window.addEventListener("keydown", e => {
    if (view.kind === "ten") return;
    if (e.key === "ArrowRight") goPlate(1);
    if (e.key === "ArrowLeft") goPlate(-1);
  });
  document.getElementById("btn-sound").addEventListener("click", () => {
    muted = !muted;
    Sound.setMuted(muted);
    document.getElementById("btn-sound").textContent = muted ? "Sound · Off" : "Sound · On";
  });
}

function draw() {
  s += (sTarget - s) * 0.055;
  T += (deltaTime / 1000) * (1 - s);
  const pr = PAPER_W.map((v, i) => Math.round(v + (PAPER_C[i] - v) * s));
  background(pr[0], pr[1], pr[2]);
  push();
  blendMode(MULTIPLY);
  image(grain, 0, 0);
  pop();
  nodes.forEach(n => {
    n.lift += (((hovered === n || selected === n.data) ? 1 : 0) - n.lift) * 0.14;
    n.pulse *= 0.93;
    n.sway *= 0.94;
    n.grown += (n.growTarget - n.grown) * 0.045;
    if (!n.bloomed && n.growTarget === 1 && n.grown > 0.96) {
      n.bloomed = true;
      if (s < 0.5) Sound.rustle(0.5);
    }
  });
  drawPlate();
  drawThreads();
  drawSwatches();
  drawCreatures();
  drawLabels();
  drawCaption();
}

function paperRGB(a) {
  const pr = PAPER_W.map((v, i) => v + (PAPER_C[i] - v) * s);
  return `rgba(${Math.round(pr[0])},${Math.round(pr[1])},${Math.round(pr[2])},${a})`;
}

function inkRGB(a) {
  return `rgba(${INK_C[0]},${INK_C[1]},${INK_C[2]},${a})`;
}

function drawPlate() {
  const m = 24, m2 = 29;
  noFill();
  stroke(inkRGB(0.55 - s * 0.2));
  strokeWeight(1);
  rect(m, m, width - m * 2, height - m * 2);
  stroke(inkRGB(0.22 - s * 0.1));
  rect(m2, m2, width - m2 * 2, height - m2 * 2);
  stroke(inkRGB(0.6 - s * 0.2));
  const L = 14;
  [[m, m], [width - m, m], [m, height - m], [width - m, height - m]].forEach(([x, y]) => {
    const sx = x === m ? 1 : -1;
    const sy = y === m ? 1 : -1;
    line(x, y, x + sx * L, y);
    line(x, y, x, y + sy * L);
  });
  noStroke();
  fill(inkRGB(0.6 - s * 0.25));
  textFont("Cormorant Garamond");
  textStyle(ITALIC);
  textSize(13);
  textAlign(CENTER, BASELINE);
  text(plateCaption(), width / 2, height - 40);
  textStyle(NORMAL);
}

function threadPoints(th) {
  const A = byId[th.a], B = byId[th.b];
  const na = nodes.find(n => n.data === A);
  const nb = nodes.find(n => n.data === B);
  const x1 = na.x + (noise(th.a, T * 0.07) - 0.5) * 10 * (1 - s);
  const y1 = na.y;
  const x2 = nb.x + (noise(th.b, T * 0.07) - 0.5) * 10 * (1 - s);
  const y2 = nb.y;
  const mx = (x1 + x2) / 2 + (noise(th.a * 3 + th.b, T * 0.05) - 0.5) * 22 * (1 - s);
  const my = (y1 + y2) / 2 + Math.max(26, dist(x1, y1, x2, y2) * 0.13);
  return { x1, y1, x2, y2, mx, my, na, nb };
}

function drawThreads() {
  threads.forEach(th => {
    const glow = hovered && (hovered.data.id === th.a || hovered.data.id === th.b);
    const lit = selected && (selected.id === th.a || selected.id === th.b);
    const active = lit || glow;
    if (lit) th.p = Math.min(1, th.p + 0.05);
    else if (!selected) th.p = 0;
    const alpha = (1 - s) * (active ? 0.85 : 0.3);
    if (alpha < 0.01) return;
    const { x1, y1, x2, y2, mx, my } = threadPoints(th);
    noFill();
    stroke(inkRGB(alpha));
    strokeWeight(active ? 1.6 : 1);
    if (active && lit && th.p < 1) {
      const steps = 26;
      const m = Math.max(2, Math.floor(steps * th.p));
      let px = x1, py = y1;
      for (let i = 1; i <= m; i++) {
        const t = i / steps;
        const bx = bezierPoint(x1, mx, mx, x2, t);
        const by = bezierPoint(y1, my, my, y2, t);
        line(px, py, bx, by);
        px = bx; py = by;
      }
    } else {
      bezier(x1, y1, mx, my, mx, my, x2, y2);
    }
    strokeWeight(1);
  });
}

function drawSwatches() {
  nodes.forEach(n => {
    const lift = n.lift * (1 - s);
    const sc = 1 + lift * 0.045;
    push();
    fill(inkRGB(0.1 + lift * 0.08));
    blobPath(n.pts, n.x + 2 + lift * 2, n.y + 4 + lift * 3, sc);
    pop();
    push();
    fill(n.data.hex);
    blobPath(n.pts, n.x, n.y, sc);
    pop();
    push();
    noFill();
    if (n.unwitnessed && s < 0.5) {
      // no witness in this kingdom: the outline breaks, like the ghost ingredients
      drawingContext.setLineDash([4, 4]);
      stroke(inkRGB(0.6));
      strokeWeight(1.3);
      blobPath(n.pts, n.x, n.y, sc * 1.1);
      drawingContext.setLineDash([]);
    }
    stroke(inkRGB(0.25 + lift * 0.3));
    strokeWeight(1);
    blobPath(n.pts, n.x, n.y, sc);
    pop();
    if (selected === n.data) {
      push();
      noFill();
      stroke(inkRGB(0.55 * (1 - s * 0.4)));
      strokeWeight(1.1);
      blobPath(n.pts, n.x, n.y, sc * 1.24);
      pop();
    }
  });
}

function blobPath(pts, x, y, sc) {
  push();
  translate(x, y);
  scale(sc);
  beginShape();
  curveVertex(pts[13].x, pts[13].y);
  for (let i = 0; i < 14; i++) curveVertex(pts[i].x, pts[i].y);
  curveVertex(pts[0].x, pts[0].y);
  curveVertex(pts[1].x, pts[1].y);
  endShape(CLOSE);
  pop();
}

function drawLabels() {
  const ctx = drawingContext;
  nodes.forEach(n => {
    const below = n.label === "below";
    const yName = below ? n.y + 62 : n.y - 58;
    const ySrc = below ? n.y + 81 : n.y - 79;
    if (1 - s > 0.02) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - s);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = inkRGB(0.95);
      ctx.font = "600 17px 'Cormorant Garamond', Georgia, serif";
      ctx.fillText(n.data.name, n.x, yName);
      const sub = subLabel(n);
      if (n.unwitnessed) {
        ctx.fillStyle = inkRGB(0.55);
        ctx.font = "10px 'Space Mono', monospace";
        ctx.fillText(sub, n.x, ySrc);
      } else {
        ctx.fillStyle = inkRGB(0.6);
        ctx.font = "9.5px 'Cormorant Garamond', Georgia, serif";
        if ("letterSpacing" in ctx) ctx.letterSpacing = "1.8px";
        ctx.fillText(fitText(ctx, sub.toUpperCase(), 190), n.x, ySrc);
        if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
      }
      ctx.restore();
    }
    if (s > 0.02) {
      ctx.save();
      ctx.globalAlpha = s;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = inkRGB(0.92);
      ctx.font = "13px 'Space Mono', monospace";
      ctx.fillText(n.data.hex.toUpperCase(), n.x, yName);
      ctx.restore();
    }
  });
}

function subLabel(n) {
  const d = n.data;
  if (view.kind === "ten" && d.src) return d.src.label;
  if (view.kind === "kingdom") {
    if (n.unwitnessed) return "no " + view.key + " witness";
    return d.witnesses[view.key].replace(/\.$/, "");
  }
  const w = d.witnesses.animal || d.witnesses.vegetable || d.witnesses.mineral;
  return w ? w.split(".")[0] : "No. " + d.id;
}

function fitText(ctx, str, maxW) {
  if (ctx.measureText(str).width <= maxW) return str;
  let t = str;
  while (t.length > 3 && ctx.measureText(t + "…").width > maxW) t = t.slice(0, -1);
  return t.trim() + "…";
}

function drawCaption() {
  if (s < 0.02) return;
  push();
  drawingContext.globalAlpha = s;
  noStroke();
  fill(INK_C[0], INK_C[1], INK_C[2]);
  textFont("Cormorant Garamond");
  textStyle(ITALIC);
  textSize(18);
  textAlign(CENTER, BASELINE);
  text("Standardization is silence.", width / 2, height - 68);
  textStyle(NORMAL);
  pop();
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

function easeOutBack(x) {
  const c = 1.4;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
}

function drawCreatures() {
  const a = 1 - s;
  if (a < 0.02) return;
  nodes.forEach(n => {
    if (!n.living || !n.data.src) return;
    const c = n.data.creature;
    const px = n.x + c.dx + (noise(n.nsx + 20, T * 0.1) - 0.5) * 8 * (1 - s);
    const py = n.y + c.dy + (noise(n.nsy + 20, T * 0.1) - 0.5) * 8 * (1 - s);
    n.cpx = px;
    n.cpy = py;
    push();
    translate(px, py);
    scale(c.s);
    drawingContext.globalAlpha = a;
    if (n.data.src.type === "bird") drawBird(n);
    else if (n.data.src.type === "mineral") drawCrystal(n);
    else drawPlant(n);
    drawingContext.globalAlpha = 1;
    pop();
  });
}

function drawBird(n) {
  const t = T + n.seed * 10;
  const breathe = 1 + Math.sin(t * 1.6 + n.seed) * 0.02 + n.pulse * 0.06;
  const bob = Math.sin(t * 1.6 + n.seed) * 2;
  const sp = n.data.src.species;
  if (sp === "gull") drawGull(n, t, breathe, bob);
  else if (sp === "goldfinch") drawGoldfinch(n, t, breathe, bob);
  else if (sp === "mallard") drawMallard(n, t, breathe, bob);
  else if (sp === "wren") drawWren(n, t, breathe, bob);
}

function drawGull(n, t, br, bob) {
  translate(0, bob);
  const flap = Math.sin(t * 1.1) * 0.05 + n.pulse * 0.12;
  const wing = a => {
    push();
    translate(-2, -4);
    rotate(a);
    noStroke();
    fill("#9a968c");
    beginShape();
    vertex(0, 0);
    bezierVertex(14, -18, 34, -30, 52, -34);
    bezierVertex(38, -22, 22, -8, 8, 4);
    endShape(CLOSE);
    fill("#3a332a");
    beginShape();
    vertex(52, -34);
    bezierVertex(43, -29, 37, -25, 32, -21);
    bezierVertex(39, -26, 46, -30, 52, -34);
    endShape(CLOSE);
    pop();
  };
  wing(-0.55 + flap);
  noStroke();
  fill("#e8e3d5");
  ellipse(0, 0, 46, 15);
  fill("#c9c4b4");
  triangle(18, -2, 34, -6, 34, 4);
  wing(0.3 - flap * 1.4);
  noStroke();
  fill("#3a332a");
  ellipse(-24, -5, 15, 13);
  fill("#b0492f");
  triangle(-30, -6, -40, -3, -30, -2);
  fill("#efeadd");
  ellipse(-27, -7.5, 3.4, 2.2);
}

function drawGoldfinch(n, t, br, bob) {
  noFill();
  stroke("#6b5b45");
  strokeWeight(1.6);
  bezier(-34, 16, -10, 10, 14, 14, 34, 8);
  strokeWeight(1);
  noStroke();
  translate(0, bob);
  const flick = Math.max(0, Math.sin(t * 2.3)) * 0.12 + n.pulse * 0.22;
  push();
  translate(12, -10);
  rotate(-0.5 - flick);
  fill("#3a332b");
  beginShape();
  vertex(0, -3);
  vertex(21, -2);
  vertex(21, 3);
  endShape(CLOSE);
  pop();
  push();
  rotate(-0.1);
  scale(1, br);
  noStroke();
  fill("#6b5646");
  ellipse(0, -6, 30, 20);
  fill("rgba(201,141,107,0.55)");
  ellipse(-9, -3, 12, 13);
  pop();
  push();
  translate(2, -8);
  rotate(0.15);
  noStroke();
  fill("#3a332b");
  beginShape();
  vertex(0, 0);
  bezierVertex(12, -2, 18, 6, 14, 12);
  bezierVertex(6, 12, -2, 6, 0, 0);
  endShape(CLOSE);
  fill("#d9a927");
  rect(-1, 6, 15, 3, 2);
  pop();
  push();
  translate(-13, -14);
  rotate(Math.sin(t * 0.7) * 0.08 + n.pulse * 0.1);
  noStroke();
  fill("#5b4839");
  ellipse(0, 0, 13, 12);
  fill("#b03a2e");
  ellipse(-3.2, 0.5, 6.5, 6.5);
  fill("#20190f");
  ellipse(-4.2, -0.5, 2, 2);
  fill("#c9a08a");
  triangle(-6.5, 2, -13, 3.4, -6.5, 4.4);
  pop();
  stroke("#4a3b2c");
  strokeWeight(1.4);
  line(-3, 2, -4, 12);
  line(4, 2, 4, 12);
  strokeWeight(1);
  noStroke();
}

function drawMallard(n, t, br, bob) {
  noFill();
  for (let i = 0; i < 3; i++) {
    const ph = (t * 0.3 + i * 0.33) % 1;
    stroke(`rgba(122,112,94,${(1 - ph) * 0.5})`);
    strokeWeight(1);
    ellipse(4 + i * 7, 6 + i * 3, 34 + ph * 52, 4 + ph * 4);
  }
  noStroke();
  translate(0, bob * 0.6 + Math.sin(t * 1.3) * 1.5);
  const rock = Math.sin(t * 0.9) * 0.03 + Math.sin(n.pulse * 6) * 0.05 * n.pulse;
  push();
  rotate(rock);
  noStroke();
  fill("#5d564b");
  beginShape();
  vertex(14, -8);
  bezierVertex(26, -14, 30, -22, 24, -27);
  bezierVertex(26, -18, 20, -12, 12, -2);
  endShape(CLOSE);
  fill("#6e6659");
  ellipse(0, -6, 52, 22);
  fill("#4a3b33");
  ellipse(-15, -4, 22, 16);
  push();
  translate(-21, -20);
  rotate(Math.sin(t * 0.6) * 0.05 - n.pulse * 0.28);
  fill("#2e4a33");
  ellipse(0, 0, 19, 17);
  fill("#3f6a48");
  ellipse(-3, -4, 8, 6);
  fill("#f0ead8");
  ellipse(6, 7, 5, 9);
  fill("#c9b26a");
  ellipse(-12, 1, 12, 5);
  fill("#20190f");
  ellipse(-6, -3.5, 2.4, 2.4);
  pop();
  pop();
  stroke(`rgba(122,112,94,0.65)`);
  strokeWeight(1);
  line(-32, 5, 36, 5);
  noStroke();
}

function drawWren(n, t, br, bob) {
  noFill();
  stroke("#6b5b45");
  strokeWeight(1.5);
  bezier(-30, 12, -8, 8, 12, 10, 30, 7);
  strokeWeight(1);
  noStroke();
  translate(0, bob);
  push();
  translate(9, -8);
  rotate(-0.85 + Math.max(0, Math.sin(t * 3.1 + n.seed)) * 0.14 + n.pulse * 0.2);
  fill("#4a3b2c");
  triangle(0, -2.5, 25, -1, 2, 3.5);
  pop();
  push();
  scale(1, br);
  noStroke();
  fill("#7a6248");
  ellipse(0, -10, 26, 20);
  fill("#5d4a36");
  ellipse(4, -10, 14, 10);
  pop();
  push();
  translate(-11, -18);
  rotate(Math.sin(t * 0.9) * 0.06 + n.pulse * 0.15);
  noStroke();
  fill("#6b5640");
  ellipse(0, 0, 14, 12.5);
  fill("#d8cbb2");
  ellipse(-2, -3.5, 9, 3);
  fill("#20190f");
  ellipse(-4.5, -1, 2.2, 2.2);
  fill("#3a332b");
  triangle(-6.5, 1.5, -12, 3, -6.5, 4);
  pop();
  stroke("#4a3b2c");
  strokeWeight(1.3);
  line(-2, -2, -2, 10);
  line(3, -2, 3, 10);
  strokeWeight(1);
  noStroke();
}

function drawCrystal(n) {
  stroke(inkRGB(0.4));
  strokeWeight(1);
  line(-30, 30, -12, 30);
  line(8, 30, 28, 30);
  noStroke();
  push();
  translate(0, 4);
  rotate(Math.sin(T * 0.5 + n.seed) * 0.02);
  const L = -2.3;
  prism(n, -16, 8, 15, 34, L);
  prism(n, 12, 14, 11, 24, L);
  prism(n, -1, -2, 19, 48, L);
  pop();
}

function prism(n, cx, cy, w, h, L) {
  const th = n.theta;
  const tip = { x: cx, y: cy - h / 2 - 6 };
  const ul = { x: cx - w / 2, y: cy - h / 2 + 9 };
  const ll = { x: cx - w / 2, y: cy + h / 2 - 4 };
  const bo = { x: cx, y: cy + h / 2 };
  const lr = { x: cx + w / 2, y: cy + h / 2 - 4 };
  const ur = { x: cx + w / 2, y: cy - h / 2 + 9 };
  const [dk, base, lt] = n.data.src.shades.map(c => color(c));
  const bL = 0.5 + 0.5 * Math.cos(Math.PI + th - L);
  const bR = 0.5 + 0.5 * Math.cos(0 + th - L);
  const facet = (p1, p2, p3, p4, b) => {
    const c = lerpColor(dk, lt, b);
    fill(c);
    beginShape();
    vertex(p1.x, p1.y);
    vertex(p2.x, p2.y);
    vertex(p3.x, p3.y);
    vertex(p4.x, p4.y);
    endShape(CLOSE);
    if (b > 0.84) {
      fill(255, 250, 235, (b - 0.84) * 2.4 * 160);
      beginShape();
      vertex(p1.x, p1.y);
      vertex(p2.x, p2.y);
      vertex(p3.x, p3.y);
      vertex(p4.x, p4.y);
      endShape(CLOSE);
    }
    noFill();
    stroke(inkRGB(0.3));
    strokeWeight(0.8);
    beginShape();
    vertex(p1.x, p1.y);
    vertex(p2.x, p2.y);
    vertex(p3.x, p3.y);
    vertex(p4.x, p4.y);
    endShape(CLOSE);
    noStroke();
  };
  facet(tip, ul, ll, bo, bL);
  facet(tip, bo, lr, ur, bR);
}

function drawPlant(n) {
  const spec = n.data.src;
  const g = easeOutCubic(constrain(n.grown, 0, 1));
  const sway = Math.sin(T * 0.8 + n.seed) * 0.03 + n.sway * Math.sin(T * 7) * 0.12;
  stroke(inkRGB(0.4));
  strokeWeight(1);
  line(-24, 32, -8, 32);
  line(6, 32, 22, 32);
  noStroke();
  push();
  translate(0, 32);
  rotate(sway);
  const h = spec.stemH * g;
  stroke("#4a5b3e");
  strokeWeight(2);
  noFill();
  bezier(0, 0, -4, -h * 0.4, 5, -h * 0.75, 0, -h);
  strokeWeight(1);
  if (spec.thorns && h > 12) {
    fill("#4a5b3e");
    triangle(-1, -h * 0.38, -6, -h * 0.41, -1, -h * 0.44);
    triangle(1, -h * 0.6, 6, -h * 0.63, 1, -h * 0.66);
    noFill();
  }
  (spec.leaves || []).forEach((lf, i) => {
    const lp = constrain((g - lf.at) / 0.25, 0, 1);
    if (lp <= 0) return;
    const e = easeOutBack(lp);
    const side = i % 2 === 0 ? 1 : -1;
    push();
    translate(side * 2, -h * lf.at);
    rotate(side * (0.9 - 0.25 * e));
    scale(e * (lf.len / 16));
    fill("#54683f");
    beginShape();
    vertex(0, 0);
    bezierVertex(6, -5, 15, -4, side * 17, 2);
    bezierVertex(11, 6, 4, 5, 0, 0);
    endShape(CLOSE);
    pop();
  });
  if (spec.tendril && g > 0.85) {
    stroke("#4a5b3e");
    strokeWeight(1.4);
    noFill();
    bezier(0, -h, 10, -h - 8, 22, -h - 6, 19, -h - 18);
    strokeWeight(1);
  }
  if (g > 0.5) {
    const fp = easeOutCubic(constrain((g - 0.5) / 0.5, 0, 1));
    push();
    translate(0, -h);
    noStroke();
    if (spec.petals.rings) {
      spec.petals.rings.forEach((ring, ri) => {
        for (let k = 0; k < ring.n; k++) {
          const a = -Math.PI / 2 + (k / ring.n) * TAU + ri * 0.5;
          push();
          rotate(lerp(-Math.PI / 2, a, fp));
          petal(ring.len * (0.6 + 0.4 * fp), ring.w * (0.7 + 0.3 * fp), ring.c, false);
          pop();
        }
      });
    } else {
      for (let k = 0; k < spec.petals.n; k++) {
        const a = -Math.PI / 2 + (k / spec.petals.n) * TAU;
        push();
        rotate(lerp(-Math.PI / 2, a, fp));
        petal(spec.petals.len * (0.55 + 0.45 * fp), spec.petals.w * (0.7 + 0.3 * fp), k % 2 ? spec.petals.c1 : spec.petals.c2, spec.petals.pointed);
        pop();
      }
    }
    fill(spec.center);
    circle(0, 0, 7 * fp + 3);
    pop();
  }
  pop();
}

function petal(len, w, c, pointed) {
  fill(c);
  noStroke();
  if (pointed) {
    beginShape();
    vertex(0, 0);
    bezierVertex(w * 0.5, -len * 0.3, w * 0.35, -len * 0.75, 0, -len);
    bezierVertex(-w * 0.35, -len * 0.75, -w * 0.5, -len * 0.3, 0, 0);
    endShape(CLOSE);
  } else {
    ellipse(0, -len * 0.5, w, len);
  }
}

function nodeAt(x, y) {
  let best = null, bd = 46;
  nodes.forEach(n => {
    const d = dist(x, y, n.x, n.y);
    if (d < bd) { bd = d; best = n; }
  });
  return best;
}

function creatureAt(x, y) {
  let best = null, bd = 44;
  nodes.forEach(n => {
    if (n.cpx === undefined) return;
    const d = dist(x, y, n.cpx, n.cpy);
    if (d < bd) { bd = d; best = n; }
  });
  return best;
}

function mouseMoved() {
  if (dragC) return;
  const n = nodeAt(mouseX, mouseY) || creatureAt(mouseX, mouseY);
  hovered = n;
  cursor(n && !stripped ? (n.living && n.data.src && n.data.src.type === "mineral" ? "grab" : "pointer") : "default");
}

function wakeWitness(node) {
  if (stripped || !node || !node.living || !node.data.src) return;
  const src = node.data.src;
  if (src.type === "bird") {
    Sound.birds[src.species]();
    node.pulse = 1;
  } else if (src.type === "plant") {
    if (node.growTarget === 0) {
      node.growTarget = 1;
      node.bloomed = false;
      Sound.rustle(0.8);
    } else {
      node.sway = 1;
      Sound.rustle(0.7);
    }
  } else if (src.type === "mineral") {
    dragC = node;
    Sound.tick();
    cursor("grabbing");
  }
}

function mousePressed(e) {
  // clicks on buttons, the index or the card belong to the page, not the plate
  if (e && e.target && e.target.tagName !== "CANVAS") return;
  if (!started) {
    started = true;
    Sound.wake();
    const veil = document.getElementById("veil");
    if (veil) veil.classList.add("gone");
  }
  const c = creatureAt(mouseX, mouseY);
  const n = nodeAt(mouseX, mouseY);
  const target = c || n;
  if (!target) {
    selected = null;
    renderCard();
    return;
  }
  if (selected !== target.data) threads.forEach(t => { t.p = 0; });
  selected = target.data;
  if (!stripped && !target.living) Sound.chime(target.data.id);
  wakeWitness(target);
  renderCard();
}

function mouseDragged() {
  if (!dragC || stripped) return;
  dragC.theta += (mouseX - pmouseX) * 0.012;
  const idx = Math.floor(((((dragC.theta % TAU) + TAU) % TAU) / (TAU / 6)));
  if (idx !== dragC.facet) {
    dragC.facet = idx;
    if (Math.abs(dragC.theta - dragC.chimeTheta) > 0.45) {
      dragC.chimeTheta = dragC.theta;
      Sound.chime(idx);
    }
  }
}

function mouseReleased() {
  if (dragC) {
    dragC = null;
    cursor("default");
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  if (view.kind === "ten") positionNodes();
  else buildNodes();
  buildGrain();
}

function renderCard() {
  const card = document.getElementById("card");
  if (!selected) {
    card.classList.remove("show");
    return;
  }
  const d = selected;
  const node = nodeOf(d.id);
  if (stripped) {
    card.innerHTML = `
      <div class="overline">Specimen — redacted</div>
      <div class="redacted">${d.hex.toUpperCase()}</div>
      <p class="redline">no witnesses. no kinship. a number.</p>
    `;
    card.classList.add("show");
    return;
  }
  let recipeBlock = "";
  if (d.pure) {
    recipeBlock = `<p class="quote">${d.pure}</p>`;
  } else {
    const drops = d.recipe.parts.map(p => {
      const c = anyColor(p.id);
      return `<button class="drop" data-goto="${c.id}" style="background:${c.hex}" title="${c.name}"></button>`;
    }).join("");
    recipeBlock = `
      <p class="quote">${d.recipe.html}</p>
      <div class="blend">${drops}<span class="arrow">→</span><span class="pool" id="pool" style="background:rgba(0,0,0,0.06)"></span></div>
      <p class="blendcap">reconstructed from the recipe words</p>
      <p class="mixline">reconstructed <code>${d.recipe.mix.toUpperCase()}</code> · Syme’s chip <code>${d.hex.toUpperCase()}</code></p>
    `;
  }
  const aliveKey = view.kind === "kingdom" ? view.key : (view.kind === "ten" ? d.living : null);
  const notes = KINGDOMS.map(k => {
    const v = d.witnesses[k];
    const label = k[0].toUpperCase() + k.slice(1);
    if (!v) return `<div class="nrow"><span class="k">${label}</span><span class="v none">— no witness —</span></div>`;
    return `<div class="nrow"><span class="k">${label}</span><span class="v${aliveKey === k ? " alive" : ""}">${v}</span></div>`;
  }).join("");
  const elsewhere = node ? "" : `<p class="elsewhere">This colour rests on another plate.</p>`;
  const hint = (view.kind === "ten" && d.src)
    ? d.src.hint
    : "Touch a drop or an underlined name to follow the colour it was mixed from.";
  card.innerHTML = `
    <div class="overline">No. ${d.id} · ${d.group}${d.char ? " · Character colour" : ""}</div>
    <h2>${d.name}</h2>
    <div class="hexrow"><span class="chip" style="background:${d.hex}"></span><code>${d.hex.toUpperCase()}</code></div>
    ${elsewhere}
    ${recipeBlock}
    <div class="notes">
      <div class="overline">Field notes — Syme, 1821</div>
      ${notes}
    </div>
    <p class="cardhint">${hint}</p>
  `;
  card.classList.add("show");
  card.scrollTop = 0;
  const pool = document.getElementById("pool");
  if (pool && d.recipe) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pool.style.backgroundColor = d.recipe.mix;
      });
    });
  }
  card.querySelectorAll("[data-goto], .ing[data-id]").forEach(el => {
    el.addEventListener("click", () => {
      const id = Number(el.dataset.goto || el.dataset.id);
      const c = anyColor(id);
      if (!c) return;
      threads.forEach(t => { t.p = 0; });
      selected = c;
      const target = nodeOf(id);
      if (target && target.living) wakeWitness(target);
      else Sound.chime(id);
      if (dragC) { dragC = null; cursor("default"); }
      renderCard();
    });
  });
}
