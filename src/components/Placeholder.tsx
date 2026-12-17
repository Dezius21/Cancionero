import { StyleSheet, Text, View } from 'react-native';

// Pantalla provisional para lo que todavía no está hecho
export function Placeholder({ text }: { text: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  text: { fontSize: 18, color: '#666', textAlign: 'center' },
});
