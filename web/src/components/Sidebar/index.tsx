


export default function Sidebar_Component() {
    return (
        <nav className="sidebar">
            <ul>
                <li className="principal">
                    Agendamento
                </li>
                <li>Criar</li>
            </ul>
            <ul>
                <li className="principal">
                    Exames
                </li>
                <li>Concluídos</li>
                <li>Cancelados</li>
                <li>Pendentes</li>
            </ul>
        </nav>
    )
}