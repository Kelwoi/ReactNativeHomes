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

type TodoResponseItem = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
};

export default function DetailsScreen() {
  const [taskId, setTaskId] = useState('');
  const [task, setTask] = useState<TodoResponseItem | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchTaskDetails = async () => {
    if (!taskId.trim()) {
      Alert.alert('Помилка', 'Будь ласка, введіть ID завдання.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`https://dummyjson.com/todos/${taskId}`);
      if (!response.ok) {
        throw new Error('Завдання не знайдено');
      }
      const data = await response.json();
      setTask(data);
    } catch (error) {
      console.error(error);
      Alert.alert('Помилка', 'Не вдалося завантажити деталі завдання.');
      setTask(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.screen} lightColor="#F4F7FB" darkColor="#111418">
      <View style={styles.header}>
        <ThemedText type="title">Деталі завдання</ThemedText>
      </View>
      <View style={styles.inputContainer}>
        <ThemedText style={styles.label}>Введіть ID завдання:</ThemedText>
        <TextInput
          style={styles.input}
          value={taskId}
          onChangeText={setTaskId}
          placeholder="Наприклад: 1"
          keyboardType="numeric"
        />
        <TouchableOpacity style={styles.button} onPress={fetchTaskDetails}>
          <ThemedText style={styles.buttonText}>Отримати деталі</ThemedText>
        </TouchableOpacity>
      </View>
      {loading && <ThemedText>Завантаження...</ThemedText>}
      {task && (
        <View style={styles.taskDetails}>
          <ThemedText type="subtitle">ID: {task.id}</ThemedText>
          <ThemedText type="defaultSemiBold">Завдання: {task.todo}</ThemedText>
          <ThemedText>Статус: {task.completed ? 'Виконано' : 'Не виконано'}</ThemedText>
          <ThemedText>Користувач ID: {task.userId}</ThemedText>
        </View>
      )}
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
  inputContainer: {
    marginBottom: 24,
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
  taskDetails: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    gap: 8,
  },
});