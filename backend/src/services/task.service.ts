import Task from "../models/Task.js";

export const createTask = async (title: string) => {
  return Task.create({
    title,
  });
};

export const getAllTasks = async () => {
  return Task.findAll();
};

export const getTaskById = async (id: number) => {
  return Task.findByPk(id);
};

export const deleteTask = async (id: number) => {
  const task = await Task.findByPk(id);

  if (!task) {
    return null;
  }

  await task.destroy();
  return task;
};

export const updateTaskStatus = async (id: number) => {
  const task = await Task.findByPk(id);

  if (!task) {
    return null;
  }

  task.status = !task.status;

  await task.save();
  return task;
};
