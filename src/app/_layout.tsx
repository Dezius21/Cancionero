import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { setAudioModeAsync } from 'expo-audio';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Envuelve TODA la app: aquí va lo que tiene que existir siempre
export default function RootLayout() {
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Cancionero' }} />
        <Stack.Screen name="guitarra" options={{ title: 'Guitarra' }} />
        <Stack.Screen name="bajo" options={{ title: 'Bajo' }} />
        <Stack.Screen name="bateria" options={{ title: 'Batería' }} />
        <Stack.Screen name="teclado" options={{ title: 'Teclado' }} />
        <Stack.Screen name="cancion" options={{ title: 'Crear canción' }} />
        <Stack.Screen name="audios" options={{ title: 'Mis audios' }} />
      </Stack>
    </GestureHandlerRootView>
  );
}
