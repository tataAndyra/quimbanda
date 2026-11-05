import type { VercelRequest, VercelResponse } from '@vercel/node';
import fs from 'fs';
import path from 'path';

const STORE_FILE = path.resolve('/tmp', 'qmb_priesthood_sync.json');

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    let body: any = {};
    if (typeof req.body === 'string') {
      try { body = JSON.parse(req.body); } catch { body = {}; }
    } else {
      body = req.body || {};
    }
    let store: any = {};
    if (fs.existsSync(STORE_FILE)) {
      try {
        const raw = fs.readFileSync(STORE_FILE, 'utf8');
        store = JSON.parse(raw);
      } catch {
        store = {};
      }
    }
    store = { ...store, ...body, _updatedAt: Date.now() };
    fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2));
    return res.status(200).json({ success: true });
  } catch (e: any) {
    return res.status(500).json({ error: e.message || 'Erro ao salvar sincronização' });
  }
}
