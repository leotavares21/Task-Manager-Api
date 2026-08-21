import Fastify from "fastify";
import cors from "@fastify/cors";
import { ZodError } from "zod";
import { taskRoutes } from "./routes/tasks.js";

export function buildApp() {
  const app = Fastify();

  app.register(cors, {
    origin: [
      "http://localhost:3000",
      "https://task-manager-app-ebon-three.vercel.app",
    ],
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
  });

  app.register(taskRoutes);

  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof ZodError) {
      return reply.status(400).send({
        message: "Erro de validação nos dados enviados.",
        errors: error.format(),
      });
    }

    return reply.status(500).send({ message: "Erro interno no servidor." });
  });

  return app;
}
