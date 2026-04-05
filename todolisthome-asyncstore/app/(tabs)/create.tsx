import React, { useState } from 'react';
import {
    Alert,
    Platform,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTasks } from '@/contexts/TasksContext';

export default function CreateScreen() {
  const [todo, setTodo] = useState('');
  const { addTask } = useTasks();

  const createTask = () => {
    if (!todo.trim()) {
      Alert.alert('Помилка', 'Будь ласка, введіть текст завдання.');
      return;
    }

    addTask(todo);
    Alert.alert('Успіх', `Завдання "${todo}" створено!`);
    setTodo('');
  };

  return (
    <ThemedView style={styles.screen} lightColor="#F4F7FB" darkColor="#111418">
      <View style={styles.header}>
        <ThemedText type="title">Створити нове завдання</ThemedText>
      </View>
      <View style={styles.form}>
        <ThemedText style={styles.label}>Текст завдання:</ThemedText>
        <TextInput
          style={styles.input}
          value={todo}
          onChangeText={setTodo}
          placeholder="Введіть завдання"
          multiline
        />
        <TouchableOpacity style={styles.button} onPress={createTask}>
          <ThemedText style={styles.buttonText}>Створити завдання</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 36 : 56,
  },
  header: {
    marginBottom: 24,
  },
  form: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: '#fff',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#0a7ea4',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});