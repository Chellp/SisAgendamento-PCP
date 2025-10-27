import AdmRepository from '../../repositories/simples/perfis/AdmRepository'; const admRepository = new AdmRepository();
import { AtendenteRepository } from '../../repositories/simples/perfis/AtendenteRepository'; const atendenteRepository = new AtendenteRepository();
import { DiretorRepository } from '../../repositories/simples/perfis/DiretorRepository'; const diretorRepository = new DiretorRepository();

// Tipo para validar a requisição
export interface IPerfil {
    matricula: string;
    nome: string;
    status: boolean;
    id_unidade: number;
    id_perfil?: number;
    tipoPerfil?: string
}

interface Requisicao {
    dados: {
        tipo_perfil: string;
        perfil: IPerfil;
        add?: any
    };
}


import { MsgController } from ".."; const msg = new MsgController('Perfil');

export class PerfilController {

    perfilRepository: any;

    constructor(perfilRepository: any) {
        this.perfilRepository = perfilRepository
    }

    async criar(req: any, res: any) {
        try {
            const { tipo_perfil, perfil, add }: Requisicao['dados'] = req.body.dados;

            const criarPerfil = await this.criarPerfil(tipo_perfil, perfil, add)

            if (!criarPerfil) throw new Error('Erro ao criar Perfil')

            res.status(201).json(msg.criado())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async criarPerfil(tipo_perfil: string, dados: any, add?: any) {
        let perfil
        if (tipo_perfil === "DIRETOR") {
            perfil = await diretorRepository.criar(dados, tipo_perfil);

        } else if (tipo_perfil === "ADMINISTRADOR") {
            perfil = await admRepository.criar(dados, tipo_perfil);

        } else if (tipo_perfil === "ATENDENTE") {
            perfil = await atendenteRepository.criar(dados, tipo_perfil)

        } else {
            throw new Error(`Tipo de Perfil Inválido: ${tipo_perfil}`)
        }
        return { perfil, tipo_perfil }
    }

    async getId(req: any, res: any) { //Aceita mais de um registro
        const { id } = req.body;
        try {
            const perfil = await this.perfilRepository.getID(id);
            if (!perfil.ok) {
                res.status(500).json(perfil)
                throw new Error(`Erro ao buscar Nome: ${perfil.status} ${perfil.statusText}`);
            }
            res.status(200).json(perfil);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async getNome(req: any, res: any) { //Aceita mais de um registro
        const { nome } = req.body;
        try {
            const perfil = await this.perfilRepository.getNome(nome);
            if (!perfil.ok) {
                res.status(500).json(perfil)
                throw new Error(`Erro ao buscar Nome: ${perfil.status} ${perfil.statusText}`);
            }
            res.status(200).json(perfil);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async getMatricula(req: any, res: any) {
        const { matricula } = req.body;
        try {
            const perfil = await this.perfilRepository.getMatricula(matricula);
            if (!perfil.ok) {
                res.status(500).json(perfil)
                throw new Error(`Erro ao buscar Matricula: ${perfil.status} ${perfil.statusText}`);
            }
            res.status(200).json(perfil);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async getStatus(req: any, res: any) { //Aceita mais de um registro
        const { status } = req.body;
        try {
            const perfil = await this.perfilRepository.getStatus(status);
            if (!perfil.ok) {
                res.status(500).json(perfil)
                throw new Error(`Erro ao buscar Status: ${perfil.status} ${perfil.statusText}`);
            }
            res.status(200).json(perfil);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async getUnidade(req: any, res: any) { //Aceita mais de um registro
        const { unidade } = req.body;
        try {
            const perfil = await this.perfilRepository.getUnidade(unidade);
            if (!perfil.ok) {
                res.status(500).json(perfil)
                throw new Error(`Erro ao buscar Unidade: ${perfil.status} ${perfil.statusText}`);
            }
            res.status(200).json(perfil);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async getTipoPerfil(req: any, res: any) { //Aceita mais de um registro
        const { tipoPerfil } = req.body;
        try {
            const perfil = await this.perfilRepository.getTipoPerfil(tipoPerfil);
            if (!perfil.ok) {
                res.status(500).json(perfil)
                throw new Error(`Erro ao buscar Status: ${perfil.status} ${perfil.statusText}`);
            }
            res.status(200).json(perfil);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async listar(req: any, res: any) {
        const lista = await this.perfilRepository.listar()
        res.status(200).json(lista);
    }

    // uso restrito
    async update(req: any, res: any) {
        try {
            const { id, tipoPerfil } = req.params;
            const { nome, status, unidade } = req.body;

            // Validação do tipoPerfil
            const tiposValidos = ['ATENDENTE', 'ADMINISTRADOR', 'DIRETOR'];
            if (!tiposValidos.includes(tipoPerfil)) {
                return res.status(400).json({ message: `Tipo de Perfil inválido: ${tipoPerfil}` });
            }

            const dados = {
                nome: nome,
                status: status,
                unidade: unidade
            }

            switch (tipoPerfil) {
                case 'ATENDENTE':
                    await atendenteRepository.update(id, dados);
                    break;

                case 'ADMINISTRADOR':
                    const adm = await admRepository.update(id, dados);
                    break;

                case 'DIRETOR':
                    await diretorRepository.update(id, dados);
                    break;

                default:
                    throw new Error(`Tipo de Perfil não encontrado ou inválido: ${tipoPerfil}`)
            }

            res.status(201).json(msg.atualizado())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    // uso restrito
    async deletar(req: any, res: any) {
        try {
            const { id } = req.params;
            await this.perfilRepository.deletar(id)
            res.status(204).json(msg.removido())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }
}