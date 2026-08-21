"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const task_schema_1 = require("./task.schema");
(0, vitest_1.describe)('Task Schema Validation', () => {
    (0, vitest_1.it)('deve validar com sucesso uma tarefa com dados corretos', () => {
        const payload = {
            title: 'Estudar Vitest',
            priority: 'HIGH',
        };
        const result = task_schema_1.createTaskSchema.parse(payload);
        (0, vitest_1.expect)(result).toEqual({
            title: 'Estudar Vitest',
            priority: 'HIGH',
        });
    });
    (0, vitest_1.it)('deve definir a prioridade MEDIUM por padrão caso não seja informada', () => {
        const payload = {
            title: 'Tarefa sem prioridade',
        };
        const result = task_schema_1.createTaskSchema.parse(payload);
        (0, vitest_1.expect)(result.priority).toBe('MEDIUM');
    });
    (0, vitest_1.it)('deve lançar erro se o título for uma string vazia', () => {
        const payload = {
            title: '',
        };
        (0, vitest_1.expect)(() => task_schema_1.createTaskSchema.parse(payload)).toThrow();
    });
    (0, vitest_1.it)('deve validar se um ID é um UUID válido', () => {
        const validUuid = { id: '123e4567-e89b-12d3-a456-426614174000' };
        const invalidUuid = { id: '123-id-invalido' };
        (0, vitest_1.expect)(() => task_schema_1.taskIdParamSchema.parse(validUuid)).not.toThrow();
        (0, vitest_1.expect)(() => task_schema_1.taskIdParamSchema.parse(invalidUuid)).toThrow();
    });
});
//# sourceMappingURL=task.schema.test.js.map