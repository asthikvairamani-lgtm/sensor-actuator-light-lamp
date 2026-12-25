// Arduino Uno uses a 10-bit ADC. Low readings indicate darkness in this divider.
export const SAMPLE_INTERVAL_MS = 200;
export const DARK_ON = 350;
export const LIGHT_OFF = 450;

export function nextLampState(adc, lampOn) {
  if (!Number.isInteger(adc) || adc < 0 || adc > 1023) {
    throw new RangeError('ADC reading must be an integer from 0 to 1023');
  }
  if (typeof lampOn !== 'boolean') throw new TypeError('lampOn must be boolean');
  if (adc <= DARK_ON) return true;
  if (adc >= LIGHT_OFF) return false;
  return lampOn;
}
