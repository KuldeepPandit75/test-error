// [ERR-INT-08] Integration Error: Webhook verifier compares sha256 digest against 'sha1=' prefix
import crypto from "crypto";

export function verifyWebhookSignatureBroken(payload: string, secret: string, headerSig: string): boolean {
  const digest = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  const expected = `sha1=${digest}`;
  return headerSig === expected;
}
