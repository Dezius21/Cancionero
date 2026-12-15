import { AudioSource } from 'expo-audio';

export interface KeyboardNote {
  name: string;
  source: AudioSource;
}

export const KEYBOARD_NOTES: KeyboardNote[] = [
  { name: 'C4', source: require('../../assets/samples/Piano_C4.wav') },
  { name: 'D4', source: require('../../assets/samples/Piano_D4.wav') },
  { name: 'E4', source: require('../../assets/samples/Piano_E4.wav') },
  { name: 'F4', source: require('../../assets/samples/Piano_F4.wav') },
  { name: 'G4', source: require('../../assets/samples/Piano_G4.wav') },
];