export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function formatInstallment(total: number, installments = 6): string {
  const value = total / installments;
  return `${installments}x de ${formatBRL(value)} sem juros`;
}
