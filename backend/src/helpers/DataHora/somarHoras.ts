export default function somaHoras(hora1: string, hora2: string): string {
  // Converte a hora em minutos
  const [h1, m1] = hora1.split(':').map(Number);
  const [h2, m2] = hora2.split(':').map(Number);

  const totalMinutos = (h1 * 60 + m1) + (h2 * 60 + m2);

  // Converte de volta para horas e minutos
  const horas = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;

  // Formata com zero à esquerda
  const horasStr = horas.toString().padStart(2, '0');
  const minutosStr = minutos.toString().padStart(2, '0');

  return `${horasStr}:${minutosStr}`;
}

// Teste
console.log(somaHoras("15:00", "7:30")); // "22:30"