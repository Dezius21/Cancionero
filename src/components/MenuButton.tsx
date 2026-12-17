import { Pressable, StyleSheet, Text } from 'react-native';

// Botón grande del menú principal
export function MenuButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2f6fed',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 12,
  },
  pressed: { opacity: 0.7 },
  label: { color: 'white', fontSize: 18, fontWeight: '600', textAlign: 'center' },
});
