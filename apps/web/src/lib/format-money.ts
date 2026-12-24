// Formata kwanzas inteiros com ponto como separador de milhares (ex.: 2500 -> "2.500").
export function formatKwanzas(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Lê o texto de um campo de preço (ex.: "2.500" ou "2500") como número inteiro.
export function parseKwanzas(text: string): number {
  return Number(text.replace(/\D/g, ""));
}
