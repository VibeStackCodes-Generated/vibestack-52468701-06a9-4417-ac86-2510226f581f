import { TaskList } from '@/components/TaskList';
import { useTasks, useProjects } from '@/lib/store';
import { AppLayout } from '@/components/AppLayout';

export default function InboxPage() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const { projects, addProject } = useProjects();

  const inboxTasks = tasks.filter(t => t.projectId === 'inbox');

  return (
    <AppLayout tasks={tasks} projects={projects} onAddProject={addProject}>
      <TaskList
        title="Inbox"
        subtitle="All your unsorted tasks"
        tasks={inboxTasks}
        projects={projects}
        defaultProjectId="inbox"
        onToggle={toggleTask}
        onDelete={deleteTask}
        onAdd={addTask}
        showCompleted
      />
    </AppLayout>
  );
}
