import type { VercelRequest, VercelResponse } from '@vercel/node';
import fs from 'fs';
import path from 'path';
import { get, list } from '../_blobStub';
import { verifyAdminRequest } from '../_adminAuth';

const STORE_FILE = path.resolve('/tmp', 'qmb_priesthood_sync.json');
const BLOB_PATH = 'qmb_sync.json';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!verifyAdminRequest(req)) {
    return res.status(401).json({ error: 'Acesso restrito ao sacerdócio.' });
  }
  // Online duravel (Vercel Blob via OIDC em producao)
  try {
    const { blobs } = await list({ prefix: BLOB_PATH });
    const found = blobs.find((b) => b.pathname === BLOB_PATH);
    if (found) {
      const got: any = await get(found.url, { access: 'public' });
      if (got && got.stream) {
        return res.status(200).json(JSON.parse(await new Response(got.stream).text()));
      }
    }
    return res.status(200).json({});
  } catch {}

  // Fallback local (desenvolvimento sem Blob conectado)
  try {
    if (!fs.existsSync(STORE_FILE)) {
      return res.json({});
    }
    const raw = fs.readFileSync(STORE_FILE, 'utf8');
    const store = JSON.parse(raw);
    return res.status(200).json(store);
  } catch (e: any) {
    return res.status(500).json({ error: e.message || 'Erro ao carregar sincronização' });
  }
}
