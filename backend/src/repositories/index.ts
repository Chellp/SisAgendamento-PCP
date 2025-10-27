
//knex
import knex from 'knex';
import knexConfig from "../knexfile";
const db = knex(knexConfig.development);

export default class FuncoesRepository {

    bd: string

    constructor(bd: string) {
        this.bd = bd
    }

    async getDia(col: string, dia: number) {
        return await db(this.bd).whereRaw(`strftime('%d', ${col}) = ?`, [dia])
    }

    async getMes(col: string, mes: number) {
        return await db(this.bd).whereRaw(`strftime('%m', ${col}) = ?`, [mes])
    }

    async getAno(col: string, ano: number) {
        return await db(this.bd).whereRaw(`strftime('%y', ${col}) = ?`, [ano])
    }

    async getQtdHoras(col: string, horas: number) {
        const i = (horas < 0 ? `-${Math.abs(horas)}` : `+${horas}`)
        return await db(this.bd).where(`${col}`, '>=', db.raw(`datetime('now', '${i} hours')`))
    }

    async getQtdDias(col: string, dias: number) {
        const i = (dias < 0 ? `-${Math.abs(dias)}` : `+${dias}`)
        return await db(this.bd).where(`${col}`, '>=', db.raw(`date('now', '${i} days')`));
    }

    async getQtdMeses(col: string, mes: number) {
        const i = (mes < 0 ? `-${Math.abs(mes)}` : `+${mes}`)
        return await db(this.bd).where(`${col}`, '>=', db.raw(`date('now', '${i} months')`));
    }

    async getQtdAnos(col: string, ano: number) {
        const i = (ano < 0 ? `-${Math.abs(ano)}` : `+${ano}`)
        return await db(this.bd).where(`${col}`, '>=', db.raw(`date('now', '${i} years')`));
    }

    async getDiaMes(col: string, dia: number, mes: number) {
        return await db(this.bd)
            .whereRaw(`strftime('%d', ${col}) = ?`, [dia])
            .andWhereRaw(`strftime('%m', ${col}) = ?`, [mes]);
    }

    async getMesAno(col: string, mes: number, ano: number) {
        return await db(this.bd)
            .whereRaw(`strftime('%m', ${col}) = ?`, [mes])
            .andWhereRaw(`strftime('%y', ${col}) = ?`, [ano]);
    }

    // intervalos

    async getIntervalo(col: string, inicio: string, fim: string) {
        return await db(this.bd).whereBetween(`${col}`, [inicio, fim]);
    }

    async getIntervaloMeses(col: string, mesInicio: number, mesFim: number, ano: number) {
        const dataInicio = `${ano}-${String(mesInicio).padStart(2, '0')}-01`;
        const dataFim = `${ano}-${String(mesFim).padStart(2, '0')}-31`;
        try {
            const ag = await this.getIntervalo(col, dataInicio, dataFim)
            return ag;
        } catch (error) {
            console.error('Erro ao buscar agendamentos:', error);
            throw error;
        }
    }

    async getIntervaloAnos(col: string, anoInicio: number, anoFim: number) {
        const dataInicio = `${anoInicio}-01-01`;
        const dataFim = `${anoFim}-12-31`;
        try {
            const ag = await this.getIntervalo(col, dataInicio, dataFim)
            return ag;
        } catch (error) {
            console.error('Erro ao buscar agendamentos:', error);
            throw error;
        }
    }
}