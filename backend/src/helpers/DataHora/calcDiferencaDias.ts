export default function diferencaDias(data1: string, data2: string): number {
  // Converte as strings em objetos Date
  const dt1 = new Date(data1);
  const dt2 = new Date(data2);

  // Calcula a diferença em milissegundos
  const diffMs = Math.abs(dt2.getTime() - dt1.getTime());

  // Converte milissegundos para dias
  const diffDias = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return diffDias;
}
