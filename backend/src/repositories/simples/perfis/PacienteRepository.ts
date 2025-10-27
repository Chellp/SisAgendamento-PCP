import { dadosPacienteInterface, dadosUpdatePacienteInterface } from "../../../models/interfaces/InterfacePaciente";

//knex
import knex from 'knex';
import knexConfig from "../../../knexfile";
const db = knex(knexConfig.development);
const bd: string = 'paciente'

export class PacienteRepository {
    async criar(dados: dadosPacienteInterface) {
        try {
            const [result] = await db(bd).insert({
                cpf: dados.cpf,
                nome: dados.nome,
                dt_nasc: dados.dt_nasc,
                genero: dados.genero,
                endereco: dados.endereco,
                telefone: dados.telefone,
                observacao: dados.observacao
            })
            return result
        } catch (error: any) {
            console.log('Erro no ao Criar Paciente - repository: ', error);
            throw new Error(error.message)
        }
    }

    async getID(id: number) {
        return await db(bd).where({ id }).first();
    }

    async getCPF(cpf: string) {
        return await db(bd).where({ cpf }).first();
    }

    async getTelefone(telefone: string) {
        return await db(bd).where({ telefone });
    }

    async getNome(nome: string) {
        return await db(bd).where({ nome });
    }

    async getNasc(dt_nasc: string) {
        return await db(bd).where({ dt_nasc });
    }

    async getGenero(genero: string) {
        return await db(bd).where({ genero });
    }

    async getObs(observacao: string) {
        return await db(bd).where({ observacao });
    }

    async listar() {
        return await db(bd).select('*')
    }

    async update(id: number, dados: dadosPacienteInterface) {
        const paciente = await this.getID(id);

        if (!paciente) {
            throw new Error('Paciente não Encontrado');
        }

        const atualizacao = {
            nome: dados.nome ?? paciente.nome,
            endereco: dados.endereco ?? paciente.endereco,
            telefone: dados.telefone ?? paciente.telefone,
            observacao: dados.observacao ?? paciente.observacao
        }

        return await db(bd).where({ id }).update(atualizacao);
    }

    async deletar(id: number) {
        try {
            return await db(bd).where({ id }).delete();
        } catch (error) {
            throw new Error('Erro ao deletar Paciente')
        }
    }
}