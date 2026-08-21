import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().min(1, 'O título é obrigatório'),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).default('MEDIUM'),
});

export const updateTaskSchema = z.object({
  completed: z.boolean().optional(),
  title: z.string().min(1).optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
});

export const taskIdParamSchema = z.object({
  id: z.string().uuid('ID inválido'),
});