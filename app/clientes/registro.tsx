import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await fetch('http://192.168.100.115:8000/administrativo/clients/');
        const data = await res.json();
        setClients(data);
      } catch (error) {
        console.log('Error de fetch:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  return (
    <FlatList
      data={clients}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.container}

      /* 🔹 HEADER (antes era ParallaxScrollView) */
      ListHeaderComponent={
        <View>
          <Image
            source={require('@/assets/images/prestamo_app_A_P_3.jpg')}
            style={styles.headerImage}
            contentFit="cover"
          />

          <ThemedView style={styles.titleContainer}>
            <ThemedText type="title">ALELOCO</ThemedText>
          </ThemedView>

          <ThemedView style={styles.stepContainer}>
            <ThemedText type="subtitle">REGISTRO</ThemedText>
            <ThemedText type="subtitle">Préstamos</ThemedText>
          </ThemedView>

          {loading && (
            <ThemedText style={styles.infoText}>
              Cargando clientes...
            </ThemedText>
          )}

          {!loading && clients.length === 0 && (
            <ThemedText style={styles.infoText}>
              No hay clientes registrados.
            </ThemedText>
          )}
        </View>
      }

      /* 🔹 CADA CLIENTE */
      renderItem={({ item }) => (
        <ThemedView style={styles.clientCard}>
          <ThemedText type="defaultSemiBold">
            {item.nombre} {item.apellido}
          </ThemedText>

          <ThemedText>CI: {item.cedulaIdentidad}</ThemedText>
          <ThemedText>📞 {item.telefono}</ThemedText>
          <ThemedText>📍 {item.direccion}</ThemedText>
          <ThemedText>✉ {item.email}</ThemedText>
        </ThemedView>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  headerImage: {
    height: 230,
    width: '100%',
    borderRadius: 12,
    marginBottom: 16,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  stepContainer: {
    gap: 6,
    marginBottom: 14,
  },
  infoText: {
    marginBottom: 10,
    textAlign: 'center',
  },
  clientCard: {
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#000000ff',
    marginBottom: 10,
  },
});