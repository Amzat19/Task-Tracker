import { useState, useEffect, useCallback } from "react";
import { Task, FilterType } from "../types/task";
import { storage } from "../utils/storage";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const savedTasks = await storage.getTasks();
    setTasks(savedTasks);
    setIsLoading(false);
  };

  const saveTasksToStorage = useCallback(async (newTasks: Task[]) => {
    await storage.saveTasks(newTasks);
  }, []);

  const addTask = useCallback(
    async (title: string) => {
      const trimmedTitle = title.trim();
      if (!trimmedTitle) return false;

      const newTask: Task = {
        id: Date.now().toString(),
        title: trimmedTitle,
        completed: false,
        createdAt: Date.now(),
      };

      const updatedTasks = [newTask, ...tasks];
      setTasks(updatedTasks);
      await saveTasksToStorage(updatedTasks);
      return true;
    },
    [tasks, saveTasksToStorage],
  );

  const toggleTask = useCallback(
    async (id: string) => {
      const updatedTasks = tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      );
      setTasks(updatedTasks);
      await saveTasksToStorage(updatedTasks);
    },
    [tasks, saveTasksToStorage],
  );

  const deleteTask = useCallback(
    async (id: string) => {
      const updatedTasks = tasks.filter((task) => task.id !== id);
      setTasks(updatedTasks);
      await saveTasksToStorage(updatedTasks);
    },
    [tasks, saveTasksToStorage],
  );

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    deleteTask,
    stats,
    isLoading,
  };
};
