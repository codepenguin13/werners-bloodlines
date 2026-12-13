// PWM test: RED at 20/255, green & blue OFF. Should be a DIM red.
// If it is a FULL-BRIGHT red, analogWrite PWM is broken on this core.

const int PIN_R = 25;
const int PIN_G = 26;
const int PIN_B = 27;

void setup() {
  pinMode(PIN_R, OUTPUT);
  pinMode(PIN_G, OUTPUT);
  pinMode(PIN_B, OUTPUT);
  analogWrite(PIN_R, 20);   // dim red expected
  analogWrite(PIN_G, 0);
  analogWrite(PIN_B, 0);
}

void loop() {}
