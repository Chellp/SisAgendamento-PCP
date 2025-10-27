import express from 'express';
import DataRepository from '../repositories/DataRepository';
import DataController from '../controllers/DataController';
import ListaChegada_DataService from '../services/DataService/ListaChegada';
const dataService = new ListaChegada_DataService()

const dataRepository = new DataRepository(dataService);
const dataController = new DataController(dataRepository);

const dataRouter = express.Router();

dataRouter.post('/chegada', (req, res) => dataController.criar(req, res));
dataRouter.get('/chegada', (req, res) =>  dataController.listar(req, res));

export default dataRouter;