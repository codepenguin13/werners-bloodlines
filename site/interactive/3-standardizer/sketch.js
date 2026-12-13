let table, colors = [], chips = [], slider;
let centers = [], assign = [], binMembers = {};
let selBin = -1, panelX = 0, lost = 0;

function preload() {
  table = loadTable("../Werner's Nomenclature of Colours - Colors.csv", "csv", "header");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  table.getRows().forEach(r => {
    const id = parseInt(r.get("ID"), 10);
    if (!id) return;
    const hex = "#" + String(r.get("Hex")).replace("#", "").toLowerCase();
    const s = hex.slice(1);
    colors.push({
      id,
      name: r.get("Name"),
      group: r.get("Group"),
      hex,
      rgb: [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)],
      animal: r.get("Animal"),
      vegetable: r.get("Vegetable"),
      mineral: r.get("Mineral")
    });
  });
  textSize(12);
  createSpan("standardization pressure  ").position(340, 24).style("font:13px Georgia,serif;color:#756a57");
  slider = createSlider(2, colors.length, 40);
  slider.position(530, 24);
  slider.input(requant);
  layout();
  requant();
}

function layout() {
  chips = [];
  panelX = width - 320;
  const cols = max(1, floor((panelX - 32) / 66));
  colors.forEach((c, i) => {
    chips.push({ c, i, x: 16 + (i % cols) * 66, y: 100 + floor(i / cols) * 66 });
  });
}

function requant() {
  k = slider.value();
  const res = kmeans(colors, k);
  centers = res.centers;
  assign = res.assign;
  binMembers = {};
  assign.forEach((b, i) => {
    (binMembers[b] = binMembers[b] || []).push(colors[i]);
  });
  lost = Object.values(binMembers).filter(m => m.length > 1).reduce((t, m) => t + m.length, 0);
  selBin = -1;
}

function kmeans(cols, k) {
  const sorted = [...cols].sort((a, b) => lum(a.rgb) - lum(b.rgb));
  let cs = [];
  for (let i = 0; i < k; i++) {
    cs.push([...sorted[Math.floor(i * (sorted.length - 1) / Math.max(1, k - 1))].rgb]);
  }
  let a = new Array(cols.length).fill(0);
  for (let it = 0; it < 8; it++) {
    a = cols.map(c => {
      let bi = 0, bd = Infinity;
      cs.forEach((ct, i) => {
        const d = (c.rgb[0] - ct[0]) ** 2 + (c.rgb[1] - ct[1]) ** 2 + (c.rgb[2] - ct[2]) ** 2;
        if (d < bd) { bd = d; bi = i; }
      });
      return bi;
    });
    const sums = cs.map(() => [0, 0, 0, 0]);
    cols.forEach((c, i) => {
      const s = sums[a[i]];
      s[0] += c.rgb[0]; s[1] += c.rgb[1]; s[2] += c.rgb[2]; s[3]++;
    });
    cs = sums.map((s, i) => s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : cs[i]);
  }
  return { centers: cs, assign: a };
}

function lum(v) {
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
}

function rgbStr(a) {
  return "rgb(" + (a[0] | 0) + "," + (a[1] | 0) + "," + (a[2] | 0) + ")";
}

function draw() {
  background(246, 241, 231);
  fill(38, 32, 25);
  textSize(20);
  textStyle(BOLD);
  text("The Standardizer", 16, 36);
  textStyle(NORMAL);
  textSize(11.5);
  fill(117, 106, 87);
  text("drag the slider. 110 named colours snap to " + k + " machine values. click a merged chip to see what is buried in it.", 16, 58);

  textSize(13);
  fill(38, 32, 25);
  text("distinguishable colours: " + k + " / 110          names lost: " + lost, 16, 84);

  selBin = -1;
  chips.forEach(ch => {
    const b = assign[ch.i];
    stroke(38, 32, 25, 40);
    strokeWeight(1);
    fill(rgbStr(centers[b]));
    rect(ch.x, ch.y, 56, 44, 4);
    const members = binMembers[b];
    noStroke();
    if (members.length === 1) {
      fill(80, 72, 58);
      textSize(8);
      text(ch.c.name, ch.x, ch.y + 54, 58, 10);
    } else {
      fill(113, 21, 24);
      textSize(8);
      text(ch.c.name, ch.x, ch.y + 54, 58, 10);
      stroke(113, 21, 24, 180);
      strokeWeight(1);
      const tw = textWidth(ch.c.name.slice(0, 14));
      line(ch.x, ch.y + 51, ch.x + min(tw, 56), ch.y + 51);
      noStroke();
    }
    if (mouseX > ch.x && mouseX < ch.x + 56 && mouseY > ch.y && mouseY < ch.y + 44) selBin = b;
  });

  panel();
}

function panel() {
  stroke(221, 211, 189);
  line(panelX - 10, 16, panelX - 10, height - 16);
  noStroke();
  const x = panelX + 6;
  if (selBin >= 0) {
    const members = binMembers[selBin];
    fill(rgbStr(centers[selBin]));
    rect(x, 24, 56, 56, 6);
    fill(38, 32, 25);
    textSize(16);
    if (members.length === 1) {
      text(members[0].name, x, 104);
      textSize(11);
      fill(117, 106, 87);
      text("still itself. for now.", x, 122);
    } else {
      text(members.length + " colours collapsed here", x, 104, 280, 40);
      textSize(11);
      fill(117, 106, 87);
      text("all of them now answer to " + rgbStr(centers[selBin]).replace("rgb", "").replace(/[()]/g, ""), x, 140, 280, 30);
      let yy = 172;
      members.forEach(m => {
        textSize(12);
        fill(38, 32, 25);
        textStyle(BOLD);
        text(m.name, x, yy);
        textStyle(NORMAL);
        textSize(10.5);
        fill(117, 106, 87);
        text("the " + (m.animal || m.vegetable || m.mineral || "—").toLowerCase(), x + 150, yy, 160, 22);
        yy += 22;
      });
    }
  } else {
    fill(117, 106, 87);
    textSize(13);
    text("hover a chip.", x, 60);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  layout();
}
