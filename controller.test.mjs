import test from 'node:test';
import assert from 'node:assert/strict';
import { nextLampState, SAMPLE_INTERVAL_MS } from './controller.mjs';

test('samples every 200 ms', () => assert.equal(SAMPLE_INTERVAL_MS, 200));

test('darkness turns the LED on and light turns it off', () => {
  assert.equal(nextLampState(350, false), true);
  assert.equal(nextLampState(450, true), false);
  assert.equal(nextLampState(0, false), true);
  assert.equal(nextLampState(1023, true), false);
});

test('readings between thresholds retain the previous state', () => {
  assert.equal(nextLampState(400, true), true);
  assert.equal(nextLampState(400, false), false);
});

test('a complete sequence follows the light changes', () => {
  let state = false;
  const states = [700, 340, 400, 460, 400].map(reading => (state = nextLampState(reading, state)));
  assert.deepEqual(states, [false, true, true, false, false]);
});

test('invalid readings and states are rejected', () => {
  for (const value of [-1, 1024, 1.5, NaN, '350']) {
    assert.throws(() => nextLampState(value, false), RangeError);
  }
  assert.throws(() => nextLampState(400, 0), TypeError);
});
