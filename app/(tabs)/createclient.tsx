import { Image } from 'expo-image';
import { useState } from 'react';
import { Alert, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function CreateClient() {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [cedulaIdentidad, setCedulaIdentidad] = useState('');
  const [direccion, setDireccion] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');

  const registrarCliente = async () => {
    if (!nombre || !apellido || !cedulaIdentidad) {
      Alert.alert('Error', 'Completa los campos obligatorios');
      return;
    }

    try {
      const response = await fetch(
        'http://192.168.100.115:8000/administrativo/clients/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user: 1,
            nombre,
            apellido,
            cedulaIdentidad,
            direccion,
            telefono,
            email,
          }),
        }
      );

      if (!response.ok) throw new Error('Error al registrar');

      Alert.alert('Éxito', 'Cliente registrado correctamente');

      setNombre('');
      setApellido('');
      setCedulaIdentidad('');
      setDireccion('');
      setTelefono('');
      setEmail('');
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'No se pudo registrar el cliente');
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
        <ThemedText type="title">Registrar Cliente</ThemedText>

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
          placeholder="Dirección"
          value={direccion}
          onChangeText={setDireccion}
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

        <TouchableOpacity style={styles.button} onPress={registrarCliente}>
          <ThemedText type="defaultSemiBold" style={{ color: 'white' }}>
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
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
