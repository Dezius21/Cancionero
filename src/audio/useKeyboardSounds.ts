import { useCallback, useEffect, useMemo } from 'react';
import { SoundPool } from './soundPool';
import { KEYBOARD_NOTES } from '../music/keyboardNotes';

export function useKeyboardSounds() {
  const pools = useMemo(() => {
    const map: Record<string, SoundPool> = {};
    KEYBOARD_NOTES.forEach((n) => (map[n.name] = new SoundPool(n.source, 2)));
    return map;
  }, []);

  useEffect(() => () => Object.values(pools).forEach((p) => p.release()), [pools]);

  const playNote = useCallback((name: string) => pools[name]?.play(), [pools]);

  return { playNote };
}