import type { VercelRequest, VercelResponse } from '@vercel/node';
import { put } from '@vercel/blob';
import { verifyAdminRequest } from './_adminAuth';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }
  if (!verifyAdminRequest(req)) {
    return res.status(401).json({ success: false, error: 'Acesso restrito ao sacerdócio.' });
  }
  try {
    const { image, type } = (req.body || {}) as { image?: string; type?: string };
    if (!image || typeof image !== 'string' || !image.startsWith('data:image/')) {
      return res.status(400).json({ success: false, error: 'imagem invalida' });
    }
    const buf = Buffer.from(image.split(',')[1] || '', 'base64');
    const nome = `perfil/${type === 'rosa' ? 'rosa' : 'tata'}-${Date.now()}.jpg`;
    // Em producao o @vercel/blob usa OIDC automaticamente; sem Blob conectado, cai pro fallback do cliente
    const blob = await put(nome, buf, { access: 'public', contentType: 'image/jpeg' });
    return res.status(200).json({ success: true, url: blob.url });
  } catch (e: any) {
    return res.status(503).json({ success: false, error: e.message || 'blob nao configurado' });
  }
}
