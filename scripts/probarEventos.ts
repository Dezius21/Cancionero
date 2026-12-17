// Ejecuta con:  npx tsx scripts/probarEventos.ts
// Sirve para comprobar la lógica de la guitarra sin abrir el móvil.
import { CHORDS } from '../src/music/chords';
import { STRUM_PATTERNS } from '../src/music/strumPatterns';
import { buildStrumEvents } from '../src/music/scheduler';

const events = buildStrumEvents(
  [
    { chord: CHORDS.Am, bars: 2 },
    { chord: CHORDS.F, bars: 1 },
  ],
  STRUM_PATTERNS.basic,
  100,
);
events.forEach((e) => console.log(`${e.timeMs} ms  ${e.chord.name}  ${e.direction}`));
console.log(`Total: ${events.length} eventos`);
