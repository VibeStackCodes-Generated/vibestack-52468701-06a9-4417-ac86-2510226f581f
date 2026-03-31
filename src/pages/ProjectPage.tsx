import { useParams } from 'react-router-dom';
import { TaskList } from '@/components/TaskList';
import { useTasks, useProjects } from '@/lib/store';
import { AppLayout } from '@/components/AppLayout';

export default function ProjectPage() {
  const { projectId } = useParams();
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const { projects, addProject } = useProjects();

  const project = projects.find(p => p.id === projectId);
  const projectTasks = tasks.filter(t => t.projectId === projectId);

  if (!project) {
    return (
      <AppLayout tasks={tasks} projects={projects} onAddProject={addProject}>
        <div className="max-w-2xl mx-auto text-center py-16">
          <p className="text-muted-foreground">Project not found</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout tasks={tasks} projects={projects} onAddProject={addProject}>
      <TaskList
        title={project.name}
        tasks={projectTasks}
        projects={projects}
        defaultProjectId={project.id}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onAdd={addTask}
        showCompleted
      />
    </AppLayout>
  );
}
