import express from 'express';
import { PacienteRepository } from '../../repositories/simples/perfis/PacienteRepository';
import { PacienteController } from '../../controllers/perfis/PacienteController';

const pacienteRepository = new PacienteRepository();
const pacienteController = new PacienteController(pacienteRepository);

const pacienteRouter = express.Router();

pacienteRouter.post('/', (req, res) => pacienteController.criar(req, res));
pacienteRouter.put('/:id', (req, res) => pacienteController.update(req, res));
pacienteRouter.delete('/:id', (req, res) => pacienteController.deletar(req, res));

// Rotas de consultas
pacienteRouter.get('/', (req, res) =>  pacienteController.listar(req, res));
pacienteRouter.get('/:id', (req, res) => pacienteController.getID(req, res));
pacienteRouter.get('/cpf/:cpf', (req, res) => pacienteController.getCPF(req, res));
pacienteRouter.get('/telefone', (req, res) => pacienteController.getTelefone(req, res));
pacienteRouter.get('/nome', (req, res) => pacienteController.getNome(req, res));
pacienteRouter.get('/dt_nasc', (req, res) => pacienteController.getNasc(req, res));
pacienteRouter.get('/genero', (req, res) => pacienteController.getGenero(req, res));
pacienteRouter.get('/observacao', (req, res) => pacienteController.getObs(req, res));


export default pacienteRouter;