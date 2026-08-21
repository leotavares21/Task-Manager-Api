"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildApp = buildApp;
const fastify_1 = __importDefault(require("fastify"));
const cors_1 = __importDefault(require("@fastify/cors"));
const zod_1 = require("zod");
const tasks_1 = require("./routes/tasks");
function buildApp() {
    const app = (0, fastify_1.default)();
    app.register(cors_1.default, {
        origin: "http://localhost:3000",
        methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    });
    app.register(tasks_1.taskRoutes);
    app.setErrorHandler((error, _request, reply) => {
        if (error instanceof zod_1.ZodError) {
            return reply.status(400).send({
                message: "Erro de validação nos dados enviados.",
                errors: error.format(),
            });
        }
        return reply.status(500).send({ message: "Erro interno no servidor." });
    });
    return app;
}
//# sourceMappingURL=app.js.map