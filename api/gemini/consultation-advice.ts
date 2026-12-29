import type { VercelRequest, VercelResponse } from '@vercel/node';
import { verifyAdminRequest } from '../_adminAuth';
import { gerarParecerGemini } from '../_geminiAdvice';

// Rota de IA no site publicado (Vercel). Exige o token do master e a
// variável GEMINI_API_KEY configurada nas env do projeto na Vercel.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!verifyAdminRequest(req)) {
    return res.status(401).json({ error: 'Acesso restrito ao sacerdócio.' });
  }
  let body: any = {};
  if (typeof req.body === 'string') {
    try { body = JSON.parse(req.body); } catch { body = {}; }
  } else {
    body = req.body || {};
  }
  const resultado = await gerarParecerGemini(body);
  return res.status(resultado.status).json(resultado.json);
}
