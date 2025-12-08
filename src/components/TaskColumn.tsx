import { Task, TaskStatus } from '@/types/task';
import TaskCard from './TaskCard';

interface TaskColumnProps {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  colorClass: string;
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onDelete: (taskId: string) => void;
}

export default function TaskColumn({ title, status, tasks, colorClass, onStatusChange, onDelete }: TaskColumnProps) {
  const filteredTasks = tasks.filter(task => task.status === status);

  return (
    <div className="flex-1">
      <div className={`rounded-lg border-2 ${colorClass} p-4 h-full`}>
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
