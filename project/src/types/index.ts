export interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  due_date: string | null;
  category_id: string | null;
  order_index: number;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
  subtasks?: Subtask[];
  category?: Category;
}

export interface Subtask {
  id: string;
  task_id: string;
  user_id: string;
  title: string;
  completed: boolean;
  order_index: number;
  created_at: string;
}

export interface Category {
  id: string;
  user_id: string;
  name: string;
  color: string;
  icon: string;
  created_at: string;
}

export interface UserPreferences {
  user_id: string;
  theme: 'light' | 'dark';
  default_view: string;
  notifications_enabled: boolean;
  updated_at: string;
}

export type ViewType = 'all' | 'today' | 'week' | 'completed' | 'important';

export interface TaskFilters {
  search: string;
  view: ViewType;
  category: string | null;
  priority: string | null;
}
