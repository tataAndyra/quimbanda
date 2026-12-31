import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Download,
  X,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Loader2,
  Eye,
  ListTree,
  Type,
  LayoutGrid,
} from 'lucide-react';
import { FlamingSevenStar } from './FlamingSevenStar';
import { jsPDF } from 'jspdf';
import { historyChapters, ORACLE_OPENING_PRAYER } from '../data/history';
import {
  kingdoms as kingdomsData,
  kingdomsTreatiseIntro,
  kingdomsEditorialRules,
  kingdomCombinations28,
  readingOrderGuide,
} from '../data/kingdoms';
import {
  oracleKingdoms,
  caidasDefinitions,
  getMacumbaFundamentoForCast,
} from '../data/oracle';
import { entities as ancestralEntities } from '../data/entities';
import { herbsData } from '../data/herbs';
import { dictionaryData } from '../data/languages';
import {
  symbologyTreatiseSections,
  sacredSymbols22,
  geometricStrokePrinciples,
  tridentTypologies,
  pontoRiscadoElements,
  pontoReadingSteps,
  sacredPigments7,
  kingdomSignatureArchetypes7,
  sealSynergyCombos,
} from '../data/symbology';
import {
  lunarPhasesCatalog,
  sevenPlanetaryDays,
  PLANET_HOUR_MEANINGS,
  ancestralNumerology,
  quimbandaMasterNumbers,
  matriarchyTreatise,
} from '../data/lunar_astro';

interface AdminBookPdfModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type BookTheme = 'obsidian' | 'parchment' | 'editorial';
type FontScale = 'comfortable' | 'large';
type FontStyleChoice = 'clean-sans' | 'classic-serif';

interface LoadedImageAsset {
  dataUrl: string;
  width: number;
  height: number;
}

interface TocEntry {
  level: 1 | 2;
  badge?: string;
  title: string;
  page: number;
}

// Strict 1-to-1 unique image assignments so NO image is ever repeated anywhere in the PDF
const UNIQUE_KINGDOM_IMAGES: Record<string, string> = {
  encruzilhada: '/reino_encruzilhada.jpg',
  cruzeiro: '/reino_cruzeiro.jpg',
  cruzeiros: '/reino_cruzeiro.jpg',
  matas: '/reino_matas.jpg',
  cemiterio: '/reino_cemiterio.jpg',
  almas: '/reino_almas.jpg',
  lira: '/reino_lira.jpg',
  praia: '/reino_aguas.jpg',
};

const UNIQUE_CHAPTER_IMAGES: Record<string, { src: string; caption: string }> = {
  'visao-kaauna': {
    src: '/maioral_v8.jpg',
    caption: "O Movimento Puro do Maioral e a Estrela Sagrada na Tradição Ka'auna",
  },
  'capitulo-1': {
    src: '/ancestry_bantu_indigenous_v2.jpg',
    caption: 'Raízes Originárias de Pindorama e a Memória Ancestral Ypykuéra',
  },
  'capitulo-2-anhanga-yurupari': {
    src: '/anhanga.png',
    caption: 'Anhangá, Yurupari (Jurupari) e o Panteão Originário de Pindorama',
  },
  'capitulo-2': {
    src: '/caravelas_genocidio_v1.jpg',
    caption: 'Invasão Colonial, Travessia Atlântica e a Forja da Resistência Espiritual',
  },
  'capitulo-3': {
    src: '/balanca_justica_cap3.jpg',
    caption: 'A Balança da Justiça Oculta: Feitiçaria Ibérica, Mandinga e Quimbanda',
  },
  'capitulo-4': {
    src: '/jesus_diabo_cap4.jpg',
    caption: 'A Recusa Radical da Quimbanda contra a Domesticação Colonial',
  },
  'capitulo-5': {
    src: '/reino_trevas.jpg',
    caption: "O Maioral Acima do Bem e do Mal: Movimento Primordial e Soberania Ka'auna",
  },
  'capitulo-6': {
    src: '/reino_terra.jpg',
    caption: 'O Todo Indivisível: A Grande Teia Viva da Existência e os Três Reinos da Natureza',
  },
  'capitulo-7': {
    src: '/flaming_seven_star.jpg',
    caption: 'Nossa Cosmologia Irrefutável: Os Sete Pilares da Fé Quimbandeira Ypykuéra',
  },
  'capitulo-8': {
    src: '/reino_africanos.jpg',
    caption: 'Antepassado vs. Ancestral: A Superação da Morte e a Quebra dos Grandes Tabus',
  },
  'capitulo-9': {
    src: '/reino_oriente.jpg',
    caption: 'Quem Faz um Tata São os Espíritos: A Soberania do Sangue e a Verdadeira Vertente Ancestral',
  },
};

async function loadImageAsDataUrl(
  src: string,
  isDarkTheme = true
): Promise<LoadedImageAsset | null> {
  return new Promise((resolve) => {
    let settled = false;
    const done = (val: LoadedImageAsset | null) => {
      if (!settled) {
        settled = true;
        resolve(val);
      }
    };
    const timer = setTimeout(() => done(null), 3500);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      clearTimeout(timer);
      try {
        const canvas = document.createElement('canvas');
        const maxDim = 900;
        let w = img.naturalWidth || 600;
        let h = img.naturalHeight || 600;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          done(null);
          return;
        }
        if (src.endsWith('.png')) {
          ctx.clearRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const imgData = ctx.getImageData(0, 0, w, h);
          const data = imgData.data;

          const bgR = isDarkTheme ? 14 : 244;
          const bgG = isDarkTheme ? 11 : 235;
          const bgB = isDarkTheme ? 9 : 217;

          const fgR = isDarkTheme ? 245 : 26;
          const fgG = isDarkTheme ? 188 : 20;
          const fgB = isDarkTheme ? 52 : 16;

          for (let p = 0; p < data.length; p += 4) {
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const a = data[p + 3] / 255;
            const darkness = 1 - (r + g + b) / 765;
            const strokeStrength = Math.min(1, Math.pow(a * darkness, 0.78) * 1.25);

            data[p] = Math.round(bgR * (1 - strokeStrength) + fgR * strokeStrength);
            data[p + 1] = Math.round(bgG * (1 - strokeStrength) + fgG * strokeStrength);
            data[p + 2] = Math.round(bgB * (1 - strokeStrength) + fgB * strokeStrength);
            data[p + 3] = 255;
          }
          ctx.putImageData(imgData, 0, 0);
        } else {
          ctx.drawImage(img, 0, 0, w, h);
        }
        const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
        done({ dataUrl, width: w, height: h });
      } catch {
        done(null);
      }
    };
    img.onerror = () => {
      clearTimeout(timer);
      done(null);
    };
    img.src = src;
  });
}

// Normalizes Unicode characters into crisp WinAnsi (ISO-8859-1) equivalents so standard PDF fonts
// render 100% of Portuguese accents (á, é, í, ó, ú, â, ê, ô, ã, õ, ç, ü, ª, º) with zero spacing glitches
function normalizeForPdf(input: string | string[] | undefined | null): string {
  if (!input) return '';
  const str = Array.isArray(input) ? input.join('\n\n') : String(input);
  return str
    .replace(/\r\n/g, '\n')
    .replace(/[☉☽♂☿♃♀♄]\s*/g, '')
    .replace(/Δ/g, 'Triangulo')
    .replace(/∇/g, 'Calice')
    .replace(/∞/g, 'Infinito')
    .replace(/[îÎ]/g, (m) => (m === 'î' ? 'i' : 'I'))
    .replace(/[ûÛ]/g, (m) => (m === 'û' ? 'u' : 'U'))
    .replace(/[ŷŶ]/g, (m) => (m === 'ŷ' ? 'y' : 'Y'))
    .replace(/[ĩĨ]/g, (m) => (m === 'ĩ' ? 'i' : 'I'))
    .replace(/[ũŨ]/g, (m) => (m === 'ũ' ? 'u' : 'U'))
    .replace(/[ẽẼ]/g, (m) => (m === 'ẽ' ? 'e' : 'E'))
    .replace(/[ỹỸ]/g, (m) => (m === 'ỹ' ? 'y' : 'Y'))
    .replace(/[ùÙ]/g, (m) => (m === 'ù' ? 'u' : 'U'))
    .replace(/[òÒ]/g, (m) => (m === 'ò' ? 'o' : 'O'))
    .replace(/[èÈ]/g, (m) => (m === 'è' ? 'e' : 'E'))
    .replace(/[•●▪▸►]/g, '-')
    .replace(/[➔→]/g, '->')
    .replace(/[×]/g, 'x')
    .replace(/[−–—]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’`´]/g, "'")
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '')
    .trim();
}

export const AdminBookPdfModal: React.FC<AdminBookPdfModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [theme, setTheme] = useState<BookTheme>('obsidian');
  const [fontScale, setFontScale] = useState<FontScale>('comfortable');
  const [fontStyleChoice, setFontStyleChoice] = useState<FontStyleChoice>('clean-sans');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressText, setProgressText] = useState('');
  const [progressPercent, setProgressPercent] = useState(0);
  const [completedFileName, setCompletedFileName] = useState<string | null>(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [showPreviewReader, setShowPreviewReader] = useState(false);

  const yieldToUi = () => new Promise<void>((r) => setTimeout(r, 15));

  const generateCompleteGrimoirePdf = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setCompletedFileName(null);
    if (pdfBlobUrl) {
      URL.revokeObjectURL(pdfBlobUrl);
      setPdfBlobUrl(null);
    }
    setProgressPercent(3);
    setProgressText('Carregando gravuras exclusivas sem repetição e preparando diagramação contínua...');
    await yieldToUi();

    try {
      // 1. Collect all unique images (exclusively 7-pointed star, 7 Kingdoms, and the 22 Sacred Symbols)
      const allPaths = new Set<string>([
        '/flaming_seven_star.jpg',
        '/flaming_seven_star.jpg',
        '/maioral_v8.jpg',
        '/ancestry_bantu_indigenous_v2.jpg',
        '/caravelas_genocidio_v1.jpg',
        '/balanca_justica_cap3.jpg',
        '/jesus_diabo_cap4.jpg',
        '/quimbanda_buzios_trident.jpg',
        '/quimbanda_oracle_altar.jpg',
        '/quimbanda_altar_nobuzios.jpg',
        '/reino_trevas.jpg',
        '/reino_terra.jpg',
        ...Object.values(UNIQUE_KINGDOM_IMAGES),
        ...sacredSymbols22.map((s) => s.file),
      ]);

      const imageCache: Record<string, LoadedImageAsset> = {};
      const pathsArray = Array.from(allPaths);
      const batchSize = 6;
      for (let i = 0; i < pathsArray.length; i += batchSize) {
        const batch = pathsArray.slice(i, i + batchSize);
        const results = await Promise.all(
          batch.map((p) => loadImageAsDataUrl(p, theme === 'obsidian'))
        );
        batch.forEach((p, idx) => {
          if (results[idx]) {
            imageCache[p] = results[idx]!;
          }
        });
        setProgressPercent(Math.min(20, 3 + Math.round(((i + batch.length) / pathsArray.length) * 17)));
        await yieldToUi();
      }

      // Strict tracker so NO image is ever drawn more than once in the entire PDF
      const usedImages = new Set<string>();

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
        compress: true,
      });

      const mainFont = fontStyleChoice === 'clean-sans' ? 'helvetica' : 'times';
      const titleFont = fontStyleChoice === 'clean-sans' ? 'helvetica' : 'times';
      const metaFont = 'helvetica';

      // Page Geometry
      const pageW = 210;
      const pageH = 297;
      const marginX = 16;
      const contentW = pageW - marginX * 2; // 178mm
      const topY = 22.5;
      const bottomLimitY = 274.5;

      const scale = fontScale === 'large' ? 1.12 : 1.0;
      const bodyPt = Math.round(10.2 * scale * 10) / 10;
      const lineMm = fontScale === 'large' ? 5.1 : 4.55;

      const palette =
        theme === 'obsidian'
          ? {
              bg: [10, 10, 13] as [number, number, number],
              cardBg: [18, 18, 24] as [number, number, number],
              bannerBg: [26, 18, 20] as [number, number, number],
              borderOuter: [198, 150, 56] as [number, number, number],
              borderInner: [138, 28, 28] as [number, number, number],
              borderSubtle: [48, 46, 56] as [number, number, number],
              gold: [240, 190, 68] as [number, number, number],
              crimson: [248, 92, 92] as [number, number, number],
              emerald: [52, 211, 153] as [number, number, number],
              textMain: [242, 239, 232] as [number, number, number],
              textSecondary: [206, 200, 190] as [number, number, number],
              textMuted: [148, 142, 134] as [number, number, number],
            }
          : theme === 'parchment'
          ? {
              bg: [251, 247, 238] as [number, number, number],
              cardBg: [243, 236, 222] as [number, number, number],
              bannerBg: [236, 225, 204] as [number, number, number],
              borderOuter: [146, 98, 22] as [number, number, number],
              borderInner: [136, 19, 55] as [number, number, number],
              borderSubtle: [212, 198, 174] as [number, number, number],
              gold: [138, 82, 8] as [number, number, number],
              crimson: [153, 20, 36] as [number, number, number],
              emerald: [6, 95, 70] as [number, number, number],
              textMain: [26, 23, 21] as [number, number, number],
              textSecondary: [58, 52, 47] as [number, number, number],
              textMuted: [108, 100, 92] as [number, number, number],
            }
          : {
              bg: [255, 255, 255] as [number, number, number],
              cardBg: [247, 249, 251] as [number, number, number],
              bannerBg: [241, 245, 249] as [number, number, number],
              borderOuter: [160, 110, 24] as [number, number, number],
              borderInner: [153, 27, 27] as [number, number, number],
              borderSubtle: [220, 226, 234] as [number, number, number],
              gold: [142, 88, 10] as [number, number, number],
              crimson: [153, 27, 27] as [number, number, number],
              emerald: [4, 120, 87] as [number, number, number],
              textMain: [15, 23, 42] as [number, number, number],
              textSecondary: [51, 65, 85] as [number, number, number],
              textMuted: [100, 116, 139] as [number, number, number],
            };

      const txt = (s: string | string[] | undefined | null) => normalizeForPdf(s);

      let curY = topY;
      let currentRunningHeader = "GRIMORIO SAGRADO QUIMBANDA YPYKUERA • FAMILIA KA'AUNA";
      const tocEntries: TocEntry[] = [];
      const TOC_PAGE = 2; // Single full-height clickable Table of Contents on Page 2 (zero blank pages!)

      const drawPageChrome = (mode: 'cover' | 'toc' | 'content' = 'content') => {
        doc.setFillColor(...palette.bg);
        doc.rect(0, 0, pageW, pageH, 'F');

        // Double ornamental border
        doc.setDrawColor(...palette.borderOuter);
        doc.setLineWidth(0.5);
        doc.rect(8, 8, pageW - 16, pageH - 16);

        doc.setDrawColor(...palette.borderInner);
        doc.setLineWidth(0.22);
        doc.rect(9.6, 9.6, pageW - 19.2, pageH - 19.2);

        // Corner accents
        doc.setFillColor(...palette.borderOuter);
        doc.rect(7.3, 7.3, 1.8, 1.8, 'F');
        doc.rect(pageW - 9.1, 7.3, 1.8, 1.8, 'F');
        doc.rect(7.3, pageH - 9.1, 1.8, 1.8, 'F');
        doc.rect(pageW - 9.1, pageH - 9.1, 1.8, 1.8, 'F');

        if (mode === 'content') {
          doc.setFont(metaFont, 'bold');
          doc.setFontSize(6.8);
          doc.setTextColor(...palette.textMuted);
          doc.text(txt(currentRunningHeader).slice(0, 75), marginX, 15.2);

          // Clickable "[ VOLTAR AO SUMARIO ]" link on every page
          doc.setTextColor(...palette.gold);
          doc.text('[ IR AO SUMARIO ]', pageW - marginX, 15.2, { align: 'right' });
          doc.link(pageW - marginX - 28, 11.8, 28, 5, { pageNumber: TOC_PAGE });

          doc.setDrawColor(...palette.borderSubtle);
          doc.setLineWidth(0.22);
          doc.line(marginX, 17.0, pageW - marginX, 17.0);

          // Footer line
          doc.line(marginX, 279.8, pageW - marginX, 279.8);
          doc.setFont(metaFont, 'normal');
          doc.setFontSize(7.0);
          doc.setTextColor(...palette.textMuted);
          doc.text(
            txt("Quimbanda Ypykuéra • Família Ka'auna • Tata Quimbanda Andyrá"),
            marginX,
            284.2
          );
        } else if (mode === 'toc') {
          doc.setFont(metaFont, 'bold');
          doc.setFontSize(7.2);
          doc.setTextColor(...palette.gold);
          doc.text(
            txt('INDICE ANALITICO E SUMARIO CLICAVEL — CLIQUE EM QUALQUER LINHA PARA ABRIR A PAGINA'),
            pageW / 2,
            15.2,
            { align: 'center' }
          );
          doc.setDrawColor(...palette.borderOuter);
          doc.setLineWidth(0.25);
          doc.line(marginX, 17.0, pageW - marginX, 17.0);
          doc.line(marginX, 279.8, pageW - marginX, 279.8);
        }
      };

      const addContentPage = () => {
        doc.addPage();
        drawPageChrome('content');
        curY = topY;
      };

      const ensureSpace = (neededMm: number) => {
        if (curY + neededMm > bottomLimitY) {
          addContentPage();
          return true;
        }
        return false;
      };

      const registerToc = (level: 1 | 2, title: string, badge?: string) => {
        const pNum = doc.getCurrentPageInfo().pageNumber;
        tocEntries.push({
          level,
          badge: badge ? txt(badge) : undefined,
          title: txt(title),
          page: pNum,
        });
        try {
          if ((doc as any).outline) {
            (doc as any).outline.add(null, txt(badge ? `${badge}: ${title}` : title), {
              pageNumber: pNum,
            });
          }
        } catch {
          // ignore
        }
      };

      // Compact, continuous Tomo Banner that NEVER wastes a blank page!
      // Starts a new page only if less than 65mm remains on the current page, and content begins immediately below it!
      const drawTomoHeaderBanner = (
        tomoBadge: string,
        title: string,
        subtitle: string,
        introText: string
      ) => {
        currentRunningHeader = `${tomoBadge} • ${title}`;
        if (curY > topY + 12 && bottomLimitY - curY < 75) {
          addContentPage();
        } else if (curY > topY + 4) {
          curY += 5;
        }

        registerToc(1, title, tomoBadge);

        doc.setFont(titleFont, 'bold');
        doc.setFontSize(15 * scale);
        const titleLines = doc.splitTextToSize(txt(title), contentW - 12);
        doc.setFont(mainFont, 'italic');
        doc.setFontSize(9.5 * scale);
        const subLines = doc.splitTextToSize(txt(subtitle), contentW - 14);

        const bannerH = 9 + titleLines.length * 6.0 + subLines.length * 4.4 + 4;
        ensureSpace(bannerH + 20);

        // Banner Box
        doc.setFillColor(...palette.bannerBg);
        doc.setDrawColor(...palette.borderOuter);
        doc.setLineWidth(0.45);
        doc.roundedRect(marginX, curY - 3, contentW, bannerH, 1.8, 1.8, 'FD');

        // Left & Right gold accent bars
        doc.setFillColor(...palette.gold);
        doc.rect(marginX, curY - 3, 2.2, bannerH, 'F');
        doc.rect(marginX + contentW - 2.2, curY - 3, 2.2, bannerH, 'F');

        curY += 2.2;
        doc.setFont(metaFont, 'bold');
        doc.setFontSize(8 * scale);
        doc.setTextColor(...palette.crimson);
        doc.text(txt(tomoBadge).toUpperCase(), pageW / 2, curY, { align: 'center' });
        curY += 5.5;

        doc.setFont(titleFont, 'bold');
        doc.setFontSize(15 * scale);
        doc.setTextColor(...palette.gold);
        titleLines.forEach((tl: string) => {
          doc.text(tl, pageW / 2, curY, { align: 'center' });
          curY += 6.0;
        });

        doc.setFont(mainFont, 'italic');
        doc.setFontSize(9.5 * scale);
        doc.setTextColor(...palette.textSecondary);
        subLines.forEach((sl: string) => {
          doc.text(sl, pageW / 2, curY, { align: 'center' });
          curY += 4.4;
        });

        curY += 5.5;
        if (introText) {
          writeFlowParagraphs(introText, { italic: true, color: palette.textSecondary });
          curY += 1.5;
        }
      };

      // Heading with anti-orphan protection
      const writeHeading = (
        title: string,
        subtitle?: string,
        badge?: string,
        minSpaceAfter: number = 18
      ) => {
        const cleanTitle = txt(title);
        if (!cleanTitle) return;

        doc.setFont(titleFont, 'bold');
        doc.setFontSize(12.2 * scale);
        const tLines = doc.splitTextToSize(cleanTitle, contentW);
        const hNeeded = (badge ? 4.5 : 0) + tLines.length * 5.2 + (subtitle ? 5 : 0) + minSpaceAfter;
        ensureSpace(hNeeded);

        if (badge) {
          doc.setFont(metaFont, 'bold');
          doc.setFontSize(7.2 * scale);
          doc.setTextColor(...palette.crimson);
          doc.text(txt(badge).toUpperCase(), marginX, curY);
          curY += 4.2;
        }

        doc.setFont(titleFont, 'bold');
        doc.setFontSize(12.2 * scale);
        doc.setTextColor(...palette.gold);
        tLines.forEach((tl: string) => {
          doc.text(tl, marginX, curY);
          curY += 5.0;
        });

        if (subtitle) {
          doc.setFont(mainFont, 'italic');
          doc.setFontSize(9.2 * scale);
          doc.setTextColor(...palette.textSecondary);
          const sLines = doc.splitTextToSize(txt(subtitle), contentW);
          sLines.forEach((sl: string) => {
            doc.text(sl, marginX, curY);
            curY += 4.2;
          });
        }

        doc.setDrawColor(...palette.borderOuter);
        doc.setLineWidth(0.28);
        doc.line(marginX, curY + 0.4, marginX + 48, curY + 0.4);
        curY += 3.8;
      };

      const writeSubheading = (title: string, minSpaceAfter: number = 14) => {
        writeHeading(title, undefined, 'Matriz de Ponto Riscado', minSpaceAfter);
      };

      // Editorial Quote / Epigraph Box
      const writeQuoteBox = (quoteText: string) => {
        const clean = txt(quoteText);
        if (!clean) return;

        doc.setFont(mainFont, 'italic');
        doc.setFontSize(9.4 * scale);
        const qLines = doc.splitTextToSize(clean, contentW - 10);
        const boxH = qLines.length * 4.3 + 5.2;
        ensureSpace(boxH + 3);

        doc.setFillColor(...palette.cardBg);
        doc.setDrawColor(...palette.borderSubtle);
        doc.setLineWidth(0.2);
        doc.roundedRect(marginX, curY - 3.0, contentW, boxH, 1.2, 1.2, 'FD');

        doc.setFillColor(...palette.gold);
        doc.rect(marginX, curY - 3.0, 2.0, boxH, 'F');

        doc.setTextColor(...palette.gold);
        qLines.forEach((ql: string, idx: number) => {
          doc.text(ql, marginX + 5.0, curY + 1.2 + idx * 4.3);
        });

        curY += boxH + 2.2;
      };

      // Continuous flowing paragraphs
      const writeFlowParagraphs = (
        rawText: string | string[],
        opts?:
          | boolean
          | {
              italic?: boolean;
              bold?: boolean;
              color?: [number, number, number];
              indentMm?: number;
              fontSize?: number;
            }
      ) => {
        const clean = txt(rawText);
        if (!clean) return;
        const paras = clean.split(/\n+/).map((p) => p.trim()).filter(Boolean);
        const parsedOpts = typeof opts === 'object' && opts !== null ? opts : undefined;
        const color = parsedOpts?.color || palette.textMain;
        const style =
          parsedOpts?.bold && parsedOpts?.italic
            ? 'bolditalic'
            : parsedOpts?.bold
            ? 'bold'
            : parsedOpts?.italic
            ? 'italic'
            : 'normal';
        const pt = parsedOpts?.fontSize || bodyPt;
        const indent = parsedOpts?.indentMm || 0;

        paras.forEach((para) => {
          doc.setFont(mainFont, style);
          doc.setFontSize(pt);
          doc.setTextColor(...color);

          const lines = doc.splitTextToSize(para, contentW - indent);
          if (lines.length >= 2 && curY + lineMm * 2 > bottomLimitY) {
            addContentPage();
            doc.setFont(mainFont, style);
            doc.setFontSize(pt);
            doc.setTextColor(...color);
          }

          lines.forEach((line: string) => {
            if (curY + lineMm > bottomLimitY) {
              addContentPage();
              doc.setFont(mainFont, style);
              doc.setFontSize(pt);
              doc.setTextColor(...color);
            }
            doc.text(line, marginX + indent, curY);
            curY += lineMm;
          });
          curY += 2.0;
        });
      };

      // Magazine / Editorial Side-by-Side Image + Text Wrapper!
      // Places the unique image on the right and flows the section text on the left, then full-width below!
      // This completely eliminates vertical dead space caused by standalone images!
      const writeProseWithUniqueImage = (
        rawText: string,
        imgPath?: string,
        caption?: string
      ) => {
        const canUseImg = imgPath && imageCache[imgPath] && !usedImages.has(imgPath);
        if (!canUseImg || !imgPath) {
          writeFlowParagraphs(rawText);
          return;
        }

        usedImages.add(imgPath);
        const asset = imageCache[imgPath];
        const imgW = 62; // 62mm wide right-aligned illustration
        const ratio = asset.width / asset.height;
        let imgH = imgW / ratio;
        if (imgH > 76) {
          imgH = 76;
        }
        const actualImgW = imgH * ratio;

        const captionLines = caption
          ? doc.splitTextToSize(txt(caption), actualImgW + 2)
          : [];
        const totalImgBlockH = imgH + 4 + captionLines.length * 3.5 + 3;

        // If the image block doesn't fit at the current Y, first stream paragraphs to fill the current page
        // so we NEVER leave a blank gap at the bottom of the page!
        const clean = txt(rawText);
        const allWords = clean.replace(/\n+/g, ' \n ').split(/\s+/);

        doc.setFont(mainFont, 'normal');
        doc.setFontSize(bodyPt);
        doc.setTextColor(...palette.textMain);

        let wordIdx = 0;

        if (curY + totalImgBlockH > bottomLimitY) {
          // Fill remaining space on the current page with full-width text lines before breaking page!
          let curLine = '';
          while (wordIdx < allWords.length && curY + lineMm <= bottomLimitY) {
            const w = allWords[wordIdx];
            if (w === '\n') {
              if (curLine) {
                doc.text(curLine, marginX, curY);
                curY += lineMm + 1.2;
                curLine = '';
              }
              wordIdx++;
              continue;
            }
            const test = curLine ? `${curLine} ${w}` : w;
            if (doc.getTextWidth(test) <= contentW) {
              curLine = test;
              wordIdx++;
            } else {
              doc.text(curLine, marginX, curY);
              curY += lineMm;
              curLine = '';
            }
          }
          if (curLine && curY + lineMm <= bottomLimitY) {
            doc.text(curLine, marginX, curY);
            curY += lineMm;
            curLine = '';
          }
          addContentPage();
        }

        // Now draw the image framed on the right at curY
        const imgX = pageW - marginX - actualImgW;
        const imgStartY = curY;

        doc.setFillColor(...palette.cardBg);
        doc.setDrawColor(...palette.borderOuter);
        doc.setLineWidth(0.4);
        doc.rect(imgX - 1.5, imgStartY - 1.5, actualImgW + 3, imgH + 3, 'FD');
        doc.addImage(asset.dataUrl, 'JPEG', imgX, imgStartY, actualImgW, imgH);

        if (captionLines.length > 0) {
          doc.setFont(mainFont, 'italic');
          doc.setFontSize(7.6 * scale);
          doc.setTextColor(...palette.gold);
          captionLines.forEach((cl: string, cIdx: number) => {
            doc.text(cl, imgX + actualImgW / 2, imgStartY + imgH + 4.2 + cIdx * 3.4, {
              align: 'center',
            });
          });
        }

        const imgBottomY = imgStartY + totalImgBlockH;
        const leftColumnW = contentW - actualImgW - 6;

        // Flow remaining words: narrow left column while curY < imgBottomY, then full width!
        doc.setFont(mainFont, 'normal');
        doc.setFontSize(bodyPt);
        doc.setTextColor(...palette.textMain);

        let lineBuf = '';
        while (wordIdx < allWords.length) {
          const availW = curY < imgBottomY ? leftColumnW : contentW;
          const w = allWords[wordIdx];

          if (w === '\n') {
            if (lineBuf) {
              if (curY + lineMm > bottomLimitY) {
                addContentPage();
                doc.setFont(mainFont, 'normal');
                doc.setFontSize(bodyPt);
                doc.setTextColor(...palette.textMain);
              }
              doc.text(lineBuf, marginX, curY);
              curY += lineMm + 1.5;
              lineBuf = '';
            }
            wordIdx++;
            continue;
          }

          const candidate = lineBuf ? `${lineBuf} ${w}` : w;
          if (doc.getTextWidth(candidate) <= availW) {
            lineBuf = candidate;
            wordIdx++;
          } else {
            if (curY + lineMm > bottomLimitY) {
              addContentPage();
              doc.setFont(mainFont, 'normal');
              doc.setFontSize(bodyPt);
              doc.setTextColor(...palette.textMain);
            }
            doc.text(lineBuf, marginX, curY);
            curY += lineMm;
            lineBuf = '';
          }
        }

        if (lineBuf) {
          if (curY + lineMm > bottomLimitY) {
            addContentPage();
            doc.setFont(mainFont, 'normal');
            doc.setFontSize(bodyPt);
            doc.setTextColor(...palette.textMain);
          }
          doc.text(lineBuf, marginX, curY);
          curY += lineMm;
        }

        // Ensure curY clears the bottom of the side image before the next section starts
        if (curY < imgBottomY) {
          curY = imgBottomY + 2;
        } else {
          curY += 2;
        }
      };

      // Splittable Labeled Section (flows across page boundaries without ever leaving big blank gaps!)
      const writeTaggedBlock = (
        label: string,
        content: string,
        accentColor: [number, number, number] = palette.gold
      ) => {
        const cleanLabel = txt(label);
        const cleanContent = txt(content);
        if (!cleanContent) return;

        ensureSpace(lineMm * 2 + 5);

        // Draw colored square bullet + bold uppercase label
        doc.setFillColor(...accentColor);
        doc.rect(marginX, curY - 2.6, 2.0, 2.8, 'F');

        doc.setFont(metaFont, 'bold');
        doc.setFontSize(8.2 * scale);
        doc.setTextColor(...accentColor);
        doc.text(cleanLabel.toUpperCase(), marginX + 3.5, curY);
        curY += 4.3;

        // Stream lines with a subtle left accent line per line so it can split across pages seamlessly
        doc.setFont(mainFont, 'normal');
        doc.setFontSize(bodyPt - 0.3);
        doc.setTextColor(...palette.textMain);

        const paragraphs = cleanContent.split(/\n+/).map((p) => p.trim()).filter(Boolean);
        paragraphs.forEach((p) => {
          const lines = doc.splitTextToSize(p, contentW - 5);
          lines.forEach((l: string) => {
            if (curY + (lineMm - 0.2) > bottomLimitY) {
              addContentPage();
              doc.setFont(mainFont, 'normal');
              doc.setFontSize(bodyPt - 0.3);
              doc.setTextColor(...palette.textMain);
            }
            // Left vertical accent tick for this line
            doc.setDrawColor(...accentColor);
            doc.setLineWidth(0.35);
            doc.line(marginX + 0.8, curY - 3.2, marginX + 0.8, curY + 1.0);

            doc.text(l, marginX + 4.0, curY);
            curY += lineMm - 0.25;
          });
          curY += 1.2;
        });
        curY += 1.5;
      };

      // Compact 2-Column Metadata Row (never leaves gaps)
      const writeCompactPairs = (pairs: { label: string; value: string }[]) => {
        const valid = pairs.filter((p) => p.value && p.value.trim().length > 0);
        if (valid.length === 0) return;

        const colW = (contentW - 4) / 2;
        for (let i = 0; i < valid.length; i += 2) {
          const left = valid[i];
          const right = valid[i + 1];

          doc.setFont(mainFont, 'normal');
          doc.setFontSize(8.8 * scale);
          const lLines = doc.splitTextToSize(txt(left.value), colW - 5);
          const rLines = right ? doc.splitTextToSize(txt(right.value), colW - 5) : [];
          const maxL = Math.max(lLines.length, rLines.length, 1);
          const rowH = 5.2 + maxL * 3.9 + 2.0;

          if (rowH <= 42) {
            ensureSpace(rowH + 1.5);
            // Left card
            doc.setFillColor(...palette.cardBg);
            doc.setDrawColor(...palette.borderSubtle);
            doc.setLineWidth(0.18);
            doc.roundedRect(marginX, curY - 2.8, colW, rowH, 1.0, 1.0, 'FD');

            doc.setFont(metaFont, 'bold');
            doc.setFontSize(7.0 * scale);
            doc.setTextColor(...palette.gold);
            doc.text(txt(left.label).toUpperCase(), marginX + 2.5, curY + 0.8);

            doc.setFont(mainFont, 'normal');
            doc.setFontSize(8.8 * scale);
            doc.setTextColor(...palette.textMain);
            lLines.forEach((ll: string, idx: number) => {
              doc.text(ll, marginX + 2.5, curY + 4.8 + idx * 3.9);
            });

            if (right) {
              const rx = marginX + colW + 4;
              doc.setFillColor(...palette.cardBg);
              doc.setDrawColor(...palette.borderSubtle);
              doc.roundedRect(rx, curY - 2.8, colW, rowH, 1.0, 1.0, 'FD');

              doc.setFont(metaFont, 'bold');
              doc.setFontSize(7.0 * scale);
              doc.setTextColor(...palette.gold);
              doc.text(txt(right.label).toUpperCase(), rx + 2.5, curY + 0.8);

              doc.setFont(mainFont, 'normal');
              doc.setFontSize(8.8 * scale);
              doc.setTextColor(...palette.textMain);
              rLines.forEach((rl: string, idx: number) => {
                doc.text(rl, rx + 2.5, curY + 4.8 + idx * 3.9);
              });
            }
            curY += rowH + 1.8;
          } else {
            // Very long text in pair: stream via splittable tagged blocks so it never leaves blank space
            writeTaggedBlock(left.label, left.value, palette.gold);
            if (right) {
              writeTaggedBlock(right.label, right.value, palette.gold);
            }
          }
        }
      };

      // =========================================================================
      // PAGE 1: GRAND COVER PAGE (USES UNIQUE IMAGES: /flaming_seven_star.jpg & /logotipo1.jpeg)
      // =========================================================================
      drawPageChrome('cover');
      curY = 24;

      doc.setFont(metaFont, 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...palette.crimson);
      doc.text(
        txt('ACERVO SACERDOTAL SUPREMO • EDICAO EXCLUSIVA DO TATA'),
        pageW / 2,
        curY,
        { align: 'center' }
      );
      curY += 9;

      doc.setFont(titleFont, 'bold');
      doc.setFontSize(25);
      doc.setTextColor(...palette.gold);
      doc.text(txt('QUIMBANDA YPYKUÉRA'), pageW / 2, curY, { align: 'center' });
      curY += 8;

      doc.setFont(titleFont, 'bold');
      doc.setFontSize(13.5);
      doc.setTextColor(...palette.textMain);
      doc.text(
        txt("O GRIMÓRIO E TRATADO SAGRADO DA FAMÍLIA KA'AUNA"),
        pageW / 2,
        curY,
        { align: 'center' }
      );
      curY += 6;

      doc.setFont(mainFont, 'italic');
      doc.setFontSize(9.8);
      doc.setTextColor(...palette.textSecondary);
      const coverSub = doc.splitTextToSize(
        txt(
          'Tratado Histórico, Os 7 Reinos, Oráculo das 7 Caídas, Matrizes de Cruzamento, Feitiçaria de Ngunzo & Ebó, Catálogo de Entidades, Etnobotânica Bate-Folha e Dicionário Etimológico'
        ),
        contentW - 14
      );
      coverSub.forEach((line: string) => {
        doc.text(line, pageW / 2, curY, { align: 'center' });
        curY += 4.4;
      });

      curY += 5;
      const coverArtPath = imageCache['/flaming_seven_star.jpg']
        ? '/flaming_seven_star.jpg'
        : '/flaming_seven_star.jpg';
      if (imageCache[coverArtPath]) {
        usedImages.add(coverArtPath);
        const asset = imageCache[coverArtPath];
        const drawH = 108;
        const drawW = Math.min(contentW - 20, drawH * (asset.width / asset.height));
        const xPos = (pageW - drawW) / 2;
        doc.setFillColor(...palette.cardBg);
        doc.setDrawColor(...palette.borderOuter);
        doc.setLineWidth(0.5);
        doc.rect(xPos - 1.8, curY - 1.8, drawW + 3.6, drawH + 3.6, 'FD');
        doc.addImage(asset.dataUrl, 'JPEG', xPos, curY, drawW, drawH);
        curY += drawH + 8;
      }

      curY = Math.max(curY + 2, 240);
      doc.setDrawColor(...palette.borderOuter);
      doc.setLineWidth(0.4);
      doc.line(32, curY, pageW - 32, curY);
      curY += 7;

      doc.setFont(titleFont, 'bold');
      doc.setFontSize(13.5);
      doc.setTextColor(...palette.gold);
      doc.text(txt('TATA QUIMBANDA ANDYRÁ'), pageW / 2, curY, { align: 'center' });
      curY += 5.5;

      doc.setFont(mainFont, 'italic');
      doc.setFontSize(9.5);
      doc.setTextColor(...palette.textSecondary);
      doc.text(
        txt('Sangue Indígena Pindorama, Preto Bantu Congo-Angola e Magrebe-Mande-Mandinka'),
        pageW / 2,
        curY,
        { align: 'center' }
      );
      curY += 5.5;

      doc.setFont(metaFont, 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...palette.crimson);
      doc.text(txt('NGUNZO! LAROYÊ EXU! MOJUBÁ POMBAGIRA!'), pageW / 2, curY, { align: 'center' });

      // =========================================================================
      // PAGE 2: SINGLE FULL-PAGE CLICKABLE TABLE OF CONTENTS (ZERO BLANK PAGES!)
      // =========================================================================
      doc.addPage();
      drawPageChrome('toc');

      // Start actual book content on Page 3 and flow continuously!
      addContentPage();

      // =========================================================================
      // TOMO I: TRATADO HISTÓRICO, FILOSÓFICO E LINHAGEM ANCESTRAL
      // =========================================================================
      setProgressPercent(25);
      setProgressText("Montando o Tomo I: Tratado Histórico e Filosófico Ka'auna...");
      await yieldToUi();

      drawTomoHeaderBanner(
        'TOMO I',
        'TRATADO HISTÓRICO, FILOSÓFICO E LINHAGEM ANCESTRAL',
        "Quimbanda Ypykuéra — Sangue Indígena, Preto Bantu e Magrebe-Mande-Mandinka",
        'Estudo documental e sacerdotal sobre as raízes pré-coloniais de Pindorama, a cosmologia Dikenga do Congo-Angola, a alta feitiçaria Mandinka e Ibérica, e a insubordinação histórica da Quimbanda.'
      );

      historyChapters.forEach((chapter, cIdx) => {
        if (cIdx > 0) curY += 3;
        currentRunningHeader = `TOMO I • ${chapter.title.toUpperCase()}`;
        registerToc(2, `${chapter.title}: ${chapter.subtitle}`);

        writeHeading(chapter.title, chapter.subtitle, `Capítulo ${cIdx + 1} do Tratado`, 20);

        const chapUniqueImg = UNIQUE_CHAPTER_IMAGES[chapter.id];

        chapter.sections.forEach((sec, sIdx) => {
          writeHeading(sec.title, undefined, undefined, 16);
          // Attach the unique chapter image to the first section (or the section that owns an image) once!
          const imgCandidate = sec.image || (sIdx === 0 && chapUniqueImg ? chapUniqueImg.src : undefined);
          const capCandidate = sec.imageCaption || (sIdx === 0 && chapUniqueImg ? chapUniqueImg.caption : sec.title);

          if (imgCandidate && !usedImages.has(imgCandidate)) {
            writeProseWithUniqueImage(sec.content, imgCandidate, capCandidate);
          } else {
            writeFlowParagraphs(sec.content);
          }
          curY += 1.5;
        });
      });

      // =========================================================================
      // TOMO II: LITURGIA ORACULAR, REZA DE ABERTURA E AS 7 CAÍDAS
      // =========================================================================
      setProgressPercent(38);
      setProgressText('Montando o Tomo II: Liturgia Oracular, Reza de Abertura e 7 Caídas...');
      await yieldToUi();

      drawTomoHeaderBanner(
        'TOMO II',
        'LITURGIA ORACULAR, REZA DE ABERTURA E AS 7 CAÍDAS',
        'O Espelho de Kalunga na Tábua de Sete Pontas (Ku-Nseke e Ku-Mpemba)',
        'Fundamentos práticos de consagração da mesa, sopro de Petum, chamada das Sete Portas, ponteiro de ferro forjado, búzios africanos consagrados e a arquitetura das 7 Caídas Tradicionais.'
      );

      registerToc(2, ORACLE_OPENING_PRAYER.title);
      writeHeading(
        ORACLE_OPENING_PRAYER.title,
        ORACLE_OPENING_PRAYER.subtitle,
        'Liturgia Sacerdotal de Mesa',
        20
      );

      ORACLE_OPENING_PRAYER.preparationSteps.forEach((step, idx) => {
        writeTaggedBlock(`Rito de Preparação ${idx + 1}`, step, palette.gold);
      });

      writeHeading(
        'Invocação Sacerdotal de Abertura das Sete Portas',
        'Recitar diante da Vela, do Marafo, do Petum e dos Búzios antes do 1º Lançamento',
        'Reza de Fundamento',
        20
      );
      writeProseWithUniqueImage(
        ORACLE_OPENING_PRAYER.prayerText,
        '/quimbanda_oracle_altar.jpg',
        'Altar Oracular Consagrado: Vela, Marafo, Fumo Sagrado (Petum) e Tabuleiro das 7 Portas'
      );

      curY += 3;
      currentRunningHeader = 'TOMO II • AS SETE CAIDAS TRADICIONAIS DO ORACULO';
      registerToc(2, 'Arquitetura Integral das 7 Caídas Tradicionais do Jogo');
      writeHeading(
        'Arquitetura Integral das 7 Caídas do Oráculo',
        'A Leitura Completa de Diagnóstico Psíquico, Afetivo, Material, Corporal, Bélico, Futuro e Ancestral',
        'Estrutura Oracular',
        20
      );

      caidasDefinitions.forEach((def) => {
        writeHeading(
          `${def.id}ª Caída — ${def.title} (${def.theme})`,
          `Pergunta Essencial: "${def.essentialQuestion}"`,
          undefined,
          16
        );
        writeFlowParagraphs(def.description);
        writeCompactPairs([
          { label: 'Foco Espiritual (Moeda Cara)', value: def.spiritualFocus },
          { label: 'Foco Material (Moeda Coroa)', value: def.materialFocus },
        ]);
        curY += 2;
      });

      registerToc(2, `${kingdomsEditorialRules.title} & Ordem de Leitura`);
      writeHeading(
        kingdomsEditorialRules.title,
        kingdomsEditorialRules.subtitle,
        'Metodologia Documental',
        18
      );
      kingdomsEditorialRules.categories.forEach((cat) => {
        writeTaggedBlock(`[${cat.badge}] ${cat.type}`, cat.description, palette.gold);
      });

      writeHeading(readingOrderGuide.title, readingOrderGuide.subtitle, 'Direção do Jogo', 18);
      writeFlowParagraphs(readingOrderGuide.principle, { italic: true });
      readingOrderGuide.examples.forEach((ex) => {
        writeTaggedBlock(ex.order, ex.explanation, palette.crimson);
      });

      // =========================================================================
      // TOMO III: OS SETE REINOS SAGRADOS DA QUIMBANDA (ILUSTRADO SEM REPETIÇÃO)
      // =========================================================================
      setProgressPercent(52);
      setProgressText('Montando o Tomo III: Os 7 Reinos Sagrados e suas Gravuras...');
      await yieldToUi();

      drawTomoHeaderBanner(
        'TOMO III',
        'OS SETE REINOS SAGRADOS DA QUIMBANDA',
        kingdomsTreatiseIntro.subtitle,
        kingdomsTreatiseIntro.teiaDefinition
      );

      registerToc(2, 'As 5 Dimensões e as 7 Perguntas Essenciais dos Reinos');
      writeHeading('As 5 Dimensões de um Reino na Quimbanda', kingdomsTreatiseIntro.approach, undefined, 18);
      kingdomsTreatiseIntro.dimensions.forEach((dim) => {
        writeTaggedBlock(`${dim.number}. ${dim.title}`, dim.description, palette.gold);
      });

      writeHeading('As 7 Perguntas Essenciais dos Reinos', undefined, undefined, 18);
      writeCompactPairs(
        kingdomsTreatiseIntro.synthesis7Questions.map((sq) => ({
          label: sq.kingdom,
          value: `"${sq.question}"`,
        }))
      );

      kingdomsData.forEach((king, kIdx) => {
        curY += 4;
        currentRunningHeader = `TOMO III • ${king.name.toUpperCase()}`;
        registerToc(2, `Reino ${kIdx + 1}: ${king.name}`);

        writeHeading(
          `${kIdx + 1}. ${king.name}`,
          `"${king.subhead}"`,
          `Reino Oracular • ${king.cowrieNumber} Búzio(s) Aberto(s)`,
          22
        );

        writeCompactPairs([
          { label: 'Princípio Central', value: king.principle },
          { label: 'Movimento Principal', value: king.movement },
          { label: 'Campo Humano', value: king.humanField },
          {
            label: 'Correspondências',
            value: `Elemento: ${king.esotericCorrespondences.element} | Metal: ${king.esotericCorrespondences.metal} | ${king.esotericCorrespondences.planet} (${king.esotericCorrespondences.day})`,
          },
          {
            label: 'Regentes Tradicionais',
            value: `${king.rulersTradition.exu} & ${king.rulersTradition.pombagira}`,
          },
          {
            label: `Búzios Abertos (${king.cowrieNumber})`,
            value: king.cowrieSignificance,
          },
        ]);

        writeTaggedBlock('Pergunta Essencial do Reino', `"${king.essentialQuestion}"`, palette.crimson);
        if (king.distinctionKey) {
          writeTaggedBlock('Chave de Distinção', king.distinctionKey, palette.gold);
        }

        // Flow the Kingdom's main Fundamento text wrapped around its unique Kingdom illustration!
        const kImg = UNIQUE_KINGDOM_IMAGES[king.id];
        writeHeading('O Fundamento na Teia Viva do Maioral', undefined, undefined, 18);
        writeProseWithUniqueImage(
          king.fundamento,
          kImg,
          `${king.name} — ${king.rulersTradition.exu} & ${king.rulersTradition.pombagira}`
        );

        writeTaggedBlock(
          'Quando Atua Favoravelmente (Maioral Positivo +)',
          king.whenFavorable.map((f) => `- ${f}`).join('\n'),
          palette.emerald
        );
        writeTaggedBlock(
          'Quando Atua em Tensão ou Bloqueio (Maioral Negativo -)',
          king.whenTension.map((t) => `- ${t}`).join('\n'),
          palette.crimson
        );

        writeHeading('Atuação nos Três Grandes Campos Humanos', undefined, undefined, 16);
        writeTaggedBlock('No Amor & Relações Afetivas', king.domains.love, palette.crimson);
        writeTaggedBlock('No Campo Material, Trabalho & Finanças', king.domains.financial, palette.gold);
        writeTaggedBlock('No Campo Espiritual & Magia', king.domains.spiritual, palette.emerald);

        if (king.territoriesAndMysteries?.items?.length) {
          writeHeading(king.territoriesAndMysteries.title, undefined, undefined, 16);
          king.territoriesAndMysteries.items.forEach((tm) => {
            writeTaggedBlock(
              `${tm.label}${tm.badge ? ` [${tm.badge}]` : ''}`,
              tm.description,
              palette.gold
            );
          });
        }

        if (king.peoples49?.length) {
          writeHeading(`Os 7 Povos Tradicionais de ${king.name}`, undefined, undefined, 16);
          king.peoples49.forEach((p) => {
            writeTaggedBlock(
              `${p.name}${p.rulers ? ` — Chefes: ${p.rulers}` : ''}`,
              p.description,
              palette.gold
            );
          });
        }

        // The kingdom tome stays focused on kingdom foundations; the Tata oracle owns caida readings.
        if (false && king.oracleCaidas7?.length) {
          writeHeading(
            `Tratado das 7 Caídas dentro de ${king.name}`,
            'Respostas exatas quando este Reino governa cada etapa do jogo',
            undefined,
            18
          );
          king.oracleCaidas7.forEach((oc) => {
            const summaryLines = oc.items?.length
              ? oc.items.map((it) => `${it.key}: ${it.value}`).join('\n')
              : [
                  oc.positive ? `Polo Positivo (+): ${oc.positive}` : '',
                  oc.tension ? `Polo Negativo (-): ${oc.tension}` : '',
                  oc.spiritualAction ? `Ação Espiritual: ${oc.spiritualAction}` : '',
                ]
                  .filter(Boolean)
                  .join('\n');

            writeTaggedBlock(`${oc.caidaNumber}ª Caída — ${oc.title}`, summaryLines, palette.gold);
          });
        }
      });

      // =========================================================================
      // TOMO IV: ALQUIMIA DOS CRUZAMENTOS & GRIMÓRIO DE FEITIÇARIA (PADÊ & EBÓ)
      // =========================================================================
      setProgressPercent(66);
      setProgressText('Montando o Tomo IV: Cruzamentos Oraculares e Grimório de Feitiços...');
      await yieldToUi();

      drawTomoHeaderBanner(
        'TOMO IV',
        'ALQUIMIA DOS CRUZAMENTOS E GRIMÓRIO DE FEITIÇARIA',
        'Os Cruzamentos de Reinos, Padês de Ngunzo (+) e Macumbas / Ebós de Corte (-)',
        "Tratado completo de leitura cruzada (1º Reino dos Búzios x 2º Reino do Tridente) e o receituário sacerdotal de firmezas, padês, sacudimentos, trocas vitais, banhos e defumações da Família Ka'auna."
      );

      registerToc(2, 'Receituário Sacerdotal de Padê de Ngunzo (+) e Ebó de Corte (-)');
      writeHeading(
        'Receituário Sacerdotal de Macumba, Padê e Ebó por Reino',
        'Operações de Firmeza de Ngunzo (Maioral +) e Ebó / Macumba de Corte (Maioral -)',
        'Parte 1 • Feitiçaria Prática',
        20
      );

      for (let kNum = 1; kNum <= 7; kNum++) {
        const ok = oracleKingdoms[kNum];
        if (!ok) continue;

        currentRunningHeader = `TOMO IV • FEITICARIA DE ${ok.name.toUpperCase()}`;

        writeHeading(
          `Reino ${kNum}: ${ok.name} (${ok.principle})`,
          `"${ok.keyPhrase}"`,
          undefined,
          18
        );

        const posMac = getMacumbaFundamentoForCast({
          fallNumber: 1,
          openCowries: kNum,
          tridentDirection: kNum,
          maioral: 'positive',
          coin: 'espiritual',
          polarity: 'exu',
        });

        const negMac = getMacumbaFundamentoForCast({
          fallNumber: 5,
          openCowries: kNum,
          tridentDirection: kNum,
          maioral: 'negative',
          coin: 'espiritual',
          polarity: 'exu',
        });

        if (kNum === 1 && !usedImages.has('/quimbanda_altar_nobuzios.jpg')) {
          writeProseWithUniqueImage(
            `Território Tradicional de Entrega: ${posMac.localDeEntrega}`,
            '/quimbanda_altar_nobuzios.jpg',
            'Altar e Assentamento de Firmeza Sacerdotal na Quimbanda'
          );
        } else {
          writeTaggedBlock('Território Tradicional de Entrega', posMac.localDeEntrega, palette.gold);
        }

        writeTaggedBlock(
          '1. Quando Responde em Maioral Positivo (+) — Firmeza de Ngunzo',
          `${posMac.padeEMaterial}\nToque de Confirmação: ${posMac.complementoDoCruzamento}\nErvas de Confirmação: ${posMac.ervasRecommendadas.join(', ')}\nBanho & Defumação (+): ${posMac.banhoEDefumacao}`,
          palette.emerald
        );

        writeTaggedBlock(
          '2. Quando Responde em Maioral Negativo (-) — Ebó / Macumba de Corte',
          `${negMac.padeEMaterial}\nToque de Corte: ${negMac.complementoDoCruzamento}\nErvas Quentes de Descarrego: ${negMac.ervasRecommendadas.join(', ')}\nBanho & Defumação de Corte (-): ${negMac.banhoEDefumacao}`,
          palette.crimson
        );
        curY += 2;
      }

      curY += 3;
      currentRunningHeader = 'TOMO IV • MATRIZES DE CRUZAMENTO ENTRE OS SETE REINOS';
      registerToc(2, `Tratado das ${kingdomCombinations28.length} Matrizes de Cruzamento de Reinos`);
      writeHeading(
        'As Matrizes de Cruzamento entre os Sete Reinos',
        'Leitura Alquímica da Interseção entre o Reino de Origem (Búzios) e o Reino Alvo (Tridente)',
        'Parte 2 • Cruzamentos Oraculares',
        20
      );

      kingdomCombinations28.forEach((combo, idx) => {
        writeHeading(
          `${idx + 1}. ${combo.title} [${combo.formula}]`,
          combo.summary,
          undefined,
          16
        );
        writeCompactPairs([
          { label: 'Polo Luminoso (Maioral +)', value: combo.positive },
          { label: 'Tensão e Sombra (Maioral -)', value: combo.tension },
          { label: 'No Amor (2ª Caída)', value: combo.love },
          { label: 'No Dinheiro (3ª Caída)', value: combo.financial },
          { label: 'No Espiritual (5ª Caída)', value: combo.spiritual },
          {
            label: 'Personalidade (1ª) & Raiz (7ª)',
            value: `${combo.personalityImpact || ''} ${combo.ancestralImpact ? `| Raiz: ${combo.ancestralImpact}` : ''}`,
          },
        ]);
        curY += 2;
      });

      // =========================================================================
      // TOMO V: CATÁLOGO SACERDOTAL DAS ENTIDADES ANCESTRAIS
      // =========================================================================
      setProgressPercent(78);
      setProgressText(`Montando o Tomo V: Catálogo das ${ancestralEntities.length} Entidades Ancestrais...`);
      await yieldToUi();

      drawTomoHeaderBanner(
        'TOMO V',
        'CATÁLOGO SACERDOTAL DAS ENTIDADES ANCESTRAIS',
        `Os ${ancestralEntities.length} Exus e Pombagiras dos Sete Reinos da Quimbanda`,
        'Registro completo dos Guardiões e Guardiãs da tradição: etimologia do nome, mistério do número 7, história, postura de cabeça, atuação na raiz ancestral, voz no oráculo, bebidas, fumos, oferendas e ervas.'
      );

      registerToc(2, `Fichas Completas dos ${ancestralEntities.length} Exus e Pombagiras`);

      ancestralEntities.forEach((ent, eIdx) => {
        writeHeading(
          `${eIdx + 1}. ${ent.name}`,
          ent.meaning,
          `${ent.type.toUpperCase()} • Reino Principal: ${ent.primaryKingdom.toUpperCase()}`,
          16
        );
        if (eIdx === 0 && !usedImages.has('/reino_trevas.jpg')) {
          writeProseWithUniqueImage(
            ent.description,
            '/reino_trevas.jpg',
            'A Soberania Noturna dos Guardiões da Quimbanda'
          );
        } else {
          writeFlowParagraphs(ent.description);
        }

        writeCompactPairs([
          { label: 'Bebida Sagrada', value: ent.beverage },
          { label: 'Fumo Ritual', value: ent.smoke },
          { label: 'Oferendas & Firmatura', value: ent.offerings },
          { label: 'Ervas de Fundamento', value: ent.herbs.join(', ') },
          ...(ent.personalityArchetype
            ? [{ label: 'Postura de Cabeça (1ª Caída)', value: ent.personalityArchetype }]
            : []),
          ...(ent.ancestralRootRole
            ? [{ label: 'Raiz Ancestral & Coroa (7ª Caída)', value: ent.ancestralRootRole }]
            : []),
        ]);

        if (ent.oracleVoice) {
          writeTaggedBlock('Voz Oracular do Guardião na Mesa', `"${ent.oracleVoice}"`, palette.crimson);
        }
        curY += 2.5;
      });

      // =========================================================================
      // TOMO VI: COMPÊNDIO DE ETNOBOTÂNICA E BATE-FOLHA SAGRADO (ERVAS)
      // =========================================================================
      setProgressPercent(88);
      setProgressText(`Montando o Tomo VI: Compêndio Botânico e Mágico das ${herbsData.length} Ervas...`);
      await yieldToUi();

      drawTomoHeaderBanner(
        'TOMO VI',
        'COMPÊNDIO DE ETNOBOTÂNICA E BATE-FOLHA SAGRADO',
        `A Ciência Vegetal de Ka'auna: As ${herbsData.length} Ervas Rituais da Quimbanda`,
        'Tratado fitoterápico, xamânico e quimbandeiro de todas as folhas, raízes, cascas, sementes e resinas: classificação térmica, magia positiva, banhos de descarrego, defumações, pós e toxicidade.'
      );

      registerToc(2, `Enciclopédia Fitoterápica e Mágica (${herbsData.length} Ervas)`);

      herbsData.forEach((herb, hIdx) => {
        // Campo sem registro não entra no cabeçalho (sem título órfão nem
        // "Outro" cru: planeta sem regência registrada sai como tal).
        const herbBadge = [
          herb.classificacaoEnergia,
          herb.elementos?.length ? `Elementos: ${herb.elementos.join(', ')}` : '',
          herb.planetaRegente && herb.planetaRegente !== 'Outro'
            ? `Planeta: ${herb.planetaRegente}`
            : 'sem regência registrada',
        ]
          .filter(Boolean)
          .join(' • ');
        writeHeading(
          herb.nomeCientifico?.trim()
            ? `${hIdx + 1}. ${herb.nomePopular} (${herb.nomeCientifico})`
            : `${hIdx + 1}. ${herb.nomePopular}`,
          herb.outrosNomes?.length
            ? `Outros nomes: ${herb.outrosNomes.join(', ')}`
            : herb.familiaBotanica || undefined,
          herbBadge,
          16
        );

        // Só campo com registro de verdade entra no PDF. Campo de ausência
        // ("Sem uso de... registrado", "não registrada nesta ficha") fica
        // fora, para a ficha não repetir ausência em toda erva.
        const registro = (v?: string) =>
          v &&
          v.trim() &&
          !/^Sem (uso|mito|lenda|registro|curiosidade|banho|defumação|amuleto|pó|óleo|incenso|garrafada|chá)/i.test(
            v.trim()
          ) &&
          !/não registrad[oa] nesta ficha|ainda não registradas/i.test(v)
            ? v
            : '';

        if (registro(herb.descricaoBotanica)) {
          if (hIdx === 0 && !usedImages.has('/reino_terra.jpg')) {
            writeProseWithUniqueImage(
              herb.descricaoBotanica,
              '/reino_terra.jpg',
              "A Força Vegetal e Telúrica do Bate-Folha Ka'auna"
            );
          } else {
            writeFlowParagraphs(herb.descricaoBotanica);
          }
        }
        writeCompactPairs([
          { label: 'Partes Utilizadas', value: registro(herb.partes.detalhePartes) },
          { label: 'Família Botânica', value: herb.familiaBotanica },
          { label: 'Origem', value: herb.origem },
          { label: 'Regiões', value: (herb.regioes || []).join(', ') },
          { label: 'Altura', value: herb.altura },
          { label: 'Tipo de Planta', value: herb.tipoDePlanta },
          { label: 'Ciclo de Vida', value: herb.cicloDeVida },
          {
            label: 'Reinos, Povos & Entidades',
            value: [
              herb.associacoes.reinos.join(', '),
              herb.associacoes.falanges.join(', '),
              herb.associacoes.entidades.join(', '),
            ]
              .filter(Boolean)
              .join(' • '),
          },
          { label: 'Usos Espirituais', value: registro(herb.usosEspirituais) },
          { label: 'Usos Mágicos & Feitiçaria', value: registro(herb.usosMagicos) },
          { label: 'Uso Popular', value: registro(herb.usosPopulares) },
          { label: 'Usos Medicinais Tradicionais', value: registro(herb.usosMedicinaisTridicionais) },
          { label: 'Herança Indígena & Pajelança', value: registro(herb.usosIndigenas) },
          { label: 'Fundamento na Quimbanda Ypykuéra', value: registro(herb.usosAfroBrasileiros) },
          { label: 'Referências Históricas', value: registro(herb.simbolismo?.referenciasHistoricas) },
          { label: 'Magia Positiva · Abertura de Caminhos', value: registro(herb.magiaPositiva.aberturaCaminhos) },
          { label: 'Magia Positiva · Proteção', value: registro(herb.magiaPositiva.protecao) },
          { label: 'Magia Positiva · Prosperidade', value: registro(herb.magiaPositiva.prosperidade) },
          { label: 'Magia Positiva · Amor', value: registro(herb.magiaPositiva.amor) },
          { label: 'Magia Positiva · Justiça', value: registro(herb.magiaPositiva.justica) },
          { label: 'Magia Positiva · Cura', value: registro(herb.magiaPositiva.cura) },
          { label: 'Magia Positiva · Mediunidade', value: registro(herb.magiaPositiva.mediunidade) },
          { label: 'Magia Positiva · Ancestralidade', value: registro(herb.magiaPositiva.ancestralidade) },
          { label: 'Magia Positiva · Sonhos', value: registro(herb.magiaPositiva.sonhos) },
          { label: 'Magia Positiva · Transformação', value: registro(herb.magiaPositiva.transformacao) },
          { label: 'Magia Positiva · Purificação', value: registro(herb.magiaPositiva.purificacao) },
          { label: 'Magia Negativa · Banimento', value: registro(herb.magiaNegativa.banimento) },
          { label: 'Magia Negativa · Banhos', value: registro(herb.magiaNegativa.banhos) },
          { label: 'Magia Negativa · Defumações', value: registro(herb.magiaNegativa.defumacoes) },
          { label: 'Magia Negativa · Amuletos', value: registro(herb.magiaNegativa.amuletos) },
          { label: 'Magia Negativa · Pós', value: registro(herb.magiaNegativa.pos) },
          { label: 'Magia Negativa · Óleos', value: registro(herb.magiaNegativa.oleos) },
          { label: 'Magia Negativa · Incensos', value: registro(herb.magiaNegativa.incensos) },
          { label: 'Magia Negativa · Garrafadas', value: registro(herb.magiaNegativa.garrafadas) },
          { label: 'Magia Negativa · Chás', value: registro(herb.magiaNegativa.chas) },
          { label: 'Mitos', value: registro(herb.simbolismo?.mitos) },
          { label: 'Lendas', value: registro(herb.simbolismo?.lendas) },
          { label: 'Folclore', value: registro(herb.simbolismo?.folclore) },
          { label: 'Curiosidades', value: registro(herb.simbolismo?.curiosidades) },
        ]);

        const seguranca = [
          registro(herb.precaucoes.toxicidade),
          registro(herb.precaucoes.contraindicacoes)
            ? `Contraindicações: ${herb.precaucoes.contraindicacoes}`
            : '',
          registro(herb.precaucoes.riscoParaAnimais)
            ? `Animais: ${herb.precaucoes.riscoParaAnimais}`
            : '',
          registro(herb.precaucoes.riscoParaCriancas)
            ? `Crianças: ${herb.precaucoes.riscoParaCriancas}`
            : '',
          registro(herb.precaucoes.riscoParaGestantes)
            ? `Gestantes: ${herb.precaucoes.riscoParaGestantes}`
            : '',
        ]
          .filter(Boolean)
          .join(' | ');
        if (seguranca) {
          writeTaggedBlock(
            'Segurança Clínica, Toxicidade e Contraindicações',
            seguranca,
            palette.crimson
          );
        }
        curY += 2.5;
      });

      // =========================================================================
      // TOMO VII: SIMBOLOGIA SAGRADA, A ARTE DOS ANCESTRAIS E OS 22 SELOS YPYKUÉRA
      // =========================================================================
      setProgressPercent(91);
      setProgressText('Montando o Tomo VII: A Verdadeira Arte dos Ancestrais & Os 22 Selos de Energia...');
      await yieldToUi();

      drawTomoHeaderBanner(
        'TOMO VII',
        'A VERDADEIRA ARTE DOS ANCESTRAIS & SIMBOLOGIA SAGRADA',
        'Grafismo Indígena Originário, Pemba Bantu-Kongo, o Heptagrama de 7 Pontas e os 22 Selos de Energia',
        'Tratado sobre a escrita mágica dos povos originários de Pindorama (Jenipapo, Urucum e Tabatinga), o Ponto Riscado e os 22 Grafismos Autorais que condensam correntes de espíritos em comum energia.'
      );

      currentRunningHeader = 'TOMO VII • A VERDADEIRA ARTE DOS ANCESTRAIS E SIMBOLOGIA SAGRADA';
      registerToc(2, 'Tratado da Arte dos Ancestrais, Grafismo e Geometria Mágica');

      symbologyTreatiseSections.forEach((sec) => {
        writeHeading(
          `${sec.numeral}. ${sec.title}`,
          sec.subtitle,
          'Fundamento da Simbologia Ancestral',
          18
        );
        writeQuoteBox(`"${sec.epigraph}" — ${sec.epigraphAuthor}`);
        writeFlowParagraphs(sec.paragraphs, true);
        writeCompactPairs(
          sec.keyPrinciples.map((kp) => ({
            label: `${kp.term} (${kp.origin})`,
            value: kp.definition,
          }))
        );
        curY += 2;
      });

      writeHeading(
        'As 6 Matrizes Geométricas do Traço Mágico',
        'A anatomia das linhas no grafismo indígena e na pemba de Quimbanda',
        'Geometria Oculta',
        16
      );
      writeCompactPairs(
        geometricStrokePrinciples.map((st) => ({
          label: `${st.name} [${st.indigenousTerm}]`,
          value: `${st.description} Função Mágica: ${st.magicalFunction}`,
        }))
      );
      curY += 3;

      registerToc(2, 'As 7 Cores da Pemba e Alquimia dos Pigmentos Sagrados');
      writeHeading(
        'As 7 Cores da Pemba & Pigmentos Sagrados (Mineral, Vegetal e Ígneo)',
        'Substância física, essência espiritual, reinos regentes e tabus de cada cor de pemba',
        'Alquimia Material do Risco',
        18
      );
      writeCompactPairs(
        sacredPigments7.map((pig) => ({
          label: `${pig.name} [${pig.indigenousAndBantuName}]`,
          value: `Matéria-Prima: ${pig.materialOrigin} | Essência: ${pig.spiritualEssence} | Quando Riscar: ${pig.whenToUse} | Reinos Regentes: ${pig.rulingKingdoms} | Preceito & Tabu: ${pig.prohibitionOrTaboo}`,
        }))
      );
      curY += 3;

      registerToc(2, 'Tratado dos Tridentes e Simbologia dos Pontos Riscados (Ciência Ancestral — Sabedoria Herdada pelo Grande Marabô)');
      writeHeading(
        'Anatomia dos Tridentes: Quadrado, Redondo, em V, Duplo, Candelabro e Composto',
        'Chave mestra de identificação das polaridades e patentes na pemba de Quimbanda',
        'Ciência Ancestral — Sabedoria Herdada pelo Grande Marabô',
        18
      );
      writeCompactPairs(
        tridentTypologies.map((tr) => ({
          label: `${tr.name} — ${tr.polarity}`,
          value: `Geometria: ${tr.geometryDescription} | Significado: ${tr.esotericMeaning.replace(/\n/g, ' ')} | Identificação: ${tr.identificationKey} | Linhagens: ${tr.associatedLineages}`,
        }))
      );
      curY += 3;

      registerToc(2, 'As 7 Matrizes de Pontos Riscados dos 7 Reinos da Quimbanda');
      writeHeading(
        'As 7 Matrizes de Pontos Riscados dos 7 Reinos da Quimbanda',
        'Arquitetura gráfica territorial, leitura anatômica dos traços e protocolo de ativação litúrgica',
        'Firmas Matrizes dos 7 Reinos',
        18
      );
      kingdomSignatureArchetypes7.forEach((kArch) => {
        writeSubheading(`${kArch.kingdomName} — ${kArch.signatureTitle}`, 14);
        writeCompactPairs([
          {
            label: 'Coroa Regente & Linhagens',
            value: `${kArch.rulingPair} | ${kArch.subtitle}`,
          },
          {
            label: 'Leitura Anatômica dos Traços',
            value: kArch.geometryBreakdown.join(' • '),
          },
          {
            label: 'Protocolo de Ativação Litúrgica',
            value: kArch.activationProtocol,
          },
          {
            label: 'Finalidade & Comando Mágico',
            value: kArch.magicalPurpose,
          },
        ]);
        curY += 2;
      });
      curY += 2;

      writeHeading(
        'Gramática Completa dos Pontos Riscados (Formas, Cruzes, Armas e Astros)',
        'Significado e leitura de cada elemento desenhado nas firmas de Quimbanda',
        'Identificação de Pontos Riscados',
        18
      );
      writeCompactPairs(
        pontoRiscadoElements.map((el) => ({
          label: `${el.name} [${el.category}]`,
          value: `${el.meaning.replace(/\n/g, ' ')} | Como Identificar: ${el.howToIdentify} | Reinos e Entidades: ${el.kingdomsAndEntities}`,
        }))
      );
      curY += 3;

      writeHeading(
        'Método Prático de Leitura de Pontos Riscados em 5 Passos',
        'Protocolo tradicional de diagnóstico e leitura de firmas',
        'Ciência Ancestral — Sabedoria Herdada pelo Grande Marabô',
        16
      );
      writeCompactPairs(
        pontoReadingSteps.map((st) => ({
          label: `Passo ${st.stepNumber}: ${st.title}`,
          value: `${st.question} — ${st.instruction} Exemplo: ${st.example}`,
        }))
      );
      curY += 3;

      registerToc(2, 'Catálogo e Estudo dos 22 Selos de Correntes Energéticas Ypykuéra');
      writeHeading(
        'Os 22 Selos e Grafismos Autorais Ypykuéra',
        'Símbolos de forças primordiais e espíritos em comum energia na tradição',
        'Acervo Simbólico do Fundador',
        20
      );

      sacredSymbols22.forEach((sym) => {
        const boxH = 32;
        ensureSpace(boxH + 14);

        // Draw symbol header bar with high-contrast Gold/Jenipapo Emblem on the left
        const asset = imageCache[sym.file];
        const imgSize = 26;
        const textStartX = asset ? marginX + imgSize + 4.5 : marginX;
        const textAvailW = asset ? contentW - imgSize - 4.5 : contentW;

        if (asset && !usedImages.has(sym.file)) {
          usedImages.add(sym.file);
          doc.setFillColor(...palette.cardBg);
          doc.setDrawColor(...palette.borderOuter);
          doc.setLineWidth(0.35);
          doc.roundedRect(marginX, curY - 2, imgSize, imgSize, 1.5, 1.5, 'FD');
          doc.addImage(
            asset.dataUrl,
            'JPEG',
            marginX + 1.2,
            curY - 0.8,
            imgSize - 2.4,
            imgSize - 2.4
          );
        }

        doc.setFont(metaFont, 'bold');
        doc.setFontSize(7.5 * scale);
        doc.setTextColor(...palette.crimson);
        doc.text(
          txt(`SELO AUTORAL #${String(sym.number).padStart(2, '0')} • ${sym.category.toUpperCase()} • ${sym.element.toUpperCase()}`),
          textStartX,
          curY + 1.5
        );

        doc.setFont(titleFont, 'bold');
        doc.setFontSize(12.2 * scale);
        doc.setTextColor(...palette.gold);
        doc.text(txt(`${sym.name} — ${sym.subtitle}`), textStartX, curY + 6.5);

        doc.setFont(mainFont, 'italic');
        doc.setFontSize(8.5 * scale);
        doc.setTextColor(...palette.textSecondary);
        doc.text(txt(`Etimologia: ${sym.tupiEtymology}`), textStartX, curY + 11.0);

        doc.setFont(mainFont, 'normal');
        doc.setFontSize(8.8 * scale);
        doc.setTextColor(...palette.textMain);
        const ceLines = doc.splitTextToSize(txt(sym.commonEnergy), textAvailW);
        ceLines.slice(0, 3).forEach((cl: string, cIdx: number) => {
          doc.text(cl, textStartX, curY + 15.5 + cIdx * 3.8);
        });

        curY += imgSize + 2.5;

        writeCompactPairs([
          { label: 'Anatomia Gráfica & Traçado', value: sym.graphicAnatomy },
          { label: 'Raiz na Arte dos Ancestrais', value: sym.ancestralArtRoot },
          { label: 'Aplicação como Selo Mágico', value: sym.ritualApplication },
          {
            label: 'Ressonância nos 7 Reinos & Chamada',
            value: `Reinos: ${sym.kingdomResonance.join(', ').toUpperCase()} | "${sym.invocationMantra}"`,
          },
        ]);
        curY += 2;
      });

      registerToc(2, 'As 11 Alquimias Compostas e Cruzamentos dos 22 Selos Ypykuéra');
      writeHeading(
        'Alquimia Composta: Os 11 Cruzamentos Operativos dos 22 Selos',
        'Combinações de selos no alguidar, na tábua e no patuá para operações específicas de poder',
        'Chaves de Cruzamento Simbólico',
        18
      );
      writeCompactPairs(
        sealSynergyCombos.map((combo) => ({
          label: `${combo.formula} — ${combo.title}`,
          value: `Finalidade: ${combo.purpose} | Execução no Chão/Alguidar: ${combo.ritualExecution} | Reza de Ignição: "${combo.invocation}"`,
        }))
      );
      curY += 3;

      registerToc(2, 'Magia Lunar (Îasy), Horas Planetárias, Numerologia e O Sagrado Matriarcado');
      writeHeading(
        'As 4 Fases da Lua (Îasy) na Feitiçaria e no Bate-Folha',
        'A regência lunar sobre os rituais, colheita de ervas, Exus e Pombagiras',
        'Astronomia Sagrada Ancestral',
        18
      );
      writeCompactPairs(
        lunarPhasesCatalog.map((lp) => ({
          label: `${lp.name} [${lp.tupiName}]`,
          value: `Maré da Lua: ${lp.elementalTide} | Pombagiras: ${lp.pombagiraRegency.join(', ')} | Exus: ${lp.exuRegency.join(', ')} | Trabalhos Favoráveis: ${lp.favorableMagic.join('; ')} | Regra de Colheita: ${lp.herbHarvestRule}`,
        }))
      );
      curY += 3;

      writeHeading(
        'Os 7 Dias da Semana, Astros Regentes e Horas Planetárias',
        'Correspondências astrológicas, metais, velas, ervas e entidades de cada dia',
        'Sabedoria dos Astros',
        18
      );
      writeCompactPairs(
        sevenPlanetaryDays.map((pd) => ({
          label: `${pd.dayName} — Astro: ${pd.planet} (${pd.tupiStarName})`,
          value: `${pd.energeticEssence} | Metal/Elemento: ${pd.metal} / ${pd.element} | Pedras: ${pd.stoneMineral} | Incensos: ${pd.incenseAndResins} | Velas: ${pd.candleColors} | Entidades: ${pd.rulingEntities} | Ervas: ${pd.herbsOfTheAstro.join(', ')}`,
        }))
      );
      curY += 3;

      writeHeading(
        'As 7 Horas Planetárias Caldeias na Prática Ritual',
        'O que operar e o que evitar na hora de cada astro durante o dia e a noite',
        'Relógio Planetário Caldeu',
        16
      );
      writeCompactPairs(
        Object.values(PLANET_HOUR_MEANINGS).map((pm) => ({
          label: pm.title,
          value: `Vibração: ${pm.vibration} | Favorável: ${pm.bestFor} | Elementos: ${pm.ritualElements} | Cautela: ${pm.caution}`,
        }))
      );
      curY += 3;

      writeHeading(
        'Numerologia Sagrada da Quimbanda (1 a 9 e Números Mestres)',
        'A contagem dos números, da geometria e da força nos rituais e pontos riscados',
        'Matemática Oculta Ancestral',
        16
      );
      writeCompactPairs(
        ancestralNumerology.map((num) => ({
          label: `Número ${num.number}: ${num.name} (${num.astrologicalLink})`,
          value: `Geometria: ${num.sacredGeometry} | Fundamento: ${num.quimbandaFoundation} | Contagem Ritual: ${num.ritualCountGuide} | Aplicação: ${num.ritualApplication}`,
        }))
      );
      writeCompactPairs(
        quimbandaMasterNumbers.map((mn) => ({
          label: `Número Mestre ${mn.number} [${mn.formula}] — ${mn.title}`,
          value: `${mn.meaning} | Uso Prático: ${mn.practicalUse}`,
        }))
      );
      curY += 3;

      matriarchyTreatise.forEach((msec) => {
        writeHeading(
          `Matriarcado ${msec.numeral}. ${msec.title}`,
          msec.subtitle,
          'A Tríade Lua, Terra e Mulher & O Poder de Pombagira',
          18
        );
        writeQuoteBox(`"${msec.epigraph}" — ${msec.epigraphAuthor}`);
        writeFlowParagraphs(msec.paragraphs, true);
        writeCompactPairs(
          msec.pillars.map((pil) => ({
            label: `${pil.title} (${pil.subtitle})`,
            value: pil.description,
          }))
        );
        curY += 2;
      });

      // =========================================================================
      // TOMO VIII: DICIONÁRIO ETIMOLÓGICO E FONÉTICO COMPLETO DA MACUMBA
      // =========================================================================
      setProgressPercent(95);
      setProgressText(`Montando o Tomo VIII: Dicionário Etimológico (${dictionaryData.length} Vocábulos)...`);
      await yieldToUi();

      drawTomoHeaderBanner(
        'TOMO VIII',
        'DICIONÁRIO ETIMOLÓGICO E FONÉTICO DA QUIMBANDA YPYKUÉRA',
        `Os ${dictionaryData.length} Vocábulos Etimológicos (Tupi Antigo, Bantu Congo-Angola e Terreiro)`,
        'Preservação filológica e fonética das línguas sagradas que formam o chão da Quimbanda Ypykuéra: Tupi Antigo, Nheengatu, Kimbundu, Kikongo, Umbundu e Vocabulário Ritual.'
      );

      currentRunningHeader = 'TOMO VIII • DICIONARIO ETIMOLOGICO COMPLETO DA MACUMBA';
      registerToc(2, `Dicionário Etimológico e Fonético Completo (${dictionaryData.length} Vocábulos)`);
      writeHeading(
        `Dicionário Etimológico Completo (${dictionaryData.length} Vocábulos)`,
        'Tupi Antigo, Tupi-Guarani, Kimbundu, Kikongo, Umbundu, Magrebe-Mandinka e Vocabulário de Terreiro',
        'Filologia & Pronúncia Litúrgica',
        20
      );

      dictionaryData.forEach((entry, wIdx) => {
        writeHeading(
          `${wIdx + 1}. ${entry.word} (${entry.originalWriting})`,
          `Pronúncia: ${entry.pronunciation} | Separação: ${entry.phoneticGuide?.syllabicSeparation || entry.word} | Áudio: ${entry.phoneticGuide?.audioSimulatedText || entry.pronunciation}`,
          `Origem: ${entry.originLanguage}`,
          14
        );

        writeCompactPairs([
          { label: 'Significado Literal (Etimologia)', value: entry.literalMeaning },
          { label: 'Significado Cultural & Histórico', value: entry.culturalMeaning },
          { label: 'Significado Espiritual & Quimbanda', value: entry.spiritualMeaning },
          { label: "Relevância na Tradição Ka'auna", value: entry.relevanceToTradition },
        ]);

        if (entry.examplesOfUse?.length) {
          writeTaggedBlock(
            `Exemplos de Invocação • Fonte: ${entry.historicalSource}`,
            entry.examplesOfUse.join(' / '),
            palette.gold
          );
        }
        curY += 1.8;
      });

      // =========================================================================
      // POPULATE PAGE 2: SINGLE-PAGE FULL-HEIGHT CLICKABLE TABLE OF CONTENTS
      // =========================================================================
      setProgressPercent(97);
      setProgressText('Montando o sumário na página 2...');

      doc.setPage(TOC_PAGE);
      let tocY = 23.5;

      doc.setFont(titleFont, 'bold');
      doc.setFontSize(15.5);
      doc.setTextColor(...palette.gold);
      doc.text(txt('SUMÁRIO GERAL INTERATIVO DA OBRA'), pageW / 2, tocY, { align: 'center' });
      tocY += 4.8;

      doc.setFont(mainFont, 'italic');
      doc.setFontSize(8.8);
      doc.setTextColor(...palette.textSecondary);
      doc.text(
        txt('Toque ou clique sobre qualquer Tomo, Capítulo ou Reino abaixo para abrir diretamente a página'),
        pageW / 2,
        tocY,
        { align: 'center' }
      );
      tocY += 5.5;

      // Dynamically calculate row heights so all ~30 TOC items fit on Page 2 with zero overflow and zero blank gap
      const availTocH = 274 - tocY;
      const numLevel1 = tocEntries.filter((e) => e.level === 1).length;
      const numLevel2 = tocEntries.filter((e) => e.level === 2).length;
      const unitH = Math.min(7.2, availTocH / Math.max(1, numLevel1 * 1.25 + numLevel2));
      const l1H = unitH * 1.22;
      const l2H = unitH * 0.96;

      tocEntries.forEach((entry) => {
        if (entry.level === 1) {
          tocY += 0.6;
          doc.setFillColor(...palette.bannerBg);
          doc.setDrawColor(...palette.borderOuter);
          doc.setLineWidth(0.28);
          doc.roundedRect(marginX, tocY - l1H * 0.68, contentW, l1H, 1.0, 1.0, 'FD');

          doc.setFont(titleFont, 'bold');
          doc.setFontSize(8.8);
          doc.setTextColor(...palette.gold);
          const label = txt(`${entry.badge ? `${entry.badge} — ` : ''}${entry.title}`);
          doc.text(label.slice(0, 78), marginX + 3, tocY);

          doc.setFont(metaFont, 'bold');
          doc.setFontSize(8.2);
          doc.setTextColor(...palette.crimson);
          doc.text(`Pág. ${entry.page}`, pageW - marginX - 3, tocY, { align: 'right' });

          doc.link(marginX, tocY - l1H * 0.68, contentW, l1H, { pageNumber: entry.page });
          tocY += l1H * 0.95;
        } else {
          const xIndent = marginX + 4;
          doc.setFont(mainFont, 'normal');
          doc.setFontSize(8.5);
          doc.setTextColor(...palette.textMain);

          const cleanTitle = txt(entry.title).slice(0, 82);
          doc.text(`- ${cleanTitle}`, xIndent, tocY);

          const textW = doc.getTextWidth(`- ${cleanTitle}`);
          const pageStr = `Pág. ${entry.page}`;
          doc.setFont(metaFont, 'bold');
          doc.setFontSize(7.8);
          const pageWText = doc.getTextWidth(pageStr);

          const dotsStartX = xIndent + textW + 2.5;
          const dotsEndX = pageW - marginX - pageWText - 2.5;
          if (dotsEndX > dotsStartX + 4) {
            doc.setDrawColor(...palette.borderSubtle);
            doc.setLineWidth(0.18);
            doc.setLineDashPattern([0.5, 1.1], 0);
            doc.line(dotsStartX, tocY - 0.8, dotsEndX, tocY - 0.8);
            doc.setLineDashPattern([], 0);
          }

          doc.setTextColor(...palette.gold);
          doc.text(pageStr, pageW - marginX - 1, tocY, { align: 'right' });

          doc.link(marginX, tocY - l2H * 0.7, contentW, l2H, { pageNumber: entry.page });
          tocY += l2H;
        }
      });

      // =========================================================================
      // FINAL STEP: STAMP PAGE NUMBERS ON ALL PAGES
      // =========================================================================
      setProgressPercent(99);
      setProgressText('Numerando páginas e finalizando o Grimório...');

      const totalPages = doc.getNumberOfPages();
      for (let p = 2; p <= totalPages; p++) {
        doc.setPage(p);
        doc.setFont(metaFont, 'bold');
        doc.setFontSize(7.8);
        doc.setTextColor(...palette.gold);
        doc.text(txt(`Página ${p} de ${totalPages}`), pageW - marginX, 284.2, { align: 'right' });
      }

      const fileName =
        theme === 'obsidian'
          ? 'Grimorio_Quimbanda_Ypykuera_Tata_Andyra_Obsidiana.pdf'
          : theme === 'parchment'
          ? 'Grimorio_Quimbanda_Ypykuera_Tata_Andyra_Pergaminho.pdf'
          : 'Grimorio_Quimbanda_Ypykuera_Tata_Andyra_Editorial.pdf';

      const blob = doc.output('blob');
      const blobUrl = URL.createObjectURL(blob);
      setPdfBlobUrl(blobUrl);

      try {
        doc.save(fileName);
      } catch {
        // Fallback link will still be available in the UI
      }

      setProgressPercent(100);
      setProgressText(
        `Livro pronto: ${totalPages} páginas, sumário clicável.`
      );
      setCompletedFileName(fileName);
    } catch (err: any) {
      console.error('Erro ao fabricar o PDF completo:', err);
      setProgressText(`Não deu para gerar o PDF: ${err?.message || 'Tente novamente.'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/92 backdrop-blur-md"
            onClick={() => !isGenerating && onClose()}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            className="relative w-full max-w-4xl bg-zinc-950 border-2 border-amber-500/50 rounded-3xl shadow-[0_0_60px_rgba(245,158,11,0.2)] overflow-hidden p-6 md:p-8 text-left max-h-[92vh] overflow-y-auto space-y-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/25 to-red-900/40 border border-amber-500/50 flex items-center justify-center shrink-0 shadow-lg">
                  <BookOpen className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                    Só para Tata Quimbanda Andyrá • Família Ka&apos;auna
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif font-bold text-stone-100">
                    Gerar o livro em PDF
                  </h3>
                </div>
              </div>
              <button
                onClick={() => !isGenerating && onClose()}
                className="p-2 text-stone-400 hover:text-stone-100 rounded-full hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-black/80 border border-amber-500/30 rounded-2xl p-3 flex items-start gap-2.5">
                <LayoutGrid className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-300 font-mono uppercase text-[10px] block">
                    Texto corrido, sem página em branco
                  </strong>
                  <p className="text-stone-300 text-[11px] leading-relaxed mt-0.5">
                    Texto em 2 colunas ao redor das imagens, correndo até o fim da página.
                  </p>
                </div>
              </div>

              <div className="bg-black/80 border border-amber-500/30 rounded-2xl p-3 flex items-start gap-2.5">
                <ImageIcon className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-300 font-mono uppercase text-[10px] block">
                    Nenhuma imagem repetida
                  </strong>
                  <p className="text-stone-300 text-[11px] leading-relaxed mt-0.5">
                    Cada imagem entra uma vez só, no lugar dela.
                  </p>
                </div>
              </div>

              <div className="bg-black/80 border border-amber-500/30 rounded-2xl p-3 flex items-start gap-2.5">
                <ListTree className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-300 font-mono uppercase text-[10px] block">
                    Sumário clicável na página 2
                  </strong>
                  <p className="text-stone-300 text-[11px] leading-relaxed mt-0.5">
                    Índice numa página só, com link direto para cada parte e botão <em>[Ir ao Sumário]</em> no topo das páginas.
                  </p>
                </div>
              </div>
            </div>

            {/* Theme Selection */}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-stone-300 font-bold block">
                1. Escolha o visual do livro:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setTheme('obsidian')}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                    theme === 'obsidian'
                      ? 'bg-gradient-to-br from-amber-950/60 via-zinc-900 to-black border-amber-400 ring-2 ring-amber-500/30 shadow-xl'
                      : 'bg-zinc-900/60 border-zinc-800 text-stone-400 hover:border-zinc-700'
                  }`}
                >
                  <div className="w-8 h-8 rounded-xl bg-black border-2 border-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                    <FlamingSevenStar size={16} showBorder={false} />
                  </div>
                  <div>
                    <span className="text-xs font-serif font-bold text-amber-300 block">
                      Preto e ouro
                    </span>
                    <span className="text-[10.5px] text-stone-300 leading-snug block mt-0.5">
                      Fundo preto, moldura em ouro e vermelho, letra marfim.
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setTheme('parchment')}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                    theme === 'parchment'
                      ? 'bg-gradient-to-br from-amber-950/60 via-zinc-900 to-black border-amber-400 ring-2 ring-amber-500/30 shadow-xl'
                      : 'bg-zinc-900/60 border-zinc-800 text-stone-400 hover:border-zinc-700'
                  }`}
                >
                  <div className="w-8 h-8 rounded-xl bg-[#fbf7ee] border-2 border-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-4 h-4 text-amber-900" />
                  </div>
                  <div>
                    <span className="text-xs font-serif font-bold text-amber-200 block">
                      Pergaminho
                    </span>
                    <span className="text-[10.5px] text-stone-300 leading-snug block mt-0.5">
                      Fundo marfim, moldura em ouro velho, tinta escura.
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setTheme('editorial')}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                    theme === 'editorial'
                      ? 'bg-gradient-to-br from-amber-950/60 via-zinc-900 to-black border-amber-400 ring-2 ring-amber-500/30 shadow-xl'
                      : 'bg-zinc-900/60 border-zinc-800 text-stone-400 hover:border-zinc-700'
                  }`}
                >
                  <div className="w-8 h-8 rounded-xl bg-white border-2 border-stone-500 flex items-center justify-center shrink-0 mt-0.5">
                    <BookOpen className="w-4 h-4 text-stone-900" />
                  </div>
                  <div>
                    <span className="text-xs font-serif font-bold text-stone-100 block">
                      Branco para imprimir
                    </span>
                    <span className="text-[10.5px] text-stone-300 leading-snug block mt-0.5">
                      Fundo branco, contraste alto, pronto para imprimir e encadernar.
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Font Family & Font Scale Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-stone-300 font-bold flex items-center gap-1.5">
                  <Type className="w-3.5 h-3.5 text-amber-400" />
                  <span>2. Fonte do texto:</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFontStyleChoice('clean-sans')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium text-left cursor-pointer transition-all ${
                      fontStyleChoice === 'clean-sans'
                        ? 'bg-amber-950/60 border-amber-500 text-amber-200 font-bold'
                        : 'bg-zinc-900/60 border-zinc-800 text-stone-400'
                    }`}
                  >
                    <span className="block font-sans">Moderna</span>
                    <span className="text-[10px] text-stone-400 block font-normal">
                      Sem serifa
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontStyleChoice('classic-serif')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium text-left cursor-pointer transition-all ${
                      fontStyleChoice === 'classic-serif'
                        ? 'bg-amber-950/60 border-amber-500 text-amber-200 font-bold'
                        : 'bg-zinc-900/60 border-zinc-800 text-stone-400'
                    }`}
                  >
                    <span className="block font-serif">De livro</span>
                    <span className="text-[10px] text-stone-400 block font-normal">
                      Com serifa
                    </span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-stone-300 font-bold block">
                  3. Tamanho da letra:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFontScale('comfortable')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium text-left cursor-pointer transition-all ${
                      fontScale === 'comfortable'
                        ? 'bg-amber-950/60 border-amber-500 text-amber-200 font-bold'
                        : 'bg-zinc-900/60 border-zinc-800 text-stone-400'
                    }`}
                  >
                    <span className="block">Normal</span>
                    <span className="text-[10px] text-stone-400 block font-normal">
                      10.2pt
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontScale('large')}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium text-left cursor-pointer transition-all ${
                      fontScale === 'large'
                        ? 'bg-amber-950/60 border-amber-500 text-amber-200 font-bold'
                        : 'bg-zinc-900/60 border-zinc-800 text-stone-400'
                    }`}
                  >
                    <span className="block">Maior</span>
                    <span className="text-[10px] text-stone-400 block font-normal">
                      11.5pt
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Progress Bar during generation */}
            {(isGenerating || completedFileName) && (
              <div className="bg-black border border-amber-500/40 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-amber-300 font-mono font-bold flex items-center gap-2">
                    {isGenerating ? (
                      <Loader2 className="w-4 h-4 text-amber-400 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    )}
                    {progressText}
                  </span>
                  <span className="text-amber-400 font-mono font-bold">{progressPercent}%</span>
                </div>
                <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                  <div
                    className="h-full bg-gradient-to-r from-red-600 via-amber-500 to-yellow-400 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                {completedFileName && (
                  <div className="space-y-2.5 pt-1">
                    <p className="text-[11px] text-emerald-300 font-mono">
                      ✓ Livro pronto: <strong>{completedFileName}</strong>
                    </p>
                    {pdfBlobUrl && (
                      <div className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={pdfBlobUrl}
                          download={completedFileName}
                          className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center gap-2 cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          <span>Baixar o PDF ({completedFileName})</span>
                        </a>
                        <a
                          href={pdfBlobUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-amber-500/50 text-amber-300 font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                          <span>Abrir o PDF em outra aba</span>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <button
                type="button"
                disabled={isGenerating}
                onClick={generateCompleteGrimoirePdf}
                className="w-full sm:flex-1 py-4 px-6 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:brightness-110 disabled:opacity-60 text-black font-serif font-bold text-base rounded-2xl shadow-[0_0_30px_rgba(245,158,11,0.35)] flex items-center justify-center gap-2.5 transition-all cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-black" />
                    <span>Gerando o livro...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 text-black" />
                    <span>
                      Gerar o livro em PDF
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowPreviewReader(!showPreviewReader)}
                className="w-full sm:w-auto py-4 px-5 bg-zinc-900 hover:bg-zinc-800 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold rounded-2xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4 text-amber-400" />
                <span>{showPreviewReader ? 'Ocultar imagens' : 'Ver imagens'}</span>
              </button>
            </div>

            {/* Optional Illustrated Gallery Preview */}
            {showPreviewReader && (
              <div className="bg-black/90 border border-zinc-800 rounded-2xl p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase text-amber-400 font-bold flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    Imagens do livro (cada uma entra uma vez só):
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                  {[
                    { src: '/flaming_seven_star.jpg', label: 'Capa: Estrela Flamejante' },
                    { src: '/maioral_v8.jpg', label: 'Visão: O Maioral' },
                    { src: '/ancestry_bantu_indigenous_v2.jpg', label: 'Cap. 1: Raízes' },
                    { src: '/caravelas_genocidio_v1.jpg', label: 'Cap. 2: Travessia' },
                    { src: '/balanca_justica_cap3.jpg', label: 'Cap. 3: Justiça' },
                    { src: '/jesus_diabo_cap4.jpg', label: 'Cap. 4: Recusa Radical' },
                    { src: '/quimbanda_buzios_trident.jpg', label: 'Cap. 5: Ferro & Búzios' },
                    { src: '/quimbanda_oracle_altar.jpg', label: 'Tomo II: Altar Oracular' },
                    { src: '/reino_encruzilhada.jpg', label: '1. Encruzilhadas' },
                    { src: '/reino_cruzeiro.jpg', label: '2. Cruzeiros' },
                    { src: '/reino_matas.jpg', label: '3. Matas' },
                    { src: '/reino_cemiterio.jpg', label: '4. Kalunga Pequena' },
                    { src: '/reino_almas.jpg', label: '5. Almas' },
                    { src: '/reino_lira.jpg', label: '6. Lira' },
                    { src: '/reino_aguas.jpg', label: '7. Praia' },
                    { src: '/quimbanda_altar_nobuzios.jpg', label: 'Tomo IV: Firmeza' },
                    { src: '/reino_trevas.jpg', label: 'Tomo V: Entidades' },
                    { src: '/reino_terra.jpg', label: 'Tomo VI: Bate-Folha' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-zinc-950 border border-amber-500/30 rounded-xl p-1.5 flex flex-col items-center text-center"
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        className="w-full h-20 object-cover rounded-lg border border-zinc-800"
                      />
                      <span className="text-[10px] font-mono text-amber-200 mt-1 truncate w-full">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
