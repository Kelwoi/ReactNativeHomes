import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useTasks } from '@/contexts/TasksContext';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks } = useTasks();

  const task = tasks.find((t) => t.id === parseInt(id || '0'));

  const deadlineText = task?.deadline
    ? new Date(task.deadline).toLocaleString('uk-UA', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Без дедлайну';

  return (
    <ThemedView style={styles.screen} lightColor="#F4F7FB" darkColor="#111418">
      <View style={styles.header}>
        <ThemedText type="title">Деталі завдання</ThemedText>
      </View>
      {task ? (
        <View style={styles.taskDetails}>
          <ThemedText type="subtitle">ID: {task.id}</ThemedText>
          <ThemedText type="defaultSemiBold">Завдання: {task.todo}</ThemedText>
          <ThemedText>Статус: {task.completed ? 'Виконано' : 'Не виконано'}</ThemedText>
          <ThemedText>Дедлайн: {deadlineText}</ThemedText>
          <ThemedText>Час: {task.time}</ThemedText>
          <ThemedText>Користувач ID: {task.userId}</ThemedText>
        </View>
      ) : (
        <ThemedText style={styles.emptyText}>Завдання не знайдено.</ThemedText>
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
  taskDetails: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  emptyText: {
    marginTop: 24,
    fontSize: 16,
    color: '#6B7280',
  },
});
