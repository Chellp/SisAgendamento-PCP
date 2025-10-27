import { MsgController } from "."; const msg = new MsgController('Lista de Chegada')

export default class DataController {
    dataRepository: any
    constructor(dataRepository: any) {
        this.dataRepository = dataRepository
    }

    listar(req: any, res: any) {
        const item = this.dataRepository.listar()
        res.status(200).json(item)
    }

    criar(req: any, res: any) {
        const { dados } = req.body
        const item = this.dataRepository.cadastrar(dados)
        res.status(201).json(item)
    }
}