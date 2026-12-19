// Datas dos posts são guardadas em UTC; formatar em UTC evita o dia "voltar" por fuso horário.
export function formatarData(data: Date, mes: 'short' | 'long' = 'long'): string {
  return data.toLocaleDateString('pt-BR', { timeZone: 'UTC', day: '2-digit', month: mes, year: 'numeric' });
}
