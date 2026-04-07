import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type { Task } from '@/store/tasksSlice';

export const TASK_CATEGORY_ID = 'task_actions';

export function configureNotificationHandling() {
  if (Platform.OS === 'web') {
    return;
  }

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function registerTaskNotificationCategory() {
  if (Platform.OS === 'web') {
    return;
  }

  await Notifications.requestPermissionsAsync();
  await Notifications.setNotificationCategoryAsync(TASK_CATEGORY_ID, [
    {
      identifier: 'complete',
      buttonTitle: 'Complete',
    },
    {
      identifier: 'delete',
      buttonTitle: 'Delete',
      options: { isDestructive: true },
    },
  ]);
}

export async function scheduleTaskNotification(task: Task) {
  if (Platform.OS === 'web' || !task.deadline) {
    return null;
  }

  const deadlineDate = new Date(task.deadline);
  if (Number.isNaN(deadlineDate.getTime()) || deadlineDate.getTime() <= Date.now()) {
    return null;
  }

  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'Дедлайн завдання',
      body: task.todo,
      data: {
        taskId: task.id,
      },
      categoryIdentifier: TASK_CATEGORY_ID,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: deadlineDate,
    },
  });
}

export async function cancelTaskNotification(notificationId?: string | null) {
  if (!notificationId || Platform.OS === 'web') {
    return;
  }

  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch {
    // Ignore missing or already-fired notifications.
  }
}
