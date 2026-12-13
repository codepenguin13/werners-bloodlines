const int LED_PIN = 25;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);  // on 1s
  delay(1000);
  digitalWrite(LED_PIN, LOW);   // off 1s
  delay(1000);
}
