import {
  createTask,
  getAllTasks,
  getTaskById,
  deleteTask,
  updateTaskStatus,
} from "../services/task.service.js";

export const createTaskController = async (request: any, reply: any) => {
  const { title } = request.body;

  const task = await createTask(title);

  return reply.code(201).send(task);
};

export const getAllTasksController = async () => {
  return await getAllTasks();
};

export const getTaskByIdController = async (request: any, reply: any) => {
  const { id } = request.params;

  const task = await getTaskById(Number(id));

  if (!task) {
    return reply.code(404).send({
      message: "Task Not Found",
    });
  }

  return task;
};

export const deleteTaskController = async (request: any, reply: any) => {
  const { id } = request.params;

  const task = await deleteTask(Number(id));

  if (!task) {
    return reply.code(404).send({
      message: "Task Not Found",
    });
  }

  return reply.send({
    message: "Task Deleted Successfully",
  });
};

export const updateTaskController = async (request: any, reply: any) => {
  const { id } = request.params;

  const task = await updateTaskStatus(Number(id));

  if (!task) {
    return reply.code(404).send({
      message: "Task Not Found",
    });
  }

  return task;
};
