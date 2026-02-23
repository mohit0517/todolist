import { useEffect, useState, useMemo } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Plus } from 'lucide-react';
import { isToday, isThisWeek, isPast } from 'date-fns';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useTaskStore } from '../store/useTaskStore';
import { Task, Category, ViewType } from '../types';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { CategoryForm } from './CategoryForm';
import { Analytics } from './Analytics';
import { EmptyState } from './EmptyState';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { useToast } from './ui/Toast';

export function Dashboard() {
  const { user } = useAuth();
  const {
    tasks,
    categories,
    filters,
    setTasks,
    setCategories,
    setFilters,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    addCategory,
  } = useTaskStore();

  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const { addToast } = useToast();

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

    return () => {
      tasksChannel.unsubscribe();
      categoriesChannel.unsubscribe();
    };
  }, [user, setTasks, setCategories]);

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (filters.search) {
      result = result.filter((task) =>
        task.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (selectedCategory) {
      result = result.filter((task) => task.category_id === selectedCategory);
    }

    switch (filters.view) {
      case 'today':
        result = result.filter(
          (task) => !task.completed && task.due_date && isToday(new Date(task.due_date))
        );
        break;
      case 'week':
        result = result.filter(
          (task) => !task.completed && task.due_date && isThisWeek(new Date(task.due_date))
        );
        break;
      case 'important':
        result = result.filter((task) => !task.completed && task.priority === 'high');
        break;
      case 'completed':
        result = result.filter((task) => task.completed);
        break;
    }

    return result;
  }, [tasks, filters, selectedCategory]);

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(filteredTasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const updates = items.map((task, index) => ({
      id: task.id,
      order_index: index,
    }));

    for (const update of updates) {
      await updateTask(update.id, { order_index: update.order_index });
    }
  };

  const handleAddTask = async (data: Partial<Task>) => {
    await addTask(data as any);
    addToast('Task created successfully!', 'success');
  };

  const handleUpdateTask = async (data: Partial<Task>) => {
    if (editingTask) {
      await updateTask(editingTask.id, data);
      addToast('Task updated successfully!', 'success');
      setEditingTask(null);
    }
  };

  const handleDeleteTask = async (id: string) => {
    await deleteTask(id);
    addToast('Task deleted successfully!', 'success');
  };

  const handleAddCategory = async (data: { name: string; color: string; icon: string }) => {
    await addCategory(data);
    addToast('Category created successfully!', 'success');
  };

  const viewTitles: Record<ViewType, string> = {
    all: 'All Tasks',
    today: 'Today',
    week: 'This Week',
    important: 'Important',
    completed: 'Completed',
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar
        currentView={filters.view}
        onViewChange={(view) => {
          setFilters({ view });
          setShowAnalytics(false);
        }}
        onNewCategory={() => setShowCategoryModal(true)}
        categories={categories}
        onCategorySelect={setSelectedCategory}
        selectedCategory={selectedCategory}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onSearchChange={(search) => setFilters({ search })} />

        <main className="flex-1 overflow-auto p-6">
          {showAnalytics ? (
            <Analytics tasks={tasks} />
          ) : (
            <>
              <div className="max-w-4xl mx-auto mb-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {viewTitles[filters.view]}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                      {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={showAnalytics ? 'primary' : 'secondary'}
                      onClick={() => setShowAnalytics(!showAnalytics)}
                    >
                      Analytics
                    </Button>
                    <Button variant="primary" onClick={() => setShowTaskModal(true)}>
                      <Plus className="w-5 h-5 mr-2" />
                      New Task
                    </Button>
                  </div>
                </div>

                <DragDropContext onDragEnd={handleDragEnd}>
                  <Droppable droppableId="tasks">
                    {(provided) => (
                      <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className="space-y-3"
                      >
                        {filteredTasks.map((task, index) => (
                          <Draggable key={task.id} draggableId={task.id} index={index}>
                            {(provided) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <TaskCard
                                  task={task}
                                  onToggle={toggleTaskComplete}
                                  onEdit={(task) => {
                                    setEditingTask(task);
                                    setShowTaskModal(true);
                                  }}
                                  onDelete={handleDeleteTask}
                                />
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </DragDropContext>

                {filteredTasks.length === 0 && (
                  <EmptyState
                    title="No tasks found"
                    description={
                      filters.view === 'all'
                        ? "You don't have any tasks yet. Create your first task to get started!"
                        : `No tasks match the current filter. Try a different view or create a new task.`
                    }
                    actionLabel="Create Task"
                    onAction={() => setShowTaskModal(true)}
                  />
                )}
              </div>
            </>
          )}
        </main>
      </div>

      <Modal
        isOpen={showTaskModal}
        onClose={() => {
          setShowTaskModal(false);
          setEditingTask(null);
        }}
        title={editingTask ? 'Edit Task' : 'New Task'}
      >
        <TaskForm
          task={editingTask}
          categories={categories}
          onSubmit={editingTask ? handleUpdateTask : handleAddTask}
          onCancel={() => {
            setShowTaskModal(false);
            setEditingTask(null);
          }}
        />
      </Modal>

      <Modal
        isOpen={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        title="New Category"
      >
        <CategoryForm
          onSubmit={handleAddCategory}
          onCancel={() => setShowCategoryModal(false)}
        />
      </Modal>
    </div>
  );
}
