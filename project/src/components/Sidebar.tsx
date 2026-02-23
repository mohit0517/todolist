import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  CheckCircle,
  Calendar,
  Star,
  FolderOpen,
  Plus,
  BarChart3,
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  onNewCategory: () => void;
  categories: Array<{ id: string; name: string; color: string }>;
  onCategorySelect: (categoryId: string | null) => void;
  selectedCategory: string | null;
}

export function Sidebar({
  currentView,
  onViewChange,
  onNewCategory,
  categories,
  onCategorySelect,
  selectedCategory,
}: SidebarProps) {
  const views = [
    { id: 'all' as ViewType, label: 'All Tasks', icon: LayoutDashboard },
    { id: 'today' as ViewType, label: 'Today', icon: Calendar },
    { id: 'week' as ViewType, label: 'This Week', icon: Calendar },
    { id: 'important' as ViewType, label: 'Important', icon: Star },
    { id: 'completed' as ViewType, label: 'Completed', icon: CheckCircle },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col h-full">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
            <span className="text-xl font-bold text-white">✓</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">TaskFlow</h1>
        </div>

        <nav className="space-y-1">
          {views.map((view) => {
            const Icon = view.icon;
            const isActive = currentView === view.id;

            return (
              <motion.button
                key={view.id}
                whileHover={{ x: 4 }}
                onClick={() => {
                  onViewChange(view.id);
                  onCategorySelect(null);
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left
                  transition-all duration-200
                  ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{view.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      <div className="flex-1 px-6 py-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
            Categories
          </h2>
          <button
            onClick={onNewCategory}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <Plus className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="space-y-1">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ x: 4 }}
              onClick={() => {
                onCategorySelect(category.id === selectedCategory ? null : category.id);
                onViewChange('all');
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left
                transition-all duration-200
                ${
                  selectedCategory === category.id
                    ? 'bg-gray-100 dark:bg-gray-700'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }
              `}
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: category.color }}
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {category.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={() => onViewChange('all')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left
            text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50
            transition-all duration-200"
        >
          <BarChart3 className="w-5 h-5" />
          <span className="font-medium">Analytics</span>
        </button>
      </div>
    </aside>
  );
}
