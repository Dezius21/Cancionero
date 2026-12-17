// ---------- GUITARRA / BAJO ----------

// Un valor por cuerda, de la más grave (6ª) a la más aguda (1ª).
// null = cuerda silenciada, 0 = cuerda al aire, N = traste N.
export type StringFret = number | null;

export interface Chord {
  name: string;
  frets: StringFret[];
}

// D = golpe hacia abajo, U = hacia arriba, null = silencio en ese paso, X = golpe muteado
export type StrumDirection = 'D' | 'U' | null | 'X';

export interface StrumPattern {
  name: string;
  stepsPerBar: number; // en cuántos pasos se divide un compás
  steps: StrumDirection[];
}

// "Am durante 2 compases"
export interface ChordBlock {
  chord: Chord;
  bars: number;
}

// Resultado del planificador: "en el ms X, rasguea este acorde en esta dirección"
export interface StrumEvent {
  timeMs: number;
  chord: Chord;
  direction: 'D' | 'U'  | 'X';
}

// ---------- PROYECTO / CANCIÓN ----------

export interface Track {
  id: string;
  name: string;
  audioUri: string; // ruta del archivo de audio en el móvil
  volume: number; // 0 a 1
  startMs: number; // dónde empieza la pista en la canción
}

export interface Project {
  id: string;
  name: string;
  bpm: number;
  tracks: Track[];
}

// Una pulsación grabada: qué sonido y en qué momento
export interface PerformanceEvent {
  timeMs: number;
  soundId: string;
}