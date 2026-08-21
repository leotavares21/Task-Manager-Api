"use strict";
// import Fastify from 'fastify';
// import cors from '@fastify/cors';
// import { ZodError } from 'zod';
// import { taskRoutes } from '../routes/tasks';
Object.defineProperty(exports, "__esModule", { value: true });
// const app = Fastify({ logger: true });
// // Configurar CORS para permitir requisições do Next.js
// app.register(cors, {
//   origin: 'http://localhost:3000',
// });
// // Registrar grupo de rotas
// app.register(taskRoutes);
// // Tratamento de erros do Zod
// app.setErrorHandler((error, _request, reply) => {
//   if (error instanceof ZodError) {
//     return reply.status(400).send({
//       message: 'Erro de validação nos dados enviados.',
//       errors: error.format(),
//     });
//   }
//   return reply.status(500).send({ message: 'Erro interno no servidor.' });
// });
// // Iniciar servidor HTTP
// app.listen({ port: 3333, host: '0.0.0.0' }).then(() => {
//   console.log('🚀 Servidor HTTP rodando em http://localhost:3333');
// });
const app_1 = require("./app");
const app = (0, app_1.buildApp)();
app.listen({ port: 3333, host: '0.0.0.0' }).then(() => {
    console.log('🚀 Servidor HTTP rodando em http://localhost:3333');
});
//# sourceMappingURL=server.js.map