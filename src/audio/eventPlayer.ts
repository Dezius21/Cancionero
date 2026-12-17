import { PerformanceEvent } from '../models/types';

// Programa cada evento con un temporizador. Devuelve una función para cancelar.
export function playEvents(
  events: PerformanceEvent[],          // las pulsaciones a reproducir
  play: (soundId: string) => void,     // la función que hace sonar una nota (se la pasan desde fuera)
): () => void {                        // devuelve una función que sirve para cancelar
  const timers = events.map((e) => setTimeout(() => play(e.soundId), e.timeMs));
  return () => timers.forEach(clearTimeout);
}