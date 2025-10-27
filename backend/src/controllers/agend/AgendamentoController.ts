import { MsgController } from ".."; const msg = new MsgController('Agendamento')

export default class AgendamentoController {

    agendamentoRepository: any;

    constructor(agendamentoRepository: any) {
        this.agendamentoRepository = agendamentoRepository
    }

    async criar(req: any, res: any) {
        try {
            const { data, hora, id_paciente, id_atendente, id_unidade } = req.body;
            await this.agendamentoRepository.criar(data, hora, id_paciente, id_atendente, id_unidade)
            res.status(201).json(msg.criado())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async listar(req: any, res: any) {
        const lista = await this.agendamentoRepository.listar()
        res.status(200).json(lista)
    }

    async listarExt(req: any, res: any) {
        const lista = await this.agendamentoRepository.listarExt()
        res.status(200).json(lista)
    }

    async getId(req: any, res: any) {
        const { id } = req.params;
        try {
            const ag = await this.agendamentoRepository.getId(id)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    // -> DtCriacao

    async getDtCriacao(req: any, res: any) {
        const { data } = req.body;
        try {
            const ag = await this.agendamentoRepository.getDtCriacao(data)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getMes_DtCriacao(req: any, res: any) {
        const { mes } = req.body;
        try {
            const ag = await this.agendamentoRepository.getMesDtCriacao(mes)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getAno_DtCriacao(req: any, res: any) {
        const { ano } = req.body;
        try {
            const ag = await this.agendamentoRepository.getAnoDtCriacao(ano)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getDiaMes_DtCriacao(req: any, res: any) {
        const { dia, mes } = req.body;
        try {
            const ag = await this.agendamentoRepository.getDiaMesDtCriacao(dia, mes)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getMesAno_DtCriacao(req: any, res: any) {
        const { mes, ano } = req.body;
        try {
            const ag = await this.agendamentoRepository.getMesAnoDtCriacao(mes, ano)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    // quantidade

    async getDiasQtd_DtCriacao(req: any, res: any) {
        const { dias } = req.body;
        try {
            const ag = await this.agendamentoRepository.getDiasQtdDtCriacao(dias)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getMesesQtd_DtCriacao(req: any, res: any) {
        const { meses } = req.body;
        try {
            const ag = await this.agendamentoRepository.getMesesQtdDtCriacao(meses)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getAnosQtd_DtCriacao(req: any, res: any) {
        const { anos } = req.body;
        try {
            const ag = await this.agendamentoRepository.getAnosQtdDtCriacao(anos)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    // intervalos

    async getIntervalo_DtCriacao(req: any, res: any) {
        const { inicio, fim } = req.body;
        try {
            const ag = await this.agendamentoRepository.getIntervaloDtCriacao(inicio, fim)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getIntervaloMes_DtCriacao(req: any, res: any) {
        const { inicio, fim, ano } = req.body
        try {
            const ag = await this.agendamentoRepository.getIntervaloMesDtCriacao(inicio, fim, ano)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getIntervaloAno_DtCriacao(req: any, res: any) {
        const { inicio, fim } = req.body
        try {
            const ag = await this.agendamentoRepository.getIntervaloAnoDtCriacao(inicio, fim)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    // -> DtAgendada

    async getHora_DtAgendada(req: any, res: any) {
        const { horaAgendada } = req.body;
        try {
            const ag = await this.agendamentoRepository.getHora_DtAgendada(horaAgendada)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getDtAgendada(req: any, res: any) {
        const { data } = req.body;
        try {
            const ag = await this.agendamentoRepository.getDtAgendada(data)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getDia_DtAgendada(req: any, res: any) {
        const { dia } = req.body;
        try {
            const ag = await this.agendamentoRepository.getDia_DtAgendada(dia)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getMes_DtAgendada(req: any, res: any) {
        const { mes } = req.body;
        try {
            const ag = await this.agendamentoRepository.getMes_DtAgendada(mes)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getAno_DtAgendada(req: any, res: any) {
        const { ano } = req.body;
        try {
            const ag = await this.agendamentoRepository.getAno_DtAgendada(ano)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getDiaMes_DtAgendada(req: any, res: any) {
        const { dia, mes } = req.body;
        try {
            const ag = await this.agendamentoRepository.getDiaMes_DtAgendada(dia, mes)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getMesAno_DtAgendada(req: any, res: any) {
        const { mes, ano } = req.body;
        try {
            const ag = await this.agendamentoRepository.getMesAno_DtAgendada(mes, ano)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    // intervalo

    async getIntervaloHora_DtAgendada(req: any, res: any) {
        const { inicio, fim } = req.body;
        try {
            const ag = await this.agendamentoRepository.getIntervaloHora_DtAgendada(inicio, fim)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getIntervalo_DtAgendada(req: any, res: any) {
        const { inicio, fim } = req.body;
        try {
            const ag = await this.agendamentoRepository.getIntervalo_DtAgendada(inicio, fim)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getIntervaloMes_DtAgendada(req: any, res: any) {
        const { mesInicio, mesFim, ano } = req.body;
        try {
            const ag = await this.agendamentoRepository.getIntervaloMes_DtAgendada(mesInicio, mesFim, ano)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getIntervaloAno_DtAgendada(req: any, res: any) {
        const { anoInicio, anoFim } = req.body;
        try {
            const ag = await this.agendamentoRepository.getIntervaloAno_DtAgendada(anoInicio, anoFim)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    // qtd

    async getQtdHora_DtAgendada(req: any, res: any) {
        const { horas } = req.body;
        try {
            const ag = await this.agendamentoRepository.getQtdHora_DtAgendada(horas)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getDiasQtd_DtAgendada(req: any, res: any) {
        const { dias } = req.body;
        try {
            const ag = await this.agendamentoRepository.getDiasQtd_DtAgendada(dias)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getMesesQtd_DtAgendada(req: any, res: any) {
        const { meses } = req.body;
        try {
            const ag = await this.agendamentoRepository.getMesesQtd_DtAgendada(meses)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getAnosQtd_DtAgendada(req: any, res: any) {
        const { anos } = req.body;
        try {
            const ag = await this.agendamentoRepository.getAnosQtd_DtAgendada(anos)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    // outras consultas

    async getAtendente(req: any, res: any) {
        const { atendente } = req.body;
        try {
            const ag = await this.agendamentoRepository.getAtendente(atendente)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getExame(req: any, res: any) {
        const { exame } = req.body;
        try {
            const ag = await this.agendamentoRepository.getExame(exame)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getUnidade(req: any, res: any) {
        const { unidade } = req.body;
        try {
            const ag = await this.agendamentoRepository.getUnidade(unidade)
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getAgendSemana(req: any, res: any) {
        try {
            const ag = await this.agendamentoRepository.getAgendSemana()
            res.status(200).json(ag)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async update(req: any, res: any) {
        const { id } = req.params;
        const { dt_agendamento } = req.body;
        try {
            const dados = { dt_agendamento: dt_agendamento }
            await this.agendamentoRepository.update(id, dados)

            res.status(200).json(msg.atualizado())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async deletar(req: any, res: any) {
        try {
            const { id } = req.params;
            await this.agendamentoRepository.deletar(id)
            res.status(204).json(msg.removido())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getInfoCompleta(req: any, res: any) {
        try {
            const agendamentos = await this.agendamentoRepository.getInfoCompleta()
            res.status(200).json(agendamentos)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getInfoCompletaFiltro(req: any, res: any) {
        try {
            const { filtro, valor } = req.body;
            const agendamento = await this.agendamentoRepository.getInfoCompletaFiltro(filtro, valor)
            res.status(200).json(agendamento)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }
}