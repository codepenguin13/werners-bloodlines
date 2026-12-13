// Step 2: keep the RGB LED steady in tangerine RGB(209,124,63).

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
  setRGB(209, 124, 63);   // tangerine
}

void loop() {}
