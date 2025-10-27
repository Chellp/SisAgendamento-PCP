import express from 'express';
import { PerfilRepository } from '../../repositories/simples/perfis/PerfilRepository';
import { PerfilController } from '../../controllers/perfis/PerfilController';

const perfilRepository = new PerfilRepository();
const perfilController = new PerfilController(perfilRepository);

const perfilRouter = express.Router();

perfilRouter.get('/', (req, res) =>  perfilController.listar(req, res));
perfilRouter.post('/', (req, res) => perfilController.criar(req, res));
perfilRouter.put('/:id/:tipoPerfil', (req, res) => perfilController.update(req, res));
perfilRouter.delete('/:id', (req, res) => perfilController.deletar(req, res));

// Rotas de consultas
perfilRouter.post('/:id', (req, res) =>  perfilController.getId(req, res));
perfilRouter.post('/nome', (req, res) =>  perfilController.getNome(req, res));
perfilRouter.post('/matricula', (req, res) =>  perfilController.getMatricula(req, res));
perfilRouter.post('/status', (req, res) =>  perfilController.getStatus(req, res));
perfilRouter.post('/unidade', (req, res) =>  perfilController.getUnidade(req, res));
perfilRouter.post('/tipo_perfil', (req, res) =>  perfilController.getTipoPerfil(req, res));


export default perfilRouter;