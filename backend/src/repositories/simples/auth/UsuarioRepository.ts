import { IPerfil } from '../../../controllers/perfis/PerfilController';
//knex
import knex from 'knex';
import knexConfig from "../../../knexfile";

const db = knex(knexConfig.development);
const bd: string = 'usuarios'

interface dados {
    email: string,
    senha: string,
    id_perfil: number,
}

export class UsuarioRepository {
    async criar(dados: dados) {
        try {
            const [result] = await db(bd).insert({
                email: dados.email,
                senha: dados.senha,
                id_perfil: dados.id_perfil,
            });
            return result
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async listar() {
        //return await db(bd).select('email', 'id_perfil');
        return await db(bd).select("*");
    }

    async getID(id: number) {
        try {
            const perfil = await db(bd).where({ id }).first();
            return perfil
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async getEmail(email: string) {
        try {
            const perfil = await db(bd).where({ email }).first();
            return perfil
        } catch (error: any) {
            throw new Error(error.message);
        }
    }

    async update(id: number, dados: any) {
        const usuario = await this.getID(id);
        if (!usuario) {
            throw new Error('Usuário não Encontrado');
        }

        const atualizacao = {
            email: dados.email ?? usuario.email,
            senha: dados.senha ?? usuario.senha,
        }
        return await db(bd).where({ id }).update(atualizacao);
    }

    async deletar(id: number) {
        try {
            return await db(bd).where({ id }).delete();
        } catch (error) {
            throw new Error('Erro ao deletar Usuário');
        }
    }

}