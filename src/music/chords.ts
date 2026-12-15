import { Chord } from '../models/types';

// Biblioteca de acordes. Cada uno es una lista de 6 valores (ver types.ts).
export const CHORDS: Record<string, Chord> = {
  Am: { name: 'Am', frets: [null, 0, 2, 2, 1, 0] },
  C: { name: 'C', frets: [null, 3, 2, 0, 1, 0] },
  G: { name: 'G', frets: [3, 2, 0, 0, 0, 3] },
  F: { name: 'F', frets: [1, 3, 3, 2, 1, 1] },
  Em: { name: 'Em', frets: [0, 2, 2, 0, 0, 0] },
  Dm: { name: 'Dm', frets: [null, null, 0, 2, 3, 1] },
};
