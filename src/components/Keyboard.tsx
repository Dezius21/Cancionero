import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { SoundPool } from '../audio/soundPool';
import { KEYBOARD_NOTES } from '../music/keyboardNotes';

// Una tecla: suena en cuanto el dedo la toca
function Key({ label, onDown }: { label: string; onDown: () => void }) {
  const [pressed, setPressed] = useState(false);

  const gesture = Gesture.Tap()
    .runOnJS(true) // las funciones se ejecutan en JavaScript normal
    .maxDuration(60000) // que no se cancele si mantienes el dedo
    .onBegin(() => {
      setPressed(true);
      onDown();
    })
    .onFinalize(() => setPressed(false));

  return (
    <GestureDetector gesture={gesture}>
      <View style={[styles.key, pressed && styles.keyPressed]}>
        <Text style={styles.label}>{label}</Text>
      </View>
    </GestureDetector>
  );
}

export function Keyboard() {
  const pools = useMemo(
    () => KEYBOARD_NOTES.map((note) => new SoundPool(note.source, 3)),
    [],
  );
  useEffect(() => () => pools.forEach((p) => p.release()), [pools]);

  return (
    <View style={styles.row}>
      {KEYBOARD_NOTES.map((note, i) => (
        <Key key={note.name} label={note.name} onDown={() => pools[i].play()} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', height: 180, marginVertical: 16 },
  key: {
    flex: 1,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#333',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 12,
  },
  keyPressed: { backgroundColor: '#ddd' },
  label: { fontSize: 16 },
});