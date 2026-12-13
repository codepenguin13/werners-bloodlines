// Two modes, LEDC PWM, gamma+gain correction.
//  IDLE (default on boot): smoothly cycle all hues, one full cycle ~8s, medium brightness.
//  COLOUR: Serial "R,G,B" fades to that colour in ~0.6s and holds; "IDLE" fades back to IDLE.

// ---- tunables ----
const float GAMMA = 2.8;
const float GAIN_R = 1.0;
const float GAIN_G = 0.6;
const float GAIN_B = 0.25;
const int   PWM_FREQ = 5000;
const uint8_t PWM_RES = 8;
const bool COMMON_ANODE = false;

const int   IDLE_PERIOD_MS = 8000;   // one full hue cycle
const float IDLE_SAT = 0.95;
const float IDLE_VAL = 0.62;         // medium brightness
const int   FADE_STEP = 2;           // ~0.6s full-scale at 4ms loop
const int   LOOP_MS = 4;
const unsigned long COLOUR_TIMEOUT_MS = 5000;  // fade back to IDLE if no colour line for 5s

const int PIN_R = 25;
const int PIN_G = 26;
const int PIN_B = 27;

enum Mode { IDLE, COLOUR };
Mode mode = IDLE;
String rxLine = "";
unsigned long lastColourMs = 0;
int colourR = 209, colourG = 124, colourB = 63;   // last requested colour
int curR = 0, curG = 0, curB = 0;                 // perceptual colour shown
int tgtR = 0, tgtG = 0, tgtB = 0;                 // perceptual target this frame

int correct(int v, float gain) {
  float norm = constrain(v, 0, 255) / 255.0;
  float g = pow(norm, GAMMA) * gain;
  return (int)lround(constrain(g, 0, 1) * 255.0);
}
void writeOut() {
  int r = correct(curR, GAIN_R), g = correct(curG, GAIN_G), b = correct(curB, GAIN_B);
  if (COMMON_ANODE) { r = 255 - r; g = 255 - g; b = 255 - b; }
  ledcWrite(PIN_R, r); ledcWrite(PIN_G, g); ledcWrite(PIN_B, b);
}
void hsv2rgb(float h, float s, float v, int &r, int &g, int &b) {
  h = fmod(h, 360.0); if (h < 0) h += 360.0;
  float c = v * s, x = c * (1 - fmod(h / 60.0, 2.0)), m = v - c, rf, gf, bf;
  if (h < 60)       { rf = c; gf = x; bf = 0; }
  else if (h < 120) { rf = x; gf = c; bf = 0; }
  else if (h < 180) { rf = 0; gf = c; bf = x; }
  else if (h < 240) { rf = 0; gf = x; bf = c; }
  else if (h < 300) { rf = x; gf = 0; bf = c; }
  else              { rf = c; gf = 0; bf = x; }
  r = (int)lround((rf + m) * 255); g = (int)lround((gf + m) * 255); b = (int)lround((bf + m) * 255);
}
int stepToward(int v, int t, int step) { if (v < t) return min(v + step, t); if (v > t) return max(v - step, t); return v; }

void setMode(Mode m) {
  if (m == mode) return;
  mode = m;
  Serial.println(m == IDLE ? "MODE IDLE" : "MODE COLOUR");
}
void handleLine(String s) {
  s.trim();                                   // strip spaces, \t, \r, \n at both ends
  if (s.length() == 0) return;                // ignore empty lines
  if (s == "IDLE") { setMode(IDLE); return; }  // exact match -> back to IDLE
  int p1 = s.indexOf(','), p2 = s.indexOf(',', p1 + 1);
  if (p1 > 0 && p2 > p1) {
    colourR = constrain(s.substring(0, p1).toInt(), 0, 255);
    colourG = constrain(s.substring(p1 + 1, p2).toInt(), 0, 255);
    colourB = constrain(s.substring(p2 + 1).toInt(), 0, 255);
    lastColourMs = millis();
    setMode(COLOUR);
  }
}

void setup() {
  Serial.begin(115200);
  ledcAttach(PIN_R, PWM_FREQ, PWM_RES);
  ledcAttach(PIN_G, PWM_FREQ, PWM_RES);
  ledcAttach(PIN_B, PWM_FREQ, PWM_RES);
}

void loop() {
  // byte-buffered, non-blocking line reader (tolerates \r\n, \n, stray blanks)
  while (Serial.available() > 0) {
    char c = (char)Serial.read();
    if (c == '\n') { handleLine(rxLine); rxLine = ""; }
    else if (c == '\r') { /* ignore */ }
    else { rxLine += c; if (rxLine.length() > 32) rxLine = ""; }
  }

  // keep-alive: hold COLOUR only while lines keep arriving; otherwise fade back to IDLE
  if (mode == COLOUR && millis() - lastColourMs > COLOUR_TIMEOUT_MS) setMode(IDLE);

  // COLOUR is sticky while fed: hue only advances while in IDLE.
  if (mode == IDLE) {
    float hue = (millis() % IDLE_PERIOD_MS) / (float)IDLE_PERIOD_MS * 360.0;
    hsv2rgb(hue, IDLE_SAT, IDLE_VAL, tgtR, tgtG, tgtB);
  } else {
    tgtR = colourR; tgtG = colourG; tgtB = colourB;
  }
  curR = stepToward(curR, tgtR, FADE_STEP);
  curG = stepToward(curG, tgtG, FADE_STEP);
  curB = stepToward(curB, tgtB, FADE_STEP);
  writeOut();
  delay(LOOP_MS);
}
