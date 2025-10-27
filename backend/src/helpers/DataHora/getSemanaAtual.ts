export default function getSemanaAtual(): { domingo: string, sabado: string } {
    const hoje = new Date();
    
    const diaSemana = hoje.getDay();

    const diffDomingo = diaSemana;  
    const domingo = new Date(hoje); 
    domingo.setDate(hoje.getDate() - diffDomingo);
    domingo.setHours(0, 0, 0, 0); 
    
    const diffSabado = 6 - diaSemana;  
    const sabado = new Date(hoje);
    sabado.setDate(hoje.getDate() + diffSabado);
    sabado.setHours(23, 59, 59, 999);

    return {
        domingo: domingo.toISOString().split('T')[0],
        sabado: sabado.toISOString().split('T')[0]
    };
}
