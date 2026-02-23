import { create } from 'zustand';
import { Task, Category, Subtask, TaskFilters } from '../types';
import { supabase } from '../lib/supabase';

interface TaskStore {
  tasks: Task[];
  categories: Category[];
  filters: TaskFilters;
  loading: boolean;
  setTasks: (tasks: Task[]) => void;
  setCategories: (categories: Category[]) => void;
  setFilters: (filters: Partial<TaskFilters>) => void;
  addTask: (task: Omit<Task, 'id' | 'created_at' | 'updated_at' | 'user_id'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskComplete: (id: string) => Promise<void>;
  addCategory: (category: Omit<Category, 'id' | 'created_at' | 'user_id'>) => Promise<void>;
  addSubtask: (taskId: string, title: string) => Promise<void>;
  toggleSubtask: (subtaskId: string, completed: boolean) => Promise<void>;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  categories: [],
  filters: {
    search: '',
    view: 'all',
    category: null,
    priority: null,
  },
  loading: false,

  setTasks: (tasks) => set({ tasks }),

  setCategories: (categories) => set({ categories }),

  setFilters: (filters) => set((state) => ({
    filters: { ...state.filters, ...filters }
  })),

  addTask: async (taskData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from('tasks')
      .insert([{
        ...taskData,
        user_id: user.id,
        order_index: get().tasks.length,
      }])
      .select()
      .single();

    if (!error && data) {
      set((state) => ({ tasks: [...state.tasks, data] }));
    }
  },

  updateTask: async (id, updates) => {
    const { error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id);

    if (!error) {
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, ...updates } : task
        ),
      }));
    }
  },

  deleteTask: async (id) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (!error) {
      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
      }));
    }
  },

  toggleTaskComplete: async (id) => {
    const task = get().tasks.find((t) => t.id === id);
    if (!task) return;

    const updates = {
      completed: !task.completed,
      completed_at: !task.completed ? new Date().toISOString() : null,
    };

    await get().updateTask(id, updates);
  },

  addCategory: async (categoryData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from('categories')
      .insert([{ ...categoryData, user_id: user.id }])
      .select()
      .single();

    if (!error && data) {
      set((state) => ({ categories: [...state.categories, data] }));
    }
  },

  addSubtask: async (taskId, title) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from('subtasks')
      .insert([{
        task_id: taskId,
        user_id: user.id,
        title,
      }])
      .select()
      .single();

    if (!error && data) {
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === taskId
            ? { ...task, subtasks: [...(task.subtasks || []), data] }
            : task
        ),
      }));
    }
  },

  toggleSubtask: async (subtaskId, completed) => {
    const { error } = await supabase
      .from('subtasks')
      .update({ completed })
      .eq('id', subtaskId);

    if (!error) {
      set((state) => ({
        tasks: state.tasks.map((task) => ({
          ...task,
          subtasks: task.subtasks?.map((st) =>
            st.id === subtaskId ? { ...st, completed } : st
          ),
        })),
      }));
    }
  },
}));
