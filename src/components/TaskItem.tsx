import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Trash2, Flag, Calendar, ChevronRight } from 'lucide-react';
import { format, isToday, isTomorrow, isPast, parseISO } from 'date-fns';
import type { Task, Project } from '@/lib/store';
import { cn } from '@/lib/utils';

const priorityColors: Record<number, string> = {
  1: 'border-[var(--color-priority-1)] text-[var(--color-priority-1)]',
  2: 'border-[var(--color-priority-2)] text-[var(--color-priority-2)]',
  3: 'border-[var(--color-priority-3)] text-[var(--color-priority-3)]',
  4: 'border-gray-300 text-gray-300',
};

const priorityCheckColors: Record<number, string> = {
  1: 'bg-[var(--color-priority-1)]',
  2: 'bg-[var(--color-priority-2)]',
  3: 'bg-[var(--color-priority-3)]',
  4: 'bg-gray-400',
};

function formatDueDate(dateStr: string) {
  const date = parseISO(dateStr);
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  return format(date, 'MMM d');
}

function isDueDateOverdue(dateStr: string) {
  const date = parseISO(dateStr);
  return isPast(date) && !isToday(date);
}

interface TaskItemProps {
  task: Task;
  project?: Project;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  showProject?: boolean;
}

export function TaskItem({ task, project, onToggle, onDelete, showProject = false }: TaskItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <AnimatePresence>
      <motion.div
        layout
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, x: -20, height: 0 }}
        transition={{ duration: 0.2 }}
        className="group flex items-start gap-3 py-3 px-2 -mx-2 rounded-lg hover:bg-muted/50 transition-colors cursor-default"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <button
          onClick={() => onToggle(task.id)}
          className={cn(
            'mt-0.5 flex-shrink-0 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center transition-all duration-200 hover:scale-110',
            task.completed ? priorityCheckColors[task.priority] + ' border-transparent' : priorityColors[task.priority]
          )}
        >
          {task.completed && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
        </button>

        <div className="flex-1 min-w-0">
          <p className={cn(
            'text-sm leading-snug transition-all duration-200',
            task.completed && 'line-through text-muted-foreground'
          )}>
            {task.title}
          </p>
          {task.description && (
            <p className="text-xs text-muted-foreground mt-0.5 truncate">{task.description}</p>
          )}
          <div className="flex items-center gap-2 mt-1">
            {task.dueDate && (
              <span className={cn(
                'flex items-center gap-1 text-xs',
                task.completed ? 'text-muted-foreground' :
                isDueDateOverdue(task.dueDate) ? 'text-destructive' :
                isToday(parseISO(task.dueDate)) ? 'text-primary' : 'text-muted-foreground'
              )}>
                <Calendar className="w-3 h-3" />
                {formatDueDate(task.dueDate)}
              </span>
            )}
            {showProject && project && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: project.color }} />
                {project.name}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => onDelete(task.id)}
          className={cn(
            'flex-shrink-0 p-1 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all',
            isHovered ? 'opacity-100' : 'opacity-0'
          )}
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
