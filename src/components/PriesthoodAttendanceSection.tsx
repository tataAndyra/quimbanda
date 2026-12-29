import React, { useState, useEffect } from "react";
import tataAndyraBundled from "../assets/tata.jpeg";
import rosaKibolongonyoBundled from "../assets/rosa_kibolongonyo.jpeg";
import {
  ShieldCheck,
  MessageCircle,
  Award,
  CheckCircle2,
  Edit3,
  Save,
  RotateCcw,
  Upload,
  ScrollText,
  Crown,
} from "lucide-react";
import { FlamingSevenStar } from './FlamingSevenStar';
import { tokenSessaoAtual } from "../utils/licenseManager";

interface PriesthoodAttendanceSectionProps {
  isAdmin?: boolean;
  onOpenTataStudio?: () => void;
}

interface PriesthoodCustomContent {
  headerBadge: string;
  headerTitle: string;
  headerSubtitle: string;
  manifestoQuote: string;
  manifestoBody: string;
  tataName: string;
  tataRole: string;
  tataLineage: string;
  tataBio: string;
  tataSpecialties: string[];
  tataCustomPhotoUrl: string;
  tataWhatsappNumber: string;
  rosaName: string;
  rosaRole: string;
  rosaLineage: string;
  rosaBio: string;
  rosaSpecialties: string[];
  rosaCustomPhotoUrl: string;
  rosaWhatsappNumber: string;
}

const STORAGE_KEY = "qmb_priesthood_attendance_v3";

/**
 * Redimensiona e comprime uma imagem no navegador antes do upload,
 * evitando erro de "limite de tamanho excedido" no servidor/Nuvem.
 * Retorna um data URL JPEG otimizado (no máximo maxSize px no maior lado).
 */
function resizeImageToDataUrl(
  file: File,
  maxSize = 1200,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Falha ao ler o arquivo de imagem."));
    reader.onload = () => {
      const src = typeof reader.result === "string" ? reader.result : "";
      if (!src) {
        reject(new Error("Arquivo de imagem vazio ou inválido."));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error("Não foi possível carregar a imagem."));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width >= height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL("image/jpeg", quality));
        } catch {
          resolve(src);
        }
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

const DEFAULT_CONTENT: PriesthoodCustomContent = {
  headerBadge: "FAMÍLIA KA'AUNA • QUIMBANDA YPYKUÉRA",
  headerTitle: "Tata Quimbanda Andyrá & Rosa Kibolongonyo",
  headerSubtitle:
    "Oráculo das 7 Caídas, leitura espiritual e trabalhos nos 7 Reinos",
  manifestoQuote:
    "“Na Quimbanda Ypykuéra da Família Ka'auna, nenhum passo é dado no escuro: antes de qualquer ritual, o Oráculo fala, a Raiz Ancestral revela a verdade e os Soberanos dos 7 Reinos determinam o caminho.”",
  manifestoBody:
    "Nosso atendimento une a sabedoria herdada das raízes originárias da terra (Pajelança e Tronco Tupi), a força ancestral do tronco Kongo/Bantu e Kimbundu, e o fundamento tradicional dos 7 Reinos da Quimbanda brasileira. Quem consulta é atendido com seriedade e sigilo, com leitura direta na Mesa do Oráculo das 7 Caídas. A consulta chega em áudio e escrita pelo WhatsApp.",
  tataName: "Tata Quimbanda Andyrá",
  tataRole: "Sacerdote Mestre • Dirigente da Família Ka'auna & Guardião do Tratado Ypykuéra",
  tataLineage: "Raiz Originária Ka'auna • Tradição Afro-Indígena, Bantu/Kikongo & Quimbanda Tradicional",
  tataBio:
    "Sacerdote dirigente, oraculista e sistematizador do Tratado e Grimório Sagrado Quimbanda Ypykuéra da Família Ka'auna. Com herança ancestral profunda e pesquisa rigorosa nas tradições de terra, fogo e sangue do Brasil, conduz pessoalmente o Oráculo Sagrado das 7 Caídas, a revelação de Exus e Pombagiras de Coroa (7ª Caída de Raiz Ancestral), e a execução de firmezas, cortes de demanda, pactos de prosperidade e trabalhos nos 7 Reinos do Maioral.",
  tataSpecialties: [
    "Jogo completo no Oráculo das 7 Caídas (moeda, tridente e 7 búzios)",
    "Revelação da 7ª caída: raiz ancestral e guardiões de coroa (Exu e Pombagira)",
    "Leitura e quebra de demanda, feitiço, trancamento e perseguição",
    "Trabalhos de abertura de caminhos, prosperidade, proteção e domínio nos 7 Reinos",
    "Direcionamento de quem entra na tradição, assentamentos, firmezas e acompanhamento na tradição Ypykuéra",
  ],
  tataCustomPhotoUrl: "",
  tataWhatsappNumber: "5551995749630",
  rosaName: "Rosa Kibolongonyo",
  rosaRole: "Sacerdotisa & Oraculista Oficial • Atendimento Oracular & Aconselhamento Litúrgico",
  rosaLineage: "Sacerdócio da Família Ka'auna • Mesa Oracular, Força Matriarcal & Ervas Sagradas",
  rosaBio:
    "Sacerdotisa consagrada na tradição da Família Ka'auna, Rosa Kibolongonyo atua diretamente no atendimento com o Oráculo Sagrado de Quimbanda, com leitura direta no ponto e acolhimento firme para quem busca resposta de verdade. Especialista na leitura das caídas para decisões de vida, caminhos amorosos e afetivos, destrancamento financeiro, proteção familiar e prescrição de banhos de folhas sagradas (Ka'ayîera), defumações (Îenitinga) e firmezas.",
  rosaSpecialties: [
    "Consultas individuais no Oráculo, com leitura completa de caminhos e alertas",
    "Orientação para amor, relacionamento, magnetismo e força da mulher",
    "Leitura de bloqueio emocional, inveja, olho grande e dinheiro travado",
    "Prescrição de banhos de ervas (Ka'ayîera), defumações e limpezas",
    "Acompanhamento de quem consulta, antes, durante e depois do jogo",
  ],
  rosaCustomPhotoUrl: "",
  rosaWhatsappNumber: "5551996836128",
};

function sanitizePriesthoodContent(parsed: any): Partial<PriesthoodCustomContent> {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
  const out: Record<string, any> = { ...parsed };
  for (const k of ["tataSpecialties", "rosaSpecialties"]) {
    if (!Array.isArray(out[k]) || !out[k].every((v: any) => typeof v === "string")) delete out[k];
  }
  for (const k of Object.keys(DEFAULT_CONTENT) as Array<keyof PriesthoodCustomContent>) {
    if (k === "tataSpecialties" || k === "rosaSpecialties") continue;
    if (out[k] !== undefined && typeof out[k] !== "string") delete out[k];
  }
  // Texto antigo salvo não ressuscita frase já corrigida no padrão.
  const trocar = (valor: unknown, pares: Array<[string, string]>) =>
    typeof valor === "string" ? pares.reduce((txt, [a, b]) => txt.split(a).join(b), valor) : valor;
  out.headerBadge = trocar(out.headerBadge, [["CÚPULA SACERDOTAL • ", ""]]);
  out.manifestoBody = trocar(out.manifestoBody, [
    ["ciência litúrgica tradicional", "fundamento tradicional"],
    ["seriedade absoluta, sigilo sacerdotal e diagnóstico cirúrgico através da Mesa", "seriedade e sigilo, com leitura direta na Mesa"],
  ]);
  out.rosaBio = trocar(out.rosaBio, [
    ["olhar cirúrgico", "leitura direta no ponto"],
    ["firmezas de equilíbrio espiritual", "firmezas"],
  ]);
  const especialidadeCorrigida: Record<string, string> = {
    "Jogo Completo no Oráculo Sagrado das 7 Caídas (Moeda, Tridente & 7 Búzios)": DEFAULT_CONTENT.tataSpecialties[0],
    "Revelação da 7ª Caída: Raiz Ancestral, Herança de Sangue e Guardiões de Coroa (Exu & Pombagira)": DEFAULT_CONTENT.tataSpecialties[1],
    "Diagnóstico e Quebra de Demandas, Feitiçarias, Trancamentos e Perseguições Espirituais": DEFAULT_CONTENT.tataSpecialties[2],
    "Trabalhos de Abertura de Caminhos, Prosperidade Material, Proteção e Domínio nos 7 Reinos": DEFAULT_CONTENT.tataSpecialties[3],
    "Direcionamento Iniciático, Assentamentos, Firmezas e Mentoria na Tradição Ypykuéra": DEFAULT_CONTENT.tataSpecialties[4],
    "Consultas Individuais com o Oráculo Sagrado (Leitura Completa de Caminhos e Alertas)": DEFAULT_CONTENT.rosaSpecialties[0],
    "Orientação Espiritual para Amor, Relacionamentos, Magnetismo Pessoal e Força Feminina": DEFAULT_CONTENT.rosaSpecialties[1],
    "Diagnóstico de Bloqueios Emocionais, Inveja, Olho Grande e Estagnação Financeira": DEFAULT_CONTENT.rosaSpecialties[2],
    "Prescrição Litúrgica de Banhos de Ervas (Ka'ayîera), Defumações e Rituais de Limpeza": DEFAULT_CONTENT.rosaSpecialties[3],
    "Acompanhamento Próximo do Consulente Antes, Durante e Após o Jogo Oracular": DEFAULT_CONTENT.rosaSpecialties[4],
  };
  for (const k of ["tataSpecialties", "rosaSpecialties"] as const) {
    if (Array.isArray(out[k])) out[k] = out[k].map((v: string) => especialidadeCorrigida[v] || v);
  }
  return out as Partial<PriesthoodCustomContent>;
}

export const PriesthoodAttendanceSection: React.FC<PriesthoodAttendanceSectionProps> = ({
  isAdmin = false,
  onOpenTataStudio,
}) => {
  const [content, setContent] = useState<PriesthoodCustomContent>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.tataCustomPhotoUrl === "string" && !(parsed.tataCustomPhotoUrl.startsWith("https://") && parsed.tataCustomPhotoUrl.includes(".public.blob.vercel-storage.com/perfil/"))) parsed.tataCustomPhotoUrl = "";
        if (typeof parsed.rosaCustomPhotoUrl === "string" && !(parsed.rosaCustomPhotoUrl.startsWith("https://") && parsed.rosaCustomPhotoUrl.includes(".public.blob.vercel-storage.com/perfil/"))) parsed.rosaCustomPhotoUrl = "";
        return { ...DEFAULT_CONTENT, ...sanitizePriesthoodContent(parsed) };
      }
    } catch (e) {}
    return DEFAULT_CONTENT;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<PriesthoodCustomContent>(content);
  const [saveToast, setSaveToast] = useState<string | null>(null);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  useEffect(() => {
    const handleSyncComplete = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (typeof parsed.tataCustomPhotoUrl === "string" && !(parsed.tataCustomPhotoUrl.startsWith("https://") && parsed.tataCustomPhotoUrl.includes(".public.blob.vercel-storage.com/perfil/"))) parsed.tataCustomPhotoUrl = "";
          if (typeof parsed.rosaCustomPhotoUrl === "string" && !(parsed.rosaCustomPhotoUrl.startsWith("https://") && parsed.rosaCustomPhotoUrl.includes(".public.blob.vercel-storage.com/perfil/"))) parsed.rosaCustomPhotoUrl = "";
          setContent((prev) => ({ ...DEFAULT_CONTENT, ...prev, ...sanitizePriesthoodContent(parsed) }));
        }
      } catch (e) {}
    };
    window.addEventListener("ka-auna-sync-complete", handleSyncComplete);
    return () => window.removeEventListener("ka-auna-sync-complete", handleSyncComplete);
  }, []);

  const baseUrl = ((import.meta as any).env?.BASE_URL || "/").replace(/\/+$/, "/");
  const resolveAsset = (path: string) => {
    if (!path) return "";
    if (path.startsWith("data:") || path.startsWith("http")) return path;
    const clean = path.replace(/^\/+/, "");
    return `${baseUrl}${clean}`;
  };

  // Foto de perfil: URL online (Blob) salva vale pra todo mundo; sem ela, a oficial do projeto
  const rosaImageSrc = content.rosaCustomPhotoUrl
    ? resolveAsset(content.rosaCustomPhotoUrl)
    : (rosaKibolongonyoBundled || resolveAsset("/rosa_kibolongonyo.jpeg"));
  const tataImageSrc = content.tataCustomPhotoUrl
    ? resolveAsset(content.tataCustomPhotoUrl)
    : (tataAndyraBundled || resolveAsset("/tata.jpeg"));

  const handleSave = () => {
    setContent(draft);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
      // Sincroniza imediatamente com a nuvem
      fetch("/api/sync/bulk-save", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenSessaoAtual()}` },
        body: JSON.stringify({ [STORAGE_KEY]: draft })
      }).catch(console.error);
    } catch (e) {}
    setIsEditing(false);
    setSaveToast("Textos e configurações do Sacerdócio salvos e sincronizados!");
    setTimeout(() => setSaveToast(null), 3000);
  };

  const handleResetDefault = () => {
    setDraft(DEFAULT_CONTENT);
    setContent(DEFAULT_CONTENT);
    try {
      localStorage.removeItem(STORAGE_KEY);
      // Apaga também na nuvem salvando o padrão
      fetch("/api/sync/bulk-save", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenSessaoAtual()}` },
        body: JSON.stringify({ [STORAGE_KEY]: DEFAULT_CONTENT })
      }).catch(console.error);
    } catch (e) {}
    setIsEditing(false);
    setSaveToast("Textos restaurados para o padrão original.");
    setTimeout(() => setSaveToast(null), 3000);
  };

  const handlePhotoUpload = (target: "tata" | "rosa", e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSaveToast(`Otimizando e enviando foto de ${target === "tata" ? "Tata Andyrá" : "Rosa Kibolongonyo"}...`);

    const persistPhoto = (url: string) => {
      const updated = {
        ...content,
        [target === "tata" ? "tataCustomPhotoUrl" : "rosaCustomPhotoUrl"]: url,
      };
      setContent(updated);
      setDraft(updated);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error("Erro ao salvar foto no armazenamento local:", err);
      }
      // Sincroniza a configuração atualizada na nuvem (best-effort)
      fetch("/api/sync/bulk-save", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenSessaoAtual()}` },
        body: JSON.stringify({ [STORAGE_KEY]: updated }),
      }).catch(console.error);
    };

    resizeImageToDataUrl(file)
      .then((compressed) => {
        if (!compressed) return;
        // Tenta subir a imagem já comprimida para o servidor (URL estática limpa).
        return fetch("/api/upload-photo", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${tokenSessaoAtual()}` },
          body: JSON.stringify({ image: compressed, type: target }),
        })
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (data && data.success && data.url) {
              persistPhoto(data.url);
              setSaveToast(`Foto de ${target === "tata" ? "Tata Andyrá" : "Rosa Kibolongonyo"} salva com sucesso!`);
            } else {
              // Fallback robusto: guarda a própria imagem comprimida (funciona em qualquer hospedagem)
              persistPhoto(compressed);
              setSaveToast(`Foto de ${target === "tata" ? "Tata Andyrá" : "Rosa Kibolongonyo"} salva com sucesso!`);
            }
          })
          .catch(() => {
            persistPhoto(compressed);
            setSaveToast(`Foto de ${target === "tata" ? "Tata Andyrá" : "Rosa Kibolongonyo"} salva com sucesso!`);
          });
      })
      .catch((err) => {
        console.error("Erro ao processar imagem:", err);
        setSaveToast("Não foi possível processar a imagem. Tente outro arquivo (JPG ou PNG).");
      })
      .finally(() => {
        setTimeout(() => setSaveToast(null), 4000);
      });

    // Permite reenviar o mesmo arquivo caso necessário
    e.target.value = "";
  };

  const cleanTataWa = (content.tataWhatsappNumber || "5551995749630").replace(/\D/g, "");
  const cleanRosaWa = (content.rosaWhatsappNumber || "5551996836128").replace(/\D/g, "");

  const tataWhatsappLink = `https://wa.me/${cleanTataWa}?text=${encodeURIComponent(
    "Olá Tata Andyrá! Vim pelo site oficial Quimbanda Ypykuéra e desejo agendar um Atendimento / Jogo no Oráculo Sagrado das 7 Caídas."
  )}`;
  const rosaWhatsappLink = `https://wa.me/${cleanRosaWa}?text=${encodeURIComponent(
    "Olá Rosa Kibolongonyo! Vim pelo site oficial Quimbanda Ypykuéra e desejo agendar uma Consulta com o Oráculo Sagrado."
  )}`;

  return (
    <div id="tab-priesthood-attendance" className="space-y-12 animate-fadeIn">
      {saveToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-950 border border-emerald-500 text-emerald-100 px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-b from-zinc-900/70 via-zinc-950 to-black border border-amber-500/40 rounded-3xl p-6 sm:p-10 md:p-14 shadow-2xl overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        {isAdmin && (
          <div className="relative z-20 flex flex-wrap items-center justify-end gap-2 mb-6 pb-4 border-b border-zinc-800/80">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 rounded-xl text-xs font-bold text-amber-300 flex items-center gap-2 cursor-pointer transition-all"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditing ? "Fechar Editor de Textos" : "✏️ Editar Textos e Bio (Modo Tata)"}</span>
            </button>
            {onOpenTataStudio && (
              <button
                onClick={onOpenTataStudio}
                className="px-4 py-2 border-2 border-amber-500/80 bg-black/90 hover:bg-stone-900 text-amber-100 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <FlamingSevenStar size={14} showBorder={false} />
                <span>Abrir Mesa de Jogo do Tata</span>
              </button>
            )}
          </div>
        )}

        <div className="relative z-10 text-center max-w-4xl mx-auto space-y-5">
          <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-amber-300 font-bold bg-amber-500/15 px-4 py-1.5 rounded-full border border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            {content.headerBadge}
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-wide leading-tight" style={{ color: "#f3e2b3", textShadow: "0 2px 16px rgba(0,0,0,.85)" }}>
            {content.headerTitle}
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-amber-100/90 font-serif italic max-w-3xl mx-auto">
            {content.headerSubtitle}
          </p>

          <div className="bg-black/70 border border-amber-500/30 rounded-2xl p-5 md:p-7 max-w-3xl mx-auto space-y-3 shadow-inner">
            <p className="text-sm sm:text-base font-serif italic text-amber-300 leading-relaxed">
              {content.manifestoQuote}
            </p>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed font-sans">
              {content.manifestoBody}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={tataWhatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-btn-tata px-6 py-3.5 border-2 border-amber-500/80 bg-black/90 hover:bg-stone-900 text-amber-100 font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-xl flex items-center gap-2.5 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Tata Andyrá • (51) 99574-9630</span>
            </a>
            <a
              href={rosaWhatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-btn-rosa px-6 py-3.5 border-2 border-purple-400/70 bg-black/90 hover:bg-purple-950/60 text-purple-100 font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-xl flex items-center gap-2.5 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Rosa Kibolongonyo • (51) 99683-6128</span>
            </a>
          </div>
        </div>
      </div>

      {/* Admin Live Text Editor Panel */}
      {isAdmin && isEditing && (
        <div className="bg-zinc-950 border-2 border-amber-500/60 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-amber-300 flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-400" />
                Editor Sacerdotal da Página (Tata Andyrá & Rosa Kibolongonyo)
              </h3>
              <p className="text-xs text-stone-400">
                Personalize qualquer texto, título, especialidade ou WhatsApp de cada sacerdote.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleResetDefault}
                className="px-3 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-stone-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Restaurar Padrão
              </button>
              <button
                onClick={handleSave}
                className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-lg"
              >
                <Save className="w-4 h-4" /> Salvar Alterações
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tata Editor Column */}
            <div className="space-y-4 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
              <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                1. Perfil de Tata Quimbanda Andyrá
              </h4>
              <div>
                <label className="text-[11px] text-stone-400 block mb-1">Nome / Título Sacerdotal:</label>
                <input
                  type="text"
                  value={draft.tataName}
                  onChange={(e) => setDraft({ ...draft, tataName: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-400 block mb-1">WhatsApp do Tata (com DDI 55):</label>
                <input
                  type="text"
                  value={draft.tataWhatsappNumber}
                  onChange={(e) => setDraft({ ...draft, tataWhatsappNumber: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100 font-mono"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-400 block mb-1">Cargo / Função:</label>
                <input
                  type="text"
                  value={draft.tataRole}
                  onChange={(e) => setDraft({ ...draft, tataRole: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-400 block mb-1">Biografia & Apresentação do Tata:</label>
                <textarea
                  rows={5}
                  value={draft.tataBio}
                  onChange={(e) => setDraft({ ...draft, tataBio: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100 leading-relaxed"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-400 block mb-1">
                  Especialidades do Tata (1 por linha):
                </label>
                <textarea
                  rows={5}
                  value={draft.tataSpecialties.join("\n")}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      tataSpecialties: e.target.value.split("\n").filter((l) => l.trim().length > 0),
                    })
                  }
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100"
                />
              </div>
            </div>

            {/* Rosa Editor Column */}
            <div className="space-y-4 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
              <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                2. Perfil de Rosa Kibolongonyo
              </h4>
              <div>
                <label className="text-[11px] text-stone-400 block mb-1">Nome / Título Sacerdotal:</label>
                <input
                  type="text"
                  value={draft.rosaName}
                  onChange={(e) => setDraft({ ...draft, rosaName: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-400 block mb-1">WhatsApp da Rosa (com DDI 55):</label>
                <input
                  type="text"
                  value={draft.rosaWhatsappNumber}
                  onChange={(e) => setDraft({ ...draft, rosaWhatsappNumber: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100 font-mono"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-400 block mb-1">Cargo / Função Oracular:</label>
                <input
                  type="text"
                  value={draft.rosaRole}
                  onChange={(e) => setDraft({ ...draft, rosaRole: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-400 block mb-1">Biografia & Apresentação da Rosa:</label>
                <textarea
                  rows={5}
                  value={draft.rosaBio}
                  onChange={(e) => setDraft({ ...draft, rosaBio: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100 leading-relaxed"
                />
              </div>
              <div>
                <label className="text-[11px] text-stone-400 block mb-1">
                  Especialidades da Rosa (1 por linha):
                </label>
                <textarea
                  rows={5}
                  value={draft.rosaSpecialties.join("\n")}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      rosaSpecialties: e.target.value.split("\n").filter((l) => l.trim().length > 0),
                    })
                  }
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="text-[11px] text-stone-400 block mb-1">Frase Manifesto de Abertura:</label>
              <textarea
                rows={2}
                value={draft.manifestoQuote}
                onChange={(e) => setDraft({ ...draft, manifestoQuote: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100"
              />
            </div>
            <div>
              <label className="text-[11px] text-stone-400 block mb-1">Texto de Introdução do Atendimento:</label>
              <textarea
                rows={2}
                value={draft.manifestoBody}
                onChange={(e) => setDraft({ ...draft, manifestoBody: e.target.value })}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-stone-100"
              />
            </div>
          </div>
        </div>
      )}

      {/* Dual Profiles Grid: Tata Quimbanda Andyrá & Rosa Kibolongonyo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* CARD 1: TATA QUIMBANDA ANDYRÁ */}
        <div className="bg-gradient-to-b from-zinc-900/90 via-zinc-950 to-black border-2 border-amber-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-700 via-amber-500 to-red-700" />

          <div className="space-y-6">
            {/* Portrait Frame (Clean Full Portrait - Unobstructed) */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-amber-500/50 bg-zinc-950 shadow-[0_0_40px_rgba(245,158,11,0.22)] aspect-[2/3] max-w-[420px] mx-auto w-full flex items-center justify-center">
              <img
                src={tataImageSrc}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center blur-2xl opacity-35 scale-110 pointer-events-none select-none"
              />
              <img
                src={tataImageSrc}
                alt={content.tataName}
                className="relative z-10 w-full h-full object-contain object-center select-none hover:scale-[1.01] transition-transform duration-700"
              />

              {isAdmin && (
                <div className="absolute top-3 right-3 z-20">
                  <label
                    className="px-3 py-1.5 rounded-xl text-[10px] font-mono uppercase font-bold bg-black/85 hover:bg-black border border-amber-500/60 text-amber-300 flex items-center gap-1.5 cursor-pointer backdrop-blur-md shadow-lg"
                    title="Subir ou trocar foto de Tata Andyrá"
                  >
                    <Upload className="w-3.5 h-3.5 text-amber-400" /> Trocar Foto
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload("tata", e)}
                      className="hidden"
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Name & Lineage Plaque Below Portrait (Never covers the photo) */}
            <div className="bg-gradient-to-r from-zinc-950 via-red-950/30 to-zinc-950 border border-amber-500/40 rounded-2xl p-4 sm:p-5 text-center space-y-1.5 shadow-inner">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-amber-400 font-bold block">
                {content.tataLineage}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-amber-200 drop-shadow">
                {content.tataName}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 font-serif italic">
                {content.tataRole}
              </p>
            </div>

            {/* Bio */}
            <div className="bg-black/60 border border-zinc-800/90 rounded-2xl p-5 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center gap-2">
                <FlamingSevenStar size={16} showBorder={false} />
                Fundamento, Linhagem & Direção Espiritual
              </h4>
              <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-serif text-justify">
                {content.tataBio}
              </p>
            </div>

            {/* Specialties */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-stone-300 font-bold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                Atuação Direta com Tata Quimbanda Andyrá:
              </h4>
              <ul className="space-y-2">
                {content.tataSpecialties.map((spec, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 bg-zinc-950/90 border border-zinc-800/80 p-3 rounded-xl text-xs sm:text-sm text-stone-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800/80">
            <a
              href={tataWhatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-btn-tata w-full py-4 px-5 border-2 border-amber-500/80 bg-black/90 hover:bg-stone-900 text-amber-100 font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-xl flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Falar com Tata Andyrá • (51) 99574-9630</span>
            </a>
          </div>
        </div>

        {/* CARD 2: ROSA KIBOLONGONYO */}
        <div className="bg-gradient-to-b from-zinc-900/90 via-zinc-950 to-black border-2 border-purple-500/50 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-700 via-amber-400 to-purple-700" />

          <div className="space-y-6">
            {/* Portrait Frame (Clean Full Portrait - Unobstructed) */}
            <div className="relative rounded-2xl overflow-hidden border-2 border-purple-500/50 bg-zinc-950 shadow-[0_0_40px_rgba(168,85,247,0.22)] aspect-[2/3] max-w-[420px] mx-auto w-full flex items-center justify-center">
              <img
                src={rosaImageSrc}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center blur-2xl opacity-35 scale-110 pointer-events-none select-none"
              />
              <img
                src={rosaImageSrc}
                alt={content.rosaName}
                className="relative z-10 w-full h-full object-cover object-center select-none hover:scale-[1.01] transition-transform duration-700"
              />

              {isAdmin && (
                <div className="absolute top-3 right-3 z-20">
                  <label
                    className="px-3 py-1.5 rounded-xl text-[10px] font-mono uppercase font-bold bg-black/85 hover:bg-black border border-purple-400/60 text-purple-200 flex items-center gap-1.5 cursor-pointer backdrop-blur-md shadow-lg"
                    title="Trocar foto de Rosa Kibolongonyo"
                  >
                    <Upload className="w-3.5 h-3.5 text-purple-400" /> Trocar Foto
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload("rosa", e)}
                      className="hidden"
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Name & Lineage Plaque Below Portrait (Never covers the photo) */}
            <div className="bg-gradient-to-r from-zinc-950 via-purple-950/30 to-zinc-950 border border-purple-500/40 rounded-2xl p-4 sm:p-5 text-center space-y-1.5 shadow-inner">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-purple-300 font-bold block">
                {content.rosaLineage}
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-amber-200 drop-shadow">
                {content.rosaName}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 font-serif italic">
                {content.rosaRole}
              </p>
            </div>

            {/* Bio */}
            <div className="bg-black/60 border border-zinc-800/90 rounded-2xl p-5 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-purple-300 font-bold flex items-center gap-2">
                <FlamingSevenStar size={16} showBorder={false} />
                Mesa de Oráculo, Aconselhamento & Força Ancestral
              </h4>
              <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-serif text-justify">
                {content.rosaBio}
              </p>
            </div>

            {/* Specialties */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-widest text-stone-300 font-bold flex items-center gap-2">
                <Award className="w-4 h-4 text-purple-400" />
                Atendimento Oracular com Rosa Kibolongonyo:
              </h4>
              <ul className="space-y-2">
                {content.rosaSpecialties.map((spec, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 bg-zinc-950/90 border border-zinc-800/80 p-3 rounded-xl text-xs sm:text-sm text-stone-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800/80">
            <a
              href={rosaWhatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-btn-rosa w-full py-4 px-5 border-2 border-purple-400/70 bg-black/90 hover:bg-purple-950/60 text-purple-100 font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-xl flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Falar com Rosa Kibolongonyo • (51) 99683-6128</span>
            </a>
          </div>
        </div>
      </div>

      {/* Como Funciona Nosso Atendimento & As 7 Caídas */}
      <div className="bg-zinc-900/70 border border-zinc-800 rounded-3xl p-6 sm:p-10 space-y-8 shadow-2xl">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            METODOLOGIA TRADICIONAL DA FAMÍLIA KA'AUNA
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-stone-100">
            Como Funciona o Nosso Atendimento & Consulta no Oráculo
          </h3>
          <p className="text-xs sm:text-sm text-stone-400">
            Entenda, passo a passo, como a consulta revela suas raízes, quem te guarda e o que fazer com o que foi revelado
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-zinc-950 border border-zinc-800/90 rounded-2xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 font-mono font-bold">
              01
            </div>
            <h4 className="text-base font-serif font-bold text-amber-300">
              Abertura do jogo — as 7 Caídas
            </h4>
            <p className="text-xs text-stone-300 leading-relaxed">
              Sentamos à mesa com os 7 búzios, a moeda sagrada e o tridente de ferro. Cada caída abre uma área da sua vida — caminhos, amor, dinheiro e espírito — e mostra o que favorece, o que está travando, o que deve ser cortado e o que deve ser firmado.
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800/90 rounded-2xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-purple-300 font-mono font-bold">
              02
            </div>
            <h4 className="text-base font-serif font-bold text-purple-300">
              Suas raízes e seus ancestrais
            </h4>
            <p className="text-xs text-stone-300 leading-relaxed">
              A 7ª Caída revela a sua raiz ancestral — indígena/cabocla, africana/bantu, feiticeira ou mista — e quem caminha na sua coroa: qual Exu e qual Pombagira guardam o seu destino. Você sai sabendo de onde veio a sua força e quem te guarda.
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800/90 rounded-2xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-300 font-mono font-bold">
              03
            </div>
            <h4 className="text-base font-serif font-bold text-emerald-300">
              Prescrição de Ervas, Banhos & Ritos
            </h4>
            <p className="text-xs text-stone-300 leading-relaxed">
              Com a revelação na mesa, indicamos as ervas exatas de descarrego ou atração, as defumações, os preceitos de força e, quando necessário, os trabalhos nos Reinos correspondentes — o caminho prático pra firmar o que foi aberto.
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800/90 rounded-2xl p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-500/40 flex items-center justify-center text-red-300 font-mono font-bold">
              04
            </div>
            <h4 className="text-base font-serif font-bold text-red-300">
              Áudio e Escrita da Consulta no WhatsApp
            </h4>
            <p className="text-xs text-stone-300 leading-relaxed">
              Ao final do atendimento, você recebe no seu WhatsApp a consulta completa do Oráculo em áudio e escrita, com o que foi revelado e suas 3 perguntas objetivas respondidas — para ouvir, ler, guardar e seguir todas as orientações com clareza e segurança.
            </p>
          </div>
        </div>

        {/* Bottom CTA Box with both WhatsApp numbers */}
        <div className="bg-black/80 border border-amber-500/40 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center lg:text-left">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center justify-center lg:justify-start gap-1.5">
              <ScrollText className="w-3.5 h-3.5" />
              ATENDIMENTO DIRETO COM OS SACERDOTES • SEM INTERMEDIÁRIOS
            </span>
            <h4 className="text-xl sm:text-2xl font-serif font-bold text-stone-100">
              Agende sua Consulta no Oráculo Sagrado pelo WhatsApp
            </h4>
            <p className="text-xs sm:text-sm text-stone-300">
              Escolha abaixo com quem deseja falar diretamente para agendar seu jogo ou atendimento espiritual:
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={tataWhatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-btn-tata px-5 py-3.5 border-2 border-amber-500/80 bg-black/90 hover:bg-stone-900 hover:text-white text-amber-100 font-black text-xs uppercase tracking-wider rounded-2xl shadow-xl flex items-center gap-2 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tata Andyrá: (51) 99574-9630</span>
            </a>
            <a
              href={rosaWhatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-btn-rosa px-5 py-3.5 border-2 border-purple-400/70 bg-black/90 hover:bg-purple-950/60 hover:text-white text-purple-100 font-black text-xs uppercase tracking-wider rounded-2xl shadow-xl flex items-center gap-2 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Rosa Kibolongonyo: (51) 99683-6128</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
