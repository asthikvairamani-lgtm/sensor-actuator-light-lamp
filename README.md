# Sensor and actuator — light-controlled LED

An Arduino Uno reads a light-dependent resistor (LDR) and turns an LED on when it gets dark. A dependency-free Node.js simulator runs the same control logic without hardware.

## Wiring diagram

![Arduino Uno sensor and LED wiring](wiring.svg)

The LDR and 10 kΩ resistor form a voltage divider. A0 reads their junction. The LED connects to D9 through a 220 Ω resistor to ground. Both ground points connect to Arduino GND.

## Run the simulator

1. Install Node.js 18 or newer and open a terminal in this repository.
2. Run `node simulator/run.mjs`.
3. Watch the ADC reading and LED state. The demo samples every 200 ms. Readings at or below 350 turn the LED on, and readings at or above 450 turn it off. Between those thresholds the LED keeps its previous state.

Try your own readings with `node simulator/run.mjs --values 700,340,400,460,400`. Add `--fast` to skip the real-time delays. The time column shows the simulated sample time in milliseconds.

Run the automated tests with `node --test simulator/controller.test.mjs`.

## Run on an Arduino Uno

1. With USB disconnected, connect the LDR between 5V and A0. Connect a 10 kΩ resistor between A0 and GND.
2. Connect D9 to the LED anode (usually the long leg). Connect the LED cathode (usually the short leg or flat side) through a 220 Ω resistor to GND.
3. Open `arduino/light_lamp/light_lamp.ino` in Arduino IDE. Select Arduino Uno and the board's port, then upload.
4. Open Serial Monitor at 9600 baud. Cover the LDR to lower the reading and turn the LED on. Shine light on it to raise the reading and turn the LED off.
5. If your lighting or LDR gives different readings, adjust `DARK_ON` and `LIGHT_OFF` in the sketch. Keep `DARK_ON` below `LIGHT_OFF`. Update the simulator constants if you want the same thresholds there.

The sketch samples every 200 ms using `millis()`. Separate on and off thresholds help prevent flicker near the switching point. The simulator uses a scripted sequence of ADC readings, so it does not model the physical LDR or wiring.

## Files

- `arduino/light_lamp/light_lamp.ino` — Arduino sketch
- `simulator/controller.mjs` — control logic
- `simulator/run.mjs` — timed sensor simulation
- `simulator/controller.test.mjs` — automated tests
- `wiring.svg` — wiring schematic
