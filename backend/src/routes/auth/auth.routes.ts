import express from 'express';
import AuthRepository from '../../repositories/simples/auth/Auth.repository';
import AuthController from '../../controllers/auth/Auth.controller';

import { verificarToken } from '../../jwt.config';

const authRepository = new AuthRepository();
const authController = new AuthController(authRepository);

const atRouter = express.Router();

atRouter.post('/login', (req, res) => authController.login(req, res));
atRouter.post('/', (req, res) => authController.cadastrar(req, res));

atRouter.get('/me', verificarToken, (req: any, res: any) => {
    authController.getToken(req, res); 
});


export default atRouter;