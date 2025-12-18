import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CuotasPagosScreen() {
  const [cuotas, setCuotas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCuotas = async () => {
    try {
      const res = await fetch('http://192.168.100.15:8000/administrativo/clients/');
      const data = JSON.parse(await res.text());
      setCuotas(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCuotas();
  }, []);

  const pagarCuota = async (cuota: any) => {
    try {
      const res = await fetch('http://192.168.0.29:8000/administrativo/pagos/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cuota_id: cuota.id,
          cobrador_id: 1, // ⚠️ luego lo haces dinámico
          monto: cuota.monto,
          metodo_pago: 'efectivo',
        }),
      });

      if (!res.ok) throw new Error();

      Alert.alert('Pago registrado', 'La cuota fue pagada correctamente');
      fetchCuotas(); // refresca
    } catch {
      Alert.alert('Error', 'No se pudo registrar el pago');
    }
  };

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
      <ThemedText type="title">CUOTAS Y PAGOS</ThemedText>

      {loading ? (
        <ThemedText>Cargando cuotas...</ThemedText>
      ) : (
        <FlatList
          data={cuotas}
          keyExtractor={(i) => i.id.toString()}
          renderItem={({ item }) => (
            <ThemedView style={styles.card}>
              <ThemedText type="defaultSemiBold">
                Cuota #{item.numero_cuota}
              </ThemedText>

              <ThemedText>Monto: Bs {item.monto}</ThemedText>
              <ThemedText>Vencimiento: {item.fecha_vencimiento}</ThemedText>
              <ThemedText>
                Estado:{' '}
                {item.estado === 'pendiente' ? '⏳ Pendiente' : '✅ Pagado'}
              </ThemedText>

              {item.estado === 'pendiente' && (
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => pagarCuota(item)}
                >
                  <ThemedText style={{ color: 'white' }}>
                    PAGAR CUOTA
                  </ThemedText>
                </TouchableOpacity>
              )}
            </ThemedView>
          )}
        />
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  reactLogo: {
    height: 230,
    width: 420,
    position: 'absolute',
  },
  card: {
    backgroundColor: '#000',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
  },
  button: {
    marginTop: 10,
    backgroundColor: '#1D3D47',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
});
