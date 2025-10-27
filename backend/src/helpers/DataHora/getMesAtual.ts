export default function getMesAtual(): { primeiroDia: string, ultimoDia: string } {
    const hoje = new Date();

    // Primeiro dia do mês: sempre no dia 1 do mês
    const primeiroDia = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    primeiroDia.setHours(0, 0, 0, 0);  // Ajusta para 00:00:00 do primeiro dia

    // Último dia do mês: precisamos pegar o último dia do mês atual
    const ultimoDia = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0);
    ultimoDia.setHours(23, 59, 59, 999);  // Ajusta para 23:59:59 do último dia

    // Retorna as datas no formato ISO (YYYY-MM-DD)
    return {
        primeiroDia: primeiroDia.toISOString().split('T')[0],
        ultimoDia: ultimoDia.toISOString().split('T')[0]
    };
}