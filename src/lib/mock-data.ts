import { Task } from '@/types/task';

export let mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design landing page',
    description: 'Create wireframes and mockups for the new landing page with modern design',
    status: 'todo',
    priority: 'high',
    createdAt: new Date('2025-12-01T10:00:00Z'),
  },
  {
    id: '2',
    title: 'Implement authentication',
    description: 'Set up user authentication with JWT tokens and secure password hashing',
    status: 'in-progress',
    priority: 'high',
    createdAt: new Date('2025-12-02T11:30:00Z'),
  },
  {
    id: '3',
    title: 'Write API documentation',
    description: 'Document all API endpoints with examples and response schemas',
    status: 'in-progress',
    priority: 'medium',
    createdAt: new Date('2025-12-03T14:15:00Z'),
  },
  {
    id: '4',
    title: 'Fix responsive layout',
    description: 'Resolve layout issues on mobile devices for the dashboard component',
    status: 'done',
    priority: 'medium',
    createdAt: new Date('2025-12-04T09:00:00Z'),
  },
  {
    id: '5',
    title: 'Update dependencies',
    description: 'Review and update all npm packages to their latest stable versions',
    status: 'todo',
    priority: 'low',
    createdAt: new Date('2025-12-05T16:45:00Z'),
  },
  {
    id: '6',
    title: 'Code review cleanup',
    description: 'Address feedback from the latest code review and refactor identified sections',
    status: 'done',
    priority: 'low',
    createdAt: new Date('2025-12-06T13:20:00Z'),
  },
];

let nextId = 7;

export function getTasks(): Task[] {
  return mockTasks;
}

export function getTaskById(id: string): Task | undefined {
  return mockTasks.find(task => task.id === id);
}

export function createTask(taskData: Omit<Task, 'id' | 'createdAt'>): Task {
  const newTask: Task = {
    ...taskData,
    id: String(nextId++),
    createdAt: new Date(),
  };
  mockTasks.push(newTask);
  return newTask;
}

export function updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Task | null {
  const taskIndex = mockTasks.findIndex(task => task.id === id);
  if (taskIndex === -1) {
    return null;
  }

  mockTasks[taskIndex] = {
    ...mockTasks[taskIndex],
    ...updates,
  };

  return mockTasks[taskIndex];
}

export function deleteTask(id: string): boolean {
  const initialLength = mockTasks.length;
  mockTasks = mockTasks.filter(task => task.id !== id);
  return mockTasks.length < initialLength;
}
