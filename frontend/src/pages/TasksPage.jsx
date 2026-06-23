import { useEffect, useState } from "react";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

import {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
} from "../services/taskApi";

function TasksPage() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();

      console.log("API Response:", data);

      if (Array.isArray(data)) {
        setTasks(data);
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.error(error);
      setTasks([]);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (title) => {
    await createTask(title);

    fetchTasks();
  };

  const handleDeleteTask = async (id) => {
    await deleteTask(id);

    fetchTasks();
  };

  const handleToggleTask = async (id) => {
    await updateTask(id);

    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md">
        <h1 className="2xl font-bold text-gray-800 text-center mb-6">Task Manager</h1>

        <TaskForm onAddTask={handleAddTask} />

        <TaskList
          class=""
          tasks={tasks}
          onDelete={handleDeleteTask}
          onToggle={handleToggleTask}
        />
      </div>
    </div>
  );
}

export default TasksPage;
