//knex
import knex from 'knex';
import knexConfig from "../../../knexfile";
const db = knex(knexConfig.development);
const bd: string = 'tipoExame';

export default class TipoExameRepository {
    async criar(cod: string, nome: string) {
        try {
            const [result] = await db(bd).insert({ cod, nome })
            return result
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async listar() {
        try {
            return await db(bd).select('*');
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async getID(id: number) {
        try {
            return await db(bd).where({ id }).first();
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async getCod(cod: string) {
        try {
            return await db(bd).where({ cod }).first();
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async atualizar(id: number, dados: any) {
        try {
            const tp_exame = await db(bd).where({ id }).first();
            if (!tp_exame) {
                throw new Error('Tipo de tp_exame não Encontrado!')
            }

            const update = {
                cod: dados.cod ?? tp_exame.cod,
                nome: dados.nome ?? tp_exame.nome
            }

            return await db(bd).where({ id }).update(update)
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async deletar(id: number) {
        try {
            return await db(bd).where({ id }).delete();
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

}