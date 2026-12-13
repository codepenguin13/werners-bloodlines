// Step 1: wiring check - cycles the RGB LED red, green, blue, 1 second each.
// Wiring: R -> GPIO25, G -> GPIO26, B -> GPIO27 (each via 220 ohm), common -> GND.
// Set to true if the colours look INVERTED (a colour is lit when it should be off).

const bool COMMON_ANODE = false;

const int PIN_R = 25;
const int PIN_G = 26;
const int PIN_B = 27;

void setRGB(int r, int g, int b) {
  if (COMMON_ANODE) { r = 255 - r; g = 255 - g; b = 255 - b; }
  analogWrite(PIN_R, r);
  analogWrite(PIN_G, g);
  analogWrite(PIN_B, b);
}

void setup() {
  pinMode(PIN_R, OUTPUT);
  pinMode(PIN_G, OUTPUT);
  pinMode(PIN_B, OUTPUT);
}

void loop() {
  setRGB(255, 0, 0);   delay(1000);  // red
  setRGB(0, 255, 0);   delay(1000);  // green
  setRGB(0, 0, 255);   delay(1000);  // blue
}
