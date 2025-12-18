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

export default function CrearPrestamista() {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [cedulaIdentidad, setCedulaIdentidad] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');

  const registrarPrestamista = async () => {
    if (!nombre || !apellido || !cedulaIdentidad) {
      Alert.alert('Error', 'Completa los campos obligatorios');
      return;
    }

    try {
      const response = await fetch(
        'http://192.168.100.115:8000/administrativo/cobradores/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user: null,
            nombre,
            apellido,
            cedulaIdentidad,
            telefono,
            email,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Error al registrar prestamista');
      }

      Alert.alert('Éxito', 'Prestamista registrado correctamente');

      setNombre('');
      setApellido('');
      setCedulaIdentidad('');
      setTelefono('');
      setEmail('');
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'No se pudo registrar el prestamista');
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
        <ThemedText type="title">Registrar Prestamista</ThemedText>

        <TextInput
          style={styles.input}
          placeholder="Nombre"
          value={nombre}
          onChangeText={setNombre}
        />

        <TextInput
          style={styles.input}
          placeholder="Apellido"
          value={apellido}
          onChangeText={setApellido}
        />

        <TextInput
          style={styles.input}
          placeholder="Cédula de Identidad"
          value={cedulaIdentidad}
          onChangeText={setCedulaIdentidad}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Teléfono"
          value={telefono}
          onChangeText={setTelefono}
          keyboardType="phone-pad"
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TouchableOpacity
          style={styles.button}
          onPress={registrarPrestamista}
        >
          <ThemedText style={{ color: 'white' }}>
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
