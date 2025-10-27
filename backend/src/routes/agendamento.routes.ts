import express from 'express';
import AgendamentoRepository from '../repositories/simples/agend/AgendamentoRepository';
import AgendamentoController from '../controllers/agend/AgendamentoController';
const agRepository = new AgendamentoRepository();
const agController = new AgendamentoController(agRepository);

import { CriarAgendController } from '../controllers/agend/CriarAgendamentoController';
import { CriarAgendRepository } from '../repositories/simples/agend/CriarAgendamentoRepository';
const criarAgendRepository = new CriarAgendRepository();
const criarAgendController = new CriarAgendController(criarAgendRepository);

const agRouter = express.Router();

agRouter.get('/', (req, res) =>  agController.listar(req, res));
agRouter.get('/listar', (req, res) =>  agController.listarExt(req, res));
agRouter.post('/', (req, res) => agController.criar(req, res));
agRouter.get('/:id', (req, res) => agController.getId(req, res));
agRouter.put('/:id', (req, res) => agController.update(req, res));
agRouter.delete('/:id', (req, res) => agController.deletar(req, res));

agRouter.get('/info', (req, res) =>  agController.getInfoCompleta(req, res));
agRouter.post('/info/filtro', (req, res) =>  agController.getInfoCompletaFiltro(req, res));

// Consulta: Datas de Criação
agRouter.post('/dt_criacao', (req, res) =>  agController.getDtCriacao(req, res));
agRouter.post('/dt_criacao/mes', (req, res) =>  agController.getMes_DtCriacao(req, res));
agRouter.post('/dt_criacao/ano', (req, res) =>  agController.getAno_DtCriacao(req, res));
agRouter.post('/dt_criacao/dia-mes', (req, res) =>  agController.getDiaMes_DtCriacao(req, res));
agRouter.post('/dt_criacao/mes-ano', (req, res) =>  agController.getMesAno_DtCriacao(req, res));

agRouter.post('/dt_criacao/intervalo', (req, res) =>  agController.getIntervalo_DtCriacao(req, res));
agRouter.post('/dt_criacao/intervalo/mes', (req, res) =>  agController.getIntervaloMes_DtCriacao(req, res));
agRouter.post('/dt_criacao/intervalo/ano', (req, res) =>  agController.getIntervaloAno_DtCriacao(req, res));

agRouter.post('/dt_criacao/qtd/dias', (req, res) =>  agController.getDiasQtd_DtCriacao(req, res));
agRouter.post('/dt_criacao/qtd/meses', (req, res) =>  agController.getMesesQtd_DtCriacao(req, res));
agRouter.post('/dt_criacao/qtd/anos', (req, res) =>  agController.getAnosQtd_DtCriacao(req, res));

// Consulta: Datas de Agendamento
agRouter.post('/agend/hora', (req, res) =>  agController.getHora_DtAgendada(req, res));
agRouter.post('/agend/data', (req, res) =>  agController.getDtAgendada(req, res));
agRouter.post('/agend/dia', (req, res) =>  agController.getDia_DtAgendada(req, res));
agRouter.post('/agend/mes', (req, res) =>  agController.getMes_DtAgendada(req, res));
agRouter.post('/agend/ano', (req, res) =>  agController.getAno_DtAgendada(req, res));
agRouter.post('/agend/dia-mes', (req, res) =>  agController.getDiaMes_DtAgendada(req, res));
agRouter.post('/agend/mes-ano', (req, res) =>  agController.getMesAno_DtAgendada(req, res));

agRouter.post('/agend/semana/:status', (req, res) =>  agController.getAgendSemana(req, res));
agRouter.post('/agend/mes/:status', (req, res) =>  agController.getAgendSemana(req, res));
agRouter.post('/agend/ano/:status', (req, res) =>  agController.getAgendSemana(req, res));

agRouter.post('/agend/data/intervalo/hora', (req, res) =>  agController.getIntervaloHora_DtAgendada(req, res));
agRouter.post('/agend/data/intervalo/dia', (req, res) =>  agController.getIntervalo_DtAgendada(req, res));
agRouter.post('/agend/data/intervalo/mes', (req, res) =>  agController.getIntervaloMes_DtAgendada(req, res));
agRouter.post('/agend/data/intervalo/ano', (req, res) =>  agController.getIntervaloAno_DtAgendada(req, res));

agRouter.post('/agend/data/qtd/hora', (req, res) =>  agController.getQtdHora_DtAgendada(req, res));
agRouter.post('/agend/data/qtd/dia', (req, res) =>  agController.getDiasQtd_DtAgendada(req, res));
agRouter.post('/agend/data/qtd/mes', (req, res) =>  agController.getMesesQtd_DtAgendada(req, res));
agRouter.post('/agend/data/qtd/ano', (req, res) =>  agController.getAnosQtd_DtAgendada(req, res));

agRouter.post('/agend/hora', (req, res) =>  agController.getHora_DtAgendada(req, res));
agRouter.post('/agend/hora/qtd', (req, res) =>  agController.getQtdHora_DtAgendada(req, res));
agRouter.post('/agend/hora/intervalo', (req, res) =>  agController.getIntervaloHora_DtAgendada(req, res));

agRouter.post('/atendente', (req, res) =>  agController.getAtendente(req, res));

agRouter.post('/exame', (req, res) =>  agController.getExame(req, res));
agRouter.post('/unidade', (req, res) =>  agController.getUnidade(req, res));

// rotas de criar Agendamento
agRouter.post('/criar', (req, res) =>  criarAgendController.criarPaciente(req, res))

export default agRouter;