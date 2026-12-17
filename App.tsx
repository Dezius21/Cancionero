import { useEffect, useRef, useState } from 'react';
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useKeyboardSounds } from './src/audio/useKeyboardSounds';
import { useEventRecorder } from './src/audio/useEventRecorder';
import { playEvents } from './src/audio/eventPlayer';
import { PerformanceEvent } from './src/models/types';

import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Keyboard } from './src/components/Keyboard';

import { useRecorder } from './src/audio/useRecorder';

//se usa luego
import { SoundPool } from './src/audio/soundPool';
import { CHORDS } from './src/music/chords';
import { STRUM_PATTERNS } from './src/music/strumPatterns';
import { buildStrumEvents } from './src/music/scheduler';

export default function App() {

  // Grabar con el micrófono y reproducir lo grabado
  const { isRecording, uri, start, stop } = useRecorder();

  function playRecording() {
    if (!uri) return;
    const player = createAudioPlayer(uri); // crea el reproductor con el archivo ya grabado
    player.play();
  }

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });
  }, []);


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
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Prueba de audio</Text>

      <Keyboard onNoteDown={handleNoteDown} />
      <Button
        title={eventRecorder.isRecording ? 'Parar grabación del teclado' : 'Grabar teclado'}
        onPress={toggleKeyboardRecording}
      />
      <View style={styles.gap} />
      <Button
        title={`Reproducir grabación`}
        onPress={playKeyboardTake}
        disabled={keyboardTake.length === 0}
      />

      <View style={styles.gap} />
      <Button
        title={isRecording ? 'Parar grabación' : 'Grabar'}
        onPress={isRecording ? stop : start}
      />
      <View style={styles.gap} />
      <Button title="Reproducir grabación" onPress={playRecording} disabled={!uri} />

    </ScrollView>
  </GestureHandlerRootView>
    
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 64 },
  title: { fontSize: 20, fontWeight: 'bold', marginVertical: 16 },
  gap: { height: 12 },
});
