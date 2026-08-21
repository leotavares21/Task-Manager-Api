import { buildApp } from './app.js';

const app = buildApp();

app.listen({ port: Number(process.env.PORT) || 3333, host: '0.0.0.0' }).then(() => {
  console.log('🚀 Servidor HTTP rodando em http://localhost:3333');
});