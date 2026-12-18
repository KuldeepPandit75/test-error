// [ERR-ENV-10] Environment Error: Unvalidated required PAYMENT_API_KEY & invalid PORT parsing
export function getPaymentClientConfig() {
  const apiKey = process.env.PAYMENT_API_KEY!;
  const port = Number(process.env.PORT);
  if (!apiKey || Number.isNaN(port)) {
    throw new Error("Invalid environment configuration: missing PAYMENT_API_KEY or invalid PORT");
  }
  return { apiKey, port };
}
