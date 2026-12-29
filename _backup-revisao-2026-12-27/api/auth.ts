import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createHmac, timingSafeEqual } from 'crypto';
import { get, list, put } from '@vercel/blob';

// Autenticacao no servidor: senha mestra, salt e segredo de sessao NUNCA vao pro bundle publico.
const MASTER_PASSWORD = process.env.MASTER_PASSWORD || '';
const SECRET_SALT = process.env.SECRET_SALT || '';
const AUTH_SECRET = process.env.AUTH_SECRET || MASTER_PASSWORD;
const MASTER_EMAIL = 'tata@quimbandaypykuera.com';
const MASTER_ID = 'MASTER-SACERDOTAL-777';

type PlanType = 'semanal' | 'mensal' | 'trimestral' | 'anual' | 'master';
const PLAN_CONFIGS: Record<PlanType, { id: PlanType; name: string; days: number; prefix: string }> = {
  semanal: { id: 'semanal', name: 'Plano Semanal', days: 7, prefix: 'SEM' },
  mensal: { id: 'mensal', name: 'Plano Mensal', days: 30, prefix: 'MEN' },
  trimestral: { id: 'trimestral', name: 'Plano Trimestral VIP', days: 90, prefix: 'TRI' },
  anual: { id: 'anual', name: 'Plano Anual VIP Mestre', days: 365, prefix: 'ANU' },
  master: { id: 'master', name: 'Acesso Mestre Sacerdotal', days: 3650, prefix: 'MST' },
};

function hashFNV1a(str: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
    hash ^= hash >>> 13;
    hash = Math.imul(hash, 0x5bd1e995);
    hash ^= hash >>> 15;
  }
  return hash >>> 0;
}

function generateHexToken(input: string, salt: string): string {
  const h1 = hashFNV1a(`${input}:${salt}:PHASE_A`);
  const h2 = hashFNV1a(`${salt}:${input}:PHASE_B`);
  const hex1 = h1.toString(16).toUpperCase().padStart(8, '0').substring(0, 4);
  const hex2 = h2.toString(16).toUpperCase().padStart(8, '0').substring(0, 4);
  return `${hex1}-${hex2}`;
}

function generateShortChecksum(input: string): string {
  return hashFNV1a(`${input}:${SECRET_SALT}:CHECKSUM`).toString(16).toUpperCase().padStart(8, '0').substring(0, 4);
}

function generateClientKey(email: string, plan: PlanType): string {
  const cleanEmail = email.trim().toLowerCase();
  const config = PLAN_CONFIGS[plan] || PLAN_CONFIGS.mensal;
  const hashPart = generateHexToken(`${cleanEmail}:${plan}`, SECRET_SALT);
  return `QMB-${config.prefix}-${hashPart}`;
}

function generateUniversalToken(plan: PlanType): string {
  const config = PLAN_CONFIGS[plan] || PLAN_CONFIGS.mensal;
  const randomSeed = Math.floor(100000 + Math.random() * 900000).toString();
  const base = `TOK-${config.prefix}-${randomSeed}`;
  const checksum = generateShortChecksum(base);
  return `${base}-${checksum}`;
}

function issueToken(plan: string, email: string, subscriberId: string, days: number) {
  const exp = Date.now() + days * 86400000;
  const sig = createHmac('sha256', AUTH_SECRET)
    .update(`v1|${plan}|${email.toLowerCase()}|${subscriberId}|${exp}`)
    .digest('hex')
    .slice(0, 32);
  return { token: `SRV1.${exp}.${sig}`, expiresAt: new Date(exp).toISOString() };
}

function verifyAdminToken(token: string): boolean {
  try {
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

function masterResult() {
  return {
    valid: true,
    plan: 'master',
    planName: 'Acesso Mestre Sacerdotal',
    days: 3650,
    ...issueToken('master', MASTER_EMAIL, MASTER_ID, 3650),
    subscriberId: MASTER_ID,
    userEmail: MASTER_EMAIL,
  };
}

async function loadRevoked(): Promise<string[]> {
  try {
    const { blobs } = await list({ prefix: 'qmb_revoked.json' });
    const found = blobs.find((b) => b.pathname === 'qmb_revoked.json');
    if (!found) return [];
    const got: any = await get(found.url, { access: 'public' });
    if (!got || !got.stream) return [];
    const arr = JSON.parse(await new Response(got.stream).text());
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

async function saveRevoked(listArr: string[]) {
  await put('qmb_revoked.json', JSON.stringify(listArr), {
    access: 'public',
    allowOverwrite: true,
    contentType: 'application/json',
  });
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ valid: false, error: 'Method not allowed' });
  if (!MASTER_PASSWORD || !SECRET_SALT || !AUTH_SECRET) {
    return res.status(503).json({ valid: false, error: 'Servidor de acesso não configurado.' });
  }
  let body: any = {};
  if (typeof req.body === 'string') {
    try { body = JSON.parse(req.body); } catch { body = {}; }
  } else {
    body = req.body || {};
  }

  try {
    if (body.action === 'master') {
      const pwd = typeof body.password === 'string' ? body.password.trim() : '';
      if (safeEqual(pwd, MASTER_PASSWORD)) return res.status(200).json(masterResult());
      return res.status(200).json({ valid: false, error: 'Palavra-passe mestra incorreta. Acesso negado.' });
    }

    if (body.action === 'activate') {
      const trimmed = typeof body.code === 'string' ? body.code.trim() : '';
      if (safeEqual(trimmed, MASTER_PASSWORD)) return res.status(200).json(masterResult());
      const cleanEmail = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      if (!cleanEmail) return res.status(200).json({ valid: false, error: 'Por favor, digite seu e-mail de compra/cadastro.' });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return res.status(200).json({ valid: false, error: 'Formato de e-mail inválido (ex: seuemail@gmail.com).' });
      }
      const cleanCode = trimmed.toUpperCase().replace(/\s+/g, '');
      if (!cleanCode) return res.status(200).json({ valid: false, error: 'Por favor, digite sua Chave de Ativação oficial.' });

      const revoked = await loadRevoked();
      if (revoked.includes(cleanCode)) {
        return res.status(200).json({ valid: false, error: 'Esta chave/senha foi revogada ou excluída pelo administrador. Solicite uma nova chave ao suporte.' });
      }

      const qmbMatch = cleanCode.match(/^QMB-(SEM|MEN|TRI|ANU|MST)-([A-F0-9]{4})-([A-F0-9]{4})$/);
      if (qmbMatch) {
        const planEntry = Object.values(PLAN_CONFIGS).find((p) => p.prefix === qmbMatch[1]);
        if (!planEntry) return res.status(200).json({ valid: false, error: 'Prefixo de plano inválido na chave.' });
        if (cleanCode === generateClientKey(cleanEmail, planEntry.id)) {
          const subscriberId = 'QMB-' + Math.floor(1000 + Math.random() * 9000);
          return res.status(200).json({
            valid: true, plan: planEntry.id, planName: planEntry.name, days: planEntry.days,
            ...issueToken(planEntry.id, cleanEmail, subscriberId, planEntry.days),
            subscriberId, userEmail: cleanEmail,
          });
        }
        return res.status(200).json({ valid: false, error: 'Chave antiga revogada ou e-mail incorreto. Solicite sua nova chave atualizada ao Tata.' });
      }

      const tokMatch = cleanCode.match(/^TOK-(SEM|MEN|TRI|ANU|MST)-(\d{6})-([A-F0-9]{4})$/);
      if (tokMatch) {
        const planEntry = Object.values(PLAN_CONFIGS).find((p) => p.prefix === tokMatch[1]);
        if (!planEntry) return res.status(200).json({ valid: false, error: 'Prefixo de plano inválido no token.' });
        const base = `TOK-${tokMatch[1]}-${tokMatch[2]}`;
        if (tokMatch[3] === generateShortChecksum(base)) {
          return res.status(200).json({
            valid: true, plan: planEntry.id, planName: `${planEntry.name} (Token Pré-Pago)`, days: planEntry.days,
            ...issueToken(planEntry.id, cleanEmail, cleanCode, planEntry.days),
            subscriberId: cleanCode, userEmail: cleanEmail,
          });
        }
        return res.status(200).json({ valid: false, error: 'Token pré-pago inválido ou corrompido.' });
      }

      return res.status(200).json({ valid: false, error: 'Chave ou senha de acesso inválida. Acesso negado.' });
    }

    if (body.action === 'generate') {
      if (!verifyAdminToken(typeof body.token === 'string' ? body.token : '')) {
        return res.status(401).json({ valid: false, error: 'Sessão admin inválida. Entre de novo no Painel.' });
      }
      const plan = (PLAN_CONFIGS[body.plan as PlanType] ? body.plan : 'mensal') as PlanType;
      if (body.kind === 'universal') {
        return res.status(200).json({ valid: true, key: generateUniversalToken(plan) });
      }
      const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
      if (!email) return res.status(200).json({ valid: false, error: 'E-mail do comprador é obrigatório.' });
      return res.status(200).json({ valid: true, key: generateClientKey(email, plan) });
    }

    if (body.action === 'revoke' || body.action === 'restore') {
      if (!verifyAdminToken(typeof body.token === 'string' ? body.token : '')) {
        return res.status(401).json({ valid: false, error: 'Sessão admin inválida.' });
      }
      const clean = typeof body.code === 'string' ? body.code.trim().toUpperCase().replace(/\s+/g, '') : '';
      if (!clean) return res.status(200).json({ success: true });
      const current = await loadRevoked();
      const next = body.action === 'revoke'
        ? (current.includes(clean) ? current : [...current, clean])
        : current.filter((k) => k !== clean);
      await saveRevoked(next);
      return res.status(200).json({ success: true });
    }

    return res.status(400).json({ valid: false, error: 'Ação inválida.' });
  } catch (e: any) {
    return res.status(500).json({ valid: false, error: e.message || 'Erro no servidor de acesso.' });
  }
}
