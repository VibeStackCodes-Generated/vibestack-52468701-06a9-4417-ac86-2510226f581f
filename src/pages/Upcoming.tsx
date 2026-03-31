import { useTasks, useProjects } from '@/lib/store';
import { AppLayout } from '@/components/AppLayout';
import { TaskItem } from '@/components/TaskItem';
import { AddTaskForm } from '@/components/AddTaskForm';
import { format, addDays, parseISO, isAfter, isBefore, isEqual } from 'date-fns';

export default function UpcomingPage() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const { projects, addProject } = useProjects();

  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(today, i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayTasks = tasks.filter(t => !t.completed && t.dueDate === dateStr);
    return { date, dateStr, tasks: dayTasks };
  });

  const overdueTasks = tasks.filter(t => {
    if (t.completed || !t.dueDate) return false;
    const dueDate = parseISO(t.dueDate);
    return isBefore(dueDate, today) && format(dueDate, 'yyyy-MM-dd') !== format(today, 'yyyy-MM-dd');
  });

  return (
    <AppLayout tasks={tasks} projects={projects} onAddProject={addProject}>
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Upcoming</h1>
          <p className="text-sm text-muted-foreground mt-1">Next 7 days</p>
        </div>

        {overdueTasks.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-destructive mb-2">Overdue</h2>
            <div className="space-y-0 divide-y divide-border/50">
              {overdueTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  project={projects.find(p => p.id === task.projectId)}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  showProject
                />
              ))}
            </div>
          </div>
        )}

        {days.map(day => (
          <div key={day.dateStr} className="mb-6">
            <h2 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <span>{format(day.date, 'EEEE')}</span>
              <span className="text-muted-foreground font-normal">{format(day.date, 'MMM d')}</span>
            </h2>
            <div className="space-y-0 divide-y divide-border/50">
              {day.tasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  project={projects.find(p => p.id === task.projectId)}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  showProject
                />
              ))}
            </div>
            {day.tasks.length === 0 && (
              <p className="text-xs text-muted-foreground/50 py-2 px-2">No tasks</p>
            )}
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
