import { setTimeout as delay } from 'node:timers/promises';
import { nextLampState, SAMPLE_INTERVAL_MS } from './controller.mjs';

const demoReadings = [720, 610, 470, 340, 310, 380, 420, 460, 650, 340, 500];
const args = process.argv.slice(2);

function usage() {
  console.log('Usage: node simulator/run.mjs [--values 720,340,400,460] [--fast]');
}

if (args.includes('--help')) {
  usage();
} else {
  let readings = demoReadings;
  let fast = false;
  try {
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '--fast') fast = true;
      else if (args[i] === '--values' && i + 1 < args.length) {
        const parts = args[++i].split(',');
        if (parts.some(value => !/^\d+$/.test(value.trim()))) throw new Error('Use comma-separated integers');
        readings = parts.map(Number);
      } else throw new Error(`Unknown or incomplete option: ${args[i]}`);
    }
    // Validate the whole sequence before starting the timed simulation.
    for (const reading of readings) nextLampState(reading, false);
    let lampOn = false;
    console.log('time_ms  adc  LED');
    for (const [index, reading] of readings.entries()) {
      if (index > 0 && !fast) await delay(SAMPLE_INTERVAL_MS);
      lampOn = nextLampState(reading, lampOn);
      console.log(`${String(index * SAMPLE_INTERVAL_MS).padStart(7)}  ${String(reading).padStart(3)}  ${lampOn ? 'ON' : 'OFF'}`);
    }
  } catch (error) {
    console.error(error.message);
    usage();
    process.exitCode = 1;
  }
}
