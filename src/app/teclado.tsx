import { useRef, useState } from 'react';
import { Button, ScrollView, StyleSheet, View } from 'react-native';

import { useKeyboardSounds } from '../audio/useKeyboardSounds';
import { useEventRecorder } from '../audio/useEventRecorder';
import { playEvents } from '../audio/eventPlayer';
import { PerformanceEvent } from '../models/types';
import { Keyboard } from '../components/Keyboard';

export default function Teclado() {
  const { playNote } = useKeyboardSounds();
  const eventRecorder = useEventRecorder();
  const [keyboardTake, setKeyboardTake] = useState<PerformanceEvent[]>([]);
  const cancelPlayback = useRef<(() => void) | null>(null);

  function handleNoteDown(name: string) {
    playNote(name);               // que suene
    eventRecorder.record(name);   // y, si se está grabando, que se apunte
  }

  function toggleKeyboardRecording() {
    if (eventRecorder.isRecording) {
      setKeyboardTake(eventRecorder.stop());
    } else {
      cancelPlayback.current?.();
      eventRecorder.start();
    }
  }

  function playKeyboardTake() {
    cancelPlayback.current?.();                       // si ya estaba sonando, lo corta
    cancelPlayback.current = playEvents(keyboardTake, playNote);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Keyboard onNoteDown={handleNoteDown} />
      <Button
        title={eventRecorder.isRecording ? 'Parar grabación' : 'Grabar'}
        onPress={toggleKeyboardRecording}
      />
      <View style={styles.gap} />
      <Button
        title="Reproducir grabación"
        onPress={playKeyboardTake}
        disabled={keyboardTake.length === 0}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  gap: { height: 12 },
});
