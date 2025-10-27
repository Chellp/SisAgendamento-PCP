

export default function CriarAgendamento_Page() {
    return (
        <main className="content">
            <form>
                <fieldset>
                    <div className="input-area">
                        <label htmlFor="boletim_ocorrencia">Boletim de Ocorrênca</label>
                        <input type="text" id="boletim_ocorrencia" name="boletim_ocorrencia" />
                    </div>

                    <div className="input-area">
                        <label htmlFor="cpf">CPF</label>
                    </div>

                    <div className="input-area">
                        <label htmlFor="nome_completo">Nome Completo:</label>
                        <input type="text" name="nome_completo" id="nome_completo" />
                    </div>

                    <div className="input-area radio">

                    </div>

                    <div className="input-area">
                        <label htmlFor="dt_nascimento"></label>
                        <input type="date" name="dt_nascimento" id="dt_nascimento" />
                    </div>

                    <div className="input-area select">
                        <label htmlFor="tipoExame">
                            <option value="adcautelam">Ad Cautelam</option>
                            <option value="violenciasexual">Verificação de Violência Sexual</option>
                        </label>
                    </div>

                </fieldset>
            </form>
        </main>
    )
}