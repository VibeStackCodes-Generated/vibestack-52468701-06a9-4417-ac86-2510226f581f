import { TaskList } from '@/components/TaskList';
import { useTasks, useProjects } from '@/lib/store';
import { AppLayout } from '@/components/AppLayout';
import { format } from 'date-fns';

export default function TodayPage() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const { projects, addProject } = useProjects();

  const today = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter(t => t.dueDate === today);

  return (
    <AppLayout tasks={tasks} projects={projects} onAddProject={addProject}>
      <TaskList
        title="Today"
        subtitle={format(new Date(), 'EEEE, MMMM d')}
        tasks={todayTasks}
        projects={projects}
        defaultProjectId="inbox"
        onToggle={toggleTask}
        onDelete={deleteTask}
        onAdd={(task) => addTask({ ...task, dueDate: today })}
        showProject
        showCompleted
      />
    </AppLayout>
  );
}
