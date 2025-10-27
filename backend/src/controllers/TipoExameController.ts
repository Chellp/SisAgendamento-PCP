import { MsgController } from "."; const msg = new MsgController('Tipo de Exame')
export default class TipoExameController {
    tipoExameRepository: any
    constructor(tipoExameRepository: any) {
        this.tipoExameRepository = tipoExameRepository
    }

    async criar(req: any, res: any) {
        try {
            const { cod, nome } = req.body;
            await this.tipoExameRepository.criar(cod, nome);
            res.status(201).json(msg.criado());
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getID(req: any, res: any) {
        const { id } = req.params
        const item = await this.tipoExameRepository.getID(id)
        res.status(200).json(item)
    }

    async getCod(req: any, res: any) {
        const { cod } = req.params
        const item = await this.tipoExameRepository.getCod(cod)
        res.status(200).json(item)
    }

    async listar(req: any, res: any) {
        const lista = await this.tipoExameRepository.listar()
        res.status(200).json(lista)
    }

    async update(req: any, res: any) {
        try {
            const { id } = req.params;
            const { cod, nome } = req.body;

            const dados = {
                cod: cod,
                nome: nome
            }

            await this.tipoExameRepository.update(id, dados)
            res.status(200).json(msg.atualizado())

        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async deletar(req: any, res: any) {
        try {
            const { id } = req.params;
            await this.tipoExameRepository.deletar(id)
            res.status(204).json(msg.removido())
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

}