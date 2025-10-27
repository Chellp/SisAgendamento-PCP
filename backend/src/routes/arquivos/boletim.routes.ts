import express from 'express';
import BoletimPdfController from '../../controllers/arquivos/BoletimPdfController';

const boletimPdfController = new BoletimPdfController();

const boletimPdfRouter = express.Router();

boletimPdfRouter.post('/', (req, res) => boletimPdfController.upload(req, res));


export default boletimPdfRouter;