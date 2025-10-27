import express from 'express';
import { ExameRepository } from '../repositories/simples/exames/ExameRepository';
import { ExameController } from '../controllers/exames/ExameController';

import { FinalizarExameRepository } from '../repositories/simples/exames/FinalizarExameRepository';
import FinalizarExameController from '../controllers/exames/FinalizarExameController';

const exameRepository = new ExameRepository();
const exameController = new ExameController(exameRepository);

const finalizarRep = new FinalizarExameRepository()
const finalizar = new FinalizarExameController(finalizarRep)

const exameRouter = express.Router();

exameRouter.post('/', (req, res) => exameController.criar(req, res));
exameRouter.get('/', (req, res) =>  exameController.listar(req, res));
exameRouter.put('/:id', (req, res) => exameController.update(req, res));
exameRouter.delete('/:id', (req, res) => exameController.deletar(req, res));
exameRouter.get('/id/:id', (req, res) => exameController.getID(req, res));

// Rotas de consultas
exameRouter.post('/dt_atend', (req, res) => exameController.getDataAtendimento(req, res));
exameRouter.post('/status', (req, res) => exameController.getStatus(req, res));
exameRouter.post('/bo', (req, res) => exameController.getBO(req, res));
exameRouter.post('/tipo_exame', (req, res) => exameController.getTipoExame(req, res));
exameRouter.post('/paciente', (req, res) => exameController.getPaciente(req, res));

// Rotas de finalização
exameRouter.post('/finalizar', (req, res) => finalizar.finalizar(req, res));
exameRouter.post('/finalizar/lista', (req, res) => finalizar.listar(req, res));
exameRouter.post('/finalizar/id', (req, res) => finalizar.getId(req, res));

export default exameRouter;