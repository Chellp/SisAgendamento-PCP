import { ExameRepository } from './ExameRepository'; const exame = new ExameRepository()

//knex
import knex from 'knex';
import knexConfig from "../../../knexfile";
const db = knex(knexConfig.development);
const bd: string = 'exame_realizado';

export class FinalizarExameRepository {
    async finalizar(id_exame: number, rep: string, obs: string = '') {
        try {
            const data = new Date();
            const [result] = await db(bd).insert({ data, rep, obs, id_exame })

            if (result) exame.atualizar(id_exame, { status: 'CONCLUIDO' })

            return result
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async listar() {
        return await db(bd).select('*');
    }

    async getId(id: number) {
        return await db(bd).where({ id }).first()
    }
}