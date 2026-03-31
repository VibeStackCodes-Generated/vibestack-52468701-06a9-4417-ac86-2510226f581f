import { useState, useEffect, useCallback } from 'react';

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 1 | 2 | 3 | 4;
  projectId: string;
  dueDate?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  color: string;
}

const DEFAULT_PROJECTS: Project[] = [
  { id: 'inbox', name: 'Inbox', color: '#5297ff' },
  { id: 'personal', name: 'Personal', color: '#25b84c' },
  { id: 'work', name: 'Work', color: '#ff9a14' },
  { id: 'shopping', name: 'Shopping', color: '#a970ff' },
];

const SAMPLE_TASKS: Task[] = [
  { id: '1', title: 'Review quarterly report', description: 'Check the numbers for Q4 and prepare summary', completed: false, priority: 1, projectId: 'work', dueDate: new Date().toISOString().split('T')[0], createdAt: new Date().toISOString() },
  { id: '2', title: 'Buy groceries', description: 'Milk, eggs, bread, avocados, chicken', completed: false, priority: 2, projectId: 'shopping', dueDate: new Date().toISOString().split('T')[0], createdAt: new Date().toISOString() },
  { id: '3', title: 'Schedule dentist appointment', completed: false, priority: 3, projectId: 'personal', dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], createdAt: new Date().toISOString() },
  { id: '4', title: 'Prepare presentation slides', description: 'For the Monday team standup', completed: false, priority: 1, projectId: 'work', dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], createdAt: new Date().toISOString() },
  { id: '5', title: 'Call mom', completed: false, priority: 4, projectId: 'personal', createdAt: new Date().toISOString() },
  { id: '6', title: 'Update project dependencies', completed: true, priority: 3, projectId: 'work', createdAt: new Date().toISOString() },
  { id: '7', title: 'Read 30 pages of current book', completed: false, priority: 4, projectId: 'personal', dueDate: new Date().toISOString().split('T')[0], createdAt: new Date().toISOString() },
  { id: '8', title: 'Order new running shoes', completed: true, priority: 2, projectId: 'shopping', createdAt: new Date().toISOString() },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => loadFromStorage('taskflow-tasks', SAMPLE_TASKS));

  useEffect(() => {
    saveToStorage('taskflow-tasks', tasks);
  }, [tasks]);

  const addTask = useCallback((task: Omit<Task, 'id' | 'createdAt' | 'completed'>) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  }, []);

  return { tasks, addTask, toggleTask, deleteTask, updateTask };
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(() => loadFromStorage('taskflow-projects', DEFAULT_PROJECTS));

  useEffect(() => {
    saveToStorage('taskflow-projects', projects);
  }, [projects]);

  const addProject = useCallback((project: Omit<Project, 'id'>) => {
    const newProject: Project = { ...project, id: crypto.randomUUID() };
    setProjects(prev => [...prev, newProject]);
    return newProject;
  }, []);

  const deleteProject = useCallback((id: string) => {
    if (id === 'inbox') return;
    setProjects(prev => prev.filter(p => p.id !== id));
  }, []);

  return { projects, addProject, deleteProject };
}
