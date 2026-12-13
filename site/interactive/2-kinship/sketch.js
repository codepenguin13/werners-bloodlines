let table, colors = [], byId = {}, groups = [], nodes = {}, edges = [];
let sel = null, colX = [], topY = 0, rowH = 0;

function preload() {
  table = loadTable("../Werner's Nomenclature of Colours - Colors.csv", "csv", "header");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  table.getRows().forEach(r => {
    const id = parseInt(r.get("ID"), 10);
    if (!id) return;
    const c = {
      id,
      group: r.get("Group"),
      name: r.get("Name"),
      hex: "#" + String(r.get("Hex")).replace("#", "").toLowerCase(),
      desc: r.get("Description") || "",
      characteristic: String(r.get("Characteristic color")).trim() === "1",
      parents: parseIds(r.get("Color IDs in color")),
      children: []
    };
    colors.push(c);
    byId[id] = c;
  });
  colors.forEach(c => {
    c.parents = c.parents.filter(p => byId[p] && p !== c.id);
    c.parents.forEach(p => byId[p].children.push(c.id));
  });
  const gm = new Map();
  colors.forEach(c => {
    if (!gm.has(c.group)) gm.set(c.group, []);
    gm.get(c.group).push(c);
  });
  groups = [...gm.entries()];
  layout();
}

function parseIds(s) {
  if (!s) return [];
  return String(s).split(/\s+or\s+/)[0].split(",").map(t => parseInt(t.trim(), 10)).filter(n => n >= 1);
}

function layout() {
  nodes = {};
  edges = [];
  const left = 80, right = width - 320;
  colX = groups.map((g, i) => left + (i + 0.5) * (right - left) / groups.length);
  topY = 100;
  rowH = min(42, (height - 220) / 18);
  groups.forEach((g, gi) => {
    g[1].forEach((c, ci) => {
      nodes[c.id] = { c, x: colX[gi], y: topY + ci * rowH };
    });
  });
  colors.forEach(c => c.parents.forEach(p => edges.push({ a: p, b: c.id })));
}

function ancestors(id) {
  const set = new Set(), q = [id];
  while (q.length) {
    const cur = q.pop();
    (byId[cur] ? byId[cur].parents : []).forEach(p => {
      if (!set.has(p)) { set.add(p); q.push(p); }
    });
  }
  return set;
}

function descendants(id) {
  const set = new Set(), q = [id];
  while (q.length) {
    const cur = q.pop();
    (byId[cur] ? byId[cur].children : []).forEach(d => {
      if (!set.has(d)) { set.add(d); q.push(d); }
    });
  }
  return set;
}

function draw() {
  background(246, 241, 231);
  fill(38, 32, 25);
  textSize(20);
  textStyle(BOLD);
  text("Blood & gum — every Werner colour is a recipe", 16, 34);
  textSize(11.5);
  fill(117, 106, 87);
  textStyle(NORMAL);
  text("columns = the ten groups · threads = ingredients · click a colour to light its bloodline", 16, 54);
  groups.forEach((g, gi) => {
    fill(117, 106, 87);
    textSize(10);
    textAlign(CENTER);
    text(g[0].toUpperCase(), colX[gi], topY - 18);
    textAlign(LEFT);
  });

  const anc = sel ? ancestors(sel.id) : null;
  const des = sel ? descendants(sel.id) : null;

  edges.forEach(e => {
    const A = nodes[e.a], B = nodes[e.b];
    if (!A || !B) return;
    let alpha = 26, wd = 1;
    if (sel) {
      if (e.b === sel.id || e.a === sel.id) { alpha = 200; wd = 2; }
      else if ((anc.has(e.a) && anc.has(e.b)) || (des.has(e.a) && des.has(e.b))) { alpha = 130; wd = 1.5; }
      else alpha = 12;
    }
    stroke(38, 32, 25, alpha);
    strokeWeight(wd);
    line(A.x, A.y, B.x, B.y);
  });
  strokeWeight(1);

  let hov = null;
  colors.forEach(c => {
    const n = nodes[c.id];
    const isSel = sel && sel.id === c.id;
    const inLine = sel && (isSel || anc.has(c.id) || des.has(c.id));
    stroke(38, 32, 25, 60);
    strokeWeight(1);
    fill(c.hex);
    circle(n.x, n.y, 18);
    if (inLine) {
      noFill();
      stroke(38, 32, 25);
      strokeWeight(isSel ? 2.4 : 1.4);
      circle(n.x, n.y, 25);
      strokeWeight(1);
    }
    if (dist(mouseX, mouseY, n.x, n.y) < 12) hov = c;
  });

  if (hov) {
    const n = nodes[hov.id];
    fill(38, 32, 25);
    textSize(12);
    textStyle(BOLD);
    text(hov.name, min(n.x + 14, width - 320), n.y - 10);
    textStyle(NORMAL);
  }

  if (sel) panelFor(sel);
  else {
    fill(117, 106, 87);
    textSize(12);
    text("nothing selected — the whole family sleeps. try Snow White (the ancestor of half the whites) or Berlin Blue.", 16, height - 60);
  }
}

function panelFor(c) {
  const x = width - 300, y = 70;
  fill(c.hex);
  noStroke();
  rect(x, y, 48, 48, 6);
  fill(38, 32, 25);
  textSize(16);
  textStyle(BOLD);
  text(c.name, x, y + 70);
  textStyle(NORMAL);
  textSize(11);
  fill(117, 106, 87);
  text(c.group + " · " + c.hex.toUpperCase() + (c.characteristic ? " · character colour" : ""), x, y + 88);
  const parts = c.parents.map(p => byId[p].name);
  fill(38, 32, 25);
  textSize(12.5);
  const recipe = c.parents.length ? c.name + " = " + parts.join(" + ") : "a pure character colour — no recipe";
  text(recipe, x, y + 114, 280, 60);
  if (c.parents.length) {
    const mix = mixOf(c);
    textSize(11);
    fill(117, 106, 87);
    text("brewed from the words:", x, y + 184);
    fill(mix);
    rect(x, y + 194, 48, 32, 5);
    fill(117, 106, 87);
    textSize(16);
    text("vs", x + 56, y + 216);
    fill(c.hex);
    rect(x + 84, y + 194, 48, 32, 5);
    textSize(10);
    fill(117, 106, 87);
    text(mix + "   vs   " + c.hex.toUpperCase(), x, y + 242);
  }
  textSize(11.5);
  fill(38, 32, 25);
  text("direct descendants: " + c.children.length, x, y + 276);
  text("full bloodline: " + descendants(c.id).size + " colours carry it", x, y + 296, 280, 40);
}

function hexRgb(h) {
  const s = h.replace("#", "");
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
}

function lin(v) {
  v /= 255;
  return v <= 0.04045 ? v / 12.92 : pow((v + 0.055) / 1.055, 2.4);
}

function unlin(v) {
  return v <= 0.0031308 ? v * 12.92 : 1.055 * pow(v, 1 / 2.4) - 0.055;
}

function mixOf(c) {
  const items = c.parents.map(pid => {
    const p = byId[pid];
    const d = c.desc.toLowerCase();
    const i = d.indexOf("[" + p.name.toLowerCase() + "]");
    let w = 1;
    if (i > 0) {
      const back = d.slice(max(0, i - 44), i);
      if (/very little|minute|slightest|imperceptible/.test(back)) w = 0.4;
      else if (/much|considerable|great/.test(back)) w = 3;
      else if (/equal parts/.test(back)) w = 2.2;
    }
    return { p, w };
  });
  const s = items.reduce((t, i) => t + i.w, 0) || 1;
  let r = 0, g = 0, b = 0;
  items.forEach(i => {
    const v = hexRgb(i.p.hex);
    r += lin(v[0]) * i.w;
    g += lin(v[1]) * i.w;
    b += lin(v[2]) * i.w;
  });
  return "#" + [r / s, g / s, b / s].map(v =>
    Math.round(constrain(unlin(v), 0, 1) * 255).toString(16).padStart(2, "0")
  ).join("");
}

function mousePressed() {
  sel = null;
  let best = 14;
  colors.forEach(c => {
    const n = nodes[c.id];
    const d = dist(mouseX, mouseY, n.x, n.y);
    if (d < best) { best = d; sel = c; }
  });
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  layout();
}
