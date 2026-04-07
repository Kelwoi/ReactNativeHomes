import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { ReactNode, useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

import { store } from '@/store/store';
import {
  addTask as addTaskAction,
  deleteTask as deleteTaskAction,
  hydrateTasks,
  markTaskCompleted,
  setTaskNotificationId,
  toggleTask as toggleTaskAction,
} from '@/store/tasksSlice';
import type { Task } from '@/store/tasksSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  cancelTaskNotification,
  configureNotificationHandling,
  registerTaskNotificationCategory,
  scheduleTaskNotification,
} from '@/lib/notifications';

const TASKS_STORAGE_KEY = '@tasks';

export type TodoItem = Task;

type TasksApi = {
  tasks: Task[];
  addTask: (todo: string, deadline?: string | null) => void;
  toggleTask: (id: number) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  loading: boolean;
};

const buildTask = (todo: string, deadline?: string | null): Task => ({
  id: Date.now(),
  todo: todo.trim(),
  completed: false,
  userId: 1,
  time: new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }),
  deadline: deadline ?? null,
  notificationId: null,
});

function TasksBootstrapper({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const hydrated = useAppSelector((state) => state.tasks.hydrated);
  const [loadedFromStorage, setLoadedFromStorage] = useState(false);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
        if (storedTasks) {
          dispatch(hydrateTasks(JSON.parse(storedTasks)));
        } else {
          dispatch(hydrateTasks([]));
        }
      } catch (error) {
        console.error('Error loading tasks:', error);
        dispatch(hydrateTasks([]));
      } finally {
        setLoadedFromStorage(true);
      }
    };

    void loadTasks();
  }, [dispatch]);

  useEffect(() => {
    if (!loadedFromStorage || !hydrated) {
      return;
    }

    const saveTasks = async () => {
      try {
        await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
      } catch (error) {
        console.error('Error saving tasks:', error);
      }
    };

    void saveTasks();
  }, [tasks, hydrated, loadedFromStorage]);

  useEffect(() => {
    configureNotificationHandling();

    if (Platform.OS === 'web') {
      return;
    }

    void registerTaskNotificationCategory();

    const subscription = Notifications.addNotificationResponseReceivedListener((response) => {
      const action = response.actionIdentifier;
      const taskId = Number(response.notification.request.content.data?.taskId);

      if (!Number.isFinite(taskId)) {
        return;
      }

      const handleAction = async () => {
        const currentTask = store.getState().tasks.tasks.find((task) => task.id === taskId);

        if (action === 'complete') {
          await cancelTaskNotification(currentTask?.notificationId);
          store.dispatch(markTaskCompleted(taskId));
          return;
        }

        if (action === 'delete') {
          await cancelTaskNotification(currentTask?.notificationId);
          store.dispatch(deleteTaskAction(taskId));
        }
      };

      void handleAction();
    });

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (!hydrated || Platform.OS === 'web') {
      return;
    }

    let cancelled = false;

    const syncNotifications = async () => {
      for (const task of tasks) {
        const hasDeadline = Boolean(task.deadline);

        if (task.completed || !hasDeadline) {
          if (task.notificationId) {
            await cancelTaskNotification(task.notificationId);
            if (!cancelled) {
              dispatch(
                setTaskNotificationId({
                  taskId: task.id,
                  notificationId: null,
                })
              );
            }
          }
          continue;
        }

        if (!task.notificationId) {
          const notificationId = await scheduleTaskNotification(task);
          if (notificationId && !cancelled) {
            dispatch(
              setTaskNotificationId({
                taskId: task.id,
                notificationId,
              })
            );
          }
        }
      }
    };

    void syncNotifications();

    return () => {
      cancelled = true;
    };
  }, [tasks, hydrated, dispatch]);

  return <>{children}</>;
}

export const TasksProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <Provider store={store}>
      <TasksBootstrapper>{children}</TasksBootstrapper>
    </Provider>
  );
};

export const useTasks = (): TasksApi => {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const loading = useAppSelector((state) => !state.tasks.hydrated);

  const addTask = (todo: string, deadline?: string | null) => {
    dispatch(addTaskAction(buildTask(todo, deadline)));
  };

  const toggleTask = async (id: number) => {
    const task = store.getState().tasks.tasks.find((item) => item.id === id);
    if (task?.notificationId) {
      await cancelTaskNotification(task.notificationId);
    }

    dispatch(toggleTaskAction(id));
  };

  const deleteTask = async (id: number) => {
    const task = store.getState().tasks.tasks.find((item) => item.id === id);
    if (task?.notificationId) {
      await cancelTaskNotification(task.notificationId);
    }

    dispatch(deleteTaskAction(id));
  };

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    loading,
  };
};
