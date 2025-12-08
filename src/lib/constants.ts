import { TaskStatus, TaskPriority } from '@/types/task';

// Priority color mappings
export const PRIORITY_COLORS = {
  low: 'bg-blue-900 text-blue-300',
  medium: 'bg-yellow-900 text-yellow-300',
  high: 'bg-red-900 text-red-300',
} as const;

// Status options for dropdowns
export const STATUS_OPTIONS: Array<{ value: TaskStatus; label: string }> = [
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
];

// Priority options for dropdowns
export const PRIORITY_OPTIONS: Array<{ value: TaskPriority; label: string }> = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

// Column configuration for task board
export const TASK_COLUMNS: Array<{ title: string; status: TaskStatus; colorClass: string }> = [
  { title: 'To Do', status: 'todo', colorClass: 'bg-gray-800 border-gray-700' },
  { title: 'In Progress', status: 'in_progress', colorClass: 'bg-blue-950 border-blue-800' },
  { title: 'Done', status: 'done', colorClass: 'bg-green-950 border-green-800' },
];
