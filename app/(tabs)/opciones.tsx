import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StyleSheet, TouchableOpacity } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Opciones() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/prestamo_app_A_P_3.jpg')}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.container}>
        <ThemedText type="title">Opciones</ThemedText>

        <Link href="/createclient" asChild>
          <TouchableOpacity style={styles.button}>
            <ThemedText style={styles.text}>Registrar Cliente</ThemedText>
          </TouchableOpacity>
        </Link>

        <Link href="/cobradores/crear" asChild>
          <TouchableOpacity style={styles.button}>
            <ThemedText style={styles.text}>Registrar Prestamista</ThemedText>
          </TouchableOpacity>
        </Link>

        <Link href="/prestamos/crear" asChild>
          <TouchableOpacity style={styles.button}>
            <ThemedText style={styles.text}>Registrar Préstamo</ThemedText>
          </TouchableOpacity>
        </Link>

        <Link href="/cuotas_pago/crear" asChild>
          <TouchableOpacity style={styles.button}>
            <ThemedText style={styles.text}>Registrar Cuota / Pago</ThemedText>
          </TouchableOpacity>
        </Link>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 16,
  },
  button: {
    backgroundColor: '#1D3D47',
    padding: 16,
    borderRadius: 12,
  },
  text: {
    color: 'white',
    fontSize: 16,
    textAlign: 'center',
  },
  reactLogo: {
    height: 230,
    width: 420,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
