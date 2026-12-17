import { useRef, useState } from 'react';
import { PerformanceEvent } from '../models/types';

export function useEventRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const recordingRef = useRef(false);            // versión "siempre actualizada" de isRecording
  const startRef = useRef(0);                    // momento en que empezó la grabación
  const eventsRef = useRef<PerformanceEvent[]>([]);

  function start() {
    eventsRef.current = [];
    startRef.current = Date.now();
    recordingRef.current = true;
    setIsRecording(true);
  }

  // Se llama cada vez que suena una nota
  function record(soundId: string) {
    if (!recordingRef.current) return;
    eventsRef.current.push({ timeMs: Date.now() - startRef.current, soundId });
  }

  function stop(): PerformanceEvent[] {
    recordingRef.current = false;
    setIsRecording(false);
    const events = eventsRef.current;
    const offset = events[0]?.timeMs ?? 0;      // quita el silencio inicial
    return events.map((e) => ({ ...e, timeMs: e.timeMs - offset }));
  }

  return { isRecording, start, record, stop };
}