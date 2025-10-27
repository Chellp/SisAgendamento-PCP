import fs from "fs";
import path from "path";

export default class ListaChegada_DataService {
    FILE_PATH: any
    dados: any
    constructor(nome_paciente: string, data: string) {
        this.FILE_PATH = path.join(__dirname, `./data/${data}/${nome_paciente}`);
        this.dados = this.carregarDados();
    }

    private carregarDados() {
        if (!fs.existsSync(this.FILE_PATH)) {
            fs.writeFileSync(this.FILE_PATH, JSON.stringify({ lista: [] }, null, 2));
        }
        try {
            return JSON.parse(fs.readFileSync(this.FILE_PATH, 'utf-8'))
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
            return { lista: [] }; // Retorna uma lista vazia em caso de erro
        }
    }

    salvarDados(data: any) {
        try {
            // Salva a estrutura com a chave lista contendo o array de objetos
            fs.writeFileSync(this.FILE_PATH, JSON.stringify(data, null, 2));
        } catch (error) {
            console.error('Erro ao salvar dados:', error);
        }
    }

}
