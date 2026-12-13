let table, colors = [], chips = [], stripped = false, sel = null;
let panelX = 0;

function preload() {
  table = loadTable("../Werner's Nomenclature of Colours - Colors.csv", "csv", "header");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  table.getRows().forEach(r => {
    const id = parseInt(r.get("ID"), 10);
    if (!id) return;
    colors.push({
      id,
      group: r.get("Group"),
      name: r.get("Name"),
      hex: "#" + String(r.get("Hex")).replace("#", "").toLowerCase(),
      animal: r.get("Animal"),
      vegetable: r.get("Vegetable"),
      mineral: r.get("Mineral"),
      desc: r.get("Description") || ""
    });
  });
  const btn = createButton("strip the names");
  btn.position(16, 66);
  btn.mousePressed(() => {
    stripped = !stripped;
    sel = null;
    btn.elt.textContent = stripped ? "restore the names" : "strip the names";
  });
  layout();
}

function layout() {
  chips = [];
  panelX = width - 330;
  const cols = max(1, floor((panelX - 32) / 66));
  colors.forEach((c, i) => {
    chips.push({ c, x: 16 + (i % cols) * 66, y: 112 + floor(i / cols) * 66 });
  });
}

function draw() {
  background(246, 241, 231);
  fill(38, 32, 25);
  textSize(22);
  textStyle(BOLD);
  text("Werner's Nomenclature of Colours, 1814", 16, 36);
  textStyle(NORMAL);
  textSize(12);
  fill(117, 106, 87);
  if (stripped) {
    text("110 hexadecimal values. That is the whole record now.", 16, 58);
  } else {
    text("110 colours. Each was witnessed by an animal, a plant and a stone. Hover to meet them. Click to dissect.", 16, 58);
  }

  let hov = null, hovChip = null;
  chips.forEach(ch => {
    stroke(38, 32, 25, 40);
    strokeWeight(1);
    fill(ch.c.hex);
    rect(ch.x, ch.y, 56, 48, 4);
    if (mouseX > ch.x && mouseX < ch.x + 56 && mouseY > ch.y && mouseY < ch.y + 48) {
      hov = ch.c;
      hovChip = ch;
      if (!stripped) {
        noFill();
        stroke(38, 32, 25);
        strokeWeight(2);
        rect(ch.x - 2, ch.y - 2, 60, 52, 5);
        strokeWeight(1);
      }
    }
  });

  if (hov && !stripped) {
    noStroke();
    fill(38, 32, 25, 235);
    const bw = textWidth(hov.name) + 20;
    rect(hovChip.x, hovChip.y - 26, bw, 20, 4);
    fill(246, 241, 231);
    textSize(11);
    text(hov.name, hovChip.x + 10, hovChip.y - 12);
  }

  panel();
}

function panel() {
  stroke(221, 211, 189);
  line(panelX - 10, 16, panelX - 10, height - 16);
  noStroke();
  const x = panelX + 6;
  if (sel) {
    if (stripped) {
      fill(38, 32, 25);
      textSize(30);
      text(sel.hex.toUpperCase(), x, 60);
      textSize(12);
      fill(117, 106, 87);
      text("no witnesses. no recipe. a number.", x, 84);
    } else {
      fill(sel.hex);
      rect(x, 24, 64, 64, 6);
      fill(38, 32, 25);
      textSize(19);
      textStyle(BOLD);
      text(sel.name, x, 114);
      textStyle(NORMAL);
      textSize(11);
      fill(117, 106, 87);
      text(sel.group + " · " + sel.hex.toUpperCase(), x, 132);
      witness("animal", sel.animal, x, 168);
      witness("vegetable", sel.vegetable, x, 198);
      witness("mineral", sel.mineral, x, 228);
      textSize(11.5);
      fill(80, 72, 58);
      text(sel.desc.slice(0, 340) + (sel.desc.length > 340 ? "…" : ""), x, 262, width - x - 20, 220);
    }
  } else {
    fill(117, 106, 87);
    textSize(13);
    text(stripped ? "click a chip. see what is left." : "click a chip to dissect it.", x, 60);
  }
}

function witness(k, v, x, y) {
  textStyle(BOLD);
  textSize(10);
  fill(117, 106, 87);
  text(k.toUpperCase(), x, y);
  textStyle(NORMAL);
  textSize(13);
  fill(38, 32, 25);
  text(v || "—", x + 74, y - 10, width - x - 88, 30);
}

function mousePressed() {
  sel = null;
  for (const ch of chips) {
    if (mouseX > ch.x && mouseX < ch.x + 56 && mouseY > ch.y && mouseY < ch.y + 48) {
      sel = ch.c;
      break;
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  layout();
}
