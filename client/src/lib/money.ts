// Shop money rules (the same rules will run on the server in Phase 6).
export const FREE_SHIPPING_FROM = 200; // AED
export const SHIPPING_FEE = 15; // AED
export const VAT_RATE = 0.05; // 5% UAE VAT

const round2 = (n: number) => Math.round(n * 100) / 100;

export function computeTotals(subtotal: number) {
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const vat = round2(subtotal * VAT_RATE);
  return { subtotal, shipping, vat, total: round2(subtotal + shipping + vat) };
}
