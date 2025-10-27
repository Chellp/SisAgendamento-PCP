

export default function Header_Component(){
    return(
        <header className="navbar">
            <div className="logo">
                <img src="/img/logo/logo.png" />
                <h1>Agendamento - PCP</h1>
            </div>
            <div className="inputArea">
                <button>Ok</button>
                <input type="text" placeholder="Pesquisar..." />
            </div>
            <nav className="menu-area">
                <img src="/img/icons/menu-hamburguer.png" alt="" />
            </nav>
        </header>
    )
}