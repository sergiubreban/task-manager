'use client';

import { useState, useEffect } from 'react';
import { Task, TaskStatus } from '@/types/task';
import TaskColumn from './TaskColumn';
import CreateTaskForm from './CreateTaskForm';
import Loading from './Loading';
import ErrorState from './ErrorState';

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await fetch('/api/tasks');

      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }

      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleStatusChange = async (taskId: string, newStatus: TaskStatus) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        throw new Error('Failed to update task');
      }

      await fetchTasks();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update task');
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={fetchTasks} />;
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-100 mb-2">Task Board</h1>
          <p className="text-gray-400">Manage your tasks across different stages</p>
        </div>

        <div className="mb-6">
          <CreateTaskForm onTaskCreated={fetchTasks} />
        </div>

        <div className="flex gap-6 flex-wrap lg:flex-nowrap">
          <TaskColumn
            title="To Do"
            status="todo"
            tasks={tasks}
            onStatusChange={handleStatusChange}
          />
          <TaskColumn
            title="In Progress"
            status="in-progress"
            tasks={tasks}
            onStatusChange={handleStatusChange}
          />
          <TaskColumn
            title="Done"
            status="done"
            tasks={tasks}
            onStatusChange={handleStatusChange}
          />
        </div>
      </div>
    </div>
  );
}
