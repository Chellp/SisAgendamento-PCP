import express from 'express';
import { UsuarioRepository } from '../../repositories/simples/auth/UsuarioRepository';
import { UsuarioController } from '../../controllers/auth/UsuarioController';

const usuarioRepository = new UsuarioRepository();
const usuarioController = new UsuarioController(usuarioRepository);

const usuarioRouter = express.Router();

usuarioRouter.get('/', (req, res) =>  usuarioController.listar(req, res));
usuarioRouter.post('/', (req, res) => usuarioController.criar(req, res));
usuarioRouter.put('/:id', (req, res) => usuarioController.update(req, res));
usuarioRouter.delete('/:id', (req, res) => usuarioController.deletar(req, res));
usuarioRouter.post('/email/', (req, res) => usuarioController.getEmail(req, res));

export default usuarioRouter;