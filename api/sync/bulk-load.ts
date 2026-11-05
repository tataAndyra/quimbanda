import type { VercelRequest, VercelResponse } from '@vercel/node';
import fs from 'fs';
import path from 'path';

const STORE_FILE = path.resolve('/tmp', 'qmb_priesthood_sync.json');

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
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
