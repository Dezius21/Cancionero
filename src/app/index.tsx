import { Href, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { MenuButton } from '../components/MenuButton';

const INSTRUMENTOS: { label: string; href: Href }[] = [
  { label: 'Guitarra', href: '/guitarra' },
  { label: 'Bajo', href: '/bajo' },
  { label: 'Batería', href: '/bateria' },
  { label: 'Teclado', href: '/teclado' },
];

const CANCIONES: { label: string; href: Href }[] = [
  { label: 'Crear canción', href: '/cancion' },
  { label: 'Mis audios', href: '/audios' },
];

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.section}>Instrumentos</Text>
      {INSTRUMENTOS.map((item) => (
        <MenuButton key={item.label} label={item.label} onPress={() => router.push(item.href)} />
      ))}

      <Text style={styles.section}>Canciones</Text>
      {CANCIONES.map((item) => (
        <MenuButton key={item.label} label={item.label} onPress={() => router.push(item.href)} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  section: { fontSize: 20, fontWeight: 'bold', marginTop: 8, marginBottom: 12 },
});
