import type { VercelRequest, VercelResponse } from '@vercel/node';
import fs from 'fs';
import path from 'path';
import { get, list, put } from '../_blobStub';
import { verifyAdminRequest } from '../_adminAuth';

const STORE_FILE = path.resolve('/tmp', 'qmb_priesthood_sync.json');
const BLOB_PATH = 'qmb_sync.json';

async function loadBlobStore(): Promise<Record<string, any>> {
  const { blobs } = await list({ prefix: BLOB_PATH });
  const found = blobs.find((b) => b.pathname === BLOB_PATH);
  if (!found) return {};
  const got: any = await get(found.url, { access: 'public' });
  if (!got || !got.stream) return {};
  return JSON.parse(await new Response(got.stream).text());
}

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
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Payload deve ser um objeto.' });
  }

  // Online duravel (Vercel Blob via OIDC em producao)
  try {
    const store = { ...(await loadBlobStore()), ...body, _updatedAt: Date.now() };
    await put(BLOB_PATH, JSON.stringify(store), {
      access: 'public',
      allowOverwrite: true,
      contentType: 'application/json',
    });
    return res.status(200).json({ success: true, persisted: 'blob' });
  } catch {}

  // Fallback local (desenvolvimento sem Blob conectado)
  try {
    let store: any = {};
    if (fs.existsSync(STORE_FILE)) {
      try { store = JSON.parse(fs.readFileSync(STORE_FILE, 'utf8')); } catch { store = {}; }
    }
    store = { ...store, ...body, _updatedAt: Date.now() };
    fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2));
    return res.status(200).json({ success: true, persisted: 'tmp-dev' });
  } catch (e: any) {
    return res.status(500).json({ error: e.message || 'Erro ao salvar sincronização' });
  }
}
