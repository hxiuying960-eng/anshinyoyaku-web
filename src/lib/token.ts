import crypto from "crypto";

function getSecret(): string {
  return process.env.ACTION_TOKEN_SECRET || "dev-fallback-secret-change-in-prod";
}

export function generateActionToken(reservationId: string): string {
  const nonce = crypto.randomBytes(12).toString("hex");
  const payload = `${reservationId}.${nonce}`;
  const sig = crypto.createHmac("sha256", getSecret()).update(payload).digest("hex").slice(0, 24);
  return `${payload}.${sig}`;
}

export function verifyActionToken(token: string): { valid: boolean; reservationId?: string } {
  const parts = token.split(".");
  if (parts.length !== 3) return { valid: false };
  const [reservationId, nonce, sig] = parts;
  const expected = crypto
    .createHmac("sha256", getSecret())
    .update(`${reservationId}.${nonce}`)
    .digest("hex")
    .slice(0, 24);

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return { valid: false };
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return { valid: false };

  return { valid: true, reservationId };
}
