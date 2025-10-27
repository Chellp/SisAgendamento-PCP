import 'core-js/stable';                // Para garantir que todos os polyfills necessários estão disponíveis
import 'regenerator-runtime/runtime';   // Necessário para usar `async/await`

import express from 'express';
import cors from 'cors';
import router from './src/routes/index';

const app = express(); 
const port = 3001

app.use(cors());

// Ou se quiser especificar uma origem específica (o Vite está rodando na porta 5173)
/* app.use(cors({
  origin: 'http://localhost:5174',  // Frontend rodando no Vite
})); */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);

app.listen(port, () => {
  console.log(`Servidor Iniciado na porta de ${port}`);
})