import { useState } from 'react';
import {
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorder,
} from 'expo-audio';

/**
 * Hook para grabar con el micrófono.
 * Devuelve el estado y las funciones start/stop.
 * Al parar, `uri` contiene la ruta del archivo grabado.
 */
export function useRecorder() {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const [isRecording, setIsRecording] = useState(false);
  const [uri, setUri] = useState<string | null>(null);

  async function start() {
    const permission = await AudioModule.requestRecordingPermissionsAsync();
    if (!permission.granted) {
      alert('Hace falta permiso para usar el micrófono');
      return;
    }
    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
    await recorder.prepareToRecordAsync();
    recorder.record();
    setIsRecording(true);
  }

  async function stop() {
    await recorder.stop();
    setUri(recorder.uri);
    setIsRecording(false);
    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false }); // para reproducir por el altavoz
  }

  return { isRecording, uri, start, stop };
}
