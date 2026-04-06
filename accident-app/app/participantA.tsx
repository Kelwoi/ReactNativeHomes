import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function ParticipantA() {
  const router = useRouter();

  const [data, setData] = useState({
    name: '',
    birth: '',
    phone: '',
    car: ''
  });

  return (
    <View style={styles.container}>
      <Text>Імʼя, прізвище</Text>
      <TextInput style={styles.input} onChangeText={(t) => setData({ ...data, name: t })} />

      <Text>Дата народження</Text>
      <TextInput style={styles.input} onChangeText={(t) => setData({ ...data, birth: t })} />

      <Text>Телефон</Text>
      <TextInput style={styles.input} onChangeText={(t) => setData({ ...data, phone: t })} />

      <Text>Модель, номер авто</Text>
      <TextInput style={styles.input} onChangeText={(t) => setData({ ...data, car: t })} />

      <Button title="Далі" onPress={() => router.push('/participantB')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 }
});