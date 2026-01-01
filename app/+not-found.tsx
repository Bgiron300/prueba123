import { Link, Stack } from 'expo-router';
import { Home } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';

import Colors from '@/constants/colors';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={styles.container}>
        <Text style={styles.title}>Esta pantalla no existe</Text>
        <Text style={styles.description}>
          La página que buscas no se encuentra disponible.
        </Text>
        <Link href="/" style={styles.link}>
          <View style={styles.linkButton}>
            <Home size={20} color={Colors.surface} />
            <Text style={styles.linkText}>Ir al inicio</Text>
          </View>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  link: {
    marginTop: 16,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
    gap: 8,
  },
  linkText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.surface,
  },
});
