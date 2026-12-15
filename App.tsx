import { useEffect } from 'react';
import { createAudioPlayer, setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useMemo } from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Keyboard } from './src/components/Keyboard';

import { SoundPool } from './src/audio/soundPool';
import { useRecorder } from './src/audio/useRecorder';
import { CHORDS } from './src/music/chords';
import { STRUM_PATTERNS } from './src/music/strumPatterns';
import { buildStrumEvents } from './src/music/scheduler';

export default function App() {
  const pool = useMemo(() => new SoundPool(require('./assets/samples/prueba.wav')), []);
  useEffect(() => () => pool.release(), [pool]);

  // Grabar con el micrófono y reproducir lo grabado
  const { isRecording, uri, start, stop } = useRecorder();

  // Lógica de la guitarra: Am(2) F(1) C(1) G(1) a 100 bpm, patrón "pop"
  const events = useMemo(
    () =>
      buildStrumEvents(
        [
          { chord: CHORDS.Am, bars: 2 },
          { chord: CHORDS.F, bars: 1 },
          { chord: CHORDS.C, bars: 1 },
          { chord: CHORDS.G, bars: 1 },
        ],
        STRUM_PATTERNS.basic,
        100,
      ),
    [],
  );

  function playRecording() {
    if (!uri) return;
    const player = createAudioPlayer(uri); // crea el reproductor con el archivo ya grabado
    player.play();
  }

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Prueba de audio</Text>

      <Keyboard />

      <Button title="Tocar muestra" onPress={() => pool.play()} />

      <View style={styles.gap} />
      <Button
        title={isRecording ? 'Parar grabación' : 'Grabar'}
        onPress={isRecording ? stop : start}
      />
      <View style={styles.gap} />
      <Button title="Reproducir grabación" onPress={playRecording} disabled={!uri} />
      <Text>Archivo: {uri ?? 'todavía ninguno'}</Text>

      <Text style={styles.title}>Eventos de guitarra ({events.length})</Text>
      {events.slice(0, 12).map((e, i) => (
        <Text key={i}>
          {e.timeMs} ms · {e.chord.name} · {e.direction === 'D' ? '↓' : '↑'}
        </Text>
      ))}
    </ScrollView>
  </GestureHandlerRootView>
    
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 64 },
  title: { fontSize: 20, fontWeight: 'bold', marginVertical: 16 },
  gap: { height: 12 },
});
