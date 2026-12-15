import { ChordBlock, StrumEvent, StrumPattern } from '../models/types';

/**
 * Convierte una progresión de acordes + un patrón de rasgueo + un tempo
 * en una lista de eventos con su tiempo en milisegundos.
 *
 * Es lógica PURA: no suena nada aquí. Solo calcula QUÉ debe sonar Y CUÁNDO.
 * Otra parte (el motor de audio) se encarga luego de reproducirlo.
 */
export function buildStrumEvents(
  progression: ChordBlock[],
  pattern: StrumPattern,
  bpm: number,
  beatsPerBar = 4,
): StrumEvent[] {
  const barMs = (60000 / bpm) * beatsPerBar; // duración de un compás
  const stepMs = barMs / pattern.stepsPerBar; // duración de un paso del patrón

  const events: StrumEvent[] = [];
  let barsSoFar = 0;

  for (const block of progression) {
    for (let b = 0; b < block.bars; b++) {
      pattern.steps.forEach((direction, i) => {
        if (direction === null) return; // silencio
        events.push({
          timeMs: Math.round((barsSoFar + b) * barMs + i * stepMs),
          chord: block.chord,
          direction,
        });
      });
    }
    barsSoFar += block.bars;
  }
  return events;
}
