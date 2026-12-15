import { AudioPlayer, AudioSource, createAudioPlayer } from 'expo-audio';

// Varios reproductores del mismo sonido, usados por turnos,
// para poder tocarlo muchas veces seguidas sin que se pisen.
export class SoundPool {
  private players: AudioPlayer[];      // lista de reproductores del mismo sonido
  private next = 0;                    // cuál toca usar ahora

  constructor(source: AudioSource, size = 4) {   // al crear el pool, recibe el sonido y cuántos reproductores
    this.players = Array.from({ length: size }, () => createAudioPlayer(source));  // crea "size" reproductores
  }

  async play() {
    const player = this.players[this.next];            // coge el reproductor que toca
    this.next = (this.next + 1) % this.players.length; // avanza al siguiente (el % vuelve a 0 al llegar al final)
    await player.seekTo(0);                            // lo coloca al principio y espera a que termine
    player.play();                                     // y lo reproduce
  }

  release() {
    this.players.forEach((p) => p.remove());           // libera la memoria de todos
  }
}