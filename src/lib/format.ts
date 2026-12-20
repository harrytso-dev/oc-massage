export function formatPrice(gbp: number): string {
  return `£${gbp % 1 === 0 ? gbp : gbp.toFixed(2)}`;
}

export function formatDuration(minutes: number): string {
  return `${minutes} min`;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
