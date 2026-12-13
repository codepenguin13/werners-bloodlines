# Werner's Bloodlines — An Archaeology of Natural Hue

An interactive reading of *Werner's Nomenclature of Colours* (1814/1821, comp. Abraham Werner, ill. Patrick Syme): 110 colours, each traced back to the living thing that once witnessed it — a gull's breast, a jasmine bloom, a sapphire. Colours are connected by their provenance (animal / vegetable / mineral), and the piece lets you wake each witness, follow the thin ink threads between mixed colours, and read the plates by kingdom, family, or at random.

## What is inside

- `site/` — the main piece (`index.html`, `sketch.js`, `werner-data.js`). Static p5.js; open over HTTP (`cd site && python3 -m http.server`) or visit the GitHub Pages deployment.
- `site/interactive/` — four earlier interactive studies of the same dataset (`1-field-guide`, `2-kinship`, `3-standardizer`, `4-final`). Serve `site/` and open e.g. `/interactive/4-final/`. They load the CSV at `site/interactive/Werner's Nomenclature of Colours - Colors.csv`.
- `data/` — canonical copy of the colour dataset (`Werner's Nomenclature of Colours - Colors.csv`).
- `device/` — ESP32 firmware and tooling from the same body of work: `esp32/` (`led_test`, `pwmtest`, `tangerine`, `tangerine_serial`, and `send_color.py`) and `esp32-test/` (early bring-up sketches: `Pin25Blink`, `BlueLedPattern`, `LightSensorLED`).
- `source/` — design sources (`9 컬러칩.ai` / `.pdf`) and the single-file Module 2 piece `color-translator-module2.html`.

## How to view

- Main piece: serve `site/` over HTTP and open it. Touch/click a colour; sound starts on first interaction.
- Interactive studies: `/interactive/<name>/` under the same server.
- Firmware: Arduino sketches for the ESP32 board used in the class; `send_color.py` needs `pyserial` (`pip install pyserial`) and a serial port path set in `PORT`.

## Credits

- Colour data after Abraham Werner, *Werner's Nomenclature of Colours*, as digitised by [Nicholas Rougeux](https://www.c82.net/werner/) — please credit both when reusing the dataset.
- [p5.js](https://p5js.org/); fonts [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) and [Space Mono](https://fonts.google.com/specimen/Space+Mono) (Google Fonts)
- Concept, design, code, and text by Soram.

## AI use disclosure

Sketch code and site scaffolding were developed with the help of AI coding tools; the concept, interaction design, dataset curation, and all final edits are the author's.

## Video

> **VIDEO PLACEHOLDER** — an unlisted video (YouTube/Vimeo) will be embedded here and in `site/index.html`. Link to be added later.
