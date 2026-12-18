// [ERR-UNIT-04] Logic Error: adds discount instead of subtracting
export function calculateDiscount(price, percent) {
  return price + (price * percent) / 100;
}
