import { FastifyInstance } from "fastify";
import { prisma } from "../lib/prisma.js";
import {
  createTaskSchema,
  updateTaskSchema,
  taskIdParamSchema,
} from "../schemas/task.schema.js";

export async function taskRoutes(app: FastifyInstance) {
  // 1. Listar todas as tarefas
  app.get("/tasks", async () => {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: "desc" },
    });
    return { tasks };
  });

  // 2. Criar uma nova tarefa
  app.post("/tasks", async (request, reply) => {
    const { title, priority } = createTaskSchema.parse(request.body);

    const task = await prisma.task.create({
      data: {
        title,
        priority,
      },
    });

    return reply.status(201).send({ task });
  });

  // 3. Alternar/Atualizar uma tarefa por ID
  app.patch("/tasks/:id", async (request, reply) => {
    const { id } = taskIdParamSchema.parse(request.params);
    const body = updateTaskSchema.parse(request.body);

    const taskExists = await prisma.task.findUnique({ where: { id } });

    if (!taskExists) {
      return reply.status(404).send({ message: "Tarefa não encontrada" });
    }

    // Removemos chaves que vieram como undefined para não conflitar com exactOptionalPropertyTypes
    const data = Object.fromEntries(
      Object.entries(body).filter(([_, value]) => value !== undefined),
    );

    const updatedTask = await prisma.task.update({
      where: { id },
      data,
    });

    return { task: updatedTask };
  });

  // 4. Deletar uma tarefa por ID
  app.delete("/tasks/:id", async (request, reply) => {
    const { id } = taskIdParamSchema.parse(request.params);

    const taskExists = await prisma.task.findUnique({ where: { id } });

    if (!taskExists) {
      return reply.status(404).send({ message: "Tarefa não encontrada" });
    }

    await prisma.task.delete({ where: { id } });

    return reply.status(204).send();
  });
}
