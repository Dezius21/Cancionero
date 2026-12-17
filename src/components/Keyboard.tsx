import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { KEYBOARD_NOTES } from '../music/keyboardNotes';

function Key({ label, onDown }: { label: string; onDown: () => void }) {
  const [pressed, setPressed] = useState(false);

  const gesture = Gesture.Tap()
    .runOnJS(true)
    .maxDuration(60000)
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

// Ya no suena nada por sí mismo: avisa de qué nota se ha pulsado
export function Keyboard({ onNoteDown }: { onNoteDown: (name: string) => void }) {
  return (
    <View style={styles.row}>
      {KEYBOARD_NOTES.map((note) => (
        <Key key={note.name} label={note.name} onDown={() => onNoteDown(note.name)} />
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