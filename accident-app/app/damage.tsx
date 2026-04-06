import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function Damage() {
  const [damage, setDamage] = useState({
    side: '',
    description: ''
  });

  const handleFinish = () => {
    Alert.alert("Готово", "Протокол оформлено!");
  };

  return (
    <View style={styles.container}>
      <Text>Сторона</Text>
      <TextInput style={styles.input} onChangeText={(t) => setDamage({ ...damage, side: t })} />

      <Text>Опис</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        multiline
        onChangeText={(t) => setDamage({ ...damage, description: t })}
      />

      <Button title="Завершити" onPress={handleFinish} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8 }
});