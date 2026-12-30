import { useEffect, useState } from "react";
import { getTasks, saveTasks } from "../utils/taskStorage";

export default function useTasks() {
  const [tasks, setTasks] = useState(() => getTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function addTask(taskData) {
    const newTask = {
      id: crypto.randomUUID(),
      title: taskData.title,
      description: taskData.description || "",
      priority: taskData.priority || "Medium",
      dueDate: taskData.dueDate || "",
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
  }

  function updateTask(id, updatedData) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, ...updatedData } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    );
  }

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  };
}
