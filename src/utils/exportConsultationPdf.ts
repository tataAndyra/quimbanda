import { jsPDF } from 'jspdf';
import { quebrarTextoEmParagrafos } from '../data/oracle';

export interface ConsultationPdfMetadata {
  consultantName: string;
  consultantBirth?: string;
  consultantPhone?: string;
  consultationDate: string;
  consultationReason: string;
  exuRaiz: string;
  pombagiraRaiz: string;
  posCount: number;
  negCount: number;
  mode: 'client' | 'tata';
}

/**
 * Sanitizes a string for jsPDF standard WinAnsi/Latin-1 fonts while preserving
 * 100% of Portuguese accented characters (áàâãéêíóôõúç etc.).
 */
function cleanPdfText(raw: string): string {
  if (!raw) return '';
  return raw
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/[➔→⟶]/g, ' -> ')
    .replace(/[−–—]/g, ' - ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’`´]/g, "'")
    .replace(/…/g, '...')
    .replace(/•/g, '|')
    // Remove emojis and non-Latin1 characters
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Exports a highly legible, editorial-grade A4 PDF for the Client Consultation
 * or the Tata's Internal Dossier.
 */
export function exportConsultationPdf(
  reportText: string,
  meta: ConsultationPdfMetadata
): string {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageW = 210;
  const pageH = 297;
  const marginX = 14;
  const contentW = pageW - marginX * 2; // 182mm
  const topY = 20;
  const bottomLimitY = 278;

  // Editorial High-Contrast Palette (Warm Ivory Paper + Deep Charcoal + Burgundy + Gold)
  const colors = {
    pageBg: [252, 250, 245] as [number, number, number],
    cardBg: [246, 242, 233] as [number, number, number],
    whiteBg: [255, 255, 255] as [number, number, number],
    quoteBg: [249, 243, 228] as [number, number, number],
    warnBg: [254, 242, 238] as [number, number, number],
    posBannerBg: [16, 78, 52] as [number, number, number],
    negBannerBg: [122, 22, 28] as [number, number, number],
    mainBannerBg: [28, 18, 20] as [number, number, number],
    subHeaderBg: [238, 231, 216] as [number, number, number],
    gold: [184, 134, 42] as [number, number, number],
    goldLight: [228, 186, 88] as [number, number, number],
    crimson: [138, 24, 28] as [number, number, number],
    emerald: [18, 108, 68] as [number, number, number],
    textMain: [26, 24, 22] as [number, number, number],
    textMuted: [92, 84, 74] as [number, number, number],
    borderSubtle: [216, 206, 188] as [number, number, number],
  };

  const paintPageBackgroundAndFrame = (isFirstPage: boolean) => {
    // Warm ivory background for comfortable reading on phone & print
    doc.setFillColor(...colors.pageBg);
    doc.rect(0, 0, pageW, pageH, 'F');

    // Outer double editorial border
    doc.setDrawColor(...colors.gold);
    doc.setLineWidth(0.45);
    doc.rect(8, 8, pageW - 16, pageH - 16);

    doc.setDrawColor(...colors.borderSubtle);
    doc.setLineWidth(0.2);
    doc.rect(9.5, 9.5, pageW - 19, pageH - 19);

    if (!isFirstPage) {
      // Running top header on continuation pages
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...colors.crimson);
      const headerLeft =
        meta.mode === 'client'
          ? `DOSSIE ORACULAR DAS 7 CAIDAS  |  ${cleanPdfText(meta.consultantName).toUpperCase()}`
          : `PRONTUARIO DO TATA  |  ${cleanPdfText(meta.consultantName).toUpperCase()}`;
      doc.text(headerLeft, marginX, 14.5);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...colors.textMuted);
      doc.text("Quimbanda Ypykuéra (Família Ka'auna)", pageW - marginX, 14.5, {
        align: 'right',
      });

      doc.setDrawColor(...colors.gold);
      doc.setLineWidth(0.25);
      doc.line(marginX, 16.2, pageW - marginX, 16.2);
    }
  };

  let cursorY = topY;

  const ensureSpace = (neededMm: number) => {
    if (cursorY + neededMm > bottomLimitY) {
      doc.addPage();
      paintPageBackgroundAndFrame(false);
      cursorY = topY;
    }
  };

  // Initialize Page 1
  paintPageBackgroundAndFrame(true);

  // =========================================================================
  // 1. CABEÇALHO PRINCIPAL DE CAPA (PÁGINA 1)
  // =========================================================================
  doc.setFillColor(...colors.mainBannerBg);
  doc.roundedRect(marginX, 13, contentW, 24, 2.5, 2.5, 'F');
  doc.setDrawColor(...colors.gold);
  doc.setLineWidth(0.5);
  doc.roundedRect(marginX, 13, contentW, 24, 2.5, 2.5, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...colors.goldLight);
  doc.text(
    "QUIMBANDA YPYKUÉRA  •  FAMÍLIA KA'AUNA  •  TATA ANDYRÁ",
    pageW / 2,
    19.5,
    { align: 'center' }
  );

  doc.setFont('times', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(255, 255, 255);
  const mainDocTitle =
    meta.mode === 'client'
      ? 'LEITURA ORACULAR COMPLETA DAS 7 CAIDAS'
      : 'PRONTUARIO SACERDOTAL DE MESA & CHAO (7 CAIDAS)';
  doc.text(mainDocTitle, pageW / 2, 27, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(225, 218, 205);
  doc.text(
    meta.mode === 'client'
      ? 'Leitura das 7 Caidas, linhagem da 7a caida e orientacoes'
      : 'Ficha Tecnica Interna do Tata: Leitura, Locais de Arriada, Pades, Ervas e Ordem de Execucao',
    pageW / 2,
    33,
    { align: 'center' }
  );

  cursorY = 41;

  // =========================================================================
  // 2. QUADRO DE IDENTIFICAÇÃO DA PESSOA & GUARDIÕES DE RAIZ
  // =========================================================================
  const reasonClean = cleanPdfText(meta.consultationReason || 'Consulta das 7 Caidas');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  const rotuloW = Math.max(
    doc.getTextWidth('PESSOA CONSULTADA:'),
    doc.getTextWidth('LINHAGEM (7ª CAIDA):'),
    doc.getTextWidth('PLACAR DAS 7 CAIDAS:'),
    doc.getTextWidth('MOTIVO DA CONSULTA:')
  );
  const valorX = 14 + 6 + rotuloW + 3;
  const valorW = 210 - 14 - valorX - 4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const reasonLines = doc.splitTextToSize(reasonClean, valorW);
  const exuRaizLines = doc.splitTextToSize(`Exu: ${cleanPdfText(meta.exuRaiz)}`, valorW);
  const pombagiraRaizLines = doc.splitTextToSize(
    `Pombagira: ${cleanPdfText(meta.pombagiraRaiz)}`,
    valorW
  );
  const infoBoxH = Math.max(
    38,
    24 +
      (exuRaizLines.length + pombagiraRaizLines.length) * 5 +
      reasonLines.length * 4.5
  );

  doc.setFillColor(...colors.whiteBg);
  doc.setDrawColor(...colors.gold);
  doc.setLineWidth(0.35);
  doc.roundedRect(marginX, cursorY, contentW, infoBoxH, 2, 2, 'FD');

  // Left gold stripe
  doc.setFillColor(...colors.gold);
  doc.rect(marginX, cursorY, 2.5, infoBoxH, 'F');

  const innerX = marginX + 6;
  let infoY = cursorY + 6;

  // Row 1: Pessoa + Data
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...colors.crimson);
  doc.text('PESSOA CONSULTADA:', innerX, infoY);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...colors.textMain);
  const birthSuffix = meta.consultantBirth ? `  (Nasc.: ${cleanPdfText(meta.consultantBirth)})` : '';
  doc.text(`${cleanPdfText(meta.consultantName)}${birthSuffix}`, valorX, infoY);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...colors.crimson);
  doc.text('DATA:', pageW - marginX - 42, infoY);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...colors.textMain);
  doc.text(cleanPdfText(meta.consultationDate), pageW - marginX - 29, infoY);

  infoY += 6;

  // Row 2: Linhagem da 7ª Caída — possibilidades a confirmar jogando
  // (ou confirmado pelo Tata, quando ele escolheu à mão). Nunca cravado.
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...colors.crimson);
  doc.text('LINHAGEM (7ª CAIDA):', innerX, infoY);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...colors.textMain);
  doc.text(exuRaizLines, valorX, infoY);

  infoY += exuRaizLines.length * 5;
  doc.text(pombagiraRaizLines, valorX, infoY);

  infoY += pombagiraRaizLines.length * 5 + 1;

  // Row 3: Balanço da Mesa
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...colors.crimson);
  doc.text('PLACAR DAS 7 CAIDAS:', innerX, infoY);
  doc.setTextColor(...colors.emerald);
  const placarAberto = `${meta.posCount} Caminho(s) Aberto(s) [+]`;
  doc.text(placarAberto, valorX, infoY);
  const placarAbertoW = doc.getTextWidth(placarAberto);
  doc.setTextColor(...colors.textMuted);
  doc.text('  |  ', valorX + placarAbertoW, infoY);
  doc.setTextColor(...colors.crimson);
  doc.text(
    `${meta.negCount} em Alerta / Bloqueio [-]`,
    valorX + placarAbertoW + doc.getTextWidth('  |  '),
    infoY
  );

  infoY += 6;

  // Row 4: Motivo da consulta
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...colors.crimson);
  doc.text('MOTIVO DA CONSULTA:', innerX, infoY);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...colors.textMain);
  doc.text(reasonLines, valorX, infoY);

  cursorY += infoBoxH + 5;

  // =========================================================================
  // 3. PARSER INTELIGENTE E RENDERIZADOR EDITORIAL DO CONTEÚDO
  // =========================================================================
  const rawLines = reportText.split('\n');

  // Skip the initial raw metadata lines that we already rendered in the top card
  let startIdx = 0;
  for (let i = 0; i < Math.min(40, rawLines.length); i++) {
    const l = rawLines[i].trim();
    if (
      l.includes('VISÃO GERAL') ||
      l.includes('VISAO GERAL') ||
      l.includes('LEITURA DIRETA E RECEITA')
    ) {
      startIdx = i;
      break;
    }
  }

  // Bloco em destaque aberto pelo último título: os parágrafos
  // seguintes saem em caixa tingida até o próximo título.
  let destaqueAtual: 'fazer' | 'naoFazer' | null = null;

  for (let i = startIdx; i < rawLines.length; i++) {
    const rawLine = rawLines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      cursorY += 1.5;
      continue;
    }

    // Skip ASCII divider lines (━━━, ---, ===)
    if (/^[━─—\-=_]{5,}$/.test(trimmed)) {
      cursorY += 2;
      continue;
    }

    // -----------------------------------------------------------------------
    // A. CAÍDA BANNER (`*1ª CAÍDA ...*`)
    // -----------------------------------------------------------------------
    if (
      !trimmed.startsWith('•') &&
      /^\*?[1-7]ª CA[ÍI]DA/i.test(trimmed.replace(/^[^\w*]+/, ''))
    ) {
      // Look ahead up to 10 lines to see if this Caída is Positive [+] or Negative [−]
      let isNegativeCaida = trimmed.includes('NEGATIVO') || trimmed.includes('[−]');
      let isPositiveCaida = trimmed.includes('POSITIVO') || trimmed.includes('[+]');
      if (!isNegativeCaida && !isPositiveCaida) {
        for (let k = i + 1; k < Math.min(i + 12, rawLines.length); k++) {
          if (rawLines[k].includes('[−]') || rawLines[k].includes('ALERTA')) {
            isNegativeCaida = true;
            break;
          }
          if (rawLines[k].includes('[+]') || rawLines[k].includes('CAMINHO ABERTO')) {
            isPositiveCaida = true;
            break;
          }
        }
      }

      const titleClean = cleanPdfText(trimmed);
      // Also check if next line is an italic subtitle `_..._`
      let subtitleClean = '';
      if (i + 1 < rawLines.length) {
        const nextTrim = rawLines[i + 1].trim();
        if (nextTrim.startsWith('_') && nextTrim.endsWith('_')) {
          subtitleClean = cleanPdfText(nextTrim.replace(/^_+|_+$/g, ''));
          i++; // consume subtitle line
        }
      }

      destaqueAtual = null;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      const titleLines = doc.splitTextToSize(titleClean, contentW - 42);
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      const subLines = subtitleClean ? doc.splitTextToSize(subtitleClean, contentW - 10) : [];

      const bannerH = 8.5 + titleLines.length * 5.4 + (subLines.length > 0 ? subLines.length * 4 + 2 : 0);

      ensureSpace(bannerH + 20);
      cursorY += 4;

      const bannerColor = isNegativeCaida
        ? colors.negBannerBg
        : isPositiveCaida
        ? colors.posBannerBg
        : colors.mainBannerBg;

      doc.setFillColor(...bannerColor);
      doc.roundedRect(marginX, cursorY, contentW, bannerH, 2, 2, 'F');
      doc.setDrawColor(...colors.gold);
      doc.setLineWidth(0.35);
      doc.roundedRect(marginX, cursorY, contentW, bannerH, 2, 2, 'S');

      // Status pill on top-right of the Caída banner
      const statusLabel = isNegativeCaida
        ? '[ - ] ALERTA / CORTE'
        : isPositiveCaida
        ? '[ + ] CAMINHO ABERTO'
        : 'LEITURA DA CAIDA';
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(pageW - marginX - 38, cursorY + 2.2, 35, 5.2, 1.2, 1.2, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...(isNegativeCaida ? colors.crimson : colors.emerald));
      doc.text(statusLabel, pageW - marginX - 20.5, cursorY + 5.8, { align: 'center' });

      // Title text
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.setTextColor(255, 255, 255);
      doc.text(titleLines, marginX + 4, cursorY + 7.2);

      if (subLines.length > 0) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(9);
        doc.setTextColor(238, 232, 220);
        doc.text(subLines, marginX + 4, cursorY + 7.2 + titleLines.length * 5.4 + 0.8);
      }

      cursorY += bannerH + 4;
      continue;
    }

    // -----------------------------------------------------------------------
    // B. MAJOR SECTION HEADERS (`*VISÃO GERAL...*`, `*RECOMENDAÇÕES...*`, `*EXAME...*`, `*2. ...*`, `*3. ...*`)
    // -----------------------------------------------------------------------
    if (
      /^\*?\s*(VISÃO GERAL|AS 7 CAÍDAS|O QUE FAZER NA PRÁTICA|ORIENTAÇÕES PRÁTICAS|COMO AS ÁREAS|EXAME PROFUNDO|RECOMENDAÇÕES GERAIS)/i.test(trimmed) ||
      /^\*\s*[23]\.\s/.test(trimmed)
    ) {
      const secTitle = cleanPdfText(trimmed);
      let secSub = '';
      if (i + 1 < rawLines.length) {
        const nextTrim = rawLines[i + 1].trim();
        if (nextTrim.startsWith('_') && nextTrim.endsWith('_')) {
          secSub = cleanPdfText(nextTrim.replace(/^_+|_+$/g, ''));
          i++;
        }
      }

      destaqueAtual = null;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11.5);
      const secTitleLines = doc.splitTextToSize(secTitle, contentW - 10);
      const secH = 7.5 + secTitleLines.length * 4.9 + (secSub ? 4.5 : 0);

      ensureSpace(secH + 14);
      cursorY += 4;

      doc.setFillColor(...colors.mainBannerBg);
      doc.roundedRect(marginX, cursorY, contentW, secH, 1.8, 1.8, 'F');
      doc.setFillColor(...colors.gold);
      doc.rect(marginX, cursorY, 3, secH, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11.5);
      doc.setTextColor(...colors.goldLight);
      doc.text(secTitleLines, marginX + 6, cursorY + 6.2);

      if (secSub) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(8.2);
        doc.setTextColor(225, 220, 210);
        doc.text(secSub, marginX + 6, cursorY + 6.2 + secTitleLines.length * 4.9);
      }

      cursorY += secH + 4;
      continue;
    }

    // -----------------------------------------------------------------------
    // C. WARNING BANNER (`⚠️ *AVISO IMPORTANTE...*`)
    // -----------------------------------------------------------------------
    if (trimmed.startsWith('⚠️')) {
      const warnTitle = cleanPdfText(trimmed);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.2);
      const wLines = doc.splitTextToSize(`ATENCAO / CUIDADO: ${warnTitle}`, contentW - 10);
      const wH = 4 + wLines.length * 4.2;

      ensureSpace(wH + 8);
      doc.setFillColor(...colors.warnBg);
      doc.setDrawColor(...colors.crimson);
      doc.setLineWidth(0.35);
      doc.roundedRect(marginX, cursorY, contentW, wH, 1.5, 1.5, 'FD');
      doc.setFillColor(...colors.crimson);
      doc.rect(marginX, cursorY, 2.5, wH, 'F');

      doc.setTextColor(...colors.crimson);
      doc.text(wLines, marginX + 5, cursorY + 4.8);
      cursorY += wH + 2;
      continue;
    }

    // -----------------------------------------------------------------------
    // D. SUB-HEADERS INSIDE CAÍDAS OR RECOMMENDATIONS
    // (`*1. ...*`, `*SEU EXU...*`, `*SUA POMBAGIRA...*`, `*PASSO 1...*`, `*PASSO 2...*`, `*Ordem Sacerdotal...*`)
    // -----------------------------------------------------------------------
    const isSubHeader =
      (/^\*(PASSO|SEU EXU|SUA POMBAGIRA|SEU GUARDIÃO|SUA GUARDIÃ|ORDEM SACERDOTAL|LINHAGEM E ANCESTRALIDADE|O QUE OS ANCESTRAIS QUEREM DIZER)/i.test(trimmed) && trimmed.endsWith('*')) ||
      (/^\*[0-9]+\./.test(trimmed) && trimmed.endsWith('*')) ||
      (trimmed.startsWith('*Como as áreas') && trimmed.endsWith('*'));

    if (isSubHeader && !trimmed.startsWith('•')) {
      destaqueAtual = null;
      const subClean = cleanPdfText(trimmed);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      const shLines = doc.splitTextToSize(subClean, contentW - 8);
      const shH = 3.5 + shLines.length * 4.3;

      ensureSpace(shH + 9);
      cursorY += 1.5;

      doc.setFillColor(...colors.subHeaderBg);
      doc.roundedRect(marginX, cursorY, contentW, shH, 1.2, 1.2, 'F');
      doc.setFillColor(...colors.crimson);
      doc.rect(marginX, cursorY, 2.2, shH, 'F');

      doc.setTextColor(...colors.crimson);
      doc.text(shLines, marginX + 5, cursorY + 4.8);
      cursorY += shH + 2;
      continue;
    }

    // -----------------------------------------------------------------------
    // D2. TÍTULO DE BLOCO DA LEITURA (`*SITUAÇÃO*`, `*TENDÊNCIA*`,
    // `*O QUE FAZER*`, `*O QUE NÃO FAZER*`, `*FUNDAMENTO DA CAÍDA*`...)
    // Título sozinho na linha, grande e separado do corpo. "O QUE
    // FAZER" abre o bloco de maior destaque (faixa escura âmbar +
    // parágrafos em caixa dourada); "O QUE NÃO FAZER" abre caixa
    // vermelha, menor — os dois nunca se confundem.
    // -----------------------------------------------------------------------
    if (/^\*[^*]+\*$/.test(trimmed)) {
      const tituloBloco = cleanPdfText(trimmed);
      const ehFazer = tituloBloco === 'O QUE FAZER';
      const ehNaoFazer = tituloBloco === 'O QUE NÃO FAZER';
      const ehAncestrais = tituloBloco.startsWith('O QUE OS ANCESTRAIS QUEREM DIZER');
      destaqueAtual = ehFazer ? 'fazer' : ehNaoFazer ? 'naoFazer' : null;

      if (ehFazer || ehNaoFazer || ehAncestrais) {
        const fonteTitulo = ehFazer ? 13 : 12;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(fonteTitulo);
        const tLines = doc.splitTextToSize(tituloBloco, contentW - 10);
        const tH = 5 + tLines.length * (fonteTitulo * 0.42);
        ensureSpace(tH + 16);
        cursorY += ehFazer || ehAncestrais ? 3.5 : 2.5;
        doc.setFillColor(
          ...(ehNaoFazer ? colors.crimson : colors.mainBannerBg)
        );
        doc.roundedRect(marginX, cursorY, contentW, tH, 1.8, 1.8, 'F');
        doc.setFillColor(...(ehNaoFazer ? colors.negBannerBg : colors.gold));
        doc.rect(marginX, cursorY, 3, tH, 'F');
        doc.setTextColor(...(ehNaoFazer ? [255, 255, 255] as [number, number, number] : colors.goldLight));
        doc.text(tLines, marginX + 6, cursorY + 5.6);
        cursorY += tH + 2.5;
        continue;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      const tLines = doc.splitTextToSize(tituloBloco, contentW - 4);
      ensureSpace(tLines.length * 4.9 + 14);
      cursorY += 3.5;
      doc.setTextColor(...colors.crimson);
      doc.text(tLines, marginX + 2, cursorY + 4);
      const regraY = cursorY + 4 + (tLines.length - 1) * 4.9 + 1.8;
      doc.setDrawColor(...colors.gold);
      doc.setLineWidth(0.45);
      doc.line(marginX + 2, regraY, marginX + 26, regraY);
      cursorY = regraY + 3.2;
      continue;
    }

    // Título solto em caixa alta da cópia do Tata (sem asteriscos)
    if (
      trimmed.length >= 4 &&
      trimmed.length <= 80 &&
      /[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/.test(trimmed) &&
      !/[a-záéíóúâêôãõç]/.test(trimmed)
    ) {
      destaqueAtual = null;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      const tLines = doc.splitTextToSize(cleanPdfText(trimmed), contentW - 4);
      ensureSpace(tLines.length * 4.9 + 14);
      cursorY += 3.5;
      doc.setTextColor(...colors.crimson);
      doc.text(tLines, marginX + 2, cursorY + 4);
      const regraY = cursorY + 4 + (tLines.length - 1) * 4.9 + 1.8;
      doc.setDrawColor(...colors.gold);
      doc.setLineWidth(0.45);
      doc.line(marginX + 2, regraY, marginX + 26, regraY);
      cursorY = regraY + 3.2;
      continue;
    }

    // -----------------------------------------------------------------------
    // E. SUB-BULLETS (`  ◦ *Herb:* Description` or `  ◦ Text`)
    // -----------------------------------------------------------------------
    if (trimmed.startsWith('◦') || rawLine.startsWith('  ◦')) {
      const contentAfterBullet = trimmed.replace(/^◦\s*/, '');
      const hasWarning = contentAfterBullet.includes('⚠️') || contentAfterBullet.includes('CUIDADO');
      const boldMatch = contentAfterBullet.match(/^\*([^*]+)\*\s*(.*)$/);

      let label = '';
      let body = '';
      if (boldMatch) {
        label = cleanPdfText(boldMatch[1]);
        body = cleanPdfText(boldMatch[2]);
      } else {
        body = cleanPdfText(contentAfterBullet);
      }

      const combinedText = label ? `${label} ${body}` : body;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      const wrapped = doc.splitTextToSize(combinedText, contentW - 14);
      const boxH = 3.2 + wrapped.length * 4.1;

      ensureSpace(boxH + 2);

      doc.setFillColor(...(hasWarning ? colors.warnBg : colors.cardBg));
      doc.setDrawColor(...(hasWarning ? colors.crimson : colors.borderSubtle));
      doc.setLineWidth(0.2);
      doc.roundedRect(marginX + 4, cursorY, contentW - 4, boxH, 1.2, 1.2, 'FD');

      if (label && wrapped.length === 1 && combinedText.length < 95) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...(hasWarning ? colors.crimson : colors.textMain));
        doc.text(`- ${label}`, marginX + 7, cursorY + 4.5);
        const labelW = doc.getTextWidth(`- ${label} `);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colors.textMain);
        doc.text(body, marginX + 7 + labelW, cursorY + 4.5);
      } else if (label) {
        // Render bold label on first line and wrapped body right below
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9);
        doc.setTextColor(...(hasWarning ? colors.crimson : colors.crimson));
        doc.text(`- ${label}`, marginX + 7, cursorY + 4.3);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.9);
        doc.setTextColor(...colors.textMain);
        const bodyLines = doc.splitTextToSize(body, contentW - 14);
        const totalH = 5.2 + bodyLines.length * 4.0;
        // Re-draw background box if taller
        if (totalH > boxH) {
          doc.setFillColor(...(hasWarning ? colors.warnBg : colors.cardBg));
          doc.roundedRect(marginX + 4, cursorY, contentW - 4, totalH, 1.2, 1.2, 'FD');
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9);
          doc.setTextColor(...colors.crimson);
          doc.text(`- ${label}`, marginX + 7, cursorY + 4.3);
        }
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.9);
        doc.setTextColor(...colors.textMain);
        doc.text(bodyLines, marginX + 9, cursorY + 8.3);
        cursorY += Math.max(boxH, totalH) + 1.5;
        continue;
      } else {
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colors.textMain);
        doc.text(wrapped, marginX + 7, cursorY + 4.5);
      }

      cursorY += boxH + 1.5;
      continue;
    }

    // -----------------------------------------------------------------------
    // F. STANDARD BULLETS (`• *Label:* Value`) AND ENTITY QUOTES (`• 🗣️ *...*`)
    // -----------------------------------------------------------------------
    if (trimmed.startsWith('•') || trimmed.startsWith('- ')) {
      const isDirectVoice = trimmed.includes('🗣️') || trimmed.includes('Voz Direta') || trimmed.includes('Recado Direto') || trimmed.includes('Recado do Exu') || trimmed.includes('Recado da Pombagira');
      const afterBullet = trimmed.replace(/^[•\-]\s*/, '');
      const boldMatch = afterBullet.match(/^(?:[^\w*]*)\*([^*]+)\*\s*(.*)$/);

      if (isDirectVoice) {
        const voiceLabel = boldMatch ? cleanPdfText(boldMatch[1]) : 'Recado Direto do Guardiao:';
        const voiceQuote = boldMatch
          ? cleanPdfText(boldMatch[2].replace(/^_+|_+$/g, ''))
          : cleanPdfText(afterBullet);

        doc.setFont('times', 'bolditalic');
        doc.setFontSize(9.8);
        const quoteLines = doc.splitTextToSize(voiceQuote, contentW - 14);
        const qBoxH = 8 + quoteLines.length * 4.4;

        ensureSpace(qBoxH + 4);
        doc.setFillColor(...colors.quoteBg);
        doc.setDrawColor(...colors.gold);
        doc.setLineWidth(0.35);
        doc.roundedRect(marginX + 2, cursorY, contentW - 2, qBoxH, 1.5, 1.5, 'FD');
        doc.setFillColor(...colors.gold);
        doc.rect(marginX + 2, cursorY, 2.5, qBoxH, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.8);
        doc.setTextColor(...colors.crimson);
        doc.text(voiceLabel, marginX + 7, cursorY + 4.8);

        doc.setFont('times', 'italic');
        doc.setFontSize(9.8);
        doc.setTextColor(...colors.textMain);
        doc.text(quoteLines, marginX + 7, cursorY + 9.4);

        cursorY += qBoxH + 2.5;
        continue;
      }

      if (boldMatch) {
        const labelClean = cleanPdfText(boldMatch[1]);
        const valueClean = cleanPdfText(boldMatch[2]);

        // Case 1: Only a bold question/header bullet (like `• *“Eu não sei rezar bonito...”*`) with no inline value
        if (!valueClean) {
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9.4);
          const qLines = doc.splitTextToSize(labelClean, contentW - 8);
          ensureSpace(qLines.length * 4.4 + 4);
          cursorY += 1;
          doc.setFillColor(...colors.crimson);
          doc.circle(marginX + 2, cursorY + 2.2, 0.9, 'F');
          doc.setTextColor(...colors.crimson);
          doc.text(qLines, marginX + 5, cursorY + 3.5);
          cursorY += qLines.length * 4.3 + 1.5;
          continue;
        }

        // Case 2: Short single-line metadata (`• *Reino que Respondeu:* Reino da Lira`)
        if (labelClean.length + valueClean.length <= 78) {
          ensureSpace(6.5);
          doc.setFillColor(...colors.gold);
          doc.circle(marginX + 2, cursorY + 2.2, 0.85, 'F');

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9.8);
          doc.setTextColor(...colors.crimson);
          doc.text(labelClean, marginX + 5, cursorY + 3.7);

          const lw = doc.getTextWidth(`${labelClean} `);
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9.8);
          doc.setTextColor(...colors.textMain);
          doc.text(valueClean, marginX + 5 + lw, cursorY + 3.7);

          cursorY += 5.6;
          continue;
        }

        // Case 3: Detailed multi-line analysis (`• *Label:* Long explanation...`)
        // Título do bloco em destaque e valor quebrado em parágrafos curtos
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        const labelLines = doc.splitTextToSize(labelClean, contentW - 10);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        const valParagrafos = quebrarTextoEmParagrafos(valueClean).map((paragrafo) =>
          doc.splitTextToSize(paragrafo, contentW - 12)
        );
        const valLinhasTotal = valParagrafos.reduce((acc, linhas) => acc + linhas.length, 0);
        const cardH =
          5.5 +
          labelLines.length * 4.7 +
          valLinhasTotal * 4.8 +
          Math.max(0, valParagrafos.length - 1) * 2.2;
        ensureSpace(cardH + 3);

        doc.setFillColor(...colors.whiteBg);
        doc.setDrawColor(...colors.borderSubtle);
        doc.setLineWidth(0.2);
        doc.roundedRect(marginX + 1, cursorY, contentW - 1, cardH, 1.4, 1.4, 'FD');

        doc.setFillColor(...colors.gold);
        doc.circle(marginX + 4.2, cursorY + 4, 0.9, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.setTextColor(...colors.crimson);
        doc.text(labelLines, marginX + 6.8, cursorY + 5.2);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(...colors.textMain);
        let valY = cursorY + 5.8 + labelLines.length * 4.7;
        for (const linhas of valParagrafos) {
          doc.text(linhas, marginX + 6.8, valY);
          valY += linhas.length * 4.8 + 2.2;
        }

        cursorY += cardH + 2.5;
        continue;
      }

      // Bullet without bold label
      const plainBullet = cleanPdfText(afterBullet);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.2);
      const bLines = doc.splitTextToSize(plainBullet, contentW - 8);
      ensureSpace(bLines.length * 4.3 + 2);
      doc.setFillColor(...colors.gold);
      doc.circle(marginX + 2, cursorY + 2.2, 0.8, 'F');
      doc.setTextColor(...colors.textMain);
      doc.text(bLines, marginX + 5, cursorY + 3.5);
      cursorY += bLines.length * 4.3 + 1.5;
      continue;
    }

    // -----------------------------------------------------------------------
    // G. PARÁGRAFOS DO CORPO, CITAÇÕES E METADADOS COM RÓTULO
    // -----------------------------------------------------------------------
    // Metadado com rótulo em negrito (`*Reinos e sentença:* ...`):
    // rótulo destacado, valor legível ao lado ou logo abaixo.
    const rotuloMatch = trimmed.match(/^\*([^*]{2,42})\*\s*(.+)$/);
    if (rotuloMatch && !destaqueAtual) {
      const rotulo = cleanPdfText(rotuloMatch[1]);
      const valor = cleanPdfText(rotuloMatch[2]);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      const rotuloW = doc.getTextWidth(`${rotulo} `);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      if (rotuloW + doc.getTextWidth(valor) <= contentW - 6) {
        ensureSpace(7);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...colors.crimson);
        doc.text(rotulo, marginX + 2, cursorY + 4);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colors.textMain);
        doc.text(valor, marginX + 2 + rotuloW, cursorY + 4);
        cursorY += 6;
      } else {
        const valorParagrafos = quebrarTextoEmParagrafos(valor).map((paragrafo) =>
          doc.splitTextToSize(paragrafo, contentW - 8)
        );
        const totalLinhas = valorParagrafos.reduce((acc, linhas) => acc + linhas.length, 0);
        ensureSpace(6 + totalLinhas * 4.8 + 3);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...colors.crimson);
        doc.text(rotulo, marginX + 2, cursorY + 4);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colors.textMain);
        let valorY = cursorY + 9;
        for (const linhas of valorParagrafos) {
          doc.text(linhas, marginX + 4, valorY);
          valorY += linhas.length * 4.8 + 2.2;
        }
        cursorY = valorY - 0.5;
      }
      continue;
    }

    // Citação/recado em itálico (`_"..."_`): caixa de citação própria
    const ehCitacao = /^_".*"_$/.test(trimmed) || /^_.*_$/.test(trimmed);
    const paraClean = cleanPdfText(trimmed.replace(/^_+|_+$/g, ''));
    if (!paraClean) continue;

    if (ehCitacao && !destaqueAtual) {
      doc.setFont('times', 'italic');
      doc.setFontSize(10.8);
      const qLines = doc.splitTextToSize(paraClean, contentW - 14);
      const qH = 4.5 + qLines.length * 4.9;
      ensureSpace(qH + 3);
      doc.setFillColor(...colors.quoteBg);
      doc.setDrawColor(...colors.gold);
      doc.setLineWidth(0.3);
      doc.roundedRect(marginX + 2, cursorY, contentW - 2, qH, 1.5, 1.5, 'FD');
      doc.setFillColor(...colors.gold);
      doc.rect(marginX + 2, cursorY, 2.5, qH, 'F');
      doc.setTextColor(...colors.textMain);
      doc.text(qLines, marginX + 7, cursorY + 5.2);
      cursorY += qH + 2.5;
      continue;
    }

    // Parágrafo dentro do bloco em destaque (O QUE FAZER / NÃO FAZER):
    // caixa tingida com barra lateral grossa, texto maior no "fazer".
    if (destaqueAtual) {
      const ehFazer = destaqueAtual === 'fazer';
      doc.setFont('helvetica', ehFazer ? 'bold' : 'normal');
      doc.setFontSize(ehFazer ? 10.4 : 10);
      const dLines = doc.splitTextToSize(paraClean, contentW - 13);
      const dH = 4.5 + dLines.length * 4.9;
      ensureSpace(dH + 3);
      doc.setFillColor(...(ehFazer ? [253, 243, 214] as [number, number, number] : colors.warnBg));
      doc.setDrawColor(...(ehFazer ? colors.gold : colors.crimson));
      doc.setLineWidth(ehFazer ? 0.45 : 0.3);
      doc.roundedRect(marginX, cursorY, contentW, dH, 1.5, 1.5, 'FD');
      doc.setFillColor(...(ehFazer ? colors.gold : colors.crimson));
      doc.rect(marginX, cursorY, ehFazer ? 3.2 : 2.5, dH, 'F');
      doc.setTextColor(...colors.textMain);
      doc.text(dLines, marginX + 6.5, cursorY + 5.2);
      cursorY += dH + 2.2;
      continue;
    }

    const isIndentedAnswer = rawLine.startsWith('  ');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const pLines = doc.splitTextToSize(
      paraClean,
      isIndentedAnswer ? contentW - 10 : contentW - 6
    );

    if (isIndentedAnswer) {
      const ansH = 4 + pLines.length * 4.8;
      ensureSpace(ansH + 2.5);
      doc.setFillColor(...colors.whiteBg);
      doc.setDrawColor(...colors.borderSubtle);
      doc.setLineWidth(0.2);
      doc.roundedRect(marginX + 3, cursorY, contentW - 3, ansH, 1.2, 1.2, 'FD');
      doc.setTextColor(...colors.textMain);
      doc.text(pLines, marginX + 6, cursorY + 5);
      cursorY += ansH + 2.2;
    } else {
      ensureSpace(pLines.length * 4.8 + 2.5);
      doc.setTextColor(...colors.textMain);
      doc.text(pLines, marginX + 2, cursorY + 4.2);
      cursorY += pLines.length * 4.8 + 2.2;
    }
  }

  // =========================================================================
  // 4. RODAPÉ OFICIAL NUMERADO EM TODAS AS PÁGINAS
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...colors.gold);
    doc.setLineWidth(0.3);
    doc.line(marginX, 281.5, pageW - marginX, 281.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...colors.crimson);
    doc.text(
      "Tata Quimbanda Andyrá  •  Quimbanda Ypykuéra (Família Ka'auna)  •  Ngunzo! Laroyê Exu! Mojubá Pombagira!",
      marginX,
      285.5
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...colors.textMain);
    doc.text(`Pagina ${p} de ${totalPages}`, pageW - marginX, 285.5, {
      align: 'right',
    });
  }

  const safeClientSlug =
    cleanPdfText(meta.consultantName || 'Pessoa consultada')
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'Pessoa-consultada';

  const fileName =
    meta.mode === 'client'
      ? `Consulta_7_Caidas_${safeClientSlug}.pdf`
      : `Prontuario_Tata_${safeClientSlug}.pdf`;

  doc.save(fileName);
  return fileName;
}
