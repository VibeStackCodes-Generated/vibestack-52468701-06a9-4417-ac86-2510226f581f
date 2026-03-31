import { useState } from 'react';
import { Plus, Calendar, Flag, FolderOpen, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarPicker } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { format } from 'date-fns';
import type { Project } from '@/lib/store';
import { cn } from '@/lib/utils';

const priorityLabels: Record<number, string> = {
  1: 'Priority 1',
  2: 'Priority 2',
  3: 'Priority 3',
  4: 'Priority 4',
};

const priorityDotColors: Record<number, string> = {
  1: 'bg-[hsl(4,77%,55%)]',
  2: 'bg-[hsl(30,85%,55%)]',
  3: 'bg-[hsl(200,65%,50%)]',
  4: 'bg-gray-400',
};

interface AddTaskFormProps {
  projects: Project[];
  defaultProjectId: string;
  onAdd: (task: { title: string; description?: string; priority: 1 | 2 | 3 | 4; projectId: string; dueDate?: string }) => void;
}

export function AddTaskForm({ projects, defaultProjectId, onAdd }: AddTaskFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<1 | 2 | 3 | 4>(4);
  const [projectId, setProjectId] = useState(defaultProjectId);
  const [dueDate, setDueDate] = useState<Date | undefined>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      projectId,
      dueDate: dueDate ? format(dueDate, 'yyyy-MM-dd') : undefined,
    });
    setTitle('');
    setDescription('');
    setPriority(4);
    setDueDate(undefined);
    setProjectId(defaultProjectId);
  };

  const handleCancel = () => {
    setIsOpen(false);
    setTitle('');
    setDescription('');
    setPriority(4);
    setDueDate(undefined);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 w-full py-2 px-2 -mx-2 text-sm text-muted-foreground hover:text-primary rounded-lg transition-colors group"
      >
        <span className="w-[18px] h-[18px] rounded-full flex items-center justify-center bg-transparent group-hover:bg-primary group-hover:text-white transition-colors">
          <Plus className="w-3.5 h-3.5" />
        </span>
        Add task
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border rounded-xl p-3 space-y-2">
      <Input
        autoFocus
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Task name"
        className="border-0 p-0 h-auto text-sm font-medium shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/60"
      />
      <Input
        value={description}
        onChange={e => setDescription(e.target.value)}
        placeholder="Description"
        className="border-0 p-0 h-auto text-xs shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/50"
      />

      <div className="flex items-center gap-2 flex-wrap">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5">
              <Calendar className="w-3 h-3" />
              {dueDate ? format(dueDate, 'MMM d') : 'Due date'}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CalendarPicker mode="single" selected={dueDate} onSelect={setDueDate} />
          </PopoverContent>
        </Popover>

        <Select value={String(priority)} onValueChange={v => setPriority(Number(v) as 1 | 2 | 3 | 4)}>
          <SelectTrigger className="h-7 text-xs w-auto gap-1.5">
            <Flag className="w-3 h-3" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4].map(p => (
              <SelectItem key={p} value={String(p)}>
                <span className="flex items-center gap-2">
                  <span className={cn('w-2 h-2 rounded-full', priorityDotColors[p])} />
                  {priorityLabels[p]}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={projectId} onValueChange={setProjectId}>
          <SelectTrigger className="h-7 text-xs w-auto gap-1.5">
            <FolderOpen className="w-3 h-3" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {projects.map(p => (
              <SelectItem key={p.id} value={p.id}>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                  {p.name}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center justify-end gap-2 pt-1">
        <Button type="button" variant="ghost" size="sm" className="h-7 text-xs" onClick={handleCancel}>
          Cancel
        </Button>
        <Button type="submit" size="sm" className="h-7 text-xs" disabled={!title.trim()}>
          Add task
        </Button>
      </div>
    </form>
  );
}
