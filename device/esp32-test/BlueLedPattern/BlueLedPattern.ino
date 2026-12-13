const int BLUE_LED = 2;

void setup() {
  pinMode(BLUE_LED, OUTPUT);
}

void loop() {
  digitalWrite(BLUE_LED, HIGH);  // on 5s
  delay(5000);
  digitalWrite(BLUE_LED, LOW);   // off 2s
  delay(2000);
  digitalWrite(BLUE_LED, HIGH);  // on 1s
  delay(1000);
  digitalWrite(BLUE_LED, LOW);   // off 1s
  delay(1000);
}
