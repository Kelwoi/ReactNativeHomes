import { useRouter } from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  ListRenderItemInfo,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TodoItem, useTasks } from '@/contexts/TasksContext';

const formatHeaderDate = () => {
  const date = new Date();
  const formatter = new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return formatter.format(date);
};

const formatDeadline = (deadline: string | null) => {
  if (!deadline) {
    return 'Без дедлайну';
  }

  const date = new Date(deadline);
  if (Number.isNaN(date.getTime())) {
    return 'Невірний дедлайн';
  }

  return date.toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function HomeScreen() {
  const { tasks, toggleTask, deleteTask, loading } = useTasks();
  const router = useRouter();

  const renderTask = ({ item }: ListRenderItemInfo<TodoItem>) => (
    <TouchableOpacity style={styles.taskCard} onPress={() => router.push(`/details?id=${item.id}`)}>
      <View style={styles.taskRow}>
        <TouchableOpacity
          style={[styles.statusDot, item.completed && styles.statusDotCompleted]}
          onPress={(e) => {
            e.stopPropagation();
            void toggleTask(item.id);
          }}
        />
        <View style={styles.taskTextContainer}>
          <ThemedText
            type="defaultSemiBold"
            numberOfLines={1}
            style={item.completed ? styles.completedText : undefined}
          >
            {item.todo}
          </ThemedText>
          <ThemedText style={styles.deadlineText}>{formatDeadline(item.deadline)}</ThemedText>
        </View>
        <View style={styles.taskActions}>
          <ThemedText style={styles.taskTime}>{item.time}</ThemedText>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={(e) => {
              e.stopPropagation();
              void deleteTask(item.id);
            }}
          >
            <ThemedText style={styles.deleteText}>Видалити</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ThemedView style={styles.screen} lightColor="#F4F7FB" darkColor="#111418">
      <View style={styles.header}>
        <ThemedText type="title">ODOT List</ThemedText>
        <ThemedText style={styles.dateText}>{formatHeaderDate()}</ThemedText>
      </View>

      {loading ? (
        <ActivityIndicator style={styles.loader} size="large" color="#0a7ea4" />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderTask}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <ThemedText style={styles.emptyText}>Список завдань поки що порожній.</ThemedText>
          }
        />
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
    gap: 8,
  },
  dateText: {
    fontSize: 16,
    color: '#6B7280',
  },
  loader: {
    marginTop: 24,
  },
  listContent: {
    paddingBottom: 32,
  },
  taskCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  statusDot: {
    width: 18,
    height: 18,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  statusDotCompleted: {
    backgroundColor: '#0a7ea4',
    borderColor: '#0a7ea4',
  },
  taskTextContainer: {
    flex: 1,
  },
  deadlineText: {
    color: '#6B7280',
    fontSize: 13,
    marginTop: 4,
  },
  taskTime: {
    color: '#6B7280',
    fontSize: 15,
  },
  taskActions: {
    alignItems: 'flex-end',
    gap: 8,
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  deleteText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  emptyText: {
    marginTop: 24,
    fontSize: 16,
    color: '#6B7280',
  },
});
