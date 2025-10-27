import { Router } from 'express';
const router = Router();

//importação das rotas
import admRouter from './perfils/adm.routes';
import agRouter from './agendamento.routes';
import atRouter from './perfils/atendente.routes';
import diretorRouter from './perfils/diretor.routes';
import exameRouter from './exame.routes'
import pacienteRouter from './perfils/paciente.routes'
import perfilRouter from './perfils/perfil.routes'
import unidadeRouter from './unidade.routes'
import usuarioRouter from './auth/usuario.routes'
import authRouter from './auth/auth.routes'
import DataService from './dataService.routes'
import boletimPdfRouter from './arquivos/boletim.routes';
/* import relatorioRouter from './relatorio.routes'
import relatorioDiarioRouter from './relatorioDiario.routes'
import relatorioSemanalRouter from './relatorioSemanal.routes'
import relatorioMensalRouter from './relatorioMensal.routes'
import relatorioAnualRouter from './relatorioAnual.routes'
 */


//rotas
const rota = '/api';

router.use(`${rota}/adm`, admRouter);
router.use(`${rota}/agendamento`, agRouter);
router.use(`${rota}/atendente`, atRouter);
router.use(`${rota}/diretor`, diretorRouter);
router.use(`${rota}/exame`, exameRouter);
router.use(`${rota}/paciente`, pacienteRouter);
router.use(`${rota}/perfil`, perfilRouter);
router.use(`${rota}/unidade`, unidadeRouter);
router.use(`${rota}/usuario`, usuarioRouter);
router.use(`${rota}/auth`, authRouter);
router.use(`${rota}/dataService`, DataService);
router.use(`${rota}/upload/boletim`, boletimPdfRouter);
/* router.use(`${rota}/produtos`, relatorioRouter);
router.use(`${rota}/produtos`, relatorioDiarioRouter);
router.use(`${rota}/produtos`, relatorioSemanalRouter);
router.use(`${rota}/produtos`, relatorioMensalRouter);
router.use(`${rota}/produtos`, relatorioAnualRouter); */


export default router;