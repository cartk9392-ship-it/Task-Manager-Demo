import {
  createTaskController,
  getAllTasksController,
  getTaskByIdController,
  deleteTaskController,
  updateTaskController,
} from "../controllers/task.controller.js";

import type { FastifyInstance } from "fastify";

export default async function (fastify: FastifyInstance) {
  fastify.post("/tasks", createTaskController);
  fastify.get("/tasks", getAllTasksController);
  fastify.get("/tasks/:id", getTaskByIdController);
  fastify.delete("/tasks/:id", deleteTaskController);
  fastify.put("/tasks/:id", updateTaskController);
}
