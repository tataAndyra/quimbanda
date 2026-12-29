import { createHmac, timingSafeEqual } from 'crypto';

// Verificação do token de sessão do master (mesmo formato emitido por api/auth.ts).
// Usado para proteger sync, upload de foto e a rota de IA: esses endpoints
// mexem com prontuário de consulente e com a chave do Gemini, então não podem
// ficar abertos para qualquer pessoa na internet.
const AUTH_SECRET = process.env.AUTH_SECRET || process.env.MASTER_PASSWORD || '';
const MASTER_EMAIL = 'tata@quimbandaypykuera.com';
const MASTER_ID = 'MASTER-SACERDOTAL-777';

export function verifyAdminToken(token: string): boolean {
  try {
    if (!AUTH_SECRET) return false;
    const parts = (token || '').split('.');
    if (parts.length !== 3 || parts[0] !== 'SRV1') return false;
    const exp = Number(parts[1]);
    if (!exp || exp <= Date.now()) return false;
    const expected = createHmac('sha256', AUTH_SECRET)
      .update(`v1|master|${MASTER_EMAIL}|${MASTER_ID}|${exp}`)
      .digest('hex')
      .slice(0, 32);
    const a = Buffer.from(parts[2]);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function verifyAdminRequest(req: any): boolean {
  const header = req?.headers?.authorization || req?.headers?.Authorization || '';
  const bearer = typeof header === 'string' && header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (bearer && verifyAdminToken(bearer)) return true;
  const bodyToken = req?.body && typeof req.body === 'object' ? req.body.token : '';
  return typeof bodyToken === 'string' && verifyAdminToken(bodyToken);
}
