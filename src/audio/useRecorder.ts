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
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);  // crea el grabador con calidad alta
  const [isRecording, setIsRecording] = useState(false);             // ¿está grabando ahora?
  const [uri, setUri] = useState<string | null>(null);               // ruta del archivo grabado (null al principio)

  async function start() {
    const permission = await AudioModule.requestRecordingPermissionsAsync();  // pide permiso del micrófono
    if (!permission.granted) { alert('...'); return; }                        // si no lo dan, avisa y para
    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true }); // el móvil puede grabar y sonar en silencio
    await recorder.prepareToRecordAsync();                                    // prepara el grabador
    recorder.record();                                                        // empieza a grabar
    setIsRecording(true);                                                     // actualiza el estado → cambia el botón
  }

  async function stop() {
    await recorder.stop();                       // para y guarda el archivo
    setUri(recorder.uri);                        // guarda la ruta
    setIsRecording(false);
    await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: false }); // vuelve al modo reproducción
  }

  return { isRecording, uri, start, stop };      // lo que ofrece el hook a quien lo use
}