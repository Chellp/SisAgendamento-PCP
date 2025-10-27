import { MsgController } from ".."; const msg = new MsgController('Paciente');
import type { dadosPacienteInterface, dadosUpdatePacienteInterface } from "../../models/interfaces/InterfacePaciente";
import FormatarCaracteresHelper from "../../helpers/FormatarCaracteresHelper";

const caracter = new FormatarCaracteresHelper()

export class PacienteController {

    pacienteRepository: any;

    constructor(pacienteRepository: any) {
        this.pacienteRepository = pacienteRepository
    }

    async criar(req: any, res: any) {
        try {
            const dados: dadosPacienteInterface = req.body;
            const paciente = await this.pacienteRepository.criar(dados)
            //alert(msg.criado())
            res.status(201).json(paciente)
        } catch (error: any) {
            console.log('Erro ao criar o paciente: ', error);
            throw new Error(error.message)
        }
    }

    async listar(req: any, res: any) {
        const lista = await this.pacienteRepository.listar()
        res.status(200).json(lista)
    }

    async getID(req: any, res: any) {
        const { id } = req.params;
        const paciente = await this.pacienteRepository.getID(id);
        res.status(200).json(paciente);
    }

    async getCPF(req: any, res: any) {
        const { cpf } = req.body;
        try {
            const paciente = await this.pacienteRepository.getCPF(cpf);
            //const paciente = await this.pacienteRepository.getCPF(caracter.removerTodosCaracteresEspeciais(cpf));
            if (!paciente.ok) {
                res.status(500).json(paciente)
                throw new Error(`Erro ao buscar CPF: ${paciente.status} ${paciente.statusText}`);
            }
            res.status(200).json(paciente);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async getTelefone(req: any, res: any) { //Aceita mais de um registro
        const { telefone } = req.body;
        try {
            const paciente = await this.pacienteRepository.getTelefone(telefone);
            //const paciente = await this.pacienteRepository.getTelefone(caracter.removerTodosCaracteresEspeciais(cpf));
            if (!paciente.ok) {
                res.status(500).json(paciente)
                throw new Error(`Erro ao buscar Telefone: ${paciente.status} ${paciente.statusText}`);
            }
            res.status(200).json(paciente);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async getNome(req: any, res: any) { //Aceita mais de um registro
        const { nome } = req.body;
        try {
            const paciente = await this.pacienteRepository.getNome(nome);
            if (!paciente.ok) {
                res.status(500).json(paciente)
                throw new Error(`Erro ao buscar Nome: ${paciente.status} ${paciente.statusText}`);
            }
            res.status(200).json(paciente);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async getNasc(req: any, res: any) { //Aceita mais de um registro
        const { nasc } = req.body;
        try {
            const paciente = await this.pacienteRepository.getNasc(nasc);
            if (!paciente.ok) {
                res.status(500).json(paciente)
                throw new Error(`Erro ao buscar Data de Nascimento: ${paciente.status} ${paciente.statusText}`);
            }
            res.status(200).json(paciente);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async getGenero(req: any, res: any) { //Aceita mais de um registro
        const { genero } = req.body;
        try {
            const paciente = await this.pacienteRepository.getGenero(genero);
            if (!paciente.ok) {
                res.status(500).json(paciente)
                throw new Error(`Erro ao buscar Genero: ${paciente.status} ${paciente.statusText}`);
            }
            res.status(200).json(paciente);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async getObs(req: any, res: any) { //Aceita mais de um registro
        const { obs } = req.body;
        try {
            const paciente = await this.pacienteRepository.getObs(obs);
            if (!paciente.ok) {
                res.status(500).json(paciente)
                throw new Error(`Erro ao buscar Observacao: ${paciente.status} ${paciente.statusText}`);
            }
            res.status(200).json(paciente);

        } catch (error: any) {
            return res.status(500).json({ error: 'Erro interno no servidor', message: error.message });
        }
    }

    async update(req: any, res: any) {
        try {
            const { id } = req.params;
            const dados: dadosUpdatePacienteInterface = req.body;
            await this.pacienteRepository.update(id, dados);

            res.status(201).json(msg.atualizado())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async deletar(req: any, res: any) {
        try {
            const { id } = req.params;
            await this.pacienteRepository.deletar(id)
            res.status(204).json(msg.removido())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }
}