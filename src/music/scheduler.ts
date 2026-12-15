import { ChordBlock, StrumEvent, StrumPattern } from '../models/types';

/**
 * Convierte una progresión de acordes + un patrón de rasgueo + un tempo
 * en una lista de eventos con su tiempo en milisegundos.
 *
 * Es lógica PURA: no suena nada aquí. Solo calcula QUÉ debe sonar Y CUÁNDO.
 * Otra parte (el motor de audio) se encarga luego de reproducirlo.
 */

export function buildStrumEvents(
  progression: ChordBlock[],     // lista de acordes con su duración
  pattern: StrumPattern,         // patrón de rasgueo
  bpm: number,                   // tempo: pulsos por minuto
  beatsPerBar = 4,               // pulsos por compás (4 por defecto)
): StrumEvent[] {
  const barMs = (60000 / bpm) * beatsPerBar;   // 60000 ms = 1 minuto; entre bpm = ms por pulso; por 4 = ms por compás
  const stepMs = barMs / pattern.stepsPerBar;  // duración de cada paso del patrón

  const events: StrumEvent[] = [];             // aquí iremos guardando los resultados
  let barsSoFar = 0;                           // compases ya "gastados" por acordes anteriores

  for (const block of progression) {           // para cada acorde de la progresión...
    for (let b = 0; b < block.bars; b++) {     // ...y para cada compás que dura...
      pattern.steps.forEach((direction, i) => {  // ...recorremos los pasos del patrón (i = posición)
        if (direction === null) return;          // si es silencio, saltamos al siguiente paso
        events.push({
          timeMs: Math.round((barsSoFar + b) * barMs + i * stepMs),  // inicio del compás + posición del paso
          chord: block.chord,
          direction,
        });
      });
    }
    barsSoFar += block.bars;                   // el siguiente acorde empieza donde acabó este
  }
  return events;                               // lista final de eventos
}