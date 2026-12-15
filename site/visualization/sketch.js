const INK = "#28231c";
const PAPER_WARM = "#f5f1e6";
const PAPER_COOL = "#e9ebee";
const TAU = Math.PI * 2;
let FM = 24, FM2 = 29, PAD_TOP = 136, PAD_BOT = 92, LS = 1;

const HAND = [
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
    creature: { dx: 58, dy: -18, s: 1 },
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
    creature: { dx: -68, dy: -14, s: 1 },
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

const RAW = [
  [2,"Silver White","#eceae2","Egg of the Woodlark.","","Powdered Quartz."],
  [3,"Milk White","#f3efe2","Skin of the White Ferret.","Petal of the White Poppy.","Carbonate of Lime."],
  [4,"Yellowish White","#efe6c8","Wool of the Lamb.","Flower of the Furze.","Kaolin."],
  [5,"Greenish White","#e9edda","Back of the Green Lizard.","Leaf of the Willow.",""],
  [6,"Greyish White","#e3e0d6","Down of the Swan.","Sedum of the Woods.","White Marble."],
  [7,"Bluish White","#e2e6ea","","Flower of the Hyacinth.","Selenite."],
  [8,"Yellow White","#f0e8c0","Plumage of the Canary.","Flower of the Buttercup.",""],
  [9,"Green White","#e5ecd4","Breast of the White Turtle-Dove.","Leaf of the Nemophilus.","Prase."],
  [10,"Bluish Greyish White","#dfe2e5","Feathers of the Hedge Sparrow.","Flower of the White Campion.","Chalk."],
  [11,"Slated Grey","#6e7178","Back of the Common Lizard.","","Common Slate."],
  [12,"Blue Grey","#8b93a4","Feathers of the Jay.","Berries of the Juniper.","Horn-Silver."],
  [13,"Greenish Grey","#93978a","Back of the Common Toad.","Leaf of the Turnip.","Hornstone."],
  [14,"Pearl Grey","#c9c2c3","Neck of the Pigeon.","Cocoon of the Spider.",""],
  [15,"Silver Grey","#b9babd","","Dust of the Willow.","Foliated Talc."],
  [16,"Mouse Grey","#8f8a82","Fur of the Mouse.","","Grey Limestone."],
  [17,"Yellow Grey","#b3a893","Feathers of the Scops Owl.","Flower of the Tansy.",""],
  [18,"Brownish Grey","#968a7c","Fur of the Hare.","Seed-Vessel of the Nymphaea.","Claystone."],
  [19,"Green Grey","#8f968c","Skin of the Seal.","","Green Talc."],
  [20,"Olive Grey","#8a8168","Back of the Frog.","Flower of the Heath.","Pinite."],
  [21,"Blackish Grey","#5d5b58","Back of the Water Newt.","","Basalt."],
  [22,"Black","#2c2926","Cuttle-Fish.","Charred Wood.","Bitumen."],
  [23,"Velvet Black","#241f20","Feathers of the Raven.","Charred Cork.","Anthracite."],
  [24,"Iron Black","#3a3632","Fur of the Mole.","","Magnetic Iron Ore."],
  [26,"Indigo Blue","#4f638d","","Flower of the Dyer's Woad.","Fluor."],
  [27,"Dark Blue","#2c4a7c","Throat of the Male Turkey.","Flower of the Chicory.","Sapphire."],
  [28,"Blackish Blue","#22293d","","Berries of the Belladonna.","Andalusite."],
  [29,"Azure Blue","#3c6b9e","Eye of the Peacock.","Flower of the Succory.","Cyanite."],
  [30,"Smalt Blue","#3f5670","Wing of the Blue Butterfly.","Flower of the Cyanus.","Smalt."],
  [32,"Sapphire Blue","#4a6ea5","Wing of the Dragon-Fly.","Flower of the Iris.","Blue Garnet."],
  [33,"Aquamarine Blue","#6fa8b8","","Flower of the Bugloss.","Beryl."],
  [34,"Verdigris Blue","#3f8ea3","","Flower of the Blue Thistle.","Verdigris."],
  [35,"Sky Blue","#8fb6cc","Breast of the Golden Plover.","Flower of the Campion.","Blue Chalcedony."],
  [36,"Cyan Blue","#3f8e96","Wing of the Kingfisher.","Flower of the Eyebright.","Turquoise."],
  [38,"Lilac Purple","#b6a3c8","Throat of the Pigeon.","Flower of the Lilac.","Purple Fluor."],
  [39,"Reddish Purple","#7c3b55","","Flower of the Thistle.","Rubellite."],
  [40,"Pale Purple","#b59fb4","Neck of the Green Turkey.","Calyx of the Helianthemum.","Rose Quartz."],
  [41,"Crimson Purple","#5c1f38","Wing of the Papilio of the Cape.","Flower of the Red Peony.","Garnet."],
  [42,"Hyacinth Purple","#6d4a75","","Flower of the Hyacinth.","Tourmaline."],
  [43,"Blackish Purple","#2f2430","Feathers of the Golden Eye.","Berries of the Privet.","Black Amethyst."],
  [44,"Cock's Wing Purple","#6e2f4a","Neck of the Cock.","Flower of the Anemone.","Red Topaz."],
  [45,"Prunello Purple","#3d2c47","Feathers of the Black Game.","Flower of the Heather.","Jet."],
  [46,"Violet Black","#2b2333","Feathers of the Horned Owl.","Seed-Vessel of the Poppy.","Pitchstone."],
  [47,"Teal Blue","#3f8e8a","Wing of the Teal Drake.","Flower of the Vetch.","Fluor."],
  [48,"Verdigris Green","#3e8f6a","Back of the Chameleon.","Calyx of the Rose.","Malachite."],
  [49,"Sea Green","#63b096","Wing of the Kingfisher.","","Green Feldstone."],
  [50,"Apple Green","#9dbf5e","Back of the Tree Frog.","Leaf of the Thistle.",""],
  [51,"Leek Green","#6d8b58","Back of the Green Frog.","Leaf of the Leek.","Green Jasper."],
  [52,"Grass Green","#7ba05b","Butterfly of the Meadows.","Flower of the Dock.","Chrysoprase."],
  [54,"Bottle Green","#3f6a4e","Back of the Garden Lizard.","Berries of the Gooseberry.","Verdite."],
  [55,"Olive Green","#7a7a42","","Leaf of the Olive.","Serpentine."],
  [56,"Asparagus Green","#a89a5f","Egg of the Snipe.","Asparagus.",""],
  [57,"Pistachio Green","#b3a83f","Butterfly of the Cabbage.","Flower of the Piony.","Green Garnet."],
  [58,"Blackish Green","#2f3b30","Fur of the Water Rat.","Leaf of the Cedar.","Picrite."],
  [59,"Lemon Yellow","#e6df6b","","Flower of the Crowfoot.","Citrine."],
  [60,"Canary Yellow","#eee24e","Plumage of the Canary Bird.","Flower of the Cowslip.","Resin."],
  [61,"Brimstone Yellow","#e9dc55","Feathers of the Oriole.","Flower of the Primrose.","Yellow Wax."],
  [62,"Sulphur Yellow","#dfc93f","Plumage of the Golden Pheasant.","Flower of the Crocus.","Sulphur."],
  [63,"Straw Yellow","#dbcf8a","Feathers of the Golden Plover.","Dried Ear of Corn.",""],
  [64,"Corn Yellow","#d9c36b","Feathers of the Yellowhammer.","Flower of the Avens.","Topaz."],
  [65,"Asparagus Yellow","#d9c07a","Egg of the Lark.","Asparagus.","Wood Stone."],
  [67,"Honey Yellow","#d4a94a","","Flower of the Lime-Tree.","Amber."],
  [68,"Wax Yellow","#e0c56a","Wings of the Cockchafer.","Flower of the Dandelion.",""],
  [69,"Pale Yellow","#ead98a","Feathers of the Siskin.","Flower of the Trefoil.",""],
  [70,"Greenish Yellow","#d6d977","","Flower of the Narcissus.","Chrysoberyl."],
  [71,"Buff Yellow","#ddc795","Down of the Chick.","","Straw of Oats."],
  [72,"Sand Yellow","#dcc47f","Back of the Sand Lizard.","Flower of the Mullein.",""],
  [73,"Egg Yellow","#e8d27a","","Petals of the Water-Lily.","Yellow Chalk."],
  [74,"Saffron Yellow","#dfb03c","Wing of the Macao Butterfly.","Stamens of the Saffron.",""],
  [75,"Neapolitan Yellow","#e3c14f","Feathers of the Parrakeet.","Flower of the Wall-Flower.","Yellow Jasper."],
  [77,"Orange","#e08a3c","Plumage of the Bull-Finch.","Flower of the Turnip.",""],
  [78,"Flame Orange","#e2762e","Feathers of the Bird of Paradise.","Flower of the Tropaeolum.","Mellite."],
  [79,"Bronze Orange","#b06a2f","Feathers of the Golden Eagle.","Dried Leaf of the Vine.","Carnelian."],
  [80,"Orange Red","#d4552e","Breast of the Robin.","Flower of the Amaryllis.","Fire Stone."],
  [81,"Red Orange","#c8452c","Breast of the Red Bullfinch.","Berries of the Mountain Ash.","Red Iron Ore."],
  [82,"Fire Red","#c23a26","Comb of the Cock.","Flower of the Poppy.","Cinnabar."],
  [83,"Scarlet Red","#cc4b2e","Feathers of the Parrot.","Flower of the Kerria.",""],
  [84,"Vermilion","#c2402a","","Flowers of the Pomegranate.","Cinnabar Ore."],
  [85,"Red Lead","#b23a2f","","Berries of the Cotoneaster.","Eisenbluette."],
  [86,"Dark Red","#6e1f24","Feathers of the Blackcock.","Berries of the Elder.","Blood-Stone."],
  [88,"Flesh Red","#d99a80","Breast of the Thrush.","Flower of the Blush Damask.","Red Spar."],
  [90,"Pink","#e6b8b0","Feathers of the Male Linnet.","Petals of the Common Pink.",""],
  [92,"Lake Red","#b74a70","","Flower of the Mallow.","Lepidolite."],
  [93,"Crimson Red","#8c1f33","Feathers of the Scarlet Tanager.","Flower of the Japan Rose.","Purple Copper Ore."],
  [94,"Pinkish Red","#d98f9e","Feathers of the Cross-Bill.","Apple-Tree Blossom.",""],
  [95,"Cochineal Red","#7a4848","Body of the Cochineal Insect.","Berries of the Barberry.","Red Manganese."],
  [96,"Coral Red","#c8524a","","Flower of the Red Campion.","Coral."],
  [97,"Ochre Brown","#b07a3c","","Dried Leaf of the Oak.","Yellow Ochre."],
  [98,"Yellow Brown","#a67c48","","Dried Leaf of the Lime-Tree.","Yellow Iron Ore."],
  [99,"Red Brown","#8a4a32","","Catkin of the Hazel.","Red Cap."],
  [100,"Chocolate Brown","#5b3a29","Fur of the Marmoset.","Seed of the Cocoa-Nut.","Brown Horn Ore."],
  [101,"Tawny Brown","#a06a3a","Feathers of the Kite.","Dry Bark of the Plane.",""],
  [102,"Cinnamon Brown","#96603a","","Bark of the Cinnamon Tree.","Brown Schorl."],
  [103,"Chestnut Brown","#7a4b3a","Fur of the Wild Cat.","Shell of the Chestnut.","Brown Jasper."],
  [104,"Hair Brown","#6b4a2f","Fur of the Hedgehog.","","Brown Fluor."],
  [105,"Bronze Brown","#7a5a30","Beak of the Stork.","Dried Cup of the Acorn.","Peachkoble Ore."],
  [106,"Peat Brown","#5f4632","Skin of the Boa Constrictor.","Peat.","Lignite."],
  [107,"Snuff Brown","#6e5844","Fur of the Badger.","Moss of the Fir-Tree.","Brown Coal."],
  [108,"Clay Brown","#9a7355","","Withered Leaf of the Poplar.","Clay Iron Stone."],
  [109,"Dun Brown","#8a7358","Feathers of the Woodcock.","Chaff of Oats.","Brown Limestone."],
  [110,"Dark Brown","#4a352a","Fur of the Otter.","Dry Peel of the Walnut.","Black Amber."]
];

const FAM_RANGES = [
  [1,10,"Whites"],[11,21,"Greys"],[22,24,"Blacks"],[25,36,"Blues"],[37,46,"Purples"],
  [47,58,"Greens"],[59,75,"Yellows"],[76,81,"Oranges"],[82,96,"Reds"],[97,110,"Browns"]
];
const FAMILIES = FAM_RANGES.map(f => f[2]);
function familyOf(id) {
  for (const r of FAM_RANGES) if (id >= r[0] && id <= r[1]) return r[2];
  return "Whites";
}

function mix2(a, b, t) {
  const A = hexRgb(a), B = hexRgb(b);
  return "#" + [0, 1, 2].map(i =>
    Math.round(Math.max(0, Math.min(1, unlin(lin(A[i]) * (1 - t) + lin(B[i]) * t))) * 255)
      .toString(16).padStart(2, "0")).join("");
}

const BIRDS = ["gull", "goldfinch", "mallard", "wren"];
const ANIMAL_HINTS = {
  gull: "Click the gull — it mews twice and settles.",
  goldfinch: "Click the goldfinch — it trills from the twig.",
  mallard: "Click the mallard — three quacks across the water.",
  wren: "Click the wren — a rattling trill, tail flicking.",
  finch: "Click the finch — a crisp, high melodic chirp.",
  crossbill: "Click the crossbill — it chirps, crossed mandibles clicking.",
  fowl: "Click the hen — a low clucking from the yard.",
  wader: "Click the wader — a sharp, distant keek.",
  mammal: "Click it — a muffled rustle from the undergrowth.",
  mole: "Click the mole — a low hum rises from the burrow.",
  frog: "Click the frog — a low croak, throat sac pulsing.",
  lizard: "Click it — a dry scrape on warm stone.",
  turtle: "Click the shell — two soft knocks.",
  fish: "Click the fish — a small splash.",
  butterfly: "Click the butterfly — a soft wing-flutter.",
  insect: "Click the insect — a short, bristling buzz.",
  spider: "Click the spider — the web twangs twice.",
  nest: "Three speckled eggs — a soft two-note whistle."
};

function speciesFromWitness(raw) {
  const s = (raw || "").toLowerCase();
  const has = (...rx) => rx.some(r => r.test(s));
  if (has(/mole/)) return "mole";
  if (has(/cross-?bill/)) return "crossbill";
  if (has(/duck/, /mallard/, /drake/, /\bteal\b/, /golden.?eye/)) return "mallard";
  if (has(/gull/, /plover/, /swan/, /petrel/)) return "gull";
  if (has(/butterfly/, /papilio/, /macao/, /dragon-?fly/)) return "butterfly";
  if (has(/cockchafer/, /locust/, /cochineal/, /cantharides/, /\bbees?\b/, /\bbee\b/, /beetle/)) return "insect";
  if (has(/spider/)) return "spider";
  if (has(/(^|\s)turtle(?!-)/, /sea-turtle/, /tortoise/)) return "turtle";
  if (has(/frog/, /toad/, /newt/, /salamander/)) return "frog";
  if (has(/crocodile/, /chameleon/, /\bboa\b/, /serpent/, /lizard/, /viper/, /amphibian/)) return "lizard";
  if (has(/cuttle/, /(^|[^a-z])fish/)) return "fish";
  if (has(/stork/, /heron/, /crane/, /lapwing/)) return "wader";
  if (has(/cock\b/, /turkey/, /pheasant/, /owl/, /partridge/, /\bgame\b/, /peacock/, /\bhen\b/, /eagle/, /hawk/, /kite/, /grouse/)) return "fowl";
  if (has(/egg/)) return "nest";
  if (has(/\bfur\b/, /wool/, /marmoset/, /\bbear\b/, /\bfox\b/, /hare/, /mouse/, /rabbit/, /squirrel/, /otter/, /badger/, /hedgehog/, /wild cat/, /\bseal\b/, /water rat/, /ferret/, /weasel/)) return "mammal";
  if (has(/finch/, /linnet/, /siskin/, /lark/, /canary/, /oriole/, /yellowhammer/, /sparrow/, /parrot/, /parrakeet/, /paradise/, /tanager/, /cardinal/, /robin/, /thrush/, /chick/, /wren/, /pigeon/, /dove/, /jay/, /bunting/, /goldfinch/, /kingfisher/, /raven/)) return "finch";
  return "finch";
}

function cleanLabel(s) {
  let t = (s || "").split(/[.;,]/)[0].trim().toLowerCase();
  t = t.replace(/^(wings?|feathers?|plumage|breast|back|neck|throat|head|crest|tail|legs?|beak|comb|fur|skin|shell|body|eye|egg|yolk|down|wool|flower|flowers|petals?|stamens|leaf|leaves|berries|berry|seed-?pods?|seed-?vessels?|seeds?|root|bark|calyx|cocoon|charred|dried|withered|dry|crown|stalk|cup|moss|chaff|peel|catkin|corolla|plant)\s+(of|from)\s+(the|a|an)\s+/g, "");
  t = t.replace(/^(of|the|a|an)\s+/g, "");
  return t || (s || "").toLowerCase().slice(0, 22);
}

function flowerSpec(hex, id, vLabel) {
  const s = (vLabel || "").toLowerCase();
  const light = mix2(hex, "#fff8e8", 0.4);
  const dark = mix2(hex, "#171009", 0.42);
  const l3 = [{ at: 0.3, len: 15 }, { at: 0.5, len: 13 }, { at: 0.68, len: 11 }];
  const l2 = [{ at: 0.36, len: 15 }, { at: 0.62, len: 12 }];
  const re = rx => rx.test(s);
  if (re(/rose|campion|peony|piony|damask|anemone|carnation/)) return { stemH: 62, petals: { rings: [{ n: 8, len: 14, w: 10, c: light }, { n: 6, len: 11, w: 8, c: hex }, { n: 4, len: 8, w: 6, c: dark }] }, center: dark, leaves: l3, thorns: re(/rose|damask/) };
  if (re(/jasmine|honeysuckle|convolvulus|vine/)) return { stemH: 58, petals: { n: 5, len: 18, w: 8, c1: light, c2: hex, pointed: true }, center: dark, leaves: l3, tendril: true };
  if (re(/hepatica|bluebell|harebell|bell|lily-of/)) return { stemH: 44, petals: { n: 6, len: 15, w: 11, c1: light, c2: hex, pointed: false }, center: mix2(hex, "#ddd0ac", 0.5), leaves: l3 };
  if (re(/poppy|mallow|hollyhock/)) return { stemH: 52, petals: { n: 4, len: 16, w: 15, c1: light, c2: hex, pointed: false }, center: dark, leaves: l2 };
  if (re(/lily|amaryllis|narcissus|daffodil|aconite|iris|hyacinth/)) return { stemH: 56, petals: { n: 6, len: 20, w: 9, c1: light, c2: hex, pointed: true }, center: dark, leaves: l2 };
  if (re(/ear|corn|wheat|oat|husk|chaff|grass|reed|sedge|cocoa|coffee|date|chestnut|nut|seed|berries|berry|peel|pod|acorn|cone|straw/)) return { stemH: 48, seedhead: true, seedColor: mix2(hex, "#171009", 0.2), leaves: l2 };
  if (re(/leaf|leaves|tree|bark|wood|branch|plane|elm|oak|fir|pine|spruce|larch|cedar|birch|beech|ash|hazel|maple|holly|box|yew|juniper|ivy|laurel|myrtle|shrub|willow|sedum|kale|fern|moss/)) return { stemH: 54, branch: true, seedColor: mix2(hex, "#171009", 0.3), leaves: l3 };
  if (re(/mushroom|agaric|truffle|lichen|toadstool/)) return { stemH: 26, toadstool: true, seedColor: mix2(hex, "#171009", 0.25), leaves: [] };
  return { stemH: 50, petals: { n: 11, len: 16, w: 5, c1: light, c2: hex, pointed: true }, center: dark, leaves: l2 };
}

function mineralShape(m) {
  const s = (m || "").toLowerCase();
  if (/diamond|spinel|garnet|cinnabar|octa|ruby/.test(s)) return "octa";
  if (/fluor|slate|marble|chalk|limestone|coal|lignite|jet|bitumen|ochre|clay|sinter|talc|nacre|amber|coral|turquoise|verdigris|smalt|wax|resin|peat|hornstone|basalt|schorl|shorl|spongy|stone/.test(s)) return "slab";
  return "prism";
}

function makeColour(row) {
  const [id, name, hex, a, v, m] = row;
  const w = { animal: a, vegetable: v, mineral: m };
  const present = [];
  if (a) present.push("animal");
  if (v) present.push("vegetable");
  if (m) present.push("mineral");
  const living = present[id % present.length];
  let src;
  if (living === "animal") {
    const sp = speciesFromWitness(a);
    src = { type: "bird", species: sp, label: cleanLabel(a), hint: ANIMAL_HINTS[sp] };
  } else if (living === "vegetable") {
    const lab = cleanLabel(v);
    src = Object.assign({ type: "plant", species: "composit", label: lab, hint: "Click the " + lab + " — it sways, leaves rustling." }, flowerSpec(hex, id, v));
  } else {
    const lab = cleanLabel(m) || "crystal";
    src = { type: "mineral", species: "crystal", label: lab, shape: mineralShape(m), hint: "Drag the " + lab + " — it turns in the light and sings.", shades: [mix2(hex, "#140e08", 0.5), hex, mix2(hex, "#fffaee", 0.62)] };
  }
  return { id, name, group: "The " + familyOf(id), hex, char: false, u: id / 110, v: ((id - 1) % 10) / 9, src, witnesses: w, living, recipe: null, pure: null };
}

const GENERATED = RAW.map(makeColour);
const ALL = HAND.concat(GENERATED).sort((a, b) => a.id - b.id);
const FRONTIS = [1, 31, 66, 87, 53, 91, 25, 37, 89, 76].map(i => HAND.find(h => h.id === i));
const PALETTE = ALL;

const THREADS = [
  [1, 89], [31, 53], [66, 53], [31, 25], [31, 37],
  [87, 37], [87, 91], [91, 89], [66, 76], [91, 76]
];

const GHOSTS = {
  23: { name: "Velvet Black", hex: "#241f20" },
  26: { name: "Indigo Blue", hex: "#4f638d" },
  92: { name: "Lake Red", hex: "#b74a70" },
  95: { name: "Cochineal Red", hex: "#7a4848" },
  103: { name: "Chestnut Brown", hex: "#7a4b3a" }
};

function anyColor(id) {
  return byId[id] || GHOSTS[id];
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
  let ctx = null, master = null, bus = null, noiseBuf = null;
  let muted = false, silenced = true;
  const MASTER_LVL = 0.85;

  function ensure() {
    if (ctx) {
      if (ctx.state === "suspended") ctx.resume();
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    bus = ctx.createGain();
    bus.gain.value = 1;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 24;
    comp.ratio.value = 4;
    comp.attack.value = 0.005;
    comp.release.value = 0.2;
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -5;
    limiter.knee.value = 4;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.08;
    const makeup = ctx.createGain();
    makeup.gain.value = 1.3;
    master = ctx.createGain();
    master.gain.value = 0.0001;
    bus.connect(comp);
    comp.connect(limiter);
    limiter.connect(makeup);
    makeup.connect(master);
    master.connect(ctx.destination);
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
    ramp(muted ? 0.0001 : MASTER_LVL, 0.4);
  }
  function silence() {
    if (!ctx) return;
    silenced = true;
    ramp(0.0001, 0.12);
  }
  function restore() {
    if (!ctx) return;
    silenced = false;
    ramp(muted ? 0.0001 : MASTER_LVL, 0.35);
  }
  function setMuted(m) {
    muted = m;
    if (ctx) ramp(m || silenced ? 0.0001 : MASTER_LVL, 0.15);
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
      g.gain.exponentialRampToValueAtTime(0.17, t + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.connect(bp); bp.connect(g); g.connect(bus);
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
      g.gain.exponentialRampToValueAtTime(0.17, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      o.connect(g); g.connect(bus);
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
      amg.gain.value = 0.06;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      am.connect(amg); amg.connect(g.gain);
      o.connect(lp); lp.connect(g); g.connect(bus);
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
    g.gain.exponentialRampToValueAtTime(0.15, t + 0.1);
    g.gain.setValueAtTime(0.15, t + 0.42);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.64);
    o.connect(g); g.connect(bus);
    o.start(t); o.stop(t + 0.7);
    lfo.start(t); lfo.stop(t + 0.7);
  }
  function chime(idx) {
    if (!gate()) return;
    const base = 620 * Math.pow(2, (idx % 6) / 12);
    const t = ctx.currentTime + 0.01;
    [[1, 0.2], [2.756, 0.08], [5.404, 0.032]].forEach(([r, v]) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = base * r;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.9 + r * 0.15);
      o.connect(g); g.connect(bus);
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
    g.gain.exponentialRampToValueAtTime(0.11 * v, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
    src.connect(bp); bp.connect(g); g.connect(bus);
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
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    src.connect(hp); hp.connect(g); g.connect(bus);
    src.start(t); src.stop(t + 0.07);
  }
  function tone(t, type, f0, f1, dur, peak, atk) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.8);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + (atk || 0.015));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(bus);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function finchSong() {
    if (!gate()) return;
    const t0 = ctx.currentTime + 0.02;
    [[0, 3400], [0.17, 4300], [0.36, 3800], [0.55, 4700]].forEach(([dt, f]) => tone(t0 + dt, "sine", f * 0.75, f, 0.1, 0.15));
  }
  function crossbill() {
    if (!gate()) return;
    finchSong();
    const t = ctx.currentTime + 0.85;
    tone(t, "square", 1800, 1500, 0.035, 0.05);
    tone(t + 0.06, "square", 2000, 1600, 0.035, 0.05);
  }
  function fowl() {
    if (!gate()) return;
    const t0 = ctx.currentTime + 0.02;
    [0, 0.24, 0.5].forEach((dt, i) => {
      const t = t0 + dt;
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(320 - i * 20, t);
      o.frequency.exponentialRampToValueAtTime(190, t + 0.11);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass"; bp.frequency.value = 700; bp.Q.value = 3;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      o.connect(bp); bp.connect(g); g.connect(bus);
      o.start(t); o.stop(t + 0.2);
    });
  }
  function wader() {
    if (!gate()) return;
    const t0 = ctx.currentTime + 0.02;
    tone(t0, "triangle", 1500, 900, 0.12, 0.13);
    tone(t0 + 0.2, "triangle", 1300, 850, 0.14, 0.11);
  }
  function mammal() {
    if (!gate()) return;
    const t = ctx.currentTime + 0.01;
    tone(t, "sine", 80, 58, 0.55, 0.16);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 320;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.15);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    src.connect(lp); lp.connect(g); g.connect(bus);
    src.start(t); src.stop(t + 0.65);
  }
  function mole() {
    if (!gate()) return;
    const t = ctx.currentTime + 0.01;
    tone(t, "sine", 55, 48, 0.9, 0.2, 0.2);
    tone(t, "sine", 82, 74, 0.9, 0.07, 0.25);
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    src.connect(lp); lp.connect(g); g.connect(bus);
    src.start(t); src.stop(t + 0.95);
  }
  function frog() {
    if (!gate()) return;
    const t0 = ctx.currentTime + 0.02;
    [0, 0.2, 0.42].forEach(dt => {
      const t = t0 + dt;
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(105, t);
      o.frequency.exponentialRampToValueAtTime(82, t + 0.13);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass"; lp.frequency.value = 460; lp.Q.value = 4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.17, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
      o.connect(lp); lp.connect(g); g.connect(bus);
      o.start(t); o.stop(t + 0.2);
    });
  }
  function lizard() {
    if (!gate()) return;
    const t0 = ctx.currentTime + 0.01;
    [0, 0.09].forEach(dt => {
      const t = t0 + dt;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass"; hp.frequency.value = 4200;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.09, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      src.connect(hp); hp.connect(g); g.connect(bus);
      src.start(t); src.stop(t + 0.08);
    });
  }
  function turtle() {
    if (!gate()) return;
    const t0 = ctx.currentTime + 0.01;
    [0, 0.26].forEach((dt, i) => {
      const t = t0 + dt;
      tone(t, "sine", 150 - i * 15, 110, 0.16, 0.2);
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass"; bp.frequency.value = 340; bp.Q.value = 2;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.1, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      src.connect(bp); bp.connect(g); g.connect(bus);
      src.start(t); src.stop(t + 0.09);
    });
  }
  function fish() {
    if (!gate()) return;
    const t = ctx.currentTime + 0.01;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass"; bp.Q.value = 2.4;
    bp.frequency.setValueAtTime(1200, t);
    bp.frequency.exponentialRampToValueAtTime(600, t + 0.18);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    src.connect(bp); bp.connect(g); g.connect(bus);
    src.start(t); src.stop(t + 0.25);
    tone(t + 0.08, "sine", 420, 190, 0.14, 0.07);
  }
  function flutter() {
    if (!gate()) return;
    const t = ctx.currentTime + 0.01;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass"; bp.frequency.value = 2400; bp.Q.value = 1.2;
    const trem = ctx.createOscillator();
    trem.frequency.value = 13;
    const tg = ctx.createGain();
    tg.gain.value = 0.05;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    trem.connect(tg); tg.connect(g.gain);
    src.connect(bp); bp.connect(g); g.connect(bus);
    src.start(t); src.stop(t + 0.75);
    trem.start(t); trem.stop(t + 0.75);
  }
  function buzz() {
    if (!gate()) return;
    const t = ctx.currentTime + 0.01;
    const o = ctx.createOscillator();
    o.type = "sawtooth"; o.frequency.value = 185;
    const am = ctx.createOscillator();
    am.frequency.value = 92;
    const amg = ctx.createGain();
    amg.gain.value = 0.06;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 950;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.09, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    am.connect(amg); amg.connect(g.gain);
    o.connect(lp); lp.connect(g); g.connect(bus);
    o.start(t); o.stop(t + 0.5);
    am.start(t); am.stop(t + 0.5);
  }
  function pluck() {
    if (!gate()) return;
    const t = ctx.currentTime + 0.01;
    tone(t, "triangle", 920, 880, 0.13, 0.12);
    tone(t + 0.09, "triangle", 1340, 1280, 0.12, 0.09);
  }
  function whistle() {
    if (!gate()) return;
    const t = ctx.currentTime + 0.02;
    tone(t, "sine", 1900, 2350, 0.22, 0.1, 0.05);
    tone(t + 0.28, "sine", 2100, 2500, 0.24, 0.08, 0.06);
  }
  function bloom(seed) {
    if (!gate()) return;
    const t = ctx.currentTime + 0.01;
    const base = 392 * Math.pow(2, ((seed || 0) % 3) / 12);
    [[1, 0.055], [1.25, 0.045], [1.5, 0.04], [2, 0.025]].forEach(([r, v], i) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = base * r;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + i * 0.04);
      g.gain.exponentialRampToValueAtTime(v, t + i * 0.04 + 0.14);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.04 + 1.3);
      o.connect(g); g.connect(bus);
      o.start(t + i * 0.04); o.stop(t + i * 0.04 + 1.4);
    });
  }
  const witness = {
    gull, goldfinch, mallard, wren,
    finch: finchSong, crossbill, dove: finchSong, fowl, wader,
    mammal, mole, frog, lizard, turtle, fish,
    butterfly: flutter, insect: buzz, spider: pluck, nest: whistle
  };
  return { wake, silence, restore, setMuted, witness, chime, rustle, tick, bloom };
})();

let nodes = [], threads = [], byId = {};
let compact = false;

const SLOTS = [
  { u: .115, v: .315, label: "below", sx: -1 },
  { u: .33, v: .15, label: "below", sx: 1 },
  { u: .59, v: .135, label: "below", sx: -1 },
  { u: .875, v: .29, label: "below", sx: -1 },
  { u: .455, v: .4, label: "above", sx: 1 },
  { u: .8, v: .62, label: "above", sx: -1 },
  { u: .225, v: .6, label: "above", sx: 1 },
  { u: .665, v: .45, label: "below", sx: 1 },
  { u: .145, v: .82, label: "below", sx: 1 },
  { u: .52, v: .785, label: "below", sx: 1 }
];
const CREATURE_DEF = {
  bird: (sx) => ({ dx: 62 * sx, dy: -6 }),
  plant: (sx) => ({ dx: 66 * sx, dy: -12 }),
  mineral: () => ({ dx: 2, dy: 70 })
};

const view = { mode: "all", family: null, kingdom: null, plate: 0, plates: [] };

function isGhost(d) {
  return !!view.kingdom && !!d && !String(d.witnesses ? (d.witnesses[view.kingdom] || "") : "").trim();
}

function buildPlates(mode, family) {
  if (mode === "family") {
    const list = ALL.filter(d => familyOf(d.id) === family);
    const out = [];
    for (let i = 0; i < list.length; i += 10) out.push(list.slice(i, i + 10));
    return out.length ? out : [[]];
  }
  if (mode === "random") {
    const a = ALL.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return [a.slice(0, 10)];
  }
  const ps = [FRONTIS.slice()];
  for (let i = 0; i < ALL.length; i += 10) ps.push(ALL.slice(i, i + 10));
  return ps;
}

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

function blobPts(seed) {
  const pts = [];
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * TAU;
    const r = 40 * (1 + (noise(seed * 0.73 + k * 0.9, 3.7) - 0.5) * 0.18);
    pts.push({ x: Math.cos(a) * r * 1.12, y: Math.sin(a) * r * 0.9 });
  }
  return pts;
}

function deriveLensSrc(d, king) {
  const w = d.witnesses ? d.witnesses[king] : "";
  if (!String(w || "").trim()) return null;
  if (king === "animal") {
    const sp = speciesFromWitness(w);
    return { type: "bird", species: sp, label: cleanLabel(w), hint: ANIMAL_HINTS[sp] };
  }
  if (king === "vegetable") {
    const lab = cleanLabel(w);
    return Object.assign({ type: "plant", species: "composit", label: lab, hint: "Click the " + lab + " — it sways, leaves rustling." }, flowerSpec(d.hex, d.id, w));
  }
  const lab = cleanLabel(w) || "crystal";
  return { type: "mineral", species: "crystal", label: lab, shape: mineralShape(w), hint: "Drag the " + lab + " — it turns in the light and sings.", shades: [mix2(d.hex, "#140e08", 0.5), d.hex, mix2(d.hex, "#fffaee", 0.62)] };
}

function displaySrc(d) {
  if (!d) return null;
  if (!view.kingdom) return d.src;
  if (!d.__lens) d.__lens = {};
  if (!(view.kingdom in d.__lens)) d.__lens[view.kingdom] = deriveLensSrc(d, view.kingdom);
  return d.__lens[view.kingdom] || d.src;
}

function renderPlate() {
  const plate = view.plates[view.plate] || [];
  nodes.forEach((n, k) => {
    const d = plate[k] || null;
    n.data = d;
    n.hidden = !d;
    n.esrc = (d && !isGhost(d)) ? displaySrc(d) : null;
    n.cpx = undefined;
    n.cpy = undefined;
    if (!d) return;
    n.pts = blobPts(d.id);
    n.seed = d.id * 13.7 + 2.1;
    n.nsx = d.id * 4.4 + 1.3;
    n.nsy = d.id * 6.1 + 8.2;
    n.grown = 0;
    n.growDelay = 16 + k * 9;
    n.bloomed = false;
    n.growTarget = (n.esrc && n.esrc.type === "plant") ? 1 : 0;
    n.lift = 0; n.pulse = 0; n.sway = 0;
    n.theta = 0.4 + d.id * 0.7;
    n.facet = -1;
  });
  if (selected && !plate.includes(selected.data)) {
    selected = null;
  }
  if (hovered && !plate.includes(hovered.data)) hovered = null;
  if (dragC && !plate.includes(dragC.data)) dragC = null;
  positionNodes();
  updatePager();
  updateRibbon();
  renderCard();
}

function setPlate(i) {
  const total = view.plates.length;
  view.plate = ((i % total) + total) % total;
  renderPlate();
}

function gotoColor(id) {
  let pi = view.plates.findIndex(pl => pl.some(c => c && c.id === id));
  if (pi < 0) {
    view.mode = "all";
    view.family = null;
    view.plates = buildPlates("all");
    const idx = ALL.findIndex(c => c.id === id);
    pi = Math.max(0, Math.floor(idx / 10) + 1);
  }
  view.plate = pi;
  renderPlate();
  const target = nodes.find(n => n.data && n.data.id === id);
  if (target) {
    selected = target;
    if (!stripped && !isGhost(target.data)) wakeWitness(target);
  }
  renderCard();
  updateIndex();
}

function updatePager() {
  const label = document.getElementById("pg-label");
  const prev = document.getElementById("pg-prev");
  const next = document.getElementById("pg-next");
  if (!label) return;
  const total = view.plates.length;
  let txt;
  if (view.mode === "random") txt = "Drawn at Random";
  else if (view.mode === "all" && view.plate === 0) txt = "Frontispiece · 0 · XI";
  else if (view.mode === "all") txt = "Plate " + ROMAN[view.plate] + " · XI";
  else txt = view.family + " · Plate " + ROMAN[view.plate + 1] + " · " + ROMAN[total];
  label.textContent = txt;
  const off = total <= 1;
  [prev, next].forEach(b => { if (b) { b.disabled = off; b.style.opacity = off ? 0.25 : 1; } });
}

function updateIndex() {
  document.querySelectorAll("#index [data-king]").forEach(b =>
    b.classList.toggle("active", b.dataset.king === view.kingdom));
  const rnd = document.getElementById("btn-random");
  if (rnd) rnd.classList.toggle("active", view.mode === "random");
}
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
  layoutFrame();
  PALETTE.forEach(p => { byId[p.id] = p; });
  PALETTE.forEach(p => {
    if (p.recipe) p.recipe.mix = mixHex(p.recipe.parts);
  });
  THREADS.forEach(([a, b]) => {
    threads.push({ a, b, p: 0 });
  });
  buildNodes();
  buildGrain();
  wireDOM();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      layoutFrame();
      positionNodes();
    });
  }
}

function buildNodes() {
  nodes = [];
  for (let k = 0; k < 10; k++) {
    nodes.push({
      data: null, hidden: true, pts: [], seed: 0, nsx: 0, nsy: 0,
      x: 0, y: 0, lift: 0, pulse: 0, sway: 0,
      grown: 0, growTarget: 0, growDelay: 0, bloomed: false,
      theta: 0, facet: -1, chimeTheta: 0
    });
  }
  view.plates = buildPlates(view.mode, view.family);
  view.plate = 0;
  renderPlate();
}

function layoutFrame() {
  FM = Math.round(Math.min(30, Math.max(14, Math.min(width, height) * 0.032)));
  FM2 = FM + 5;
  LS = Math.max(0.66, Math.min(1.05, Math.min(width / 1500, height / 860)));
  const root = document.documentElement;
  root.style.setProperty("--frame-m", FM + "px");
  root.style.setProperty("--frame-m2", FM2 + "px");
  const hdr = document.getElementById("chrome");
  PAD_TOP = Math.max(118, (hdr ? hdr.offsetHeight : 150) + FM2 + 16);
  PAD_BOT = Math.max(94, FM2 + 64);
}

function positionNodes() {
  compact = width < 900 || height < 640;
  const ix = FM2 + 50;
  const iy = 44;
  if (!compact) {
    nodes.forEach((n, k) => {
      n.compact = false;
      const slot = SLOTS[k];
      n.x = ix + slot.u * Math.max(10, width - ix * 2);
      n.y = PAD_TOP + iy + slot.v * Math.max(10, height - PAD_TOP - PAD_BOT - iy * 2);
    });
    return;
  }
  if (width < 460) {
    const all = nodes.filter(n => n.data && !n.hidden).sort((a, b) => a.data.v - b.data.v);
    const top = FM2 + 40;
    const bot = height - FM2 - 40;
    const rowH = Math.max(30, (bot - top) / all.length);
    all.forEach((n, i) => {
      n.compact = true;
      n.side = 1;
      n.x = FM2 + 52;
      n.y = top + (i + 0.5) * rowH;
      n.maxW = Math.max(70, Math.min(200, width - FM2 * 2 - 52 * LS - 110 * LS));
    });
    return;
  }
  const A = [], B = [];
  nodes.forEach(n => { if (n.data && !n.hidden) (n.data.u < 0.5 ? A : B).push(n); });
  A.sort((a, b) => a.data.v - b.data.v);
  B.sort((a, b) => a.data.v - b.data.v);
  const top = FM2 + 40;
  const bot = height - FM2 - 40;
  const rowH = Math.max(44, (bot - top) / 5);
  [A, B].forEach((col, ci) => {
    col.forEach((n, i) => {
      n.compact = true;
      n.side = ci === 0 ? 1 : -1;
      n.x = ci === 0 ? FM2 + 52 : width - FM2 - 52;
      n.y = top + (i + 0.5) * rowH;
      n.maxW = Math.max(70, Math.min(130, (width - FM2 * 2) / 2 - 52 * LS - 90 * LS - 12));
    });
  });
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
    hint.textContent = stripped
      ? "The plate remembers only numbers."
      : "Touch a colour to wake its witness — the gull calls, the crystal turns in the light, the rose unfurls.";
    if (stripped) Sound.silence();
    else if (started) Sound.restore();
    renderCard();
  });
  document.getElementById("btn-sound").addEventListener("click", () => {
    muted = !muted;
    Sound.setMuted(muted);
    document.getElementById("btn-sound").textContent = muted ? "Sound · Off" : "Sound · On";
  });
  buildIndexBar();
  buildRibbon();
  const prev = document.getElementById("pg-prev");
  const next = document.getElementById("pg-next");
  const label = document.getElementById("pg-label");
  if (prev) prev.addEventListener("click", () => setPlate(view.plate - 1));
  if (next) next.addEventListener("click", () => setPlate(view.plate + 1));
  if (label) label.addEventListener("click", () => setPlate(view.plate + 1));
  const rnd = document.getElementById("btn-random");
  if (rnd) rnd.addEventListener("click", drawAtRandom);
  window.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") setPlate(view.plate + 1);
    else if (e.key === "ArrowLeft") setPlate(view.plate - 1);
  });
}

const KING_ICONS = {
  animal: '<svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="6" cy="7.6" r="2.4"/><circle cx="2.6" cy="4.4" r="1.1"/><circle cx="5" cy="2.6" r="1.1"/><circle cx="7.6" cy="2.4" r="1.1"/><circle cx="9.8" cy="4.2" r="1.1"/></svg>',
  vegetable: '<svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M6 11 C2 7.5 2.5 3.5 6 1 C9.5 3.5 10 7.5 6 11 Z"/><path d="M6 10.4 L6 3.4"/></svg>',
  mineral: '<svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M6 1 L10.6 5 L6 11 L1.4 5 Z"/><path d="M1.4 5 L10.6 5 M6 1 L4 5 L6 11 M6 1 L8 5 L6 11"/></svg>'
};

function setFamily(fam) {
  if (view.mode === "family" && view.family === fam) {
    view.mode = "all";
    view.family = null;
  } else {
    view.mode = "family";
    view.family = fam;
  }
  view.plates = buildPlates(view.mode, view.family);
  view.plate = 0;
  updateIndex();
  renderPlate();
}

function buildRibbon() {
  const bars = document.getElementById("ribbon-bars");
  const fams = document.getElementById("ribbon-fams");
  if (!bars || !fams) return;
  bars.innerHTML = "";
  fams.innerHTML = "";
  const bracket = document.createElement("div");
  bracket.id = "ribbon-bracket";
  bars.appendChild(bracket);
  ALL.forEach(d => {
    const b = document.createElement("button");
    b.className = "rb-seg";
    b.dataset.id = d.id;
    b.style.background = d.hex;
    b.title = "No. " + d.id + " — " + d.name;
    b.setAttribute("aria-label", "No. " + d.id + " " + d.name);
    b.addEventListener("click", () => gotoColor(d.id));
    bars.appendChild(b);
  });
  FAM_RANGES.forEach(([a, bnd, fam]) => {
    const mid = ((a + bnd) / 2 - 0.5) / ALL.length;
    const t = document.createElement("button");
    t.className = "rb-fam-tag";
    t.dataset.fam = fam;
    t.textContent = fam;
    t.style.left = (mid * 100).toFixed(3) + "%";
    t.addEventListener("click", () => setFamily(fam));
    fams.appendChild(t);
  });
  updateRibbon();
}

function activePlateIds() {
  const plate = view.plates[view.plate] || [];
  return new Set(plate.filter(Boolean).map(d => d.id));
}

function updateRibbon() {
  const bars = document.getElementById("ribbon-bars");
  if (!bars) return;
  const active = activePlateIds();
  Array.prototype.forEach.call(bars.querySelectorAll(".rb-seg"), el => {
    const id = Number(el.dataset.id);
    const d = byId[id];
    el.classList.toggle("active", active.has(id));
    el.classList.toggle("rb-ghost", isGhost(d));
  });
  const br = document.getElementById("ribbon-bracket");
  if (br) {
    const ids = Array.from(active).sort((a, b) => a - b);
    const contig = ids.length > 0 && (ids[ids.length - 1] - ids[0] + 1) === ids.length;
    if (contig) {
      br.style.display = "block";
      br.style.left = (((ids[0] - 1) / ALL.length) * 100).toFixed(3) + "%";
      br.style.width = ((ids.length / ALL.length) * 100).toFixed(3) + "%";
      bars.classList.add("bracketed");
    } else {
      br.style.display = "none";
      bars.classList.remove("bracketed");
    }
  }
  document.querySelectorAll("#ribbon-fams .rb-fam-tag").forEach(t =>
    t.classList.toggle("active", view.mode === "family" && t.dataset.fam === view.family));
}

function buildIndexBar() {
  const bar = document.getElementById("index");
  if (!bar) return;
  bar.innerHTML = "";
  const mkGroup = (cap) => {
    const g = document.createElement("div");
    g.className = "ix-group";
    const c = document.createElement("span");
    c.className = "ix-cap";
    c.textContent = cap;
    g.appendChild(c);
    bar.appendChild(g);
    return g;
  };
  const kg = mkGroup("Kingdom");
  ["animal", "vegetable", "mineral"].forEach(k => {
    const b = document.createElement("button");
    b.className = "ix ix-king";
    b.dataset.king = k;
    b.innerHTML = KING_ICONS[k] + "<span>" + k.charAt(0).toUpperCase() + k.slice(1) + "</span>";
    b.addEventListener("click", () => {
      view.kingdom = view.kingdom === k ? null : k;
      updateIndex();
      renderPlate();
    });
    kg.appendChild(b);
  });
  updateIndex();
}

function drawAtRandom() {
  view.mode = "random";
  view.family = null;
  view.plates = buildPlates("random");
  view.plate = 0;
  updateIndex();
  renderPlate();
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
    if (!n.data || n.hidden) return;
    const g = isGhost(n.data);
    n.lift += (((hovered === n || selected === n) && !g ? 1 : 0) - n.lift) * 0.14;
    n.pulse *= 0.93;
    n.sway *= 0.94;
    if (n.growTarget > n.grown) {
      if (n.growDelay > 0) n.growDelay--;
      else n.grown += (n.growTarget - n.grown) * 0.045;
    }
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
  const m = FM, m2 = FM2;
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

function onPlate(id) {
  return nodes.some(n => n.data && !n.hidden && n.data.id === id);
}

function drawThreads() {
  threads.forEach(th => {
    if (!onPlate(th.a) || !onPlate(th.b)) return;
    const glow = hovered && (hovered.data.id === th.a || hovered.data.id === th.b);
    const lit = selected && (selected.data.id === th.a || selected.data.id === th.b);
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
    if (!n.data || n.hidden) return;
    if (isGhost(n.data)) {
      push();
      drawingContext.save();
      drawingContext.globalAlpha = 0.10 * (1 - s * 0.6);
      fill(n.data.hex);
      blobPath(n.pts, n.x, n.y, LS * 0.96);
      drawingContext.restore();
      pop();
      push();
      noFill();
      stroke(inkRGB(0.4 - s * 0.22));
      strokeWeight(1);
      drawingContext.save();
      drawingContext.setLineDash([4, 4]);
      blobPath(n.pts, n.x, n.y, LS * 0.96);
      drawingContext.restore();
      pop();
      return;
    }
    const lift = n.lift * (1 - s);
    const sc = LS * (1 + lift * 0.045);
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
    stroke(inkRGB(0.25 + lift * 0.3));
    strokeWeight(1);
    blobPath(n.pts, n.x, n.y, sc);
    pop();
    if (selected === n) {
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

function wrapLines(ctx, str, maxW, lsPx) {
  if ("letterSpacing" in ctx) ctx.letterSpacing = (lsPx || 0) + "px";
  const words = String(str).split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? cur + " " + w : w;
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; }
    else cur = t;
  }
  if (cur) lines.push(cur);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  return lines.length ? lines : [String(str)];
}

function labelX(ctx, lines, x, lsPx) {
  if ("letterSpacing" in ctx) ctx.letterSpacing = (lsPx || 0) + "px";
  let hw = 0;
  lines.forEach(l => { hw = Math.max(hw, ctx.measureText(l).width / 2); });
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  const lo = FM2 + 10 + hw;
  const hi = width - FM2 - 10 - hw;
  return Math.min(Math.max(x, lo), Math.max(lo, hi));
}

function drawLabelCompact(n, ctx) {
  const dir = n.side;
  const tx = n.x + dir * 52 * LS;
  const maxW = n.maxW || 140;
  ctx.save();
  ctx.globalAlpha = Math.max(0, 1 - s);
  ctx.textBaseline = "middle";
  ctx.textAlign = dir > 0 ? "left" : "right";
  if (1 - s > 0.02) {
    ctx.fillStyle = inkRGB(0.95);
    ctx.font = `600 ${17 * LS}px 'Cormorant Garamond', Georgia, serif`;
    const lines = wrapLines(ctx, n.data.name, maxW, 0);
    const lh = 18 * LS;
    const nameH = (lines.length - 1) * lh;
    let wmax = 0;
    lines.forEach(l => { wmax = Math.max(wmax, ctx.measureText(l).width); });
    const y0 = n.y - (nameH + 20 * LS) / 2;
    lines.forEach((l, i) => ctx.fillText(l, tx, y0 + i * lh));
    ctx.fillStyle = inkRGB(0.6);
    ctx.font = `${9.5 * LS}px 'Cormorant Garamond', Georgia, serif`;
    if ("letterSpacing" in ctx) ctx.letterSpacing = `${1.8 * LS}px`;
    ctx.fillText((n.esrc || n.data.src).label.toUpperCase(), tx, y0 + nameH + 15 * LS);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    n.txtW = wmax;
  }
  if (s > 0.02) {
    ctx.globalAlpha = s;
    ctx.fillStyle = inkRGB(0.92);
    ctx.font = `${13 * LS}px 'Space Mono', monospace`;
    ctx.fillText(n.data.hex.toUpperCase(), tx, n.y);
    n.txtW = ctx.measureText(n.data.hex).width;
  }
  ctx.restore();
}

const NAME_FONT = () => `600 ${17 * LS}px 'Cormorant Garamond', Georgia, serif`;
const SRC_FONT = () => `${9.5 * LS}px 'Cormorant Garamond', Georgia, serif`;

// Lay out every visible label (position + wrap), then nudge colliding
// stacks apart along y so no two texts ever touch, and clamp the result
// inside the frame margins.
function layoutLabels(ctx, maxW) {
  const lh = 18 * LS;
  const items = [];
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  ctx.font = NAME_FONT();
  nodes.forEach(n => {
    if (!n.data || n.hidden || isGhost(n.data)) return;
    if (n.compact) return;
    const below = n.data.label === "below";
    const lines = wrapLines(ctx, n.data.name, maxW, 0);
    const nameH = (lines.length - 1) * lh;
    const yName = below ? n.y + 58 * LS + nameH / 2 : n.y - 58 * LS - nameH / 2;
    const lx = labelX(ctx, lines, n.x, 0);
    const nameW = Math.max(...lines.map(l => ctx.measureText(l).width));
    ctx.font = SRC_FONT();
    const srcLines = wrapLines(ctx, (n.esrc || n.data.src).label.toUpperCase(), maxW, 1.8 * LS);
    if ("letterSpacing" in ctx) ctx.letterSpacing = `${1.8 * LS}px`;
    const srcW = Math.max(...srcLines.map(l => ctx.measureText(l).width));
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    ctx.font = NAME_FONT();
    const ySrc = below ? yName + nameH / 2 + 19 * LS : yName - nameH / 2 - 19 * LS;
    const slx = labelX(ctx, srcLines, n.x, 1.8 * LS);
    items.push({ n, below, lines, nameH, yName, lx, nameW, srcLines, srcW, ySrc, slx, dy: 0 });
  });
  const lineBoxes = it => {
    const bs = [];
    ctx.font = NAME_FONT();
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    it.lines.forEach((l, i) => {
      const w = ctx.measureText(l).width;
      const y = it.yName - it.nameH / 2 + i * lh + it.dy;
      bs.push({ x0: it.lx - w / 2, x1: it.lx + w / 2, y0: y - 9 * LS, y1: y + 9 * LS });
    });
    ctx.font = SRC_FONT();
    if ("letterSpacing" in ctx) ctx.letterSpacing = `${1.8 * LS}px`;
    it.srcLines.forEach((l, i) => {
      const w = ctx.measureText(l).width;
      const y = it.ySrc + (i - (it.srcLines.length - 1) / 2) * lh * 0.8 + it.dy;
      bs.push({ x0: it.slx - w / 2, x1: it.slx + w / 2, y0: y - 7 * LS, y1: y + 7 * LS });
    });
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    return bs;
  };
  for (let iter = 0; iter < 60; iter++) {
    let moved = false;
    for (let i = 0; i < items.length; i++) {
      const bi = lineBoxes(items[i]);
      for (let j = i + 1; j < items.length; j++) {
        const bj = lineBoxes(items[j]);
        for (const a of bi) for (const b of bj) {
          const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0);
          const oy = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
          if (ox > 0 && oy > 0) {
            const step = oy / 2 + 0.6;
            if (items[i].n.y <= items[j].n.y) { items[i].dy -= step; items[j].dy += step; }
            else { items[i].dy += step; items[j].dy -= step; }
            moved = true;
          }
        }
      }
    }
    if (!moved) break;
  }
  items.forEach(it => {
    let bs = lineBoxes(it);
    const top = Math.min(...bs.map(b => b.y0));
    if (top < FM2 + 2) it.dy += FM2 + 2 - top;
    bs = lineBoxes(it);
    const bot = Math.max(...bs.map(b => b.y1));
    if (bot > height - FM2 - 2) it.dy -= bot - (height - FM2 - 2);
  });
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  items.forEach(it => { it.n.labelDY = it.dy; });
  return new Map(items.map(it => [it.n, it]));
}

function drawLabels() {
  const ctx = drawingContext;
  const maxW = Math.max(96, Math.min(180, width * 0.16));
  const lh = 18 * LS;
  const laidOut = layoutLabels(ctx, maxW);
  nodes.forEach(n => {
    if (!n.data || n.hidden || isGhost(n.data)) return;
    if (n.compact) { drawLabelCompact(n, ctx); return; }
    const it = laidOut.get(n);
    if (!it) return;
    const below = it.below;
    if (1 - s > 0.02) {
      const { lines, nameH, yName, lx, srcLines, ySrc, slx, dy } = it;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - s);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = inkRGB(0.95);
      ctx.font = NAME_FONT();
      lines.forEach((l, i) => ctx.fillText(l, lx, yName - nameH / 2 + i * lh + dy));
      ctx.fillStyle = inkRGB(0.6);
      ctx.font = SRC_FONT();
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${1.8 * LS}px`;
      srcLines.forEach((l, i) => ctx.fillText(l, slx, ySrc + (i - (srcLines.length - 1) / 2) * lh * 0.8 + dy));
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
      ctx.restore();
    }
    if (s > 0.02) {
      ctx.save();
      ctx.globalAlpha = s;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = inkRGB(0.92);
      ctx.font = `${13 * LS}px 'Space Mono', monospace`;
      const hex = n.data.hex.toUpperCase();
      const hexDY = laidOut.get(n) ? laidOut.get(n).dy : 0;
      ctx.fillText(hex, labelX(ctx, [hex], n.x), n.y + (below ? 58 : -58) * LS + hexDY);
      ctx.restore();
    }
  });
}

function drawCaption() {
  if (s < 0.02) return;
  push();
  drawingContext.globalAlpha = s;
  noStroke();
  fill(INK_C[0], INK_C[1], INK_C[2]);
  textFont("Cormorant Garamond");
  textStyle(ITALIC);
  textSize(18 * LS);
  textAlign(CENTER, BASELINE);
  text("Standardization is silence.", width / 2, height - FM2 - 60);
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
    if (!n.data || n.hidden || isGhost(n.data)) return;
    const tuned = view.mode === "all" && view.plate === 0 && !view.kingdom && n.data.creature;
    const c = tuned || CREATURE_DEF[(n.esrc || n.data.src).type](SLOTS[nodes.indexOf(n)].sx);
    let dx = c.dx * LS;
    let dy = c.dy * LS;
    if (n.compact) {
      dx = n.side * (52 * LS + (n.txtW || 120) + 48 * LS);
      dy = 0;
    }
    const px = n.x + dx + (noise(n.nsx + 20, T * 0.1) - 0.5) * 8 * (1 - s);
    const py = n.y + dy + (noise(n.nsy + 20, T * 0.1) - 0.5) * 8 * (1 - s);
    n.cpx = px;
    n.cpy = py;
    push();
    translate(px, py);
    scale(c.s * LS);
    drawingContext.globalAlpha = a;
    if ((n.esrc || n.data.src).type === "bird") drawBird(n);
    else if ((n.esrc || n.data.src).type === "mineral") drawCrystal(n);
    else drawPlant(n);
    drawingContext.globalAlpha = 1;
    pop();
  });
}

function drawBird(n) {
  const t = T + n.seed * 10;
  const breathe = 1 + Math.sin(t * 1.6 + n.seed) * 0.02 + n.pulse * 0.06;
  const bob = Math.sin(t * 1.6 + n.seed) * 2;
  const sp = (n.esrc || n.data.src).species;
  if (sp === "gull") drawGull(n, t, breathe, bob);
  else if (sp === "goldfinch") drawGoldfinch(n, t, breathe, bob);
  else if (sp === "mallard") drawMallard(n, t, breathe, bob);
  else if (sp === "wren") drawWren(n, t, breathe, bob);
  else if (sp === "crossbill") drawFinch(n, t, bob, true);
  else if (sp === "fowl") drawFowl(n, t, bob);
  else if (sp === "wader") drawWader(n, t, bob);
  else if (sp === "mammal") drawMammal(n, t, bob);
  else if (sp === "mole") drawMole(n, t, bob);
  else if (sp === "frog") drawFrog(n, t, bob);
  else if (sp === "lizard") drawLizard(n, t, bob);
  else if (sp === "turtle") drawTurtle(n, t, bob);
  else if (sp === "fish") drawFish(n, t, bob);
  else if (sp === "butterfly") drawButterfly(n, t, bob);
  else if (sp === "insect") drawInsect(n, t, bob);
  else if (sp === "spider") drawSpider(n, t, bob);
  else if (sp === "nest") drawNest(n, t, bob);
  else drawFinch(n, t, bob, false);
}

function drawFinch(n, t, bob, crossed) {
  noStroke();
  stroke("#6b5b45"); strokeWeight(1.5);
  bezier(-26, 14, -6, 10, 12, 12, 28, 9);
  strokeWeight(1); noStroke();
  translate(0, bob * 0.5 + -Math.abs(Math.sin(t * 1.4 + n.seed)) * 1.5);
  push();
  translate(11, -8); rotate(-0.5);
  fill("#5d5142"); triangle(0, -2, 20, 0, 1, 3);
  pop();
  const hop = Math.sin(t * 1.2 + n.seed) * 0.02 + n.pulse * 0.05;
  push();
  scale(1, 1 + hop);
  fill("#8a7a5e"); ellipse(0, -8, 26, 19);
  fill("rgba(180,150,110,0.4)"); ellipse(-6, -6, 11, 10);
  fill("#6b5b45");
  beginShape();
  vertex(2, -12);
  bezierVertex(11, -10, 15, -4, 11, 0);
  bezierVertex(5, -2, 0, -6, 2, -12);
  endShape(CLOSE);
  pop();
  push();
  translate(-11, -16); rotate(Math.sin(t * 0.8) * 0.06 + n.pulse * 0.12);
  noStroke();
  fill("#8a7a5e"); ellipse(0, 0, 12, 11);
  if (!crossed) {
    fill("#c9a253");
    triangle(-5, 0, -11, 1.2, -5, 3);
  } else {
    stroke("#c9a253"); strokeWeight(1.5);
    line(-4.5, 0.2, -11, 2.8);
    line(-4.5, 2.6, -10.5, 0.4);
    strokeWeight(1); noStroke();
  }
  fill("#20190f"); ellipse(-3, -1.5, 2, 2);
  pop();
  stroke("#4a3b2c"); strokeWeight(1.2);
  line(-2, 1, -3, 11); line(3, 1, 3, 11);
  strokeWeight(1); noStroke();
}

function drawFowl(n, t, bob) {
  translate(0, bob * 0.4);
  noStroke();
  const fan = 0.16 + Math.sin(t * 0.9 + n.seed) * 0.03 + n.pulse * 0.1;
  for (let i = -2; i <= 2; i++) {
    push();
    translate(12, -12); rotate(-1.1 + i * fan);
    fill(i % 2 === 0 ? "#5a4636" : "#6d5743");
    triangle(-1, -2, 26, -3, 1, 3);
    pop();
  }
  const puff = 1 + Math.sin(t * 1.5 + n.seed) * 0.02 + n.pulse * 0.06;
  push();
  scale(1, puff);
  fill("#7d6a52"); ellipse(0, -8, 30, 24);
  fill("rgba(190,160,120,0.35)"); ellipse(-4, -6, 12, 11);
  pop();
  push();
  translate(-13, -20); rotate(Math.sin(t * 0.7) * 0.05);
  noStroke();
  fill("#7d6a52"); ellipse(0, 0, 11, 10);
  fill("#a83a2c");
  triangle(-2, -4.5, -0.5, -8, 1, -4.5);
  triangle(1, -4.5, 2.5, -7, 4, -4);
  fill("#c9a253"); triangle(-4.5, 1, -9, 2.5, -4.5, 4);
  fill("#a83a2c"); ellipse(-5.5, 3.5, 2.5, 3.8);
  fill("#20190f"); ellipse(-2.5, -1, 1.8, 1.8);
  pop();
  stroke("#c9a253"); strokeWeight(1.4);
  line(-3, 3, -3, 13); line(3, 3, 3, 13);
  strokeWeight(1); noStroke();
}

function drawWader(n, t, bob) {
  translate(0, bob * 0.3);
  stroke("#a0553c"); strokeWeight(1.3);
  line(2, 0, 2, 22); line(6, 0, 6, 22);
  noStroke();
  fill("#e6e1d4"); ellipse(2, -4, 22, 13);
  fill("#3a332a");
  beginShape();
  vertex(8, -10);
  bezierVertex(16, -12, 20, -8, 18, -4);
  bezierVertex(12, -6, 8, -8, 8, -10);
  endShape(CLOSE);
  const sway = Math.sin(t * 0.7 + n.seed) * 1.5 + n.pulse * 3;
  noFill(); stroke("#e6e1d4"); strokeWeight(4);
  beginShape();
  vertex(10, -8);
  bezierVertex(16, -18, 14 + sway * 0.4, -26, 8 + sway, -30);
  endShape();
  strokeWeight(1); noStroke();
  push();
  translate(8 + sway, -31);
  fill("#e6e1d4"); ellipse(0, 0, 8, 7);
  fill("#a0553c"); triangle(-3, -1, -17, 1, -3, 2.5);
  fill("#20190f"); ellipse(-1, -1, 1.8, 1.8);
  pop();
}

function drawMammal(n, t, bob) {
  stroke(inkRGB(0.35)); strokeWeight(1);
  line(-26, 12, -8, 12); line(6, 12, 24, 12);
  noStroke();
  translate(0, bob * 0.3);
  const breathe = 1 + Math.sin(t * 1.5 + n.seed) * 0.02 + n.pulse * 0.05;
  push();
  scale(1, breathe);
  fill("#8a7358"); ellipse(0, 0, 34, 17);
  pop();
  fill("#6b5643");
  rect(-11, 4, 4.5, 9, 2); rect(7, 4, 4.5, 9, 2);
  const wag = Math.sin(t * 2.4 + n.seed) * 0.25 - n.pulse * 0.4;
  stroke("#6b5643"); strokeWeight(2.2); noFill();
  bezier(15, -2, 21, -4, 23 + wag * 4, -9, 21 + wag * 8, -13);
  strokeWeight(1); noStroke();
  push();
  translate(-16, -6); rotate(Math.sin(t * 0.9) * 0.05);
  fill("#7a6349"); ellipse(0, 0, 13, 11);
  fill("#6b5643"); ellipse(-2, -6, 5, 6);
  fill("#a58a6b"); ellipse(-7.5, 1.5, 7, 5);
  fill("#20190f"); ellipse(-2.5, -1.5, 1.6, 1.6); ellipse(-9.5, 0.5, 1.8, 1.5);
  pop();
}

function drawMole(n, t, bob) {
  const dig = Math.sin(t * 2.2 + n.seed) * 0.5 + 0.5;
  stroke(inkRGB(0.35)); strokeWeight(1);
  line(-28, 10, -12, 10); line(10, 10, 28, 10);
  noStroke();
  fill("#8a7256");
  beginShape();
  vertex(-22, 10);
  bezierVertex(-14, 2 + n.pulse * -1, 14, 2, 22, 10);
  endShape(CLOSE);
  fill("#5d4a36");
  for (let i = 0; i < 5; i++) {
    const sx = Math.sin(n.seed + i * 2.1) * 16;
    circle(sx, 8 - ((i * 5 + dig * 8 + i * dig * 3) % 11), 1.8);
  }
  const heave = 1 + dig * 0.05 + n.pulse * 0.06;
  push();
  translate(0, -2 - dig * 1.5); scale(heave, heave);
  noStroke();
  fill("#4a4a52"); ellipse(0, 0, 26, 18);
  fill("rgba(90,90,100,0.6)"); ellipse(-4, -4, 12, 7);
  pop();
  [-1, 1].forEach(side => {
    push();
    translate(side * 13, 3);
    rotate(side * (0.6 + dig * 0.3));
    fill("#c98f7a"); ellipse(0, 0, 11, 6.5);
    stroke("#3a332a"); strokeWeight(0.9);
    line(-3, 1, -4.5, 4.5); line(0, 1.5, 0, 5); line(3, 1, 4.5, 4.5);
    strokeWeight(1); noStroke();
    pop();
  });
  push();
  translate(0, -2);
  fill("#8a8288");
  triangle(9, -4, 19, 0, 9, 4);
  fill("#20190f"); ellipse(12, -0.5, 1.4, 1.4);
  stroke("rgba(70,60,55,0.7)"); strokeWeight(0.6);
  line(14, 1, 18, 3); line(14, 0, 18.5, 0.5);
  strokeWeight(1); noStroke();
  pop();
}

function drawFrog(n, t, bob) {
  const croakP = Math.max(0, Math.sin(t * 2 + n.seed)) * 0.2 + n.pulse * 0.4;
  stroke(inkRGB(0.3)); strokeWeight(1);
  line(-22, 10, -6, 10); line(6, 10, 22, 10);
  noStroke();
  translate(0, bob * 0.2);
  fill("#5d7a4e");
  ellipse(-9, 4, 14, 8); ellipse(9, 4, 14, 8);
  fill("#6f8f5c"); ellipse(0, 0, 24, 15);
  fill("rgba(60,80,45,0.5)"); ellipse(3, -2, 9, 5);
  fill("#9db98a"); ellipse(-8, 3, 5 + croakP * 14, 3.5 + croakP * 8);
  fill("#6f8f5c"); ellipse(-5, -8, 7, 7); ellipse(5, -8, 7, 7);
  fill("#d9c25a"); ellipse(-5, -8, 4.5, 4.5); ellipse(5, -8, 4.5, 4.5);
  fill("#20190f"); ellipse(-5, -8, 1.6, 2.8); ellipse(5, -8, 1.6, 2.8);
}

function drawLizard(n, t, bob) {
  stroke(inkRGB(0.3)); strokeWeight(1);
  line(-26, 8, -12, 8); line(8, 8, 26, 8);
  noStroke();
  translate(0, bob * 0.2);
  const curl = Math.sin(t * 1.2 + n.seed) * 0.3 + n.pulse * 0.4;
  noFill(); stroke("#7a6b4a"); strokeWeight(3);
  bezier(11, 0, 18, 1, 22, -2 + curl * 6, 25, -9 + curl * 10);
  strokeWeight(1); noStroke();
  fill("#7a6b4a");
  ellipse(0, 0, 26, 10);
  fill("#68593d");
  triangle(-6, 3, -10, 8, -2, 7);
  triangle(6, 3, 10, 8, 2, 7);
  push();
  translate(-15, -1); rotate(Math.sin(t * 0.8) * 0.04);
  fill("#7a6b4a"); ellipse(0, 0, 10, 7);
  fill("#20190f"); ellipse(-3, -1.2, 1.6, 1.6);
  pop();
  stroke("#5a4c33"); strokeWeight(0.8);
  for (let i = -2; i <= 2; i++) line(i * 4, -5, i * 4, -7);
  strokeWeight(1); noStroke();
}

function drawTurtle(n, t, bob) {
  stroke(inkRGB(0.3)); strokeWeight(1);
  line(-24, 10, -8, 10); line(8, 10, 24, 10);
  noStroke();
  translate(0, bob * 0.2);
  const wander = Math.sin(t * 0.5 + n.seed) * 1.5 + n.pulse * 2;
  fill("#8a9a72");
  ellipse(-10, 6, 8, 5); ellipse(10, 6, 8, 5);
  push();
  translate(-17 + wander * 0.4, -1);
  fill("#8a9a72"); ellipse(0, 0, 9, 7);
  fill("#20190f"); ellipse(-2.5, -1.5, 1.5, 1.5);
  pop();
  fill("#6b6248");
  beginShape();
  vertex(-14, 6);
  bezierVertex(-13, -12, 13, -12, 14, 6);
  endShape(CLOSE);
  stroke("#4a4432"); strokeWeight(0.8); noFill();
  beginShape();
  vertex(-9, 4); bezierVertex(-8, -6, 8, -6, 9, 4);
  endShape();
  line(-4, -8, -6, 4); line(4, -8, 6, 4); line(0, -9, 0, 4);
  strokeWeight(1); noStroke();
}

function drawFish(n, t, bob) {
  const wig = Math.sin(t * 3 + n.seed) * 0.15 + n.pulse * 0.3;
  stroke("rgba(122,112,94,0.5)"); strokeWeight(1);
  line(-26, 8, 26, 8);
  noStroke();
  translate(0, 2 + bob * 0.3);
  fill("#9aa5ae"); ellipse(0, 0, 22, 12);
  push();
  translate(10, 0); rotate(wig);
  fill("#7f8a94");
  triangle(0, 0, 11, -7, 9, 0);
  triangle(0, 0, 11, 7, 9, 0);
  pop();
  fill("#7f8a94");
  triangle(-2, 4, 4, 10, 5, 4);
  triangle(0, -5, 3, -11, 5, -5);
  fill("#20190f"); ellipse(-7, -2, 1.8, 1.8);
  stroke("rgba(122,132,142,0.7)"); strokeWeight(0.8); noFill();
  arc(-2, 0, 14, 10, -0.6, 0.9);
  strokeWeight(1); noStroke();
  const bb = (t * 7 + n.seed * 3) % 12;
  fill(`rgba(150,160,170,${Math.max(0, 0.5 - bb / 24)})`);
  circle(-14, 2 - bb, 2);
  fill(`rgba(150,160,170,${Math.max(0, 0.4 - ((bb + 5) % 12) / 24)})`);
  circle(-18, 3 - ((bb + 5) % 12), 1.4);
}

function drawButterfly(n, t, bob) {
  const fl = Math.abs(Math.sin(t * 5 + n.seed)) * 0.75 + 0.2 + n.pulse * 0.4;
  const hex = n.data.hex;
  const lt = mix2(hex, "#ffffff", 0.35);
  const dk = mix2(hex, "#241a10", 0.3);
  stroke("#6b5b45"); strokeWeight(1.2);
  line(-12, 14, 12, 13);
  noStroke();
  push();
  translate(0, -4 + Math.sin(t * 1.8 + n.seed) * 1.5);
  [-1, 1].forEach(side => {
    push();
    scale(side * fl, 1);
    fill(lt);
    ellipse(-9, -4, 16, 12);
    fill(dk);
    ellipse(-8, 5, 11, 8);
    fill("rgba(40,35,28,0.35)");
    circle(-10, -5, 3.4);
    pop();
  });
  fill("#3a332a"); ellipse(0, 0, 3.6, 15);
  stroke("#3a332a"); strokeWeight(0.8); noFill();
  bezier(-1, -7, -4, -11, -6, -12, -8, -14);
  bezier(1, -7, 4, -11, 6, -12, 8, -14);
  strokeWeight(1); noStroke();
  pop();
}

function drawInsect(n, t, bob) {
  const hum = Math.sin(t * 22 + n.seed) * 0.5;
  stroke("#6b5b45"); strokeWeight(1.1);
  line(-14, 12, 14, 11);
  noStroke();
  push();
  translate(0, 2 + hum * 0.4);
  fill("rgba(235,240,246,0.6)");
  push();
  translate(0, -4); rotate(-0.5 + hum * 0.08);
  ellipse(4, -2, 11, 5);
  pop();
  push();
  translate(0, -4); rotate(0.5 - hum * 0.08);
  ellipse(-4, -2, 11, 5);
  pop();
  push();
  rotate(0.12);
  fill("#c9a227"); ellipse(0, 0, 17, 10);
  fill("#3a332a");
  rect(-3, -5, 2.6, 10, 1); rect(2, -4.6, 2.6, 9.2, 1);
  pop();
  fill("#3a332a"); ellipse(-9.5, 0, 6, 6);
  fill("#20190f"); ellipse(-11, -1, 1.4, 1.4);
  stroke("#3a332a"); strokeWeight(0.8);
  line(-4, 4, -5, 8); line(0, 4.5, 0, 9); line(4, 4, 5, 8);
  strokeWeight(1); noStroke();
  pop();
}

function drawSpider(n, t, bob) {
  stroke(inkRGB(0.3)); strokeWeight(0.6); noFill();
  line(0, -22, -14, 6); line(0, -22, 14, 6); line(0, -22, 0, 10);
  bezier(-10, -6, 0, -2, 10, -6);
  bezier(-12, 0, 0, 4, 12, 0);
  strokeWeight(1); noStroke();
  const twitch = Math.sin(t * 2 + n.seed) * 0.5 + n.pulse * 2;
  translate(twitch * 0.5, 2 + Math.sin(t * 1.3) * 0.8);
  stroke("#4a4038"); strokeWeight(1); noFill();
  [-1, 1].forEach(side => {
    for (let i = 0; i < 4; i++) {
      const rx = side * (8 + i * 2.6);
      const ry = -6 + i * 3.5;
      bezier(side * 2, -1, side * 8, ry - 5, rx * 1.1, ry - 2, rx, ry + 6 + (i === 1 ? 2 : 0));
    }
  });
  strokeWeight(1); noStroke();
  fill("#4a4038");
  ellipse(2, 2, 10, 9);
  ellipse(-3.5, -2, 6, 5.5);
  fill("rgba(200,190,170,0.4)"); ellipse(3, 1, 4, 3);
}

function drawNest(n, t, bob) {
  stroke("#6b5b45"); strokeWeight(1.2); noFill();
  arc(0, 4, 36, 24, 0, Math.PI);
  arc(0, 5, 30, 18, 0.1, Math.PI - 0.1);
  strokeWeight(0.8);
  for (let i = 0; i < 6; i++) {
    const x1 = -16 + i * 5.5;
    bezier(x1, 5 + (i % 3) * 2, x1 + 6, 9 + (i % 2) * 3, x1 + 10, 11, x1 + 15, 6 + ((i + 1) % 3) * 2);
  }
  strokeWeight(1); noStroke();
  fill("#dfe3e6");
  ellipse(-6, 0, 7.5, 6); ellipse(3, -1, 7.5, 6); ellipse(-1, 2.5, 7.5, 6);
  fill("#8a7a5e");
  const speck = [[-8, -1], [-4, 1], [2, -2], [5, 0], [-2, 2], [0, 3.5]];
  speck.forEach(([sx, sy], i) => {
    if ((i + Math.floor(n.seed)) % 2 === 0) circle(sx, sy, 1);
  });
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
  const sh = (n.esrc || n.data.src).shape || "prism";
  push();
  translate(0, 4);
  rotate(Math.sin(T * 0.5 + n.seed) * 0.02);
  if (sh === "octa") {
    octa(n, -2, 2, 22, 42);
    octa(n, 16, 14, 11, 19);
  } else if (sh === "slab") {
    slab(n, -6, 8, 20, 9, 0);
    slab(n, -3, -2, 24, 9, 1);
    slab(n, 3, -11, 17, 8, 2);
  } else {
    const L = -2.3;
    prism(n, -16, 8, 15, 34, L);
    prism(n, 12, 14, 11, 24, L);
    prism(n, -1, -2, 19, 48, L);
  }
  pop();
}

function octa(n, cx, cy, w, h) {
  const th = n.theta;
  const [dk, , lt] = (n.esrc || n.data.src).shades.map(c => color(c));
  const top = { x: cx, y: cy - h / 2 };
  const left = { x: cx - w / 2, y: cy };
  const right = { x: cx + w / 2, y: cy };
  const bot = { x: cx, y: cy + h / 2 };
  const bL = 0.5 + 0.5 * Math.cos(Math.PI + th + 0.4);
  const bR = 0.5 + 0.5 * Math.cos(th - 0.3);
  const tri = (p1, p2, p3, b) => {
    fill(lerpColor(dk, lt, b));
    beginShape();
    vertex(p1.x, p1.y);
    vertex(p2.x, p2.y);
    vertex(p3.x, p3.y);
    endShape(CLOSE);
    if (b > 0.84) {
      fill(255, 250, 235, (b - 0.84) * 2.4 * 160);
      beginShape();
      vertex(p1.x, p1.y);
      vertex(p2.x, p2.y);
      vertex(p3.x, p3.y);
      endShape(CLOSE);
    }
    noFill();
    stroke(inkRGB(0.3));
    strokeWeight(0.8);
    beginShape();
    vertex(p1.x, p1.y);
    vertex(p2.x, p2.y);
    vertex(p3.x, p3.y);
    endShape(CLOSE);
    noStroke();
  };
  tri(top, left, bot, bL);
  tri(top, bot, right, bR);
  fill(lerpColor(dk, lt, (bL + bR) / 2 * 0.7 + 0.3));
  beginShape();
  vertex(top.x, top.y);
  vertex(left.x, left.y);
  vertex(right.x, right.y);
  endShape(CLOSE);
  noFill();
  stroke(inkRGB(0.3));
  strokeWeight(0.8);
  beginShape();
  vertex(top.x, top.y);
  vertex(left.x, left.y);
  vertex(right.x, right.y);
  endShape(CLOSE);
  noStroke();
}

function slab(n, cx, cy, w, h, idx) {
  const [dk, base, lt] = (n.esrc || n.data.src).shades.map(c => color(c));
  const th = n.theta;
  const b = [0.35, 0.62, 0.85][idx] * (0.6 + 0.4 * Math.cos(th - 0.5 + idx));
  const k = 5;
  const p1 = { x: cx - w / 2 + k, y: cy - h / 2 };
  const p2 = { x: cx + w / 2 + k, y: cy - h / 2 };
  const p3 = { x: cx + w / 2, y: cy + h / 2 };
  const p4 = { x: cx - w / 2, y: cy + h / 2 };
  fill(lerpColor(dk, lt, Math.max(0, Math.min(1, b))));
  beginShape();
  vertex(p1.x, p1.y);
  vertex(p2.x, p2.y);
  vertex(p3.x, p3.y);
  vertex(p4.x, p4.y);
  endShape(CLOSE);
  if (b > 0.8) {
    fill(255, 250, 235, (b - 0.8) * 2 * 140);
    beginShape();
    vertex(p1.x, p1.y);
    vertex(p2.x, p2.y);
    vertex(p3.x, p3.y);
    vertex(p4.x, p4.y);
    endShape(CLOSE);
  }
  noFill();
  stroke(inkRGB(0.32));
  strokeWeight(0.8);
  beginShape();
  vertex(p1.x, p1.y);
  vertex(p2.x, p2.y);
  vertex(p3.x, p3.y);
  vertex(p4.x, p4.y);
  endShape(CLOSE);
  noStroke();
}

function prism(n, cx, cy, w, h, L) {
  const th = n.theta;
  const tip = { x: cx, y: cy - h / 2 - 6 };
  const ul = { x: cx - w / 2, y: cy - h / 2 + 9 };
  const ll = { x: cx - w / 2, y: cy + h / 2 - 4 };
  const bo = { x: cx, y: cy + h / 2 };
  const lr = { x: cx + w / 2, y: cy + h / 2 - 4 };
  const ur = { x: cx + w / 2, y: cy - h / 2 + 9 };
  const [dk, base, lt] = (n.esrc || n.data.src).shades.map(c => color(c));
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
  const spec = (n.esrc || n.data.src);
  const g = easeOutCubic(constrain(n.grown, 0, 1));
  const sway = Math.sin(T * 0.8 + n.seed) * 0.03 + n.sway * Math.sin(T * 7) * 0.12;
  stroke(inkRGB(0.4));
  strokeWeight(1);
  line(-24, 32, -8, 32);
  line(6, 32, 22, 32);
  noStroke();
  if (spec.branch) { drawBranchPlant(n, g); return; }
  if (spec.toadstool) { drawToadstool(n, g); return; }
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
  if (spec.seedhead && g > 0.5) {
    const fp = easeOutCubic(constrain((g - 0.5) / 0.5, 0, 1));
    push();
    translate(0, -h);
    noFill();
    stroke("#4a5b3e");
    strokeWeight(1.4);
    bezier(0, 0, 3, -h * 0.12, 8 * fp, -h * 0.2, 12 * fp, -h * 0.26);
    strokeWeight(1);
    noStroke();
    fill(spec.seedColor || "#6b5b45");
    for (let i = 0; i < 7; i++) {
      const q = i / 6;
      const gx = lerp(0, 12 * fp, q);
      const gy = lerp(0, -h * 0.26, q) + (i % 2 ? -2 : 2);
      push();
      translate(gx, gy);
      rotate(0.5 * (i % 2 ? 1 : -1));
      ellipse(0, 0, 3.4 * fp + 1, 7 * fp + 2);
      pop();
    }
    pop();
  }
  if (spec.petals && g > 0.5) {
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

function drawBranchPlant(n, g) {
  const spec = (n.esrc || n.data.src);
  push();
  translate(0, 32);
  rotate(Math.sin(T * 0.8 + n.seed) * 0.02 + n.sway * Math.sin(T * 7) * 0.08);
  const h = spec.stemH * g;
  stroke("#5d4a36");
  strokeWeight(2.2);
  noFill();
  bezier(0, 0, -3, -h * 0.4, 3, -h * 0.7, 0, -h);
  strokeWeight(1.4);
  if (g > 0.4) {
    bezier(0, -h * 0.45, -7, -h * 0.55, -12, -h * 0.6, -16, -h * 0.66);
    bezier(0, -h * 0.68, 6, -h * 0.75, 11, -h * 0.8, 15, -h * 0.86);
  }
  strokeWeight(1);
  noStroke();
  if (g > 0.35) {
    (spec.leaves || []).forEach((lf, i) => {
      const lp = constrain((g - lf.at * 0.7) / 0.25, 0, 1);
      if (lp <= 0) return;
      const e = easeOutBack(lp);
      const side = i % 2 === 0 ? 1 : -1;
      push();
      translate(side * 5, -h * (0.5 + i * 0.12));
      rotate(side * (0.7 - 0.2 * e));
      scale(e * (lf.len / 16));
      fill("#54683f");
      beginShape();
      vertex(0, 0);
      bezierVertex(6, -5, 15, -4, side * 17, 2);
      bezierVertex(11, 6, 4, 5, 0, 0);
      endShape(CLOSE);
      pop();
    });
  }
  if (g > 0.8 && spec.seedColor) {
    fill(spec.seedColor);
    circle(-15, -h * 0.66, 3.6);
    circle(14, -h * 0.86, 3.2);
    circle(1, -h, 3);
  }
  pop();
}

function drawToadstool(n, g) {
  const spec = (n.esrc || n.data.src);
  push();
  translate(0, 32);
  noStroke();
  const h = 20 * g + 8;
  fill("#e6ddc8");
  rect(-3, -h, 6.5, h, 2);
  if (g > 0.3) {
    const cap = easeOutCubic(constrain((g - 0.3) / 0.7, 0, 1));
    fill(spec.seedColor || "#8a4a3a");
    beginShape();
    vertex(-14 * cap, -h);
    bezierVertex(-12 * cap, -h - 13 * cap, 12 * cap, -h - 13 * cap, 14 * cap, -h);
    endShape(CLOSE);
    fill("rgba(245,240,228,0.85)");
    circle(-6 * cap, -h - 5 * cap, 2.6 * cap);
    circle(3 * cap, -h - 7 * cap, 2.2 * cap);
    circle(7 * cap, -h - 3 * cap, 1.8 * cap);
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
  let best = null, bd = 46 * LS;
  nodes.forEach(n => {
    if (!n.data || n.hidden) return;
    const d = dist(x, y, n.x, n.y);
    if (d < bd) { bd = d; best = n; }
  });
  return best;
}

function creatureAt(x, y) {
  let best = null, bd = 44 * LS;
  nodes.forEach(n => {
    if (n.cpx === undefined || !n.data || isGhost(n.data)) return;
    const d = dist(x, y, n.cpx, n.cpy);
    if (d < bd) { bd = d; best = n; }
  });
  return best;
}

function mouseMoved() {
  if (dragC) return;
  const n = nodeAt(mouseX, mouseY) || creatureAt(mouseX, mouseY);
  hovered = n;
  const active = n && !stripped && !isGhost(n.data);
  cursor(active ? ((n.esrc || n.data.src).type === "mineral" ? "grab" : "pointer") : "default");
}

function wakeWitness(n) {
  const src = (n.esrc || n.data.src);
  if (src.type === "bird") {
    const call = Sound.witness[src.species] || Sound.witness.finch;
    call();
    n.pulse = 1;
  } else if (src.type === "plant") {
    if (n.growTarget < 1) {
      n.growTarget = 1;
      n.growDelay = 0;
      n.bloomed = false;
      Sound.rustle(0.8);
      Sound.bloom(n.data.id);
    } else {
      n.sway = 1;
      Sound.rustle(0.7);
    }
  } else {
    dragC = n;
    Sound.chime(n.data.id % 6);
    cursor("grabbing");
  }
}

function mousePressed() {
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
  if (!selected || selected !== target) {
    threads.forEach(t => { t.p = 0; });
  }
  selected = target;
  if (!stripped && !isGhost(target.data)) wakeWitness(target);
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
  layoutFrame();
  positionNodes();
  buildGrain();
}

function renderCard() {
  const card = document.getElementById("card");
  if (!selected) {
    card.classList.remove("show");
    document.body.classList.remove("card-open");
    return;
  }
  const d = selected.data;
  if (stripped) {
    card.innerHTML = `
      <div class="overline">Specimen — redacted</div>
      <div class="redacted">${d.hex.toUpperCase()}</div>
      <p class="redline">no witnesses. no kinship. a number.</p>
    `;
    card.classList.add("show");
    document.body.classList.add("card-open");
    return;
  }
  if (isGhost(d)) {
    const notes = [
      ["Animal", d.witnesses.animal, d.living === "animal"],
      ["Vegetable", d.witnesses.vegetable, d.living === "vegetable"],
      ["Mineral", d.witnesses.mineral, d.living === "mineral"]
    ].filter(r => r[1]).map(([k, v, alive]) => `
      <div class="nrow"><span class="k">${k}</span><span class="v${alive ? " alive" : ""}">${v}</span></div>
    `).join("");
    card.innerHTML = `
      <div class="overline">No. ${d.id} · ${d.group} · ${view.kingdom} filter</div>
      <h2>${d.name}</h2>
      <div class="hexrow"><span class="chip" style="background:transparent;border-style:dashed"></span><code>${d.hex.toUpperCase()}</code></div>
      <p class="quote">No ${view.kingdom} witness. On this plate the colour has lost its natural witness — it is shown as a ghost, and it keeps silence.</p>
      ${notes ? `<div class="notes"><div class="overline">Field notes — where witnesses remain</div>${notes}</div>` : ""}
      <p class="cardhint">mute — like the standardised swatch beside it.</p>
    `;
    card.classList.add("show");
    document.body.classList.add("card-open");
    return;
  }
  let recipeBlock = "";
  if (d.pure) {
    recipeBlock = `<p class="quote">${d.pure}</p>`;
  } else if (d.recipe) {
    const parts = d.recipe.parts;
    const drops = parts.map(p => {
      const c = anyColor(p.id);
      if (p.ghost) return `<span class="drop ghost" title="${c.name} — not on this plate"></span>`;
      return `<button class="drop" data-goto="${c.id}" style="background:${c.hex}" title="${c.name}"></button>`;
    }).join("");
    recipeBlock = `
      <p class="quote">${d.recipe.html}</p>
      <div class="blend">${drops}<span class="arrow">→</span><span class="pool" id="pool" style="background:rgba(0,0,0,0.06)"></span></div>
      <p class="blendcap">reconstructed from the recipe words</p>
      <p class="mixline">reconstructed <code>${d.recipe.mix.toUpperCase()}</code> · Syme’s chip <code>${d.hex.toUpperCase()}</code></p>
    `;
  } else {
    recipeBlock = `<p class="quote">An incidental colour of ${d.group.replace("The ", "").toLowerCase()} — witnessed in nature, not mixed from kin. It owes no lineage on this plate.</p>`;
  }
  const notes = [
    ["Animal", d.witnesses.animal, d.living === "animal"],
    ["Vegetable", d.witnesses.vegetable, d.living === "vegetable"],
    ["Mineral", d.witnesses.mineral, d.living === "mineral"]
  ].filter(r => r[1] && (!view.kingdom || r[0].toLowerCase() === view.kingdom))
    .map(([k, v, alive]) => `
    <div class="nrow"><span class="k">${k}</span><span class="v${(view.kingdom ? k.toLowerCase() === view.kingdom : alive) ? " alive" : ""}">${v}</span></div>
  `).join("");
  card.innerHTML = `
    <div class="overline">No. ${d.id} · ${d.group}${d.char ? " · Character colour" : ""}${view.kingdom ? " · " + view.kingdom + " lens" : ""}</div>
    <h2>${d.name}</h2>
    <div class="hexrow"><span class="chip" style="background:${d.hex}"></span><code>${d.hex.toUpperCase()}</code></div>
    ${recipeBlock}
    <div class="notes">
      <div class="overline">Field notes — Syme, 1821</div>
      ${notes}
    </div>
    <p class="cardhint">${(selected.esrc || d.src).hint}</p>
  `;
  card.classList.add("show");
  document.body.classList.add("card-open");
  const pool = document.getElementById("pool");
  if (pool && d.recipe) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pool.style.backgroundColor = d.recipe.mix;
      });
    });
  }
  card.querySelectorAll("[data-goto]").forEach(el => {
    el.addEventListener("click", () => {
      gotoColor(Number(el.dataset.goto));
    });
  });
}
