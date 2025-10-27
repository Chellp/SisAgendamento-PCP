

export default class DataRepository {
    DataService: any
    lista: any[]
    constructor(dataService: any) {
        this.DataService = dataService
        this.lista = dataService.dados.lista
    }

    listar() {
        return this.lista;
    }

    gerarId() {
        const lista = this.listar();
        return lista.length + 1
    }

    //cadastrar
    cadastrar(item: any) {
        const id = this.gerarId();
        const paciente = {
            idChegada: id,
            dados: { ...item }
        }

        this.lista.push(paciente);
        this.DataService.dados.lista = this.lista;
        this.DataService.salvarDados(this.DataService.dados);
    }
}