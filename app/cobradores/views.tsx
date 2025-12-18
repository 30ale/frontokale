import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

// Definimos el tipo de datos de los cobradores
interface Cobrador {
  id: number;
  nombre: string;
  apellido: string;
  cedulaIdentidad: string;
  telefono: string;
  email: string;
  user?: string;
}

export default function CobradoresScreen() {
  const [cobradores, setCobradores] = useState<Cobrador[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCobradores = async () => {
      try {
        const res = await fetch(
          'http://192.168.100.115:8000/administrativo/cobradores/'
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data: Cobrador[] = await res.json();
        setCobradores(data);
      } catch (error) {
        console.log('Error al traer cobradores:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCobradores();
  }, []);

  return (
    <FlatList
      data={cobradores}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <ThemedView style={styles.card}>
          <ThemedText type="defaultSemiBold">
            {item.nombre} {item.apellido}
          </ThemedText>
          <ThemedText>CI: {item.cedulaIdentidad}</ThemedText>
          <ThemedText>📞 {item.telefono}</ThemedText>
          <ThemedText>✉ {item.email}</ThemedText>
          {item.user && <ThemedText>👤 Usuario: {item.user}</ThemedText>}
        </ThemedView>
      )}
      ListHeaderComponent={
        <>
          <Image
            source={require('@/assets/images/prestamo_app_A_P_3.jpg')}
            style={styles.headerImage}
            resizeMode="cover"
          />
          <ThemedView style={styles.titleContainer}>
            <ThemedText type="title">COBRADORES</ThemedText>
          </ThemedView>
          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#1D3D47" />
              <ThemedText>Cargando cobradores...</ThemedText>
            </View>
          )}
          {!loading && cobradores.length === 0 && (
            <ThemedText style={styles.noDataText}>
              No hay cobradores registrados.
            </ThemedText>
          )}
        </>
      }
      contentContainerStyle={{ paddingBottom: 20 }}
    />
  );
}

const styles = StyleSheet.create({
  headerImage: {
    width: '100%',
    height: 230,
  },
  titleContainer: {
    marginVertical: 12,
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: '#000000ff',
    padding: 14,
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 10,
  },
  loadingContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  noDataText: {
    textAlign: 'center',
    marginVertical: 20,
  },
});