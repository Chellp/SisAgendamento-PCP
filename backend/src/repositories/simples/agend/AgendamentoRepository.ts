import { InterfaceCriarDbAgendamento } from '../../../models/interfaces/InterfaceAgendamento';
import getSemanaAtual from '../../../helpers/DataHora/getSemanaAtual';
import somaHoras from '../../../helpers/DataHora/somarHoras';

//knex
import knex from 'knex';
import knexConfig from "../../../knexfile";
const db = knex(knexConfig.development);
const bd: string = 'agendamento';

import FuncoesRepository from '../..'; const funcao = new FuncoesRepository(bd)

export default class AgendamentoRepository {


    async criar(dados: InterfaceCriarDbAgendamento) {
        try {
            const [result] = await db(bd).insert({
                data: dados.data,
                hora: dados.hora,
                id_exame: dados.id_exame,
                id_atendente: dados.id_atendente,
                id_unidade: dados.id_unidade
            })

            return result

        } catch (error: any) {
            console.log('Erro ao criar o agendamento: ', error);
            throw new Error(error.message)
        }
    }

    async listar() {
        try {
            return await db(bd).select('*')
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos:', error);
            throw new Error(error.message);
        }
    }

    async getID(id: number) {
        try {
            return await db(bd).where({ id }).first();
        } catch (error: any) {
            console.log('Erro ao buscar o agendamento:', error);
            throw new Error(error.message);
        }
    }

    async getDtCriacao(dt_criacao: string) {
        try {
            return await db(bd).where({ dt_criacao });
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    async getMes_DtCriacao(mes: number) {
        try {
            return await funcao.getMes('dt_criacao', mes)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    async getAno_DtCriacao(ano: number) {
        try {
            return await funcao.getAno('dt_criacao', ano)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    async getDiaMes_DtCriacao(dia: number, mes: number) {
        try {
            return await funcao.getDiaMes('dt_criacao', dia, mes)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    async getMesAno_DtCriacao(mes: number, ano: number) {
        try {
            return await funcao.getMesAno('dt_criacao', mes, ano)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    // quantidade

    async getDiasQtd_DtCriacao(dias: number) {
        try {
            return await funcao.getQtdDias('dt_criacao', dias)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados da semana:', error);
            throw new Error(error.message);
        }
    }

    async getMesesQtd_DtCriacao(meses: number) {
        try {
            return await funcao.getQtdMeses('dt_criacao', meses)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados da semana:', error);
            throw new Error(error.message);
        }
    }

    async getAnosQtd_DtCriacao(anos: number) {
        try {
            return await funcao.getQtdAnos('dt_criacao', anos)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados da semana:', error);
            throw new Error(error.message);
        }
    }

    // intervalos

    async getIntervalo_DtCriacao(inicio: string, fim: string) {
        try {
            return await db(bd).whereBetween('dt_criacao', [inicio, fim])
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    async getIntervaloMes_DtCriacao(inicio: number, fim: number, ano: number) {
        try {
            return await funcao.getIntervaloMeses('dt_criacao', inicio, fim, ano)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    async getIntervaloAno_DtCriacao(inicio: number, fim: number) {
        try {
            return await funcao.getIntervaloAnos('dt_criacao', inicio, fim)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos criados nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    // DtAgendada

    async getHora_DtAgendada(hora: string) {
        try {
            return await db(bd).where({ hora });
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nesse horario:', error);
            throw new Error(error.message);
        }
    }

    async getDtAgendada(data: string) {
        try {
            return await db(bd).where({ data });
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nessa data:', error);
            throw new Error(error.message);
        }
    }

    async getDia_DtAgendada(dia: number) {
        try {
            return await funcao.getDia('data', dia)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nessa data:', error);
            throw new Error(error.message);
        }
    }

    async getMes_DtAgendada(mes: number) {
        try {
            return await funcao.getMes('data', mes)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nessa data:', error);
            throw new Error(error.message);
        }
    }

    async getAno_DtAgendada(ano: number) {
        try {
            return await funcao.getMes('data', ano)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nessa data:', error);
            throw new Error(error.message);
        }
    }

    async getDiaMes_DtAgendada(dia: number, mes: number) {
        try {
            return await funcao.getDiaMes('data', dia, mes)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nessa data:', error);
            throw new Error(error.message);
        }
    }

    async getMesAno_DtAgendada(mes: number, ano: number) {
        try {
            return await funcao.getMesAno('data', mes, ano)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nessa data:', error);
            throw new Error(error.message);
        }
    }

    // quantidade

    async getQtdHora_Agendada(horas: number) {
        try {
            return funcao.getQtdHoras('hora', horas)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nesse intervalo de hora:', error);
            throw new Error(error.message);
        }
    }

    async getDiasQtd_DtAgendada(dias: number) {
        try {
            return await funcao.getQtdDias('data', dias)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos da semana:', error);
            throw new Error(error.message);
        }
    }

    async getMesesQtd_DtAgendada(meses: number) {
        try {
            return await funcao.getQtdMeses('data', meses)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos da semana:', error);
            throw new Error(error.message);
        }
    }

    async getAnosQtd_DtAgendada(anos: number) {
        try {
            return await funcao.getQtdAnos('data', anos)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos da semana:', error);
            throw new Error(error.message);
        }
    }

    // intervalo

    async getIntervaloHora_DtAgendada(inicio: string, fim: string) {
        try {
            return funcao.getIntervalo('hora', inicio, fim)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nesse intervalo de hora:', error);
            throw new Error(error.message);
        }
    }

    async getIntervalo_DtAgendada(inicio: string, fim: string) {
        try {
            return funcao.getIntervalo('data', inicio, fim)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    async getIntervaloMes_DtAgendada(mesInicio: number, mesFim: number, ano: number) {
        try {
            return funcao.getIntervaloMeses('data', mesInicio, mesFim, ano)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    async getIntervaloAno_DtAgendada(anoInicio: number, anoFim: number) {
        try {
            return funcao.getIntervaloAnos('data', anoInicio, anoFim)
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos nesse intervalo:', error);
            throw new Error(error.message);
        }
    }

    // outras consultas

    async getAtendente(id_atendente: number) {
        try {
            return await db(bd).where({ id_atendente });
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos desse atendente:', error);
            throw new Error(error.message);
        }
    }

    async getExame(id_exame: number) {
        try {
            return await db(bd).where({ id_exame }).first();
        } catch (error: any) {
            console.log('Erro ao buscar agendamento:', error);
            throw new Error(error.message);
        }
    }

    async getUnidade(id_unidade: number) {
        try {
            return await db(bd).where({ id_unidade });
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos da unidade:', error);
            throw new Error(error.message);
        }
    }

    async getAgendSemana() {
        try {
            const { domingo, sabado } = getSemanaAtual();
            const agendamentos = await funcao.getIntervalo('data', domingo, sabado)
            return agendamentos;
        } catch (error: any) {
            console.log('Erro ao buscar agendamentos da semana:', error);
            throw new Error(error.message);
        }
    }

    async update(id: number, dados: any) {
        const agendamento = await db(bd).where({ id }).first()
        if (!agendamento) {
            throw new Error('Agendamento não Encontrado!')
        }

        const atualização = {
            data: dados.data ?? agendamento.data,
            hora: dados.hora ?? agendamento.hora
        }

        return await db(bd).where({ id }).update(atualização)
    }

    async deletar(id: number) {
        try {
            return await db(bd).where({ id }).delete();
        } catch (error: any) {
            new Error(error.message)
        }
    }

    async getInfoCompletaFiltro(filtro: string, valor: string | number) {

        try {
            const item = await db('agendamento as ag')
                .leftJoin('exame as e', 'ag.id', '=', 'e.id')
                .leftJoin('tipoExame as tpe', 'e.tipoExame', '=', 'tpe.id')
                .leftJoin('paciente as p', 'e.id_paciente', '=', 'p.id')
                .leftJoin('atendente as at', 'ag.id_atendente', '=', 'at.cod')
                .leftJoin('perfil as perfil_at', 'at.id_perfil', '=', 'perfil_at.id')
                .leftJoin('unidade as u', 'ag.id_unidade', '=', 'u.id')
                .select(
                    'ag.id as id_ag',
                    'ag.dt_criacao',
                    'ag.data as dt_prevista',
                    'ag.hora as hora_prevista',
                    'tpe.cod as exame',
                    'e.boletim_ocorrencia as bo',
                    'e.status',
                    'e.obs as obs_exame',
                    'p.id as id_paciente',
                    'p.nome as paciente',
                    'p.cpf',
                    'p.dt_nasc',
                    'p.genero',
                    'p.endereco',
                    'p.telefone',
                    'p.observacao as obs_paciente',
                    'perfil_at.nome as atendente',
                    'u.nome as unidade'
                )
                .where(filtro, '=', valor);
            return item
        } catch (error: any) {
            throw new Error(error.message)
        }
    }
}