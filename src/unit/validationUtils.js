// Buggy validation/commerce implementations for unit test failure cases ERR-UNIT-13 through ERR-UNIT-15

export function isValidEmail(email) {
  return email.length > 0; // [ERR-UNIT-13] Bug: accepts strings without '@' or domain
}

export function calculateDiscount(price, percent) {
  return price + (price * percent) / 100; // [ERR-UNIT-14] Bug: adds discount instead of subtracting
}

export function formatCurrency(amount) {
  return `$${amount}`; // [ERR-UNIT-15] Bug: missing .toFixed(2) formatting
}
