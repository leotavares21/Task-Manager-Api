"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskIdParamSchema = exports.updateTaskSchema = exports.createTaskSchema = void 0;
const zod_1 = require("zod");
exports.createTaskSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'O título é obrigatório'),
    priority: zod_1.z.enum(['LOW', 'MEDIUM', 'HIGH']).default('MEDIUM'),
});
exports.updateTaskSchema = zod_1.z.object({
    completed: zod_1.z.boolean().optional(),
    title: zod_1.z.string().min(1).optional(),
    priority: zod_1.z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
});
exports.taskIdParamSchema = zod_1.z.object({
    id: zod_1.z.string().uuid('ID inválido'),
});
//# sourceMappingURL=task.schema.js.map