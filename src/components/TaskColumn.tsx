import { Task, TaskStatus } from '@/types/task';
import TaskCard from './TaskCard';

interface TaskColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onDelete: (taskId: string) => void;
}

export default function TaskColumn({ title, status, tasks, onStatusChange, onDelete }: TaskColumnProps) {
  const filteredTasks = tasks.filter(task => task.status === status);

  const columnColors = {
    todo: 'bg-gray-800 border-gray-700',
    'in-progress': 'bg-blue-950 border-blue-800',
    done: 'bg-green-950 border-green-800',
  };

  return (
    <div className="flex-1 min-w-[300px]">
      <div className={`rounded-lg border-2 ${columnColors[status]} p-4 h-full`}>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-100 mb-1">{title}</h2>
          <span className="text-sm text-gray-400">
            {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
          </span>
        </div>

        <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-250px)]">
          {filteredTasks.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-8">No tasks yet</p>
          ) : (
            filteredTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onStatusChange={onStatusChange}
                onDelete={onDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
