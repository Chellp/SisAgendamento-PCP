
export default class FinalizarExameController {
    finalizarExameRepository: any
    constructor(finalizarExameRepository: any) {
        this.finalizarExameRepository = finalizarExameRepository
    }

    async finalizar(req: any, res: any) {
        try {
            const { id_exame, rep, obs } = req.body;
            await this.finalizarExameRepository.finalizar(id_exame, rep, obs)
            res.status(201).json('Exame Finalizado!')
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async listar(req: any, res: any) {
        const lista = await this.finalizarExameRepository.listar()
        res.status(200).json(lista)
    }

    async getId(req: any, res: any) {
        const { id } = req.body 
        const item = await this.finalizarExameRepository.getId(id)
        res.status(200).json(item)
    }

}