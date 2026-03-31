import { TaskItem } from '@/components/TaskItem';
import { AddTaskForm } from '@/components/AddTaskForm';
import type { Task, Project } from '@/lib/store';

interface TaskListProps {
  title: string;
  subtitle?: string;
  tasks: Task[];
  projects: Project[];
  defaultProjectId: string;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onAdd: (task: { title: string; description?: string; priority: 1 | 2 | 3 | 4; projectId: string; dueDate?: string }) => void;
  showProject?: boolean;
  showCompleted?: boolean;
}

export function TaskList({ title, subtitle, tasks, projects, defaultProjectId, onToggle, onDelete, onAdd, showProject = false, showCompleted = false }: TaskListProps) {
  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
      </div>

      <div className="space-y-0 divide-y divide-border/50">
        {activeTasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            project={projects.find(p => p.id === task.projectId)}
            onToggle={onToggle}
            onDelete={onDelete}
            showProject={showProject}
          />
        ))}
      </div>

      <div className="mt-2">
        <AddTaskForm projects={projects} defaultProjectId={defaultProjectId} onAdd={onAdd} />
      </div>

      {showCompleted && completedTasks.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-medium text-muted-foreground mb-2">Completed ({completedTasks.length})</h2>
          <div className="space-y-0 divide-y divide-border/50 opacity-60">
            {completedTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                project={projects.find(p => p.id === task.projectId)}
                onToggle={onToggle}
                onDelete={onDelete}
                showProject={showProject}
              />
            ))}
          </div>
        </div>
      )}

      {activeTasks.length === 0 && completedTasks.length === 0 && (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">✨</span>
          </div>
          <p className="text-muted-foreground text-sm">No tasks yet. Add one above!</p>
        </div>
      )}
    </div>
  );
}
