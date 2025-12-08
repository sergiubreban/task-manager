import { Task } from '@/types/task';

// Use a symbol key to avoid naming conflicts and ensure type safety
const TASKS_STORAGE = Symbol.for('app.tasks.storage');

// Initialize storage in globalThis to prevent next refresh mechanism (NHR) from resetting the data
interface TaskStorage {
  tasks: Task[];
  nextId: number;
}

function getStorage(): TaskStorage {
  const global = globalThis as typeof globalThis & {
    [TASKS_STORAGE]?: TaskStorage;
  };

  if (!global[TASKS_STORAGE]) {
    global[TASKS_STORAGE] = {
      tasks: [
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
      ],
      nextId: 7,
    };
  }

  return global[TASKS_STORAGE];
}

export function getTasks(): Task[] {
  return getStorage().tasks;
}

export function getTaskById(id: string): Task | undefined {
  return getStorage().tasks.find(task => task.id === id);
}

export function createTask(taskData: Omit<Task, 'id' | 'createdAt'>): Task {
  const storage = getStorage();
  const newTask: Task = {
    ...taskData,
    id: String(storage.nextId++),
    createdAt: new Date(),
  };
  storage.tasks.push(newTask);
  return newTask;
}

export function updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>): Task | null {
  const storage = getStorage();
  const taskIndex = storage.tasks.findIndex(task => task.id === id);
  if (taskIndex === -1) {
    return null;
  }

  storage.tasks[taskIndex] = {
    ...storage.tasks[taskIndex],
    ...updates,
  };

  return storage.tasks[taskIndex];
}

export function deleteTask(id: string): boolean {
  const storage = getStorage();
  const taskIndex = storage.tasks.findIndex(task => task.id === id);
  if (taskIndex === -1) {
    return false;
  }
  storage.tasks.splice(taskIndex, 1);
  return true;
}
