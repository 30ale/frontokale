import { Image } from 'expo-image';
import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CrearPrestamo() {
  const [clientId, setClientId] = useState('');
  const [cobradorId, setCobradorId] = useState('');
  const [monto, setMonto] = useState('');
  const [tasaInteres, setTasaInteres] = useState('');
  const [plazo, setPlazo] = useState('');
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const [estado, setEstado] = useState('activo');

  const registrarPrestamo = async () => {
    if (!clientId || !cobradorId || !monto || !tasaInteres || !plazo) {
      Alert.alert('Error', 'Completa los campos obligatorios');
      return;
    }

    try {
      const response = await fetch(
        'http://192.168.100.15:8000/administrativo/clients/',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            client_id: parseInt(clientId),
            cobrador_id: parseInt(cobradorId),
            monto: parseFloat(monto),
            tasa_interes: parseFloat(tasaInteres),
            plazo: parseInt(plazo),
            fecha_inicio: fechaInicio,
            fecha_fin: fechaFin,
            estado,
          }),
        }
      );

      if (!response.ok) throw new Error('Error al registrar préstamo');

      Alert.alert('Éxito', 'Préstamo registrado correctamente');

      // Limpiar campos
      setClientId('');
      setCobradorId('');
      setMonto('');
      setTasaInteres('');
      setPlazo('');
      setFechaInicio('');
      setFechaFin('');
      setEstado('activo');
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'No se pudo registrar el préstamo');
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
      <ThemedView style={styles.container}>
        <ThemedText type="title">Registrar Préstamo</ThemedText>

        <TextInput
          style={styles.input}
          placeholder="ID del Cliente"
          value={clientId}
          onChangeText={setClientId}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="ID del Cobrador"
          value={cobradorId}
          onChangeText={setCobradorId}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Monto"
          value={monto}
          onChangeText={setMonto}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Tasa de Interés (%)"
          value={tasaInteres}
          onChangeText={setTasaInteres}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Plazo (meses)"
          value={plazo}
          onChangeText={setPlazo}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Fecha Inicio (YYYY-MM-DD)"
          value={fechaInicio}
          onChangeText={setFechaInicio}
        />

        <TextInput
          style={styles.input}
          placeholder="Fecha Fin (YYYY-MM-DD)"
          value={fechaFin}
          onChangeText={setFechaFin}
        />

        <TouchableOpacity style={styles.button} onPress={registrarPrestamo}>
          <ThemedText style={{ color: 'white', textAlign: 'center' }}>
            REGISTRAR
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  input: {
    backgroundColor: '#F2F2F2',
    padding: 12,
    borderRadius: 8,
  },
  button: {
    marginTop: 10,
    backgroundColor: '#1D3D47',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  reactLogo: {
    height: 230,
    width: 420,
    position: 'absolute',
  },
});
