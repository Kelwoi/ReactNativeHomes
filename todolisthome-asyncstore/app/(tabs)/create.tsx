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
  const [deadlineDate, setDeadlineDate] = useState('');
  const [deadlineTime, setDeadlineTime] = useState('');
  const { addTask } = useTasks();

  const createTask = () => {
    if (!todo.trim()) {
      Alert.alert('Помилка', 'Будь ласка, введіть текст завдання.');
      return;
    }

    const deadline =
      deadlineDate.trim() && deadlineTime.trim()
        ? `${deadlineDate.trim()}T${deadlineTime.trim()}:00`
        : null;

    if (deadline) {
      const parsed = new Date(deadline);
      if (Number.isNaN(parsed.getTime())) {
        Alert.alert('Помилка', 'Формат дедлайну має бути YYYY-MM-DD і HH:mm.');
        return;
      }
    }

    addTask(todo, deadline);
    Alert.alert('Успіх', `Завдання "${todo}" створено!`);
    setTodo('');
    setDeadlineDate('');
    setDeadlineTime('');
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

        <ThemedText style={styles.label}>Дедлайн (необовʼязково):</ThemedText>
        <View style={styles.deadlineRow}>
          <TextInput
            style={[styles.input, styles.deadlineInput]}
            value={deadlineDate}
            onChangeText={setDeadlineDate}
            placeholder="YYYY-MM-DD"
          />
          <TextInput
            style={[styles.input, styles.deadlineInput]}
            value={deadlineTime}
            onChangeText={setDeadlineTime}
            placeholder="HH:mm"
          />
        </View>

        <ThemedText style={styles.hintText}>Наприклад: 2026-04-07 і 18:30</ThemedText>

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
    minHeight: 52,
    textAlignVertical: 'top',
  },
  deadlineRow: {
    flexDirection: 'row',
    gap: 12,
  },
  deadlineInput: {
    flex: 1,
  },
  hintText: {
    marginTop: -4,
    marginBottom: 16,
    color: '#6B7280',
    fontSize: 13,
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
