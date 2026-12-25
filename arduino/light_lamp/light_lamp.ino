// Arduino Uno: LDR divider at A0, LED with a 220 ohm resistor on D9.
const unsigned long SAMPLE_INTERVAL_MS = 200;
const int DARK_ON = 350;
const int LIGHT_OFF = 450;
const int SENSOR_PIN = A0;
const int LED_PIN = 9;

unsigned long lastSampleMs = 0;
bool lampOn = false;

void setup() {
  pinMode(LED_PIN, OUTPUT);
  digitalWrite(LED_PIN, LOW);
  Serial.begin(9600);
}

void loop() {
  const unsigned long now = millis();
  if (now - lastSampleMs < SAMPLE_INTERVAL_MS) return;
  lastSampleMs = now;

  const int reading = analogRead(SENSOR_PIN);
  if (reading <= DARK_ON) lampOn = true;
  else if (reading >= LIGHT_OFF) lampOn = false;
  digitalWrite(LED_PIN, lampOn ? HIGH : LOW);

  Serial.print(reading);
  Serial.print(" ");
  Serial.println(lampOn ? "ON" : "OFF");
}
