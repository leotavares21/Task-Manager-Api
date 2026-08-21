"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const client_1 = require("../../generated/prisma/client"); // Importa o Enum gerado pelo Prisma
const app_1 = require("../app");
const prisma_1 = require("../lib/prisma");
// Mock do cliente Prisma
vitest_1.vi.mock("../lib/prisma", () => ({
    prisma: {
        task: {
            findMany: vitest_1.vi.fn(),
            create: vitest_1.vi.fn(),
            findUnique: vitest_1.vi.fn(),
            update: vitest_1.vi.fn(),
            delete: vitest_1.vi.fn(),
        },
    },
}));
(0, vitest_1.describe)("Rotas HTTP de Tarefas (Integration Tests)", () => {
    const app = (0, app_1.buildApp)();
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    (0, vitest_1.it)("GET /tasks - Deve retornar status 200 e a lista de tarefas", async () => {
        const mockTasks = [
            {
                id: "123e4567-e89b-12d3-a456-426614174000",
                title: "Tarefa de Teste",
                completed: false,
                priority: client_1.Priority.HIGH,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        ];
        vitest_1.vi.mocked(prisma_1.prisma.task.findMany).mockResolvedValue(mockTasks);
        const response = await app.inject({
            method: "GET",
            url: "/tasks",
        });
        (0, vitest_1.expect)(response.statusCode).toBe(200);
        const body = JSON.parse(response.body);
        (0, vitest_1.expect)(body.tasks).toHaveLength(1);
        (0, vitest_1.expect)(body.tasks[0].title).toBe("Tarefa de Teste");
    });
    (0, vitest_1.it)("POST /tasks - Deve criar uma tarefa e retornar status 201", async () => {
        const mockCreatedTask = {
            id: "123e4567-e89b-12d3-a456-426614174000",
            title: "Nova Tarefa via Teste",
            completed: false,
            priority: client_1.Priority.MEDIUM,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        vitest_1.vi.mocked(prisma_1.prisma.task.create).mockResolvedValue(mockCreatedTask);
        const response = await app.inject({
            method: "POST",
            url: "/tasks",
            payload: {
                title: "Nova Tarefa via Teste",
                priority: "MEDIUM",
            },
        });
        (0, vitest_1.expect)(response.statusCode).toBe(201);
        const body = JSON.parse(response.body);
        (0, vitest_1.expect)(body.task.title).toBe("Nova Tarefa via Teste");
    });
    (0, vitest_1.it)("POST /tasks - Deve retornar status 400 se o payload for inválido", async () => {
        const response = await app.inject({
            method: "POST",
            url: "/tasks",
            payload: {
                title: "", // Título vazio aciona a validação do Zod
            },
        });
        (0, vitest_1.expect)(response.statusCode).toBe(400);
        const body = JSON.parse(response.body);
        (0, vitest_1.expect)(body.message).toBe("Erro de validação nos dados enviados.");
    });
    (0, vitest_1.it)("PATCH /tasks/:id - Deve retornar 404 se a tarefa não existir", async () => {
        vitest_1.vi.mocked(prisma_1.prisma.task.findUnique).mockResolvedValue(null);
        const response = await app.inject({
            method: "PATCH",
            url: "/tasks/123e4567-e89b-12d3-a456-426614174000",
            payload: {
                completed: true,
            },
        });
        (0, vitest_1.expect)(response.statusCode).toBe(404);
        const body = JSON.parse(response.body);
        (0, vitest_1.expect)(body.message).toBe("Tarefa não encontrada");
    });
});
//# sourceMappingURL=tasks.test.js.map