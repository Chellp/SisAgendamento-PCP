import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

//Repositorios
import AdmRepository from '../../repositories/simples/perfis/AdmRepository'; const admRepository = new AdmRepository();
import { AtendenteRepository } from '../../repositories/simples/perfis/AtendenteRepository'; const atendenteRepository = new AtendenteRepository();
import { DiretorRepository } from '../../repositories/simples/perfis/DiretorRepository'; const diretorRepository = new DiretorRepository();

//Interfaces
import type { InterfaceInfoPerfil } from "../../models/interfaces/InterfacePerfil";
import type { InterfaceInfoUsuario } from "../../models/interfaces/InterfaceInfoUsuario";

import { MsgController } from "..";
const msg = new MsgController('Usuario');

export interface DadosCriarUsuario {
    usuario: InterfaceInfoUsuario,
    perfil: InterfaceInfoPerfil,
    add?: any
}

// Chave secreta para assinar o JWT
const JWT_SECRET = 'minha_chave_super_secreta';  // Em produção, use variáveis de ambiente para isso!


export class UsuarioController {

    usuarioRepository: any;

    constructor(usuarioRepository: any) {
        this.usuarioRepository = usuarioRepository
    }

    async criar(req: any, res: any) {
        try {
            const dados: DadosCriarUsuario = req.body;
            const tipoPerfil = dados.perfil.tipoPerfil;
            let id_perfil: any
            switch (tipoPerfil) {
                case 'ATENDENTE':
                    id_perfil = await atendenteRepository.criar(dados, tipoPerfil)
                    break;
                case 'ADMINISTRADOR':
                    id_perfil = await admRepository.criar(dados.perfil, tipoPerfil)
                    break;
                case 'DIRETOR':
                    id_perfil = await diretorRepository.criar(dados, tipoPerfil);
                    break;
                default:
                    throw new Error(`Tipo de perfil Inválido: ${tipoPerfil}`)
            }
            const usuario = await this.usuarioRepository.criar(dados.usuario.email, dados.usuario.senha, id_perfil);
            if (!usuario) return res.status(401).json({ message: 'Usuário não Encontrado' });


            // Gerar o token JWT
            const payload = {
                userId: usuario,       // ID do usuário
                username: dados.perfil.nome,   // Nome de usuário
            };

            // Gerar o token
            const token = jwt.sign(payload, JWT_SECRET, {
                expiresIn: '1h',  // O token vai expirar em 1 hora
            });

            res.status(200).json({ message: 'Cadastro realizado!', token });
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async listar(req: any, res: any) {
        const lista = await this.usuarioRepository.listar()
        res.status(200).json(lista)
    }

    async getID(req: any, res: any) {
        try {
            const { id } = req.params;
            const usuario = await this.usuarioRepository.getID(id)

            res.status(200).json(usuario)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getEmail(req: any, res: any) {
        try {
            const { email } = req.body;
            const usuario = await this.usuarioRepository.getEmail(email)
            res.status(200).json(usuario)
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async update(req: any, res: any) {
        try {
            const { id } = req.params;
            const { email, senha } = req.body;
            const dados = {
                email: email,
                senha: senha,
            }
            await this.usuarioRepository.update(id, dados)
            res.status(201).json(msg.atualizado())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async deletar(req: any, res: any) {
        try {
            const { id } = req.params;
            await this.usuarioRepository.deletar(id)
            res.status(204).json(msg.removido())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }
}