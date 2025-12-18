import { Image } from 'expo-image';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/prestamo_app_A_P_3.jpg')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">PRESTAMOS</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Los préstamos al instante son productos financieros diseñados para entregar dinero de forma casi inmediata, generalmente en cuestión de minutos u horas tras completar una solicitud en línea.</ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
      <ThemedText type="subtitle">CONTACTAR PRESTAMISTA</ThemedText>

       <ThemedText type="default">📞 +591 700 12345</ThemedText>

      <TouchableOpacity style={styles.button}>
      <ThemedText style={styles.buttonText}>Enviar mensaje</ThemedText>
      </TouchableOpacity>
      </ThemedView>


    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 5,
  },
  reactLogo: {
    height: 230,
    width: 420,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  button: {
  marginTop: 10,
  backgroundColor: '#666e70ff',
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 8,
  alignItems: 'center',
  },
  buttonText: {
  color: '#ffffffff',
  fontWeight: 'bold',
  },

});
