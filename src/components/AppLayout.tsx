import { useState } from 'react';
import { Menu } from 'lucide-react';
import { AppSidebar } from '@/components/AppSidebar';
import type { Task, Project } from '@/lib/store';

interface AppLayoutProps {
  children: React.ReactNode;
  tasks: Task[];
  projects: Project[];
  onAddProject: (project: { name: string; color: string }) => void;
}

export function AppLayout({ children, tasks, projects, onAddProject }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <AppSidebar
        projects={projects}
        tasks={tasks}
        onAddProject={onAddProject}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="flex-1 min-w-0">
        <div className="md:hidden flex items-center gap-3 p-4 border-b">
          <button onClick={() => setSidebarOpen(true)} className="p-1">
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-semibold">Taskflow</span>
        </div>
        <div className="p-6 md:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
