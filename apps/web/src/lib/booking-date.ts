// Junta o mês e o dia escolhidos no calendário em "AAAA-MM-DD". Devolve "" se ainda não há dia.
// A data é a do serviço (hora de parede de Luanda): não passa por conversões de fuso.
export function bookingDateOf(month: Date, day: number): string {
  if (day <= 0) return "";
  const mm = String(month.getMonth() + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${month.getFullYear()}-${mm}-${dd}`;
}
