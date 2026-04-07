import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Task = {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
  time: string;
  deadline: string | null;
  notificationId: string | null;
};

type TasksState = {
  tasks: Task[];
  hydrated: boolean;
};

const makeTime = () =>
  new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

const normalizeTask = (task: Partial<Task> & Pick<Task, 'id' | 'todo' | 'completed'>): Task => ({
  id: task.id,
  todo: task.todo.trim(),
  completed: Boolean(task.completed),
  userId: task.userId ?? 1,
  time: task.time ?? makeTime(),
  deadline: task.deadline ?? null,
  notificationId: task.notificationId ?? null,
});

const initialState: TasksState = {
  tasks: [],
  hydrated: false,
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    hydrateTasks(state, action: PayloadAction<Array<Partial<Task> & Pick<Task, 'id' | 'todo' | 'completed'>>>) {
      state.tasks = action.payload.map(normalizeTask);
      state.hydrated = true;
    },
    addTask(state, action: PayloadAction<Task>) {
      state.tasks.unshift(normalizeTask(action.payload));
    },
    toggleTask(state, action: PayloadAction<number>) {
      const task = state.tasks.find((item) => item.id === action.payload);
      if (task) {
        task.completed = !task.completed;
        if (task.completed) {
          task.notificationId = null;
        }
      }
    },
    markTaskCompleted(state, action: PayloadAction<number>) {
      const task = state.tasks.find((item) => item.id === action.payload);
      if (task) {
        task.completed = true;
        task.notificationId = null;
      }
    },
    deleteTask(state, action: PayloadAction<number>) {
      state.tasks = state.tasks.filter((item) => item.id !== action.payload);
    },
    setTaskNotificationId(
      state,
      action: PayloadAction<{ taskId: number; notificationId: string | null }>
    ) {
      const task = state.tasks.find((item) => item.id === action.payload.taskId);
      if (task) {
        task.notificationId = action.payload.notificationId;
      }
    },
    setTaskDeadline(state, action: PayloadAction<{ taskId: number; deadline: string | null }>) {
      const task = state.tasks.find((item) => item.id === action.payload.taskId);
      if (task) {
        task.deadline = action.payload.deadline;
        task.notificationId = null;
      }
    },
  },
});

export const {
  hydrateTasks,
  addTask,
  toggleTask,
  markTaskCompleted,
  deleteTask,
  setTaskNotificationId,
  setTaskDeadline,
} = tasksSlice.actions;

export const tasksReducer = tasksSlice.reducer;

export const selectUndoneCount = (tasks: Task[]) => tasks.filter((task) => !task.completed).length;
