import { z } from 'zod';
export declare const createTaskSchema: z.ZodObject<{
    title: z.ZodString;
    priority: z.ZodDefault<z.ZodEnum<{
        HIGH: "HIGH";
        LOW: "LOW";
        MEDIUM: "MEDIUM";
    }>>;
}, z.core.$strip>;
export declare const updateTaskSchema: z.ZodObject<{
    completed: z.ZodOptional<z.ZodBoolean>;
    title: z.ZodOptional<z.ZodString>;
    priority: z.ZodOptional<z.ZodEnum<{
        HIGH: "HIGH";
        LOW: "LOW";
        MEDIUM: "MEDIUM";
    }>>;
}, z.core.$strip>;
export declare const taskIdParamSchema: z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=task.schema.d.ts.map