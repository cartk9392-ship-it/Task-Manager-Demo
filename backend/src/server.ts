import Fastify from "fastify";
import dotenv from "dotenv";
import cors from "@fastify/cors";

import Task from "./models/Task.js";
import taskRoutes from "./routes/task.routes.js";

import { sequelize } from "./config/database.js";

dotenv.config();

const fastify = Fastify({
  logger: true,
});

const startServer = async () => {
  try {
    await sequelize.authenticate();

    console.log("Database Connected");

    await sequelize.sync();

    await fastify.register(cors, {
      origin: "*",
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    });
    await fastify.register(taskRoutes);

    await fastify.listen({
      port: Number(process.env.PORT) || 3002,
    });

    console.log("Server Started");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

startServer();
