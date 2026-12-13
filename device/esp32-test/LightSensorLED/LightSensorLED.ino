const int LDR_PIN = 34;          // ADC1, input-only
const int LED_PIN = 25;
const int DARK_THRESHOLD = 1500; // tune: below this = dark (0-4095)

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  int value = analogRead(LDR_PIN);
  Serial.print("LDR: ");
  Serial.print(value);

  if (value < DARK_THRESHOLD) {
    digitalWrite(LED_PIN, HIGH);
    Serial.println("  -> DARK: LED ON");
  } else {
    digitalWrite(LED_PIN, LOW);
    Serial.println("  -> LIGHT: LED OFF");
  }

  delay(100);
}
