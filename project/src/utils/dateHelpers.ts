import {
  format,
  isToday,
  isTomorrow,
  isYesterday,
  isPast,
  isFuture,
  isThisWeek,
  parseISO,
} from 'date-fns';

export function formatDueDate(dateString: string | null): string {
  if (!dateString) return '';

  const date = parseISO(dateString);

  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  if (isYesterday(date)) return 'Yesterday';

  return format(date, 'MMM d, yyyy');
}

export function isTaskOverdue(dueDate: string | null, completed: boolean): boolean {
  if (!dueDate || completed) return false;
  return isPast(parseISO(dueDate));
}

export function isTaskDueToday(dueDate: string | null): boolean {
  if (!dueDate) return false;
  return isToday(parseISO(dueDate));
}

export function isTaskDueThisWeek(dueDate: string | null): boolean {
  if (!dueDate) return false;
  return isThisWeek(parseISO(dueDate));
}

export function getDueDateStatus(
  dueDate: string | null,
  completed: boolean
): 'overdue' | 'today' | 'upcoming' | 'none' {
  if (!dueDate) return 'none';
  if (completed) return 'none';

  const date = parseISO(dueDate);

  if (isPast(date) && !isToday(date)) return 'overdue';
  if (isToday(date)) return 'today';
  if (isFuture(date)) return 'upcoming';

  return 'none';
}
