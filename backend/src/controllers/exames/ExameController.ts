import { MsgController } from ".."; const msg = new MsgController('Exame')

export class ExameController {

    exameRepository: any;

    constructor(exameRepository: any) {
        this.exameRepository = exameRepository
    }

    async criar(req: any, res: any) {
        try {
            const { boletim_ocorrencia, tipo_exame, status, obs, id_paciente, id_agendamento } = req.body;
            await this.exameRepository.criar(boletim_ocorrencia, tipo_exame, status, obs, id_paciente, id_agendamento)
            res.status(201).json(msg.criado())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getID(req: any, res: any) {
        const { id } = req.params 
        const item = await this.exameRepository.getID(id)
        res.status(200).json(item)
    }

    async listar(req: any, res: any) {
        const lista = await this.exameRepository.listar()
        res.status(200).json(lista)
    }

    async getDataAtendimento(req: any, res: any) {
        const { data } = req.body
        const lista = await this.exameRepository.getDataAtendimento(data)
        res.status(200).json(lista)
    }

    async getStatus(req: any, res: any) {      
        const { status } = req.body;      
        const lista = await this.exameRepository.getStatus(status.toUpperCase())
        res.status(200).json(lista)
    }

    async getBO(req: any, res: any) {
        const { boletim } = req.body
        const lista = await this.exameRepository.getBO(boletim)
        res.status(200).json(lista)
    }

    async getPaciente(req: any, res: any) {
        const { paciente } = req.body
        const lista = await this.exameRepository.getPaciente(paciente)
        res.status(200).json(lista)
    }

    async getTipoExame(req: any, res: any) {
        const { tipoExame } = req.body
        const lista = await this.exameRepository.getTipoExame(tipoExame)
        res.status(200).json(lista)
    }

    async update(req: any, res: any) {
        try {
            const { id } = req.params;
            const { status, obs } = req.body;

            const dados = {
                status: status,
                obs: obs
            }

            await this.exameRepository.update(id, dados)
            res.status(200).json(msg.atualizado())

        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async deletar(req: any, res: any) {
        try {
            const { id } = req.params;
            await this.exameRepository.deletar(id)
            res.status(204).json(msg.removido())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }
}