import { createAudioPlayer } from 'expo-audio';
import { Button, StyleSheet, Text, View } from 'react-native';

import { useRecorder } from '../audio/useRecorder';

// De momento solo conserva la prueba del micrófono.
// Aquí irá luego el editor de pistas (volumen y mover pistas).
export default function Cancion() {
  const { isRecording, uri, start, stop } = useRecorder();

  function playRecording() {
    if (!uri) return;
    const player = createAudioPlayer(uri);
    player.play();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prueba de micrófono</Text>
      <Button title={isRecording ? 'Parar grabación' : 'Grabar'} onPress={isRecording ? stop : start} />
      <View style={styles.gap} />
      <Button title="Reproducir grabación" onPress={playRecording} disabled={!uri} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  gap: { height: 12 },
});
