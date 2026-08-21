import { describe, it, expect, beforeEach, vi } from "vitest";
import { Priority } from "../../generated/prisma/client"; // Importa o Enum gerado pelo Prisma
import { buildApp } from "../app";
import { prisma } from "../lib/prisma";

// Mock do cliente Prisma
vi.mock("../lib/prisma", () => ({
  prisma: {
    task: {
      findMany: vi.fn(),
      create: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  },
}));

describe("Rotas HTTP de Tarefas (Integration Tests)", () => {
  const app = buildApp();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("GET /tasks - Deve retornar status 200 e a lista de tarefas", async () => {
    const mockTasks = [
      {
        id: "123e4567-e89b-12d3-a456-426614174000",
        title: "Tarefa de Teste",
        completed: false,
        priority: Priority.HIGH,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    vi.mocked(prisma.task.findMany).mockResolvedValue(mockTasks);

    const response = await app.inject({
      method: "GET",
      url: "/tasks",
    });

    expect(response.statusCode).toBe(200);
    const body = JSON.parse(response.body);
    expect(body.tasks).toHaveLength(1);
    expect(body.tasks[0].title).toBe("Tarefa de Teste");
  });

  it("POST /tasks - Deve criar uma tarefa e retornar status 201", async () => {
    const mockCreatedTask = {
      id: "123e4567-e89b-12d3-a456-426614174000",
      title: "Nova Tarefa via Teste",
      completed: false,
      priority: Priority.MEDIUM,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    vi.mocked(prisma.task.create).mockResolvedValue(mockCreatedTask);

    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "Nova Tarefa via Teste",
        priority: "MEDIUM",
      },
    });

    expect(response.statusCode).toBe(201);
    const body = JSON.parse(response.body);
    expect(body.task.title).toBe("Nova Tarefa via Teste");
  });

  it("POST /tasks - Deve retornar status 400 se o payload for inválido", async () => {
    const response = await app.inject({
      method: "POST",
      url: "/tasks",
      payload: {
        title: "", // Título vazio aciona a validação do Zod
      },
    });

    expect(response.statusCode).toBe(400);
    const body = JSON.parse(response.body);
    expect(body.message).toBe("Erro de validação nos dados enviados.");
  });

  it("PATCH /tasks/:id - Deve retornar 404 se a tarefa não existir", async () => {
    vi.mocked(prisma.task.findUnique).mockResolvedValue(null);

    const response = await app.inject({
      method: "PATCH",
      url: "/tasks/123e4567-e89b-12d3-a456-426614174000",
      payload: {
        completed: true,
      },
    });

    expect(response.statusCode).toBe(404);
    const body = JSON.parse(response.body);
    expect(body.message).toBe("Tarefa não encontrada");
  });
});
