import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import './loadEnv';
import authHandler from './api/auth';
import { verifyAdminRequest } from './api/_adminAuth';
import { gerarParecerGemini } from './api/_geminiAdvice';

dotenv.config({ path: '.env.dev.local' });
dotenv.config({ path: '.env.local' });
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '25mb' }));

// Initialize GoogleGenAI per guidelines
const rawApiKey = process.env.GEMINI_API_KEY || '';
const isValidKey = Boolean(rawApiKey && rawApiKey !== 'MY_GEMINI_API_KEY');

// Autenticação local (mesma lógica do /api/auth do Vercel)
app.post('/api/auth', async (req: Request, res: Response) => {
  const vercelRes: any = {
    status(code: number) {
      res.status(code);
      return vercelRes;
    },
    json(body: any) {
      return res.json(body);
    },
  };
  try {
    await authHandler(req as any, vercelRes);
  } catch (err: any) {
    console.error('Error in auth:', err);
    if (!res.headersSent) {
      res.status(500).json({ valid: false, error: 'Erro interno de autenticação.' });
    }
  }
});

// Health / Status endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    hasGeminiKey: isValidKey,
    timestamp: new Date().toISOString(),
  });
});

// Cloud Sync and Photo Upload Endpoints for Quimbanda Ypykuéra
const SYNC_FILE_PATH = path.resolve(__dirname, 'sync-data.json');

// Ensure sync file exists
if (!fs.existsSync(SYNC_FILE_PATH)) {
  fs.writeFileSync(SYNC_FILE_PATH, JSON.stringify({}, null, 2), 'utf-8');
}

// Bulk Get Synced Data
app.get('/api/sync/bulk-get', async (req: Request, res: Response) => {
  if (!verifyAdminRequest(req)) {
    return res.status(401).json({ error: 'Acesso restrito ao sacerdócio.' });
  }
  try {
    let data = {};
    if (fs.existsSync(SYNC_FILE_PATH)) {
      const raw = await fs.promises.readFile(SYNC_FILE_PATH, 'utf-8');
      data = JSON.parse(raw || '{}');
    }
    return res.json({ success: true, data });
  } catch (err: any) {
    console.error('Error in bulk-get:', err);
    return res.status(500).json({ error: 'Erro ao carregar dados sincronizados.', details: err.message });
  }
});

// Bulk Save Synced Data
app.post('/api/sync/bulk-save', async (req: Request, res: Response) => {
  if (!verifyAdminRequest(req)) {
    return res.status(401).json({ error: 'Acesso restrito ao sacerdócio.' });
  }
  try {
    const payload = req.body; // Expect key-value object
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return res.status(400).json({ error: 'Payload must be an object' });
    }

    let currentData: Record<string, any> = {};
    if (fs.existsSync(SYNC_FILE_PATH)) {
      const raw = await fs.promises.readFile(SYNC_FILE_PATH, 'utf-8');
      currentData = JSON.parse(raw || '{}');
    }

    // Merge or overwrite keys
    for (const [key, value] of Object.entries(payload)) {
      currentData[key] = value;
    }

    await fs.promises.writeFile(SYNC_FILE_PATH, JSON.stringify(currentData, null, 2), 'utf-8');
    return res.json({ success: true, message: 'Dados sincronizados com a nuvem Ka\'auna!' });
  } catch (err: any) {
    console.error('Error in bulk-save:', err);
    return res.status(500).json({ error: 'Erro ao salvar dados na nuvem Ka\'auna.', details: err.message });
  }
});

// Photo Upload Endpoint (Base64 decode to static binary files)
app.post('/api/upload-photo', async (req: Request, res: Response) => {
  if (!verifyAdminRequest(req)) {
    return res.status(401).json({ success: false, error: 'Acesso restrito ao sacerdócio.' });
  }
  try {
    const { image, type } = req.body; // base64 string and "tata" or "rosa"
    if (!image || !type) {
      return res.status(400).json({ error: 'Image data and type (tata/rosa) are required' });
    }

    const matches = image.match(/^data:image\/([A-Za-z\-+]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: 'Formato de imagem inválido' });
    }

    const safeType = type === 'rosa' ? 'rosa' : type === 'tata' ? 'tata' : null;
    const safeExtension = { jpeg: 'jpg', jpg: 'jpg', png: 'png', webp: 'webp' }[matches[1].toLowerCase()];
    if (!safeType || !safeExtension) {
      return res.status(400).json({ error: 'Tipo ou formato de imagem não permitido' });
    }
    const imageBuffer = Buffer.from(matches[2], 'base64');
    const fileName = `custom_photo_${safeType}.${safeExtension}`;

    const publicDir = path.resolve(__dirname, 'public');
    const distDir = path.resolve(__dirname, 'dist');

    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    // Write to /public for development
    const publicPath = path.join(publicDir, fileName);
    await fs.promises.writeFile(publicPath, imageBuffer);

    // Also write to /dist if it exists for production
    if (fs.existsSync(distDir)) {
      const distPath = path.join(distDir, fileName);
      await fs.promises.writeFile(distPath, imageBuffer);
    }

    // Return the clean static asset URL
    const relativeUrl = `/${fileName}?v=${Date.now()}`;
    return res.json({ success: true, url: relativeUrl });
  } catch (err: any) {
    console.error('Error in upload-photo:', err);
    return res.status(500).json({ error: 'Erro ao processar upload da foto.', details: err.message });
  }
});

// Gemini AI Consultation Advice Endpoint (lógica compartilhada com a Vercel)
app.post('/api/gemini/consultation-advice', async (req: Request, res: Response) => {
  if (!verifyAdminRequest(req)) {
    return res.status(401).json({ error: 'Acesso restrito ao sacerdócio.' });
  }
  const resultado = await gerarParecerGemini(req.body || {});
  return res.status(resultado.status).json(resultado.json);
});

// Global error handler — devolve mensagem clara para payload grande demais (foto)
app.use((err: any, _req: Request, res: Response, next: any) => {
  if (err && (err.type === 'entity.too.large' || err.status === 413)) {
    return res.status(413).json({
      error: 'Imagem muito grande. Reduza o tamanho da foto e tente novamente.',
    });
  }
  return next(err);
});

// Setup Vite middlewares in dev or static files in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server started on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
