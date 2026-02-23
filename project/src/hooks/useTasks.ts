import { useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useTaskStore } from '../store/useTaskStore';

export function useTasks() {
  const { user } = useAuth();
  const { setTasks, setCategories } = useTaskStore();

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const [tasksResult, categoriesResult, subtasksResult] = await Promise.all([
        supabase.from('tasks').select('*').eq('user_id', user.id).order('order_index'),
        supabase.from('categories').select('*').eq('user_id', user.id),
        supabase.from('subtasks').select('*').eq('user_id', user.id),
      ]);

      if (tasksResult.data && categoriesResult.data) {
        const tasksWithRelations = tasksResult.data.map((task) => ({
          ...task,
          subtasks: subtasksResult.data?.filter((st) => st.task_id === task.id) || [],
          category: categoriesResult.data.find((c) => c.id === task.category_id),
        }));
        setTasks(tasksWithRelations);
        setCategories(categoriesResult.data);
      }
    };

    fetchData();

    const tasksChannel = supabase
      .channel('tasks_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks', filter: `user_id=eq.${user.id}` },
        () => fetchData()
      )
      .subscribe();

    const categoriesChannel = supabase
      .channel('categories_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'categories', filter: `user_id=eq.${user.id}` },
        () => fetchData()
      )
      .subscribe();

    const subtasksChannel = supabase
      .channel('subtasks_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'subtasks', filter: `user_id=eq.${user.id}` },
        () => fetchData()
      )
      .subscribe();

    return () => {
      tasksChannel.unsubscribe();
      categoriesChannel.unsubscribe();
      subtasksChannel.unsubscribe();
    };
  }, [user, setTasks, setCategories]);
}
