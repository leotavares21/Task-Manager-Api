import { describe, it, expect } from 'vitest';
import { createTaskSchema, taskIdParamSchema } from './task.schema';

describe('Task Schema Validation', () => {
  it('deve validar com sucesso uma tarefa com dados corretos', () => {
    const payload = {
      title: 'Estudar Vitest',
      priority: 'HIGH',
    };

    const result = createTaskSchema.parse(payload);

    expect(result).toEqual({
      title: 'Estudar Vitest',
      priority: 'HIGH',
    });
  });

  it('deve definir a prioridade MEDIUM por padrão caso não seja informada', () => {
    const payload = {
      title: 'Tarefa sem prioridade',
    };

    const result = createTaskSchema.parse(payload);

    expect(result.priority).toBe('MEDIUM');
  });

  it('deve lançar erro se o título for uma string vazia', () => {
    const payload = {
      title: '',
    };

    expect(() => createTaskSchema.parse(payload)).toThrow();
  });

  it('deve validar se um ID é um UUID válido', () => {
    const validUuid = { id: '123e4567-e89b-12d3-a456-426614174000' };
    const invalidUuid = { id: '123-id-invalido' };

    expect(() => taskIdParamSchema.parse(validUuid)).not.toThrow();
    expect(() => taskIdParamSchema.parse(invalidUuid)).toThrow();
  });
});