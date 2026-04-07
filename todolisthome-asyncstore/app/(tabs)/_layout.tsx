import { Tabs } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { selectUndoneCount } from '@/store/tasksSlice';
import { useTasks } from '@/contexts/TasksContext';

function Badge({ count }: { count: number }) {
  if (count <= 0) {
    return null;
  }

  return (
    <View
      style={{
        position: 'absolute',
        right: -10,
        top: -6,
        minWidth: 18,
        height: 18,
        borderRadius: 9,
        backgroundColor: '#EF4444',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
      }}
    >
      <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '700' }}>
        {count > 99 ? '99+' : count}
      </Text>
    </View>
  );
}

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { tasks } = useTasks();
  const undoneCount = selectUndoneCount(tasks);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Завдання',
          tabBarIcon: ({ color }) => (
            <View style={{ width: 32, height: 32 }}>
              <IconSymbol size={28} name="list.bullet" color={color} />
              <Badge count={undoneCount} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="details"
        options={{
          title: 'Деталі',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="info.circle" color={color} />,
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          title: 'Створити',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="plus.circle" color={color} />,
        }}
      />
    </Tabs>
  );
}
