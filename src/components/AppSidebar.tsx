import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Inbox, CalendarDays, CalendarClock, Hash, Plus, CheckCircle2, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import type { Project, Task } from '@/lib/store';
import { cn } from '@/lib/utils';

const PROJECT_COLORS = ['#5297ff', '#25b84c', '#ff9a14', '#a970ff', '#e44332', '#ff78b4', '#00bcd4', '#8d6e63'];

interface AppSidebarProps {
  projects: Project[];
  tasks: Task[];
  onAddProject: (project: { name: string; color: string }) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function AppSidebar({ projects, tasks, onAddProject, isOpen, onClose }: AppSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectColor, setNewProjectColor] = useState(PROJECT_COLORS[0]);
  const [dialogOpen, setDialogOpen] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const inboxCount = tasks.filter(t => !t.completed && t.projectId === 'inbox').length;
  const todayCount = tasks.filter(t => !t.completed && t.dueDate === today).length;

  const navItems = [
    { icon: Inbox, label: 'Inbox', path: '/', count: inboxCount },
    { icon: CalendarDays, label: 'Today', path: '/today', count: todayCount },
    { icon: CalendarClock, label: 'Upcoming', path: '/upcoming', count: 0 },
  ];

  const handleNav = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleAddProject = () => {
    if (!newProjectName.trim()) return;
    onAddProject({ name: newProjectName.trim(), color: newProjectColor });
    setNewProjectName('');
    setNewProjectColor(PROJECT_COLORS[0]);
    setDialogOpen(false);
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/20 z-30 md:hidden" onClick={onClose} />
      )}
      <aside className={cn(
        'fixed md:sticky top-0 left-0 z-40 h-screen w-[280px] bg-sidebar-background border-r border-sidebar-border flex flex-col transition-transform duration-200 ease-in-out',
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      )}>
        <div className="p-4 pb-2">
          <div className="flex items-center gap-2 px-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-base">Taskflow</span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3">
          <div className="space-y-0.5">
            {navItems.map(item => (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={cn(
                  'flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition-colors',
                  location.pathname === item.path
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/60'
                )}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.count > 0 && (
                  <span className="text-xs text-muted-foreground">{item.count}</span>
                )}
              </button>
            ))}
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between px-3 mb-1">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Projects</span>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <button className="p-0.5 rounded hover:bg-sidebar-accent transition-colors">
                    <Plus className="w-3.5 h-3.5 text-muted-foreground" />
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[360px]">
                  <DialogHeader>
                    <DialogTitle>Add Project</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-2">
                    <Input
                      autoFocus
                      placeholder="Project name"
                      value={newProjectName}
                      onChange={e => setNewProjectName(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleAddProject()}
                    />
                    <div className="flex gap-2 flex-wrap">
                      {PROJECT_COLORS.map(color => (
                        <button
                          key={color}
                          onClick={() => setNewProjectColor(color)}
                          className={cn(
                            'w-7 h-7 rounded-full transition-all',
                            newProjectColor === color && 'ring-2 ring-offset-2 ring-primary'
                          )}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <Button onClick={handleAddProject} className="w-full" disabled={!newProjectName.trim()}>
                      Add Project
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-0.5">
              {projects.filter(p => p.id !== 'inbox').map(project => {
                const projectPath = `/project/${project.id}`;
                const count = tasks.filter(t => !t.completed && t.projectId === project.id).length;
                return (
                  <button
                    key={project.id}
                    onClick={() => handleNav(projectPath)}
                    className={cn(
                      'flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition-colors',
                      location.pathname === projectPath
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent/60'
                    )}
                  >
                    <Hash className="w-4 h-4 flex-shrink-0" style={{ color: project.color }} />
                    <span className="flex-1 text-left truncate">{project.name}</span>
                    {count > 0 && (
                      <span className="text-xs text-muted-foreground">{count}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-semibold text-primary">JD</span>
            </div>
            <div>
              <p className="text-sm font-medium">Jane Doe</p>
              <p className="text-xs text-muted-foreground">jane@taskflow.app</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
