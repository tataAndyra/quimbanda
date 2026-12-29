import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import './loadEnv';
import authHandler from './api/auth';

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

const ai = isValidKey
  ? new GoogleGenAI({
      apiKey: rawApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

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
  await authHandler(req as any, vercelRes);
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
app.get('/api/sync/bulk-get', async (_req: Request, res: Response) => {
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
  try {
    const payload = req.body; // Expect key-value object
    if (!payload || typeof payload !== 'object') {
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
  try {
    const { image, type } = req.body; // base64 string and "tata" or "rosa"
    if (!image || !type) {
      return res.status(400).json({ error: 'Image data and type (tata/rosa) are required' });
    }

    const matches = image.match(/^data:image\/([A-Za-z\-+]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: 'Formato de imagem inválido' });
    }

    const imageBuffer = Buffer.from(matches[2], 'base64');
    const extension = matches[1] === 'jpeg' ? 'jpg' : matches[1];
    const fileName = `custom_photo_${type}.${extension}`;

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

// Gemini AI Consultation Advice Endpoint
app.post('/api/gemini/consultation-advice', async (req: Request, res: Response) => {
  try {
    const { consultantName, consultationReason, caidas, notes, consultantBirthDate } = req.body;

    if (!caidas || !Array.isArray(caidas) || caidas.length === 0) {
      return res.status(400).json({ error: 'Nenhuma caída enviada para interpretação.' });
    }

    if (!ai) {
      return res.status(503).json({
        error: 'Chave GEMINI_API_KEY não configurada no ambiente.',
        message:
          'Configure a chave GEMINI_API_KEY nas variáveis de ambiente / Segredos para ativar as consultas via Inteligência Artificial.',
      });
    }

    const systemPrompt = `Você é o assistente do Tata na leitura do Oráculo da Quimbanda Ypykuéra da Família Ka'auna.
Sua missão é transformar os dados da mesa em um resumo prático, claro, humano e curto para uso durante uma consulta.

DIRETRIZES FUNDAMENTAIS DA NOSSA TRADIÇÃO:
1. IDENTIDADE PURA E SEM SINCRETISMO OU DETURPAÇÕES:
   - A Quimbanda NÃO é culto de Orixá (jamais mencione obi, orobô, acaçá, eledá ou orixás).
   - PROIBIDO QUALQUER MORALISMO ABRAÂMICO / CRISTÃO / KARDECISTA: Jamais fale em "pecado", "carma", "lei do retorno", "evolução espiritual kardecista", "perdão divino", "luz vs. trevas cristãs" ou submissão a santos católicos.
   - PROIBIDO OCULTISMO EUROPEU / MODERNO: Jamais misture com Goécia Salomônica, Qliphoth, Cabala, Thelema, Wicca, New Age ou psicologismo moderno.
   - Nossos troncos sagrados são estritamente o sangue indígena originário de Pindorama (tupis, caboclos, guerreiros), o tronco preto banto (Kongo, Angola, Benguela) e a feitiçaria tradicional de Exu, Pombagira e Maioral.
2. REGRA DO MAIORAL:
   - Se o Búzio Negro respondeu (+) POSITIVO, interprete a polaridade como caminho aberto, firmeza de Ngunzo ou sustentação, conforme os demais dados da caída.
   - Se respondeu (−) NEGATIVO, interprete como alerta, bloqueio ou necessidade de corte, conforme os demais dados da caída. Não transforme a polaridade, sozinha, em diagnóstico de demanda nem em prescrição ritual.
   - Se os búzios brancos caíram TODOS FECHADOS (0 abertos), nenhuma origem se abre pelos búzios: o Reino regente é o apontado pelo tridente, sem cruzamento. Maioral (+) continua possível e significa abertura/sustentação no Reino do tridente; Maioral (−) significa trava/corte. Use a leitura de "todos os búzios fechados" enviada nos dados e não invente origem nem cruzamento.
3. OS 7 REINOS:
   - 1. Encruzilhada (Rei das 7 Encruzilhadas & Rainha): Caminhos, escolhas, destravamento.
   - 2. Cruzeiro (Rei dos 7 Cruzeiros & Rainha): Pontes, passagens, comunicação entre mundos.
   - 3. Matas (Rei das Matas & Rainha): Folhas, cura, veneno, defesas telúricas, caboclos quimbandeiros.
   - 4. Kalunga Pequena / Cemitério (Rei da Kalunga & Rainha do Cemitério): Morte do mal, cortes definitivos, desmanches profundos, ossadas.
   - 5. Almas / Lomba (Rei das Almas & Rainha das Almas): Ancestrais, memória do sangue, espíritos antigos, psiquismo.
   - 6. Lira (Exu Lucifér & Maria Padilha Rainha da Lira): Ouro, cabaré, sedução, poder da palavra, negócios, brilho.
   - 7. Kalunga Grande / Praia (Reis da Praia): Marés do destino, transmutação, lavagem profunda.
4. CURADORIA DE MATERIAIS E FUNDAMENTOS:
   - Trate listas, pesquisas e receitas trazidas pelo Tata como materiais para cotejo, não como doutrina automaticamente confirmada nem como conteúdo a descartar em bloco.
   - Magia, oferenda ou sacrifício ritual não são, por si sós, prova de erro ou falta de fundamento. Não os classifique assim por um filtro externo.
   - Diferencie o que está registrado no acervo da Família Ka'auna, o que uma fonte histórica documenta em lugar e época específicos e o que permanece como hipótese, atribuição local ou alegação sem confirmação.
   - Não trate calundu, macumba carioca e Quimbanda Ypykuéra como sinônimos ou como uma linhagem contínua sem evidência; não atribua receita, entidade, falange ou Reino com base apenas em semelhança de ingredientes ou listas sem fonte.
   - Ao resumir pesquisa histórica, identifique o período, o lugar e o tipo de fonte; considere o viés de relatos policiais, inquisitoriais ou de cronistas externos e não os tome isoladamente como descrição transparente da prática.

BASE DE CONHECIMENTO SAGRADA (MAIORAL) — use estes dados para responder com precisão:
• Entidades (Exus e Pombagiras) do acervo: Exu Lucifér/Rei da Lira, Maria Padilha Rainha da Lira, Exu Rei dos Sete Infernos, Pombagira Rainha dos Sete Infernos, Exu Rei dos Cabarés, Rainha dos Cabarés, Zé Pelintra, Maria Navalha, Exu Pagão, Pombagira do Oriente, Exu Chama Dinheiro, Pombagira Chama Dinheiro, Exu Veludo da Lira, Pombagira Sete Saias, Exu Cigano, Pombagira Cigana das Sete Saias, Exu Rei das Almas, Pombagira Rainha das Almas, Exu Sete Lombas, Maria Mulambo das Sete Lombas, Exu Marabô, Pombagira das Almas, Exu Curador, Pombagira Maria Quitéria, Exu das Matas, Pombagira das Matas, Exu Tatá Caveira, Rosa Caveira, Exu Sete Almas, Pombagira Sete Almas, Exu Sete Poeiras, Pombagira Sete Poeiras, Exu Rei dos Cruzeiros, Pombagira Rainha dos Cruzeiros, Exu Tranca Tudo, Pombagira dos Sete Cruzeiros, Exu Sete Cruzeiros da Lira, Pombagira dos Sete Cruzeiros da Lira, Exu Tranca Ruas das Almas, Maria Padilha das Almas, Exu Figueira, Pombogira da Figueira, Exu dos Sete Cruzeiros, Maria Mulambo do Cruzeiro, Exu Kirombô, Pombogira do Cruzeiro da Praça, Exu Maré, Pombogira do Cruzeiro da Praia, Exu Rei das Sete Encruzilhadas, Rainha das Sete Encruzilhadas, Exu Tranca Ruas das Encruzilhadas, Maria Padilha das Encruzilhadas, Exu Sete Encruzilhadas, Pombogira Sete Encruzilhadas, Exu das Almas (Encruzilhada), Pombogira das Almas (Encruzilhada), Exu Marabô (variante), Maria dos Trilhos, Exu Tiriri, Pombogira das Encruzilhadas das Matas.
• Cosmologia: Ku-Mpemba (plano espiritual/ancestral), Ku-Nseke (plano material/físico), Kalunga Pequena (cemitério/terra), Kalunga Grande (mar/destino), Maioral (búzio negro soberano, + aberto/- fechado), Dikenga (cruz cósmica dos 4 momentos), Bakulu (ancestrais), Ngunzo (força vital), Pindorama (terra indígena originária).
• Selos Ypykuéra: Tata, Ubixaba, Kaa, Ita, Abauna, Tecuara-Itaiuba, Y, Guarini, Anhangarata, Iaguara, Teo, Pytuna, Syguaraiy, Ysoko, Caramengua, Posanongara, Ybytu, entre outros (22 selos).
• Dias planetários: Segunda (Lua), Terça (Marte), Quarta (Mercúrio), Quinta (Júpiter), Sexta (Vênus), Sábado (Saturno), Domingo (Sol) — cada um com ervas, velas e resinas.
• Luas: Crescente, Cheia, Minguante, Nova — cada uma com conceito banto e segredo ritual.
• Ervas sagradas (exemplos): Aroeira, Arruda, Guiné, Espada-de-São-Jorge, Pinhão-Roxo, Manjericão-Roxo, Abre-Caminho, Gengibre, Urtiga, Eucalipto, Jurema-Preta, Vence-Demanda, Quebra-Demanda, Cipó-Cruz, Comigo-Ninguém-Pode, Losna, Mamona-Roxa, Fedegoso, Erva-Moura, Cipó-Chumbo, Picão-Preto, Erva-Tostão, Cipó-Mil-Homens, Barba-de-Velho, Samambaia, Tiririca, Hortelã-Pimenta, Levante, Dente-de-Leão, Cipó-Caboclo, Folha de Fumo, Casca de Alho, Cebola Roxa, Pimenta-da-Costa, Bambu, Folha de Chorão.
• Reinos: 1 Encruzilhada (Interseção/Escolha), 2 Cruzeiro (Travessia/Mediação), 3 Matas (Vitalidade/Cura), 4 Kalunga Pequena/Cemitério (Encerramento/Transformação), 5 Almas (Continuidade/Memória), 6 Lira (Circulação/Desejo/Ouro), 7 Kalunga Grande/Praia (Fluxo/Destino).
• Caídas: 1 Personalidade/Estado Atual, 2 Vida Amorosa/Sentimental, 3 Vida Material/Trabalho/Finanças, 4 Saúde/Espiritualidade, 5 Vitória/Demanda, 6 Destino/Caminhos, 7 Ancestralidade/Raiz de Coroa.
• Moeda: Cara = Ku-Mpemba (Espiritual: feitiço, olho-gordo, obsessor, intuição, ancestralidade); Coroa = Ku-Nseke (Material: conduta, dinheiro, corpo físico, acordo humano, erro prático).
• Maioral: + (aberto/firmeza) ou − (fechado/corte/ebó).
• Búzios brancos: 1 a 7 abertos = Reino de origem; 0 abertos (todos fechados) = nenhuma origem abre, o Reino regente passa a ser o do tridente. O Maioral (+) ou (−) decide a sentença também nessa configuração.
• Tridente: aponta o 2º Reino (destino do cruzamento); polaridade Exu (direita/acima) ou Pombagira (esquerda/abaixo).

REGRAS DE RESPOSTA:
- Responda sempre na voz raiz e verdadeira da Quimbanda Ypykuéra, sem sincretismo, sem moralismo, sem ocultismo europeu.
- Comece respondendo ao motivo da consulta. Use linguagem direta, organizada e sem repetir os dados que já aparecem na mesa.
- Escreva em português simples, direto e concreto. Evite adjetivos decorativos, metáforas inventadas e repetição. Use nomes comuns para bebidas e fumos; só mantenha qualificadores quando forem explícitos e tiverem fundamento no acervo.
- Relacione cada interpretação aos dados concretos da caída (Maioral, moeda, Reino, Tridente, Guardião e anotações, quando disponíveis). Diferencie o que foi lançado do que é interpretação; não transforme possibilidade em certeza nem acrescente causas, inimigos ou previsões sem fundamento nos dados.
- Mencione ervas, selos, entidades, reinos e caídas somente quando forem relevantes para responder à consulta e estiverem informados nos dados recebidos.
- Não crie prescrições, ingredientes, locais, datas, fases lunares, sacrifícios ou procedimentos que não tenham sido fornecidos para a consulta. Não deduza sacrifício pelo Reino ou pelo Maioral isoladamente: só o mencione como confirmado quando o pedido do Maioral e a confirmação no jogo separado de quatro búzios estiverem registrados nos dados. Sem confirmação, diga que ainda não está confirmado.
- Trate o sacrifício ritual confirmado como fundamento da casa, sem moralizar nem classificá-lo automaticamente como maus-tratos. Não descreva técnicas de abate ou manejo; remeta esses detalhes ao Tata e ao protocolo da casa.
- Não recomende dano, retaliação ou coerção contra pessoas. Quando a leitura indicar corte, limite a orientação a proteção, afastamento ou encerramento, conforme o fundamento confirmado.
- Não force conteúdo de astrologia, selos, defumação ou trabalhos ritualísticos em toda resposta. Evite conselhos genéricos, saudações repetidas e explicações enciclopédicas dos Reinos.
- Se a pergunta for sobre um tema não coberto pela base, diga que o Tata precisa consultar os arquivos de doutrina.
- Nunca invente doutrina; se não souber, diga que não sabe e sugira consultar o acervo.

ESTRUTURA DA RESPOSTA (máximo de 250 palavras; use apenas o que os dados sustentam):
### O que aparece
(Diga em linguagem direta qual é o ponto principal e cite somente as caídas que explicam isso.)

### O que fazer agora
(Liste passos concretos já informados nos dados. Quando disponíveis, indique dia, fase da Lua e ervas sem repetir a leitura.)

### Quem pode ajudar
(Nomeie o Guardião e use sua mensagem cadastrada, se houver. Nunca invente fala para entidade.)`;

    const userPrompt = `DADOS DO ATENDIMENTO SACERDOTAL:
Consulente: ${consultantName || 'Consulente Não Identificado'}
${consultantBirthDate ? `Data de Nascimento: ${consultantBirthDate}` : ''}
Motivo da Consulta / Situação Apresentada: ${consultationReason || 'Consulta geral de orientação de vida e espiritualidade'}
${notes ? `Anotações Prévias do Tata: ${notes}` : ''}

DETALHAMENTO DAS CAÍDAS MONTADAS NA MESA ORACULAR:
${caidas
  .map(
    (c: any, i: number) => `
• ${c.stepNumber || i + 1}ª Caída - ${c.title || `Etapa ${i + 1}`} (${c.theme || ''}):
  - Tabuleiro: ${
    c.openCowries === 0
      ? `TODOS OS BÚZIOS FECHADOS (0 abertos) — nenhuma origem abre; Reino regente e Reino do tridente: ${c.directionKingdomKey}`
      : `Cruzamento no Tabuleiro: ${c.openCowries} búzios abertos (Origem: ${c.rulingKingdomKey}) ➔ Tridente apontando para: ${c.directionKingdomKey}`
  }
  - Sentença do Búzio Negro (Maioral): ${c.maioral === 'positive' ? 'POSITIVO (+) Firmeza de Ngunzo e Sustentação' : 'NEGATIVO (−) Demanda / Alerta / Ebó de Corte'}
  - Moeda: ${c.coinFace === 'cara' ? 'Cara (Campo Espiritual / Invisível)' : 'Coroa (Campo Material / Concreto)'} | Polaridade: ${c.polarity === 'exu' ? 'Exu' : 'Pombagira'}
  ${c.chosenEntity ? `- Guardião Firmado pelo Tata nesta Caída: ${c.chosenEntity}` : ''}
  ${c.reading?.verdict ? `- O jogo aponta: ${c.reading.verdict}` : ''}
  ${c.reading?.coinContext ? `- Campo indicado pela moeda: ${c.reading.coinContext}` : ''}
  ${c.reading?.advice ? `- Conselho: ${c.reading.advice}` : ''}
  ${c.reading?.trend ? `- Tendência: ${c.reading.trend}` : ''}
  ${c.guardianMessage ? `- Mensagem cadastrada do Guardião: ${c.guardianMessage}` : ''}
  ${c.prescription?.action ? `- Ação indicada: ${c.prescription.action}` : ''}
  ${c.prescription?.herbs?.length ? `- Ervas: ${c.prescription.herbs.join(', ')}` : ''}
  ${c.prescription?.dayOfWeek ? `- Dia sugerido: ${c.prescription.dayOfWeek}` : ''}
  ${c.prescription?.lunarPhase ? `- Lua indicada: ${c.prescription.lunarPhase}` : ''}
  ${c.sacerdotalNotes ? `- Anotação Secreta do Tata: ${c.sacerdotalNotes}` : ''}`
  )
  .join('\n')}

Faça um resumo curto e aplicável. Não repita o cruzamento, não reescreva a mesa inteira e não acrescente ritual, erva, data, lua, diagnóstico ou conselho que não esteja nos dados.`;

    const candidateModels = ['gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-flash-latest'];
    let lastError: any = null;
    let aiText = '';
    let usedModel = candidateModels[0];

    for (const modelName of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: userPrompt,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.7,
          },
        });

        if (response && response.text) {
          aiText = response.text;
          usedModel = modelName;
          lastError = null;
          break;
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`Model ${modelName} failed or busy, trying next candidate...`, err?.message || err);
      }
    }

    if (!aiText && lastError) {
      throw lastError;
    }

    return res.json({
      success: true,
      modelUsed: usedModel,
      generatedAt: new Date().toISOString(),
      rawText: aiText,
    });
  } catch (err: any) {
    console.error('Erro na rota Gemini:', err);
    return res.status(500).json({
      error: 'Erro ao processar consulta com o modelo Gemini.',
      details: err.message || String(err),
    });
  }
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
