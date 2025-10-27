import { UsuarioRepository } from './UsuarioRepository'; const usuarioRep = new UsuarioRepository()
import { PerfilRepository } from '../perfis/PerfilRepository'; const perfilRep = new PerfilRepository()
import { PerfilController } from '../../../controllers/perfis/PerfilController'; const pController = new PerfilController(perfilRep)
import AdmRepository from '../perfis/AdmRepository'; const admRep = new AdmRepository();
import { DiretorRepository } from '../perfis/DiretorRepository'; const diretorRep = new DiretorRepository();
import { AtendenteRepository } from '../perfis/AtendenteRepository'; const atendenteRep = new AtendenteRepository()

//Interfaces
import type { DadosCriarUsuario } from '../../../controllers/auth/UsuarioController';

//Funções

//knex
import knex from 'knex';
import knexConfig from "../../../knexfile";

const db = knex(knexConfig.development);
const bd: string = 'usuarios'


export default class AuthRepository {
    async cadastrar(DataUser: DadosCriarUsuario) {
        const tipoPerfil = DataUser.perfil.tipoPerfil;
        const perfil = DataUser.perfil;
        const dtUsuario = DataUser.usuario
        const criarTipoPerfil = await pController.criarPerfil(tipoPerfil, perfil)

        let idTipoPerfil
        switch (criarTipoPerfil.tipo_perfil) {
            case 'DIRETOR':
                idTipoPerfil = await diretorRep.getTipoPerfilID(criarTipoPerfil.perfil)
                break;
            case 'ADMINISTRADOR':
                idTipoPerfil = await admRep.getTipoPerfilID(criarTipoPerfil.perfil)
                break;
            case 'ATENDENTE':
                idTipoPerfil = await atendenteRep.getTipoPerfilID(criarTipoPerfil.perfil)
                break;
            default:
                throw new Error('Tipo de perfil inválido.')
        }

        idTipoPerfil = idTipoPerfil.id_perfil
        const user = await usuarioRep.criar({ email: dtUsuario.email, senha: dtUsuario.senha, id_perfil: idTipoPerfil })
        return user;
    }

    async getPerfil(id_perfil: number) {
        const perfil = await db('perfil').select('id', 'nome', 'tipo_perfil').where({ id: id_perfil }).first();
        return perfil
    }

    async login(userData: { email: string, senha: string }) {
        const user = await db(bd).where({ email: userData.email, senha: userData.senha }).first()
        return user
    }
}