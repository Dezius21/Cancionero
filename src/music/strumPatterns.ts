import { StrumPattern } from '../models/types';

export const STRUM_PATTERNS: Record<string, StrumPattern> = {
  // 8 pasos por compás (corcheas)
  basic: {
    name: 'Básico',
    stepsPerBar: 8,
    steps: ['D', null, 'D', 'U', null, 'U', 'D', 'U'],
  },
  // Solo golpes hacia abajo, uno por negra
  simple: {
    name: 'Simple',
    stepsPerBar: 4,
    steps: ['D', 'D', 'D', 'D'],
  },
};
