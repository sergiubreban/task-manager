'use client';

import { useState, useEffect, useMemo } from 'react';
import { Task, TaskStatus } from '@/types/task';
import { TASK_COLUMNS } from '@/lib/constants';
import TaskColumn from './TaskColumn';
import CreateTaskForm from './CreateTaskForm';
import Loading from './Loading';
import ErrorState from './ErrorState';
import ConfirmDialog from './ConfirmDialog';

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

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
    // Optimistic update: immediately update UI
    const previousTasks = [...tasks];
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );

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

      // Fetch latest data to ensure consistency
      await fetchTasks();
    } catch (err) {
      // Revert optimistic update on error
      setTasks(previousTasks);
      setError(err instanceof Error ? err.message : 'Failed to update task');
    }
  };

  const handleDeleteClick = (taskId: string) => {
    setTaskToDelete(taskId);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!taskToDelete) return;

    try {
      const response = await fetch(`/api/tasks/${taskToDelete}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete task');
      }

      await fetchTasks();
      setDeleteDialogOpen(false);
      setTaskToDelete(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete task');
      setDeleteDialogOpen(false);
      setTaskToDelete(null);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setTaskToDelete(null);
  };

  // Memoize filtered tasks to avoid recalculation on every render
  const filteredTasks = useMemo(() => {
    return tasks.filter(task =>
      task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [tasks, searchQuery]);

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

        <div className="mb-6">
          <div className="max-w-md">
            <label htmlFor="search" className="block text-sm font-medium text-gray-300 mb-2">
              Search tasks by title
            </label>
            <input
              id="search"
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex gap-6 flex-wrap lg:flex-nowrap">
          {TASK_COLUMNS.map(column => (
            <TaskColumn
              key={column.status}
              title={column.title}
              status={column.status}
              colorClass={column.colorClass}
              tasks={filteredTasks}
              onStatusChange={handleStatusChange}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      </div>

      <ConfirmDialog
        isOpen={deleteDialogOpen}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </div>
  );
}
