import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Lock, Search } from "lucide-react";
import { OracleReading } from "./components/OracleReading";
import { LunarMagicSection } from "./components/LunarMagicSection";
import { Moon3D } from "./components/Moon3D";
import { EmbersCanvas } from "./components/EmbersCanvas";
import { SymbologySection } from "./components/SymbologySection";
import { PriesthoodAttendanceSection } from "./components/PriesthoodAttendanceSection";
import { PrivacidadeLgpd } from "./components/PrivacidadeLgpd";
import { CookieNotice } from "./components/CookieNotice";
import { TataConsultationStudio } from "./components/TataConsultationStudio";
import { SubscriptionModal, SubscriptionState, PLAN_OPTIONS } from "./components/SubscriptionModal";
import { AdminAccessModal } from "./components/AdminAccessModal";
import { AdminBookPdfModal } from "./components/AdminBookPdfModal";
import { AntiCopyProtection } from "./components/AntiCopyProtection";
import { PWAInstallButton, OfflineIndicator } from "./components/PWAInstallButton";
import { FlamingSevenStar } from "./components/FlamingSevenStar";
import { SevenStarFire } from "./components/SevenStarFire";
import tataPerfilImg from "./assets/tata.jpeg";
import rosaPerfilImg from "./assets/rosa_kibolongonyo.jpeg";
import { kingdoms as kingdomsData, kingdomsTreatiseIntro, kingdomCombinations28, kingdomsEditorialRules } from "./data/kingdoms";
import { historyChapters } from "./data/history";
import { herbsData } from "./data/herbs";
import { dictionaryData } from "./data/languages";
import { entities as ancestralEntities } from "./data/entities";
import { sacredSymbols22 } from "./data/symbology";
import { verifySubscriptionSignature, getPlanPermissions, PRINCIPAL_KINGDOM_ENTITY_IDS } from "./utils/licenseManager";
import { applyDynamicSeoForTab } from "./utils/seoEngine";
import type { DictionaryEntry } from "./types";

import { renderKingdomDataSymbol } from "./lib/renderSymbol";
export { renderKingdomDataSymbol };

type View = "inicio" | "oraculo" | "reinos" | "grimorio" | "simbologia" | "lua" | "ervas" | "dicionario" | "entidades" | "consultas" | "tata" | "privacidade";

const VIEW_BG: Record<View, string> = {
  inicio: "/reino_cemiterio.jpg",
  oraculo: "/quimbanda_oracle_altar.jpg",
  reinos: "/reino_cemiterio.jpg",
  grimorio: "/quimbanda_buzios_trident.jpg",
  simbologia: "/flaming_seven_star.jpg",
  lua: "/reino_aguas.jpg",
  ervas: "/reino_matas.jpg",
  dicionario: "/reino_encruzilhada.jpg",
  entidades: "/reino_almas.jpg",
  consultas: "/reino_lira.jpg",
  tata: "/quimbanda_oracle_altar.jpg",
  privacidade: "/reino_cemiterio.jpg",
};

const SEO_KEY: Record<View, string> = {
  inicio: "book",
  oraculo: "oracle",
  reinos: "kingdoms",
  grimorio: "book",
  simbologia: "symbology",
  lua: "lunar",
  ervas: "herbs",
  dicionario: "tupi",
  entidades: "entities",
  consultas: "priesthood",
  tata: "tata",
  privacidade: "privacidade",
};

const KINGDOM_IMGS: Record<string, string> = {
  encruzilhada: "/reino_encruzilhada.jpg",
  cruzeiro: "/reino_cruzeiro.jpg",
  cruzeiros: "/reino_cruzeiro.jpg",
  matas: "/reino_matas.jpg",
  cemiterio: "/reino_cemiterio.jpg",
  almas: "/reino_almas.jpg",
  lira: "/reino_lira.jpg",
  praia: "/reino_aguas.jpg",
};

const ROMANOS = ["I", "II", "III", "IV", "V", "VI", "VII"];

function SecHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-10 space-y-3 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">{eyebrow}</p>
      <h2 className="font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>{title}</h2>
      <div className="mx-auto h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
      {sub && <p className="mx-auto max-w-2xl text-base italic text-stone-300">{sub}</p>}
    </div>
  );
}

const ALFABETO_ERVAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const semAcento = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function ErvasView() {
  const [q, setQ] = useState("");
  const [energia, setEnergia] = useState("all");
  const [letra, setLetra] = useState("all");
  const [sel, setSel] = useState<(typeof herbsData)[number] | null>(null);
  const detalheRef = useRef<HTMLDivElement>(null);
  const letrasDisponiveis = useMemo(
    () => new Set(herbsData.map((h) => semAcento(h.nomePopular.trim().charAt(0)).toUpperCase())),
    []
  );
  const filtradas = useMemo(() => {
    const query = semAcento(q.toLowerCase().trim());
    return herbsData.filter((h) => {
      if (energia !== "all" && h.classificacaoEnergia !== energia) return false;
      if (letra !== "all" && semAcento(h.nomePopular.trim().charAt(0)).toUpperCase() !== letra) return false;
      if (!query) return true;
      const textoBusca = semAcento(
        [
          h.nomePopular,
          ...(h.outrosNomes || []),
          h.nomeCientifico,
          h.usosEspirituais || "",
        ]
          .join(" ")
          .toLowerCase()
      );
      return textoBusca.includes(query);
    });
  }, [q, energia, letra]);

  // Ficha da erva: só campo com registro de verdade aparece. Campo de
  // ausência ("Sem uso de... registrado", "não registrada nesta ficha")
  // fica escondido, para a ficha não repetir ausência em toda erva.
  const ehAusencia = (v?: string) =>
    !v ||
    !v.trim() ||
    /^Sem (uso|mito|lenda|registro|curiosidade|banho|defumação|amuleto|pó|óleo|incenso|garrafada|chá|reino)/i.test(
      v.trim()
    ) ||
    /não registrad[oa] nesta ficha|ainda não registradas|sem regência registrada/i.test(v);
  const selDetalhes: [string, string][] = sel
    ? ([
        ["Outros nomes", (sel.outrosNomes || []).join(", ")],
        ["Família botânica", sel.familiaBotanica],
        ["Origem", sel.origem],
        ["Regiões", (sel.regioes || []).join(", ")],
        ["Altura", sel.altura],
        ["Tipo de planta", sel.tipoDePlanta],
        ["Ciclo de vida", sel.cicloDeVida],
        ["Elementos", (sel.elementos || []).join(", ")],
        ["Planeta regente", sel.planetaRegente === "Outro" ? "" : sel.planetaRegente],
        ["Reinos", (sel.associacoes?.reinos || []).join(", ")],
        ["Falanges", (sel.associacoes?.falanges || []).join(", ")],
        ["Entidades", (sel.associacoes?.entidades || []).join(", ")],
        ["Parte usada", sel.partes?.detalhePartes],
        ["Uso popular", sel.usosPopulares],
        ["Usos medicinais tradicionais", sel.usosMedicinaisTridicionais],
        ["Herança indígena", sel.usosIndigenas],
        ["Fundamento afro-brasileiro", sel.usosAfroBrasileiros],
        ["Referências históricas", sel.simbolismo?.referenciasHistoricas],
        ["Magia positiva · Abertura de caminhos", sel.magiaPositiva?.aberturaCaminhos],
        ["Magia positiva · Proteção", sel.magiaPositiva?.protecao],
        ["Magia positiva · Prosperidade", sel.magiaPositiva?.prosperidade],
        ["Magia positiva · Amor", sel.magiaPositiva?.amor],
        ["Magia positiva · Justiça", sel.magiaPositiva?.justica],
        ["Magia positiva · Cura", sel.magiaPositiva?.cura],
        ["Magia positiva · Mediunidade", sel.magiaPositiva?.mediunidade],
        ["Magia positiva · Ancestralidade", sel.magiaPositiva?.ancestralidade],
        ["Magia positiva · Sonhos", sel.magiaPositiva?.sonhos],
        ["Magia positiva · Transformação", sel.magiaPositiva?.transformacao],
        ["Magia positiva · Purificação", sel.magiaPositiva?.purificacao],
        ["Magia negativa · Banimento", sel.magiaNegativa?.banimento],
        ["Magia negativa · Banhos", sel.magiaNegativa?.banhos],
        ["Magia negativa · Defumações", sel.magiaNegativa?.defumacoes],
        ["Magia negativa · Amuletos", sel.magiaNegativa?.amuletos],
        ["Magia negativa · Pós", sel.magiaNegativa?.pos],
        ["Magia negativa · Óleos", sel.magiaNegativa?.oleos],
        ["Magia negativa · Incensos", sel.magiaNegativa?.incensos],
        ["Magia negativa · Garrafadas", sel.magiaNegativa?.garrafadas],
        ["Magia negativa · Chás", sel.magiaNegativa?.chas],
        ["Precaução · Contraindicações", sel.precaucoes?.contraindicacoes],
        ["Precaução · Risco para animais", sel.precaucoes?.riscoParaAnimais],
        ["Precaução · Risco para crianças", sel.precaucoes?.riscoParaCriancas],
        ["Precaução · Risco para gestantes", sel.precaucoes?.riscoParaGestantes],
        ["Mitos", sel.simbolismo?.mitos],
        ["Lendas", sel.simbolismo?.lendas],
        ["Folclore", sel.simbolismo?.folclore],
        ["Curiosidades", sel.simbolismo?.curiosidades],
      ] as [string, string][]).filter(([, v]) => !ehAusencia(v))
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar erva pelo nome ou uso..." className="w-full rounded-full border border-red-500/50 bg-[#120504] py-3 pl-10 pr-4 text-[15px] text-stone-100 outline-none focus:border-red-400" />
        </div>
        <div className="flex flex-wrap gap-2">
          {["all", "Planta Quente", "Planta Morna", "Planta Fria"].map((e) => (
            <button key={e} onClick={() => setEnergia(e)} className={`rounded-full border px-4 py-2 text-sm italic transition ${energia === e ? "border-red-400 bg-gradient-to-b from-red-700 to-red-900 text-white" : "border-red-500/50 bg-black/60 text-red-200 hover:text-white"}`}>
              {e === "all" ? "Todas" : e.replace("Planta ", "").toLowerCase() + "s"}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-red-900/50 bg-black/70 p-3 shadow-xl">
        <p className="mb-2 text-center font-mono text-[10px] font-bold uppercase tracking-[.3em] text-stone-500">Índice por letra</p>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => setLetra("all")}
            className={`h-9 shrink-0 rounded-lg border px-4 font-serif text-sm font-bold transition ${
              letra === "all"
                ? "border-red-400 bg-gradient-to-b from-red-700 to-red-900 text-white shadow-[0_0_14px_rgba(255,70,8,.35)]"
                : "border-red-900/60 bg-black/60 text-stone-300 hover:border-red-400 hover:text-white"
            }`}
          >
            Todas
          </button>
          {ALFABETO_ERVAS.map((L) => {
            const tem = letrasDisponiveis.has(L);
            const ativo = letra === L;
            return (
              <button
                key={L}
                type="button"
                disabled={!tem}
                onClick={() => setLetra(L)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border font-serif text-sm font-bold transition ${
                  ativo
                    ? "border-red-400 bg-gradient-to-b from-red-700 to-red-900 text-white shadow-[0_0_14px_rgba(255,70,8,.35)]"
                    : tem
                      ? "border-red-900/60 bg-black/60 text-stone-300 hover:border-red-400 hover:text-white"
                      : "cursor-not-allowed border-red-950/40 bg-black/40 text-stone-600 opacity-40"
                }`}
              >
                {L}
              </button>
            );
          })}
        </div>
      </div>
      <p className="text-sm italic text-stone-400">
        {filtradas.length} ervas no catálogo{letra !== "all" ? ` — letra ${letra}` : ""}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtradas.map((h) => (
          <button
            key={h.id}
            onClick={() => {
              setSel(h);
              requestAnimationFrame(() => detalheRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
            }}
            className="rounded-xl border border-red-900/50 bg-black/70 p-5 text-left shadow-xl transition hover:-translate-y-1 hover:border-red-400"
          >
            <h4 className="font-serif text-lg font-bold text-white">{h.nomePopular}</h4>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[.2em] text-red-400">{h.classificacaoEnergia}</p>
            <p className="mt-2 text-sm italic leading-relaxed text-stone-300 line-clamp-3">{h.usosEspirituais}</p>
            {(h.associacoes?.reinos || []).length > 0 && (
              <p className="mt-3 text-xs text-stone-400">{(h.associacoes?.reinos || []).join(" · ")}</p>
            )}
          </button>
        ))}
      </div>
      {filtradas.length === 0 && <p className="text-center text-base italic text-stone-400">Nenhuma erva encontrada para esse filtro.</p>}
      {sel && (
        <div ref={detalheRef} className="scroll-mt-28 rounded-xl border border-red-500/45 bg-black/80 p-6 shadow-2xl md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[.45em] text-red-400">Erva selecionada</p>
          <h3 className="mt-3 font-serif text-2xl font-bold text-white">{sel.nomePopular}</h3>
          <p className="mt-1 text-sm italic text-stone-400">
            {[sel.nomeCientifico, sel.classificacaoEnergia, (sel.associacoes?.reinos || []).join(" · ")].filter(Boolean).join(" · ")}
          </p>
          <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-stone-200">{sel.usosEspirituais}</p>
          {selDetalhes.length > 0 && (
            <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {selDetalhes.map(([rotulo, valor]) => (
                <div key={rotulo} className="rounded-xl border border-red-900/50 bg-black/60 p-4">
                  <dt className="text-[11px] font-bold uppercase tracking-[.2em] text-red-400">{rotulo}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-stone-200">{valor}</dd>
                </div>
              ))}
            </dl>
          )}
          {!ehAusencia(sel.usosMagicos) && <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-stone-300">{sel.usosMagicos}</p>}
          {!ehAusencia(sel.descricaoBotanica) && <p className="mt-3 whitespace-pre-line text-base italic leading-relaxed text-stone-400">{sel.descricaoBotanica}</p>}
          {!ehAusencia(sel.precaucoes?.toxicidade) && <p className="mt-3 text-base leading-relaxed text-red-200">Precaução: {sel.precaucoes.toxicidade}</p>}
        </div>
      )}
    </div>
  );
}

type DicionarioTronco =
  | "all"
  | "Tupi Antigo"
  | "Tupi-Guarani"
  | "Bantu Congo-Angola"
  | "Yorùbá"
  | "Mandinka"
  | "Brasil & Terreiro";

const BANTU_SUBLINGUAS = new Set(["Kikongo", "Kimbundu", "Umbundu"]);
const BRASIL_CATEGORIAS = new Set([
  "Vocabulário Ritual",
  "Dicionário Quimbandeiro",
  "Palavras Brasileiras Indígenas",
  "Palavras Brasileiras Africanas",
]);

const DIC_TRONCO_META: Record<DicionarioTronco, { label: string; sub: string }> = {
  all: {
    label: "Todos os troncos",
    sub: "Acervo completo integrando as cinco raízes linguísticas e o léxico histórico brasileiro de terreiro.",
  },
  "Tupi Antigo": {
    label: "Tupi Antigo",
    sub: "Língua clássica da costa atlântica quinhentista e matriz dos 22 selos da Quimbanda Ypykuéra.",
  },
  "Tupi-Guarani": {
    label: "Tupi-Guarani",
    sub: "Família continental viva no Nheengatu amazônico e nas variedades Guarani (Mbyá, Ñandeva e Kaiowá).",
  },
  "Bantu Congo-Angola": {
    label: "Bantu Congo-Angola",
    sub: "Kikongo, Kimbundu e Umbundu — línguas centro-africanas estruturantes do português brasileiro e da Quimbanda.",
  },
  Yorùbá: {
    label: "Yorùbá",
    sub: "Língua tonal da África Ocidental formadora do Candomblé Ketu/Nagô e Ifá, aqui distinguida da matriz bantu-tupi da casa.",
  },
  Mandinka: {
    label: "Mandinka",
    sub: "Língua do grupo Mandé (Gâmbia, Senegal, Guiné-Bissau e Mali) ligada às bolsas de mandinga, safen, patuás, alufás e malês no Brasil.",
  },
  "Brasil & Terreiro": {
    label: "Brasil & Terreiro",
    sub: "Vocabulário ritual de chão brasileiro e empréstimos indígenas e africanos consolidados no português.",
  },
};

function pertenceAoTronco(entry: DictionaryEntry, tronco: DicionarioTronco, subBantu: string): boolean {
  if (tronco === "all") return true;
  if (tronco === "Tupi Antigo") return entry.originLanguage === "Tupi Antigo";
  if (tronco === "Tupi-Guarani") return entry.originLanguage === "Tupi-Guarani";
  if (tronco === "Yorùbá") return entry.originLanguage === "Yorùbá";
  if (tronco === "Mandinka") return entry.originLanguage === "Mandinka";
  if (tronco === "Brasil & Terreiro") return BRASIL_CATEGORIAS.has(entry.originLanguage);
  if (tronco === "Bantu Congo-Angola") {
    if (!BANTU_SUBLINGUAS.has(entry.originLanguage)) return false;
    if (subBantu !== "all" && entry.originLanguage !== subBantu) return false;
    return true;
  }
  return true;
}

const primeiraLetraDic = (w: string) =>
  semAcento(w.trim()).replace(/^[^A-Za-z]+/, "").charAt(0).toUpperCase();

function DicionarioView() {
  const entries = dictionaryData as DictionaryEntry[];
  const [q, setQ] = useState("");
  const [tronco, setTronco] = useState<DicionarioTronco>("all");
  const [subBantu, setSubBantu] = useState<string>("all");
  const [letra, setLetra] = useState<string>("all");
  const [sel, setSel] = useState<DictionaryEntry>(() => {
    return entries.find((d) => d.id === "ypykuera") || entries[0];
  });
  const detalheRef = useRef<HTMLDivElement>(null);

  const contagensTronco = useMemo(() => {
    const counts: Record<DicionarioTronco, number> = {
      all: entries.length,
      "Tupi Antigo": 0,
      "Tupi-Guarani": 0,
      "Bantu Congo-Angola": 0,
      Yorùbá: 0,
      Mandinka: 0,
      "Brasil & Terreiro": 0,
    };
    for (const e of entries) {
      if (e.originLanguage === "Tupi Antigo") counts["Tupi Antigo"] += 1;
      else if (e.originLanguage === "Tupi-Guarani") counts["Tupi-Guarani"] += 1;
      else if (BANTU_SUBLINGUAS.has(e.originLanguage)) counts["Bantu Congo-Angola"] += 1;
      else if (e.originLanguage === "Yorùbá") counts.Yorùbá += 1;
      else if (e.originLanguage === "Mandinka") counts.Mandinka += 1;
      else if (BRASIL_CATEGORIAS.has(e.originLanguage)) counts["Brasil & Terreiro"] += 1;
    }
    return counts;
  }, [entries]);

  const entradasDoTronco = useMemo(
    () => entries.filter((d) => pertenceAoTronco(d, tronco, subBantu)),
    [entries, tronco, subBantu]
  );

  const letrasDisponiveis = useMemo(
    () => new Set(entradasDoTronco.map((d) => primeiraLetraDic(d.word))),
    [entradasDoTronco]
  );

  const filtradas = useMemo(() => {
    const needle = semAcento(q.toLowerCase().trim());
    return entradasDoTronco.filter((d) => {
      if (letra !== "all" && primeiraLetraDic(d.word) !== letra) return false;
      if (!needle) return true;
      const hay = semAcento(
        [
          d.word,
          d.originalWriting,
          ...(d.variations || []),
          d.literalMeaning,
          d.culturalMeaning,
          d.spiritualMeaning,
          d.originLanguage,
          d.currentUsageInBrazil,
          ...(d.relatedWords || []),
        ]
          .join(" ")
          .toLowerCase()
      );
      return hay.includes(needle);
    });
  }, [entradasDoTronco, letra, q]);

  const selecionarVerbete = (item: DictionaryEntry, scrollMobile = true) => {
    setSel(item);
    if (scrollMobile && typeof window !== "undefined" && window.innerWidth < 1024) {
      requestAnimationFrame(() => detalheRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  const abrirPalavraRelacionada = (termo: string) => {
    const termoNorm = semAcento(termo.replace(/\s*\([^)]*\)/g, "").toLowerCase().trim());
    const alvoExato =
      entries.find((d) => semAcento(d.word.toLowerCase()) === termoNorm) ||
      entries.find((d) => semAcento(d.word.toLowerCase()).split("/").some((p) => p.trim() === termoNorm)) ||
      entries.find((d) => semAcento(d.word.toLowerCase()).includes(termoNorm));
    if (alvoExato) {
      if (!pertenceAoTronco(alvoExato, tronco, subBantu)) {
        setTronco("all");
        setSubBantu("all");
      }
      setLetra("all");
      setQ("");
      setSel(alvoExato);
      requestAnimationFrame(() => detalheRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } else {
      setTronco("all");
      setSubBantu("all");
      setLetra("all");
      setQ(termo.replace(/\s*\([^)]*\)/g, "").trim());
    }
  };

  const temUsoDireto = (txt?: string) =>
    Boolean(
      txt &&
        txt.trim().length > 0 &&
        !/^Sem uso ritual direto/i.test(txt.trim()) &&
        !/sem uso ritual direto registrado na casa/i.test(txt.trim())
    );

  const troncosOrdenados: DicionarioTronco[] = [
    "all",
    "Tupi Antigo",
    "Tupi-Guarani",
    "Bantu Congo-Angola",
    "Yorùbá",
    "Mandinka",
    "Brasil & Terreiro",
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar palavra, grafia original, significado ou língua (ex.: mandinga, dikenga, ypykuéra, Ọ̀run, tekoha)..."
            className="w-full rounded-full border border-red-500/50 bg-[#120504] py-3.5 pl-11 pr-5 text-[15px] text-stone-100 outline-none focus:border-red-400"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {troncosOrdenados.map((t) => {
            const ativo = tronco === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTronco(t);
                  setSubBantu("all");
                  setLetra("all");
                  if (!pertenceAoTronco(sel, t, "all")) {
                    const first = entries.find((d) => pertenceAoTronco(d, t, "all"));
                    if (first) setSel(first);
                  }
                }}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold uppercase tracking-[.12em] transition ${
                  ativo
                    ? "border-red-400 bg-gradient-to-b from-red-700 to-red-950 text-white shadow-[0_0_14px_rgba(220,38,38,.35)]"
                    : "border-red-900/60 bg-black/70 text-stone-300 hover:border-red-500 hover:text-white"
                }`}
              >
                {DIC_TRONCO_META[t].label} <span className="ml-1 text-red-300/80">({contagensTronco[t]})</span>
              </button>
            );
          })}
        </div>

        {tronco === "Bantu Congo-Angola" && (
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-red-900/40 bg-black/50 px-4 py-2.5">
            <span className="text-[11px] font-bold uppercase tracking-[.2em] text-red-400">Subtronco Bantu:</span>
            {["all", "Kikongo", "Kimbundu", "Umbundu"].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setSubBantu(sub);
                  setLetra("all");
                  if (!pertenceAoTronco(sel, "Bantu Congo-Angola", sub)) {
                    const first = entries.find((d) => pertenceAoTronco(d, "Bantu Congo-Angola", sub));
                    if (first) setSel(first);
                  }
                }}
                className={`rounded-md border px-2.5 py-1 text-xs transition ${
                  subBantu === sub
                    ? "border-amber-400/70 bg-amber-950/60 text-amber-200"
                    : "border-red-950/60 bg-black/60 text-stone-400 hover:text-white"
                }`}
              >
                {sub === "all" ? "Todas (Congo-Angola)" : sub}
              </button>
            ))}
          </div>
        )}

        <p className="border-l-2 border-red-600/70 pl-3 text-sm italic text-stone-300">
          {DIC_TRONCO_META[tronco].sub}
        </p>
      </div>

      <div className="rounded-2xl border border-red-900/50 bg-black/70 p-3 shadow-xl">
        <p className="mb-2 text-center font-mono text-[10px] font-bold uppercase tracking-[.3em] text-stone-500">
          Índice alfabético ({DIC_TRONCO_META[tronco].label})
        </p>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => setLetra("all")}
            className={`h-8 shrink-0 rounded-lg border px-3.5 font-serif text-xs font-bold transition ${
              letra === "all"
                ? "border-red-400 bg-gradient-to-b from-red-700 to-red-900 text-white"
                : "border-red-900/60 bg-black/60 text-stone-300 hover:border-red-400 hover:text-white"
            }`}
          >
            Todas
          </button>
          {ALFABETO_ERVAS.map((L) => {
            const tem = letrasDisponiveis.has(L);
            const ativo = letra === L;
            return (
              <button
                key={L}
                type="button"
                disabled={!tem}
                onClick={() => {
                  setLetra(L);
                  const first = entradasDoTronco.find((d) => primeiraLetraDic(d.word) === L);
                  if (first) setSel(first);
                }}
                className={`flex h-8 w-8 items-center justify-center rounded-lg border font-serif text-xs font-bold transition ${
                  ativo
                    ? "border-red-400 bg-gradient-to-b from-red-700 to-red-900 text-white"
                    : tem
                      ? "border-red-900/60 bg-black/60 text-stone-300 hover:border-red-400 hover:text-white"
                      : "cursor-not-allowed border-red-950/40 bg-black/40 text-stone-600 opacity-40"
                }`}
              >
                {L}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-sm italic text-stone-400">
        {filtradas.length} {filtradas.length === 1 ? "verbete encontrado" : "verbetes encontrados"}
        {letra !== "all" ? ` · letra ${letra}` : ""}
      </p>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="max-h-[680px] space-y-1 overflow-y-auto rounded-2xl border border-red-900/50 bg-black/65 p-3 pr-2 lg:col-span-5">
          {filtradas.map((d) => {
            const ativo = sel?.id === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => selecionarVerbete(d, true)}
                className={`block w-full rounded-lg border-b border-dotted border-red-500/25 px-3 py-2.5 text-left transition ${
                  ativo
                    ? "bg-gradient-to-r from-red-800/80 to-red-950/50 text-white ring-1 ring-red-400/50"
                    : "text-stone-100 hover:bg-red-950/35 hover:text-white"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-serif text-base font-bold text-white">{d.word}</span>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[.14em] text-red-300/90">
                    {d.originLanguage}
                  </span>
                </div>
                <p className="mt-0.5 text-xs italic text-stone-400 line-clamp-2">{d.literalMeaning}</p>
              </button>
            );
          })}
          {filtradas.length === 0 && (
            <p className="py-10 text-center text-sm italic text-stone-400">
              Nenhuma palavra encontrada para essa combinação de filtro e busca.
            </p>
          )}
        </div>

        {sel && (
          <article
            ref={detalheRef}
            className="scroll-mt-24 space-y-6 rounded-2xl border border-red-500/45 bg-black/85 p-6 shadow-2xl md:p-8 lg:sticky lg:top-24 lg:col-span-7"
          >
            <header className="border-b border-red-900/50 pb-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[.28em] text-red-400">
                {sel.originLanguage} · Dossiê Filológico
              </p>
              <h3 className="mt-2 font-serif text-3xl font-bold text-white">{sel.word}</h3>
              <p className="mt-1.5 text-sm text-stone-300">
                Grafia histórica: <span className="italic text-amber-200">{sel.originalWriting}</span>
                {sel.pronunciation ? ` · Pronúncia: ${sel.pronunciation}` : ""}
              </p>
              {sel.variations && sel.variations.length > 0 && (
                <p className="mt-2 text-xs text-stone-400">
                  <span className="uppercase tracking-[.15em] text-stone-500">Variantes: </span>
                  {sel.variations.join(" · ")}
                </p>
              )}
            </header>

            <section className="rounded-xl border border-red-900/50 bg-[#120605]/80 p-4">
              <p className="text-[11px] font-bold uppercase tracking-[.22em] text-amber-300/90">
                Guia Fonético & Articulação
              </p>
              <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                {sel.phoneticGuide?.syllabicSeparation && (
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[.18em] text-stone-500">
                      Separação silábica
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm text-stone-100">{sel.phoneticGuide.syllabicSeparation}</dd>
                  </div>
                )}
                {sel.phoneticGuide?.audioSimulatedText && (
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[.18em] text-stone-500">
                      Ênfase tônica
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm text-amber-200">{sel.phoneticGuide.audioSimulatedText}</dd>
                  </div>
                )}
                {sel.phoneticGuide?.pronunciationSimulation && (
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[.18em] text-stone-500">
                      Leitura falada
                    </dt>
                    <dd className="mt-0.5 text-sm text-stone-200">{sel.phoneticGuide.pronunciationSimulation}</dd>
                  </div>
                )}
                {sel.phoneticGuide?.portugueseComparison && (
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[.18em] text-stone-500">
                      Comparação em português
                    </dt>
                    <dd className="mt-0.5 text-sm text-stone-200">{sel.phoneticGuide.portugueseComparison}</dd>
                  </div>
                )}
              </dl>
              {sel.phoneticGuide?.soundExplanation && sel.phoneticGuide.soundExplanation.trim() !== "" && (
                <p className="mt-3 border-t border-red-950/60 pt-2.5 text-xs italic leading-relaxed text-stone-400">
                  {sel.phoneticGuide.soundExplanation}
                </p>
              )}
            </section>

            <section className="space-y-4">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[.22em] text-red-400">
                  Significado literal (etimologia)
                </h4>
                <p className="mt-1 text-base leading-relaxed text-stone-100">{sel.literalMeaning}</p>
              </div>
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-[.22em] text-red-400">
                  Sentido cultural e histórico
                </h4>
                <p className="mt-1 text-base leading-relaxed text-stone-200">{sel.culturalMeaning}</p>
              </div>
              {temUsoDireto(sel.spiritualMeaning) && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-[.22em] text-red-400">
                    Leitura espiritual & fronteira tradicional
                  </h4>
                  <p className="mt-1 text-base leading-relaxed text-stone-200">{sel.spiritualMeaning}</p>
                </div>
              )}
              {temUsoDireto(sel.relevanceToTradition) && (
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-[.22em] text-red-400">
                    Relevância na tradição da casa
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-stone-300">{sel.relevanceToTradition}</p>
                </div>
              )}
            </section>

            <dl className="grid gap-4 border-t border-red-900/40 pt-5 sm:grid-cols-2">
              <div className="rounded-xl border border-red-950/70 bg-black/55 p-4">
                <dt className="text-[10px] font-bold uppercase tracking-[.2em] text-red-400">Contexto histórico</dt>
                <dd className="mt-1 text-sm leading-relaxed text-stone-300">{sel.historicalContext}</dd>
              </div>
              <div className="rounded-xl border border-red-950/70 bg-black/55 p-4">
                <dt className="text-[10px] font-bold uppercase tracking-[.2em] text-red-400">Evolução da palavra</dt>
                <dd className="mt-1 text-sm leading-relaxed text-stone-300">{sel.wordEvolution}</dd>
              </div>
              <div className="rounded-xl border border-red-950/70 bg-black/55 p-4 sm:col-span-2">
                <dt className="text-[10px] font-bold uppercase tracking-[.2em] text-red-400">Uso contemporâneo</dt>
                <dd className="mt-1 text-sm leading-relaxed text-stone-300">{sel.currentUsageInBrazil}</dd>
              </div>
            </dl>

            {sel.examplesOfUse && sel.examplesOfUse.length > 0 && (
              <section className="space-y-2 border-t border-red-900/40 pt-4">
                <h4 className="text-[11px] font-bold uppercase tracking-[.22em] text-red-400">Exemplos e ocorrências</h4>
                <ul className="space-y-2">
                  {sel.examplesOfUse.map((ex, idx) => (
                    <li
                      key={idx}
                      className="border-l-2 border-amber-500/40 pl-3 font-serif text-sm italic leading-relaxed text-stone-200"
                    >
                      “{ex}”
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {sel.relatedWords && sel.relatedWords.length > 0 && (
              <section className="border-t border-red-900/40 pt-4">
                <h4 className="text-[11px] font-bold uppercase tracking-[.22em] text-stone-400">
                  Vocábulos relacionados (clique para navegar)
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {sel.relatedWords.map((rw) => (
                    <button
                      key={rw}
                      type="button"
                      onClick={() => abrirPalavraRelacionada(rw)}
                      className="rounded-md border border-red-900/60 bg-black/60 px-3 py-1 text-xs text-stone-200 transition hover:border-red-400 hover:bg-red-950/40 hover:text-white"
                    >
                      {rw}
                    </button>
                  ))}
                </div>
              </section>
            )}

            <footer className="border-t border-red-950/70 pt-3 text-xs italic text-stone-500">
              Fonte bibliográfica / acervo: {sel.historicalSource}
            </footer>
          </article>
        )}
      </div>
    </div>
  );
}

const ENT_REINO_LABEL: Record<string, string> = {
  encruzilhada: "Reino das Encruzilhadas",
  cruzeiro: "Reino dos Cruzeiros",
  cruzeiros: "Reino dos Cruzeiros",
  matas: "Reino das Matas",
  cemiterio: "Kalunga Pequena (Cemitério)",
  almas: "Reino das Almas",
  lira: "Reino da Lira",
  praia: "Kalunga Grande (Praia)",
};
const ENT_FILTRO_REINOS = [
  { id: "all", label: "Todos", cor: "#ff6a2a", corClara: "#ffa25e" },
  { id: "encruzilhada", label: "Encruzilhadas", cor: "#dc2626", corClara: "#f87171" },
  { id: "cruzeiro", label: "Cruzeiros", cor: "#7e22ce", corClara: "#c084fc" },
  { id: "matas", label: "Matas", cor: "#15803d", corClara: "#4ade80" },
  { id: "cemiterio", label: "Kalunga Pequena", cor: "#57534e", corClara: "#a8a29e" },
  { id: "almas", label: "Almas", cor: "#1d4ed8", corClara: "#60a5fa" },
  { id: "lira", label: "Lira", cor: "#b45309", corClara: "#fbbf24" },
  { id: "praia", label: "Praia", cor: "#0f766e", corClara: "#2dd4bf" },
];

const ENT_ORDEM_REINOS = ["encruzilhada", "cruzeiro", "matas", "cemiterio", "almas", "lira", "praia"];
const ENT_INDICE_ORIGINAL = new Map(ancestralEntities.map((e, i) => [e.id, i]));
const normReino = (r: string) => (r === "cruzeiros" ? "cruzeiro" : r);
const entidadesOrdenadas = [...ancestralEntities].sort((a, b) => {
  const ra = ENT_ORDEM_REINOS.indexOf(normReino(a.primaryKingdom));
  const rb = ENT_ORDEM_REINOS.indexOf(normReino(b.primaryKingdom));
  if (ra !== rb) return ra - rb;
  if (a.type !== b.type) return a.type === "exu" ? -1 : 1;
  return (ENT_INDICE_ORIGINAL.get(a.id) ?? 0) - (ENT_INDICE_ORIGINAL.get(b.id) ?? 0);
});
const imgEntidade = (ent: (typeof ancestralEntities)[number]) => KINGDOM_IMGS[ent.primaryKingdom] || "/reino_almas.jpg";
const corReino = (id: string) =>
  ENT_FILTRO_REINOS.find((f) => f.id === id || (id === "cruzeiros" && f.id === "cruzeiro")) || ENT_FILTRO_REINOS[0];

// Simbolo sagrado de cada guardiao, escolhido dos 22 da casa pelo fundamento (nome + titulo)
const SIMBOLO_REGRAS: [string, RegExp][] = [
  ["ubixaba", /soberano|soberana/],
  ["tecoara_itaiuba", /dinheiro|ouro|moeda|jogo|sorte|comércio|comercio|fortuna/],
  ["suguaraiy", /cabaré|cabare|sedução|magnetismo|luxo/],
  ["teo", /caveira|catacumb|kalunga pequena|cemitério|ossos/],
  ["anhangarata", /inferno|forno|fogo|chama|brasa/],
  ["ybytu", /ventania|vento/],
  ["pytuna", /meia-noite|meia noite|madrugada/],
  ["guarini", /guerra|combate|demanda|justiça/],
  ["iaguara", /pantera|morcego|fera|onça|animais/],
  ["posanongara", /cura|curador|hospital|remédio|raizeiro|poção/],
  ["y", /maré|mar |rio|cachoeira|água|praia|onda|lodo|cais|marinheiro|kalunga grande/],
  ["ita", /pedra|rocha|serra|montanha|pedreira/],
  ["kaa", /mata|floresta|árvore|folha|figueira|mangueira|campina|parque/],
  ["koaracy", /oriente|sol |triunfo/],
  ["kuia", /ferro|navalha|tridente|objeto/],
  ["abauna", /ancestral|quilombo|kirombo|resistência/],
  ["ysoko", /transformação|renascimento/],
];
function simboloDaEntidade(ent: (typeof ancestralEntities)[number]) {
  const texto = `${ent.name} ${ent.meaning}`.toLowerCase();
  for (const [simId, re] of SIMBOLO_REGRAS) {
    if (re.test(texto)) {
      const s = sacredSymbols22.find((x) => x.id === simId);
      if (s) return s;
    }
  }
  const cand = sacredSymbols22.filter((s) => s.kingdomResonance.includes(normReino(ent.primaryKingdom)));
  const pool = cand.length ? cand : sacredSymbols22;
  const hash = ent.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return pool[hash % pool.length];
}
function EntidadeMedalhao({ ent, size = 44, porGenero = false }: { ent: (typeof ancestralEntities)[number]; size?: number; porGenero?: boolean }) {
  const sym = simboloDaEntidade(ent);
  const corBase = corReino(ent.primaryKingdom);
  const corGenero = ent.type === "exu" ? "#f87171" : "#c084fc";
  const cor = porGenero ? corGenero : corBase.corClara;
  const filtroGenero = !porGenero
    ? "invert(1)"
    : ent.type === "exu"
      ? "invert(1) sepia(1) saturate(4) hue-rotate(-32deg) brightness(.98)"
      : "invert(1) sepia(1) saturate(3.2) hue-rotate(215deg) brightness(.98)";
  return (
    <span
      className="relative block shrink-0 select-none overflow-hidden rounded-full bg-black/90 shadow-[0_0_16px_rgba(0,0,0,.85)]"
      title={`${ent.name} — símbolo ${sym.name}`}
      style={{ width: size, height: size, border: `2px solid ${cor}aa` }}
    >
      <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full p-[16%]" style={{ color: cor }} aria-hidden="true">
        {renderKingdomDataSymbol(normReino(ent.primaryKingdom), 1.4)}
      </svg>
      <img
        src={sym.file}
        alt={sym.name}
        className="absolute inset-0 h-full w-full object-contain p-[14%]"
        style={{ filter: filtroGenero }}
        onError={(e) => { e.currentTarget.style.display = "none"; }}
      />
    </span>
  );
}

function EntidadesView({ selInicialId, entidadeLiberada, previaGratuita = false, onVerPlanos }: { selInicialId?: string | null; entidadeLiberada: (entityId: string) => boolean; previaGratuita?: boolean; onVerPlanos?: () => void }) {
  const [q, setQ] = useState("");
  const [selId, setSelId] = useState<string | null>(selInicialId ?? entidadesOrdenadas[0]?.id ?? null);
  const [reinoFiltro, setReinoFiltro] = useState("all");
  const [tipoFiltro, setTipoFiltro] = useState<"all" | "exu" | "pombagira">("all");
  const [detalheAberto, setDetalheAberto] = useState(false);

  useEffect(() => {
    if (!detalheAberto) return;
    // Ficha mobile é página inteira (sem sobreposição): volta pro topo
    // e fecha sozinha se a tela virar tamanho de computador.
    window.scrollTo({ top: 0 });
    const mq = window.matchMedia("(min-width: 768px)");
    const aoMudar = () => {
      if (mq.matches) setDetalheAberto(false);
    };
    mq.addEventListener("change", aoMudar);
    return () => mq.removeEventListener("change", aoMudar);
  }, [detalheAberto]);

  const baseEntidades = entidadesOrdenadas.filter((e) => entidadeLiberada(e.id));
  const catalogoCompleto = baseEntidades.length >= ancestralEntities.length;
  const normBusca = (texto: string) => texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const filtradas = baseEntidades.filter((e) => {
    const needle = normBusca(q.trim());
    const hay = normBusca(
      [
        e.name,
        e.meaning,
        e.description,
        e.beverage,
        e.offerings,
        ...(e.herbs || []),
        e.primaryKingdom,
        ...(e.secondaryKingdoms || []),
      ].join(" ")
    );
    const tokens = needle.split(/\s+/).filter((t) => t.length > 2);
    const matchQ =
      !needle ||
      (tokens.length > 0 ? tokens.every((t) => hay.includes(t)) : hay.includes(needle));
    // Fundamento de cruzamento: o guardião responde tanto pelo reino principal
    // quanto pelos reinos que ele cruza (ex.: Pombagira das Encruzilhadas das Matas).
    const matchReino =
      reinoFiltro === "all" ||
      normReino(e.primaryKingdom) === reinoFiltro ||
      (e.secondaryKingdoms || []).some((k) => normReino(k) === reinoFiltro);
    const matchTipo = tipoFiltro === "all" || e.type === tipoFiltro;
    return matchQ && matchReino && matchTipo;
  });

  const sel = filtradas.find((e) => e.id === selId) || filtradas[0] || null;
  const filtrando = q.trim() !== "" || reinoFiltro !== "all" || tipoFiltro !== "all";

  const selecionar = (ent: (typeof ancestralEntities)[number]) => {
    setSelId(ent.id);
    // No desktop a ficha fica grudada do lado. No celular/app abre uma
    // página só da entidade, no lugar da lista, rolando normal.
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) {
      setDetalheAberto(true);
    }
  };
  const limparFiltros = () => {
    setQ("");
    setReinoFiltro("all");
    setTipoFiltro("all");
  };

  const linha = (ent: (typeof ancestralEntities)[number]) => {
    const cor = corReino(ent.primaryKingdom);
    const ativo = !!sel && sel.id === ent.id;
    return (
      <button
        key={ent.id}
        type="button"
        onClick={() => selecionar(ent)}
        className="group relative flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-xl border bg-black/80 p-2.5 text-left shadow-lg transition-all hover:border-red-400/70 md:p-3"
        style={ativo ? { borderColor: cor.corClara, background: `${cor.cor}26` } : { borderColor: "rgba(255,106,42,.22)" }}
      >
        <img src={imgEntidade(ent)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 brightness-[.55] sepia-[.35] transition duration-500 group-hover:opacity-45" />
        <span className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/35" />
        <span className="relative z-10 flex w-full items-center gap-3">
          <span className="w-1.5 shrink-0 self-stretch rounded-full" style={{ background: cor.cor }} />
          <EntidadeMedalhao ent={ent} size={46} />
          <span className="min-w-0 flex-1">
            <span className="block truncate font-serif text-[15px] font-bold leading-tight text-white sm:text-base md:text-lg" style={{ textShadow: "0 2px 8px #000" }}>{ent.name}</span>
            <span className="mt-0.5 hidden truncate text-sm italic leading-snug text-stone-300 min-[420px]:block">{ent.meaning}</span>
          </span>
          <span className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${ent.type === "exu" ? "border-red-500/70 bg-red-950/85 text-red-200" : "border-purple-400/70 bg-purple-950/85 text-purple-100"}`}>
            {ent.type === "exu" ? "Compadre" : "Comadre"}
          </span>
        </span>
      </button>
    );
  };

  const detalheConteudo = sel ? (
    <>
          <div className="relative h-52 overflow-hidden sm:h-60 md:h-64">
            <img
              src={imgEntidade(sel)}
              alt={sel.name}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ filter: "brightness(.62) sepia(.45) hue-rotate(-16deg) saturate(1.3) contrast(1.2)" }}
              onError={(e) => {
                const t = e.currentTarget;
                if (!t.dataset.fbk) {
                  t.dataset.fbk = "1";
                  t.src = KINGDOM_IMGS[sel.primaryKingdom] || "/reino_almas.jpg";
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 px-6 pb-5 pt-6 text-center md:px-10">
              <div className="mb-2 flex justify-center">
                <EntidadeMedalhao ent={sel} size={66} />
              </div>
              <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
                <span className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest ${sel.type === "exu" ? "border-red-500/70 bg-red-950/85 text-red-200" : "border-purple-400/70 bg-purple-950/85 text-purple-100"}`}>
                  {sel.type === "exu" ? "Compadre" : "Comadre"}
                </span>
                <span className="rounded-full border border-red-500/60 bg-black/80 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-red-200">
                  {ENT_REINO_LABEL[sel.primaryKingdom] || sel.primaryKingdom}
                </span>
                <span className="rounded-full border border-amber-500/60 bg-black/80 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-amber-200" title={simboloDaEntidade(sel).subtitle}>
                  Símbolo · {simboloDaEntidade(sel).name}
                </span>
              </div>
              <h3 className="font-serif text-[22px] font-bold leading-tight text-white sm:text-2xl md:text-3xl" style={{ textShadow: "0 3px 16px #000" }}>{sel.name}</h3>
              <p className="mt-1.5 text-base italic text-amber-100 md:text-lg" style={{ textShadow: "0 2px 10px #000" }}>{sel.meaning}</p>
            </div>
          </div>

          <div className="space-y-5 p-4 sm:p-6 md:p-8">
            <p className="whitespace-pre-line text-base leading-relaxed text-stone-100 md:text-lg">{sel.description}</p>

            {(sel.personalityArchetype || sel.ancestralRootRole || sel.oracleVoice) && (
              <div className="space-y-3 rounded-xl border border-red-900/50 bg-black/70 p-5 text-base leading-relaxed md:text-lg">
                {sel.personalityArchetype && (
                  <p>
                    <strong className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-widest text-amber-300">Jeito de cabeça</strong>
                    <span className="text-stone-200">{sel.personalityArchetype}</span>
                  </p>
                )}
                {sel.ancestralRootRole && (
                  <p>
                    <strong className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-widest text-purple-300">Raiz Ancestral &amp; Coroa</strong>
                    <span className="text-stone-200">{sel.ancestralRootRole}</span>
                  </p>
                )}
                {sel.oracleVoice && (
                  <p className="border-t border-red-900/50 pt-3">
                    <strong className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Voz Oracular</strong>
                    <span className="font-serif italic text-amber-100">&ldquo;{sel.oracleVoice}&rdquo;</span>
                  </p>
                )}
              </div>
            )}

            <div className="grid gap-3 text-left text-base leading-relaxed md:grid-cols-2 md:text-lg">
              <div className="rounded-xl border border-red-900/50 bg-black/60 p-4">
                <p className="mb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Bebida Sagrada</p>
                <p className="text-stone-100">{sel.beverage}</p>
              </div>
              <div className="rounded-xl border border-red-900/50 bg-black/60 p-4">
                <p className="mb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Fumo Ritual</p>
                <p className="text-stone-100">{sel.smoke}</p>
              </div>
              <div className="rounded-xl border border-red-900/50 bg-black/60 p-4 md:col-span-2">
                <p className="mb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Oferendas &amp; Firmatura</p>
                <p className="text-stone-100">{sel.offerings}</p>
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Ervas</p>
              <div className="flex flex-wrap gap-2">
                {(sel.herbs || []).map((h) => (
                  <span key={h} className="rounded-full border border-red-500/50 bg-red-950/70 px-3.5 py-1.5 text-sm font-semibold text-red-100 md:text-base">{h}</span>
                ))}
              </div>
            </div>

            {(sel.secondaryKingdoms || []).length > 0 && (
              <p className="text-base italic leading-relaxed text-stone-300 md:text-lg">
                <strong className="font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Reinos de passagem: </strong>
                {(sel.secondaryKingdoms || []).map((k) => ENT_REINO_LABEL[k] || k).join(" · ")}
              </p>
            )}
          </div>
    </>
  ) : null;

  // Página exclusiva de celular/app: a ficha ocupa a tela inteira no
  // lugar da lista, com rolagem normal da página (nada fixo/sobreposto).
  if (detalheAberto && sel) {
    return (
      <div className="space-y-4 md:hidden">
        <button
          type="button"
          onClick={() => setDetalheAberto(false)}
          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-red-500/45 bg-black/85 px-4 py-3.5 text-left shadow-lg"
        >
          <span className="font-serif text-sm font-bold uppercase tracking-[.18em] text-white">← Voltar para a lista</span>
          <span className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${sel.type === "exu" ? "border-red-500/70 bg-red-950/85 text-red-200" : "border-purple-400/70 bg-purple-950/85 text-purple-100"}`}>
            {sel.type === "exu" ? "Compadre" : "Comadre"}
          </span>
        </button>

        <div className="relative h-44 overflow-hidden rounded-2xl border border-red-500/45 shadow-2xl">
          <img
            src={imgEntidade(sel)}
            alt={sel.name}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: "brightness(.62) sepia(.45) hue-rotate(-16deg) saturate(1.3) contrast(1.2)" }}
            onError={(e) => {
              const t = e.currentTarget;
              if (!t.dataset.fbk) {
                t.dataset.fbk = "1";
                t.src = KINGDOM_IMGS[sel.primaryKingdom] || "/reino_almas.jpg";
              }
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-4">
            <EntidadeMedalhao ent={sel} size={56} />
            <div className="min-w-0 pb-0.5">
              <h3 className="font-serif text-[21px] font-bold leading-tight text-white" style={{ textShadow: "0 2px 10px #000" }}>{sel.name}</h3>
              <p className="mt-0.5 text-sm italic leading-snug text-amber-100" style={{ textShadow: "0 2px 8px #000" }}>{sel.meaning}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-red-500/60 bg-black/80 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-red-200">
            {ENT_REINO_LABEL[sel.primaryKingdom] || sel.primaryKingdom}
          </span>
          <span className="rounded-full border border-amber-500/60 bg-black/80 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-widest text-amber-200" title={simboloDaEntidade(sel).subtitle}>
            Símbolo · {simboloDaEntidade(sel).name}
          </span>
        </div>

        <div className="space-y-4 rounded-2xl border border-red-500/45 bg-black/85 p-4 shadow-2xl">
          <p className="whitespace-pre-line text-base leading-relaxed text-stone-100">{sel.description}</p>

          {(sel.personalityArchetype || sel.ancestralRootRole || sel.oracleVoice) && (
            <div className="space-y-3 rounded-xl border border-red-900/50 bg-black/70 p-4 text-base leading-relaxed">
              {sel.personalityArchetype && (
                <p>
                  <strong className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-widest text-amber-300">Jeito de cabeça</strong>
                  <span className="text-stone-200">{sel.personalityArchetype}</span>
                </p>
              )}
              {sel.ancestralRootRole && (
                <p>
                  <strong className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-widest text-purple-300">Raiz Ancestral &amp; Coroa</strong>
                  <span className="text-stone-200">{sel.ancestralRootRole}</span>
                </p>
              )}
              {sel.oracleVoice && (
                <p className="border-t border-red-900/50 pt-3">
                  <strong className="mb-1 block font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Voz Oracular</strong>
                  <span className="font-serif italic text-amber-100">&ldquo;{sel.oracleVoice}&rdquo;</span>
                </p>
              )}
            </div>
          )}

          <div className="rounded-xl border border-red-900/50 bg-black/60 p-4">
            <p className="mb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Bebida Sagrada</p>
            <p className="text-stone-100">{sel.beverage}</p>
          </div>
          <div className="rounded-xl border border-red-900/50 bg-black/60 p-4">
            <p className="mb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Fumo Ritual</p>
            <p className="text-stone-100">{sel.smoke}</p>
          </div>
          <div className="rounded-xl border border-red-900/50 bg-black/60 p-4">
            <p className="mb-1 font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Oferendas &amp; Firmatura</p>
            <p className="text-stone-100">{sel.offerings}</p>
          </div>

          <div>
            <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Ervas</p>
            <div className="flex flex-wrap gap-2">
              {(sel.herbs || []).map((h) => (
                <span key={h} className="rounded-full border border-red-500/50 bg-red-950/70 px-3.5 py-1.5 text-sm font-semibold text-red-100">{h}</span>
              ))}
            </div>
          </div>

          {(sel.secondaryKingdoms || []).length > 0 && (
            <p className="text-base italic leading-relaxed text-stone-300">
              <strong className="font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">Reinos de passagem: </strong>
              {(sel.secondaryKingdoms || []).map((k) => ENT_REINO_LABEL[k] || k).join(" · ")}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setDetalheAberto(false)}
          className="w-full cursor-pointer rounded-2xl bg-gradient-to-b from-red-700 to-red-900 px-6 py-4 font-serif text-sm font-bold uppercase tracking-[.22em] text-white shadow-lg shadow-red-900/50 transition hover:brightness-125"
        >
          ← Voltar para a lista
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar guardião pelo nome ou fundamento..." className="w-full rounded-full border border-red-500/50 bg-[#120504] px-5 py-3.5 text-base text-stone-100 outline-none focus:border-red-400" />

      <div className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 md:flex-wrap md:justify-center md:overflow-visible">
        {ENT_FILTRO_REINOS.filter((f) => f.id !== "all").map((f) => {
          const ativo = reinoFiltro === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setReinoFiltro(ativo ? "all" : f.id)}
              title={ativo ? "Ver o catálogo inteiro" : `Ver ${ENT_REINO_LABEL[f.id]}`}
              className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3 py-1.5 font-serif text-[11px] font-bold uppercase tracking-[.14em] transition-all sm:px-4 sm:py-2 sm:text-[13px]"
              style={
                ativo
                  ? { background: "linear-gradient(180deg,#8f0f04,#4d0502)", color: "#fff", borderColor: "#ff6a2a" }
                  : { background: "rgba(8,2,1,.85)", color: "#d8c9a8", borderColor: "rgba(255,106,42,.35)" }
              }
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setTipoFiltro(tipoFiltro === "exu" ? "all" : "exu")}
          title="Ver só os Exus"
          className="cursor-pointer rounded-full border px-5 py-2 font-serif text-xs font-bold uppercase tracking-[.22em] transition-all"
          style={
            tipoFiltro === "exu"
              ? { background: "linear-gradient(180deg,#8f0f04,#4d0502)", color: "#fff", borderColor: "#ff6a2a" }
              : { background: "rgba(8,2,1,.85)", color: "#e8b4ac", borderColor: "rgba(220,38,38,.45)" }
          }
        >
          Compadres
        </button>
        <button
          type="button"
          onClick={() => setTipoFiltro(tipoFiltro === "pombagira" ? "all" : "pombagira")}
          title="Ver só as Pombagiras"
          className="cursor-pointer rounded-full border px-5 py-2 font-serif text-xs font-bold uppercase tracking-[.22em] transition-all"
          style={
            tipoFiltro === "pombagira"
              ? { background: "linear-gradient(180deg,#4c1d95,#2e1065)", color: "#fff", borderColor: "#a78bfa" }
              : { background: "rgba(8,2,1,.85)", color: "#c9b8e8", borderColor: "rgba(167,139,250,.35)" }
          }
        >
          Comadres
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <p className="text-base italic text-stone-300">
          {filtrando ? (
            <>
              {filtradas.length} {filtradas.length === 1 ? "guardião" : "guardiões"} (de {baseEntidades.length} liberados para você)
            </>
          ) : !catalogoCompleto ? (
            <>
              {baseEntidades.length} entidades liberadas para você <span className="not-italic text-stone-500">(de {ancestralEntities.length} no catálogo{previaGratuita ? " — prévia gratuita" : ""})</span>
            </>
          ) : (
            <>
              {ancestralEntities.length} guardiões nos 7 Reinos · {ancestralEntities.filter((e) => e.type === "exu").length} Compadres · {ancestralEntities.filter((e) => e.type === "pombagira").length} Comadres
            </>
          )}
        </p>
        {filtrando && (
          <button type="button" onClick={limparFiltros} className="text-sm font-mono font-bold text-red-300 underline-offset-4 hover:underline cursor-pointer">
            Limpar filtros
          </button>
        )}
        {!catalogoCompleto && onVerPlanos && (
          <button type="button" onClick={onVerPlanos} className="text-sm font-mono font-bold text-red-300 underline-offset-4 hover:underline cursor-pointer">
            Ver planos
          </button>
        )}
      </div>

      <p className="text-center text-sm italic text-stone-400 md:hidden">Toque num guardião para abrir a ficha completa.</p>
      <div className="grid items-start gap-4 sm:gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {sel ? (
        <div className="hidden md:block order-2 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-red-500/45 bg-black/85 shadow-2xl">
          {detalheConteudo}
        </div>
      ) : (
        <div className="order-1 hidden md:block rounded-2xl border border-red-500/45 bg-black/85 p-8 text-center shadow-2xl md:order-2 md:sticky md:top-24">
          <p className="text-base italic text-stone-300 md:text-lg">Nenhuma entidade encontrada para os filtros selecionados.</p>
          <button type="button" onClick={limparFiltros} className="mt-4 rounded-full border border-red-500/70 bg-red-950/80 px-5 py-2.5 font-mono text-xs font-bold text-red-100 transition hover:bg-red-900/80 cursor-pointer">
            Limpar filtros
          </button>
        </div>
      )}

        <div className="order-2 space-y-8 md:order-1">
          {(reinoFiltro !== "all" && ENT_REINO_LABEL[reinoFiltro]
            ? [[reinoFiltro, filtradas] as const]
            : ENT_ORDEM_REINOS.map((rid) =>
                [rid, filtradas.filter((e) => normReino(e.primaryKingdom) === rid)] as const
              )
          ).map(([rid, doReino]) => {
            if (!doReino.length) return null;
            const cor = corReino(rid);
            const compadres = doReino.filter((e) => e.type === "exu");
            const comadres = doReino.filter((e) => e.type === "pombagira");
            return (
              <section key={rid} className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 shrink-0 rotate-45" style={{ background: cor.cor }} />
                  <h4 className="min-w-0 font-serif text-base font-bold uppercase leading-tight tracking-[.16em] text-stone-100 sm:text-lg md:text-xl">{ENT_REINO_LABEL[rid]}</h4>
                  <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-widest text-stone-500">{doReino.length} guardiões</span>
                  <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${cor.cor}99, transparent)` }} />
                </div>
                {compadres.length > 0 && (
                  <>
                    <p className="pt-1 font-mono text-[11px] font-bold uppercase tracking-[.3em] text-red-200/90">
                      Compadres <span className="text-stone-500">· {compadres.length}</span>
                    </p>
                    <div className="space-y-2">{compadres.map(linha)}</div>
                  </>
                )}
                {comadres.length > 0 && (
                  <>
                    <p className="pt-3 font-mono text-[11px] font-bold uppercase tracking-[.3em] text-purple-200/90">
                      Comadres <span className="text-stone-500">· {comadres.length}</span>
                    </p>
                    <div className="space-y-2">{comadres.map(linha)}</div>
                  </>
                )}
              </section>
            );
          })}
          {filtradas.length === 0 && <p className="py-6 text-center text-base italic text-stone-400">Nenhuma entidade encontrada para essa busca.</p>}
        </div>
      </div>
    </div>
  );
}

const WA_TATA = "https://wa.me/5551995749630?text=" + encodeURIComponent("Olá, Tata Andyrá! Quero agendar uma consulta no Oráculo das 7 Caídas.");
const WA_ROSA = "https://wa.me/5551996836128?text=" + encodeURIComponent("Olá, Rosa Kibolongonyo! Quero agendar uma consulta no Oráculo das 7 Caídas.");

const DEPOIMENTOS = [
  { src: "/depoimentos/dep-01.ogg", rotulo: "Depoimento 1" },
  { src: "/depoimentos/dep-02.ogg", rotulo: "Depoimento 2" },
  { src: "/depoimentos/dep-03.ogg", rotulo: "Depoimento 3" },
  { src: "/depoimentos/dep-04.ogg", rotulo: "Depoimento 4" },
  { src: "/depoimentos/dep-06.ogg", rotulo: "Depoimento 5" },
  { src: "/depoimentos/dep-07.ogg", rotulo: "Depoimento 6" },
  { src: "/depoimentos/dep-08.ogg", rotulo: "Depoimento 7" },
];

function FeedbackConsultaAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [idx, setIdx] = useState(0);
  const [duracao, setDuracao] = useState(0);
  const [atual, setAtual] = useState(0);
  const alternar = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) void a.play();
    else a.pause();
  };
  const selecionarDep = (i: number, autoplay: boolean) => {
    setIdx(i);
    setAtual(0);
    setDuracao(0);
    setPlaying(false);
    if (autoplay) {
      setTimeout(() => {
        const a = audioRef.current;
        if (a) void a.play().catch(() => {});
      }, 90);
    }
  };
  const fmt = (s: number) => {
    if (!isFinite(s) || s < 0) return "0:00";
    const m = Math.floor(s / 60);
    const ss = Math.floor(s % 60);
    return `${m}:${ss.toString().padStart(2, "0")}`;
  };
  const progresso = duracao > 0 ? (atual / duracao) * 100 : 0;
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-red-500/45 p-6 shadow-2xl md:p-8"
      style={{ background: "linear-gradient(135deg, rgba(42,7,2,.94) 0%, rgba(0,0,0,.96) 55%, rgba(26,4,20,.92) 100%)" }}
    >
      <div className="relative z-10 flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
        <div className="relative shrink-0">
          <span className={`fb-ring ${playing ? "on" : ""}`} aria-hidden="true" />
          <span className={`fb-ring fb-ring-2 ${playing ? "on" : ""}`} aria-hidden="true" />
          <button type="button" onClick={alternar} aria-label={playing ? "Pausar depoimento" : "Ouvir depoimento da consulta"} className="fb-play relative z-10">
            {playing ? (
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="block h-6 w-2 rounded-sm bg-current" />
                <span className="block h-6 w-2 rounded-sm bg-current" />
              </span>
            ) : (
              <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-current" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            )}
          </button>
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[.3em] text-red-300">Depoimentos de consulta</p>
          <h3 className="mt-1.5 font-serif text-2xl font-bold text-white">Ouça quem passou pela consulta</h3>
          <p className="mt-1 text-base italic leading-relaxed text-stone-300">
            Tocando agora: <strong className="not-italic text-amber-200">{DEPOIMENTOS[idx].rotulo}</strong> — aperte o play e ouça.
          </p>
          <div
            className="mt-4 h-2 w-full cursor-pointer rounded-full bg-stone-800"
            role="slider"
            aria-label="Progresso do áudio"
            aria-valuemin={0}
            aria-valuemax={Math.round(duracao)}
            aria-valuenow={Math.round(atual)}
            onClick={(e) => {
              const a = audioRef.current;
              if (!a || !duracao) return;
              const rect = e.currentTarget.getBoundingClientRect();
              a.currentTime = ((e.clientX - rect.left) / rect.width) * duracao;
            }}
          >
            <div className="h-full rounded-full bg-gradient-to-r from-red-700 via-orange-500 to-amber-400 transition-[width] duration-200" style={{ width: `${progresso}%` }} />
          </div>
          <div className="mt-2 flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-stone-400">
              {fmt(atual)} / {fmt(duracao)}
            </span>
            <span className={`fb-bars ${playing ? "on" : ""}`} aria-hidden="true">
              <span className="fb-bar" />
              <span className="fb-bar" />
              <span className="fb-bar" />
              <span className="fb-bar" />
              <span className="fb-bar" />
            </span>
          </div>
        </div>
      </div>
      <div className="relative z-10 mt-6 grid gap-2 sm:grid-cols-2">
        {DEPOIMENTOS.map((d, i) => (
          <button
            key={d.src}
            type="button"
            onClick={() => selecionarDep(i, true)}
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 text-left transition-all ${
              i === idx ? "border-amber-400/80 bg-amber-950/40 text-amber-100" : "border-red-900/40 bg-black/60 text-stone-300 hover:border-red-400/60 hover:text-white"
            }`}
          >
            <span className="font-mono text-xs font-bold text-red-300">{String(i + 1).padStart(2, "0")}</span>
            <span className="min-w-0 flex-1 truncate text-sm font-semibold">{d.rotulo}</span>
            {i === idx && playing && (
              <span className="fb-bars on shrink-0" aria-hidden="true">
                <span className="fb-bar" />
                <span className="fb-bar" />
                <span className="fb-bar" />
                <span className="fb-bar" />
                <span className="fb-bar" />
              </span>
            )}
          </button>
        ))}
      </div>
      <audio
        key={DEPOIMENTOS[idx].src}
        ref={audioRef}
        src={DEPOIMENTOS[idx].src}
        preload="metadata"
        onLoadedMetadata={(e) => setDuracao(e.currentTarget.duration)}
        onTimeUpdate={(e) => setAtual(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          if (idx < DEPOIMENTOS.length - 1) selecionarDep(idx + 1, true);
          else setPlaying(false);
        }}
      />
    </div>
  );
}

export default function App() {
  const [subscription, setSubscription] = useState<SubscriptionState>(() => {
    try {
      const saved = localStorage.getItem("quimbanda_subscription");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (verifySubscriptionSignature(parsed)) return parsed;
        localStorage.removeItem("quimbanda_subscription");
      }
    } catch (e) {}
    return {
      status: "inactive",
      plan: "free",
      planName: "Acesso Gratuito (Limitado)",
      expiresAt: new Date().toISOString(),
      userEmail: "",
      subscriberId: "GRATIS",
    };
  });
  const isSubscribed = verifySubscriptionSignature(subscription);
  const isAdmin = isSubscribed && subscription.plan === "master";
  const planPermissions = getPlanPermissions(subscription);

  const [view, setView] = useState<View>("inicio");
  const [kingdomId, setKingdomId] = useState("encruzilhada");
  const [comboK1, setComboK1] = useState("encruzilhada");
  const [comboK2, setComboK2] = useState("lira");
  const [comboFilter, setComboFilter] = useState("");
  const [chapterIdx, setChapterIdx] = useState(0);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isBookPdfModalOpen, setIsBookPdfModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [entidadeDestaque, setEntidadeDestaque] = useState<string | null>(null);

  useEffect(() => {
    applyDynamicSeoForTab(SEO_KEY[view]);
  }, [view]);

  // Transicao de fogo a cada troca de tela/link (dispara no clique, antes da troca)
  const [viewFire, setViewFire] = useState(false);
  const fireTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const viewAnteriorRef = useRef(view);
  const dispararFogo = () => {
    setViewFire(true);
    if (fireTimerRef.current) clearTimeout(fireTimerRef.current);
    fireTimerRef.current = setTimeout(() => setViewFire(false), 1080);
  };
  useLayoutEffect(() => {
    if (viewAnteriorRef.current === view) return;
    viewAnteriorRef.current = view;
    dispararFogo();
    window.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);
  useEffect(() => () => {
    if (fireTimerRef.current) clearTimeout(fireTimerRef.current);
  }, []);

  useEffect(() => {
    const checkIntegrity = () => {
      try {
        const saved = localStorage.getItem("quimbanda_subscription");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (!verifySubscriptionSignature(parsed)) {
            localStorage.removeItem("quimbanda_subscription");
            setSubscription({
              status: "inactive",
              plan: "free",
              planName: "Acesso Gratuito (Limitado)",
              expiresAt: new Date().toISOString(),
              userEmail: "",
              subscriberId: "GRATIS",
            });
          }
        }
      } catch (e) {}
    };
    window.addEventListener("storage", checkIntegrity);
    window.addEventListener("focus", checkIntegrity);
    const timer = setInterval(checkIntegrity, 15000);
    return () => {
      window.removeEventListener("storage", checkIntegrity);
      window.removeEventListener("focus", checkIntegrity);
      clearInterval(timer);
    };
  }, [subscription]);

  const updateSubscription = (newSub: SubscriptionState) => {
    if (newSub.status === "active" && verifySubscriptionSignature(newSub)) {
      setSubscription(newSub);
      try { localStorage.setItem("quimbanda_subscription", JSON.stringify(newSub)); } catch (e) {}
    } else {
      setSubscription({
        status: "inactive",
        plan: "free",
        planName: "Acesso Gratuito (Limitado)",
        expiresAt: new Date().toISOString(),
        userEmail: "",
        subscriberId: "GRATIS",
      });
      try { localStorage.removeItem("quimbanda_subscription"); } catch (e) {}
    }
  };

  const handleAdminCopy = (text: string, label = "Texto copiado com sucesso!") => {
    navigator.clipboard.writeText(text);
    setToast(label);
    setTimeout(() => setToast(null), 2800);
  };

  const showKingdom = (id: string) => {
    setKingdomId(id);
    setView("reinos");
    window.scrollTo({ top: 0 });
  };

  const NAV: Array<{ id: View; label: string }> = [
    { id: "inicio", label: "Início" },
    { id: "oraculo", label: "Oráculo" },
    { id: "reinos", label: "7 Reinos" },
    { id: "grimorio", label: "Tratado" },
    { id: "simbologia", label: "Simbologia" },
    { id: "lua", label: "Lua" },
    { id: "ervas", label: "Ervas" },
    { id: "dicionario", label: "Dicionário" },
    { id: "entidades", label: "Entidades" },
    { id: "consultas", label: "Consultas" },
  ];

  const activeKingdom = kingdomsData.find((k) => k.id === kingdomId) || kingdomsData[0];
  const activeCombo = kingdomCombinations28.find((c) => (c.k1 === comboK1 && c.k2 === comboK2) || (c.k1 === comboK2 && c.k2 === comboK1)) || kingdomCombinations28[0];
  const filteredCombinations = kingdomCombinations28.filter((c) => {
    if (!comboFilter.trim()) return true;
    const q = semAcento(comboFilter.toLowerCase().trim());
    return semAcento((c.title + " " + c.formula + " " + c.summary + " " + c.love + " " + c.financial + " " + c.spiritual).toLowerCase()).includes(q);
  });
  const activeChapter = historyChapters[chapterIdx] || historyChapters[0];
  const chapterLocked = false; // Tratado livre e gratuito para todos

  return (
    <div className="flex min-h-screen flex-col bg-transparent font-sans text-stone-100 selection:bg-red-600/30 selection:text-white">
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10"
        style={{
          backgroundImage: `url(${VIEW_BG[view]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(.38) contrast(1.25) sepia(.55) hue-rotate(-18deg) saturate(1.35)",
          transition: "opacity .45s ease",
        }}
      />

      <header
        className="relative z-20 flex flex-wrap items-center justify-between gap-4 px-6 py-5 md:px-11"
        style={{ background: "linear-gradient(180deg, rgba(0,0,0,.94), rgba(0,0,0,.6))", borderBottom: "1px solid rgba(255,106,42,.18)" }}
        onPointerDownCapture={(e) => {
          if ((e.target as HTMLElement).closest("nav button, nav a")) dispararFogo();
        }}
      >
        <div className="flex flex-col justify-center">
          <h1 className="font-serif text-lg font-bold tracking-[.32em] text-white" style={{ textShadow: "0 2px 12px #000" }}>YPYKUÉRA</h1>
          <p className="mt-1 text-sm italic text-stone-300">Quimbanda · Família Ka'auna</p>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => setView(n.id)}
              className={`cursor-pointer bg-transparent px-0 py-1 text-[12px] font-semibold uppercase tracking-[.26em] transition-colors ${view === n.id ? "text-white" : "text-stone-300 hover:text-red-300"}`}
              style={{ borderBottom: view === n.id ? "1px solid #ff5a14" : "1px solid transparent" }}
            >
              {n.label}
            </button>
          ))}
          <button
            onClick={() => setView("tata")}
            className={`cursor-pointer bg-transparent px-0 py-1 text-[12px] font-semibold uppercase tracking-[.26em] transition-colors ${view === "tata" ? "text-white" : "text-red-200 hover:text-red-300"}`}
            style={{ borderBottom: view === "tata" ? "1px solid #ff5a14" : "1px solid transparent" }}
          >
            Área do Tata
          </button>
          <button
            onClick={() => setIsSubscriptionModalOpen(true)}
            className="cursor-pointer bg-transparent px-0 py-1 text-[12px] font-semibold uppercase tracking-[.26em] text-stone-300 transition-colors hover:text-red-300"
          >
            Planos
          </button>
        </nav>
      </header>
      <OfflineIndicator />

      {toast && (
        <div className="relative z-20 border-b border-red-500/50 bg-red-950/80 px-6 py-2.5 text-center text-sm font-semibold text-red-100">{toast}</div>
      )}

      {viewFire && (
        <div className="view-fire-v2" aria-hidden="true">
          <div className="vf-wall" />
          <div className="vf-glow-top" />
          {Array.from({ length: 56 }).map((_, i) => (
            <span
              key={i}
              className="vf-ember"
              style={{ left: `${(i * 37) % 100}%`, width: 3 + (i % 5), height: 3 + (i % 5), animationDelay: `${(i % 9) * 0.07}s`, animationDuration: `${0.95 + (i % 5) * 0.12}s` }}
            />
          ))}
        </div>
      )}
      <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 py-8">
        {view === "inicio" && (
          <div className="space-y-14">
            <section className="relative overflow-hidden rounded-2xl border border-red-900/60 shadow-2xl">
              <img src="/reino_cemiterio.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" style={{ filter: "brightness(.52) sepia(.55) hue-rotate(-18deg) saturate(1.35) contrast(1.25)" }} />
              <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,.94) 0%, rgba(0,0,0,.82) 46%, rgba(0,0,0,.35) 72%, transparent 92%), linear-gradient(180deg, rgba(2,0,0,.7), rgba(10,1,0,.35) 45%, #030202)" }} />
              <div className="pointer-events-none absolute left-1/2 top-[44%] h-[600px] w-[min(1040px,96vw)] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,.94) 0%, rgba(0,0,0,.86) 44%, rgba(0,0,0,.55) 66%, transparent 78%)", filter: "blur(3px)", zIndex: 2 }} />
              <EmbersCanvas className="pointer-events-none absolute inset-0 z-[3] h-full w-full" />
              <svg className="mv-roots pointer-events-none absolute left-0 top-0 z-[4] h-[230px] w-full" viewBox="0 0 1440 230" preserveAspectRatio="xMidYMin slice" fill="none" stroke="#120202" strokeWidth="5" aria-hidden="true">
                <path d="M-5,6 C240,52 460,0 700,34 C940,66 1180,10 1445,48" />
                <path d="M150,2 C178,74 132,118 182,196 M520,10 C548,80 506,124 552,202 M980,6 C954,76 1004,120 962,198 M1300,12 C1274,82 1320,122 1280,196" strokeWidth="3.4" />
                <path d="M182,196 C210,168 234,176 254,152 M552,202 C578,174 602,182 622,158 M962,198 C936,170 912,178 892,154 M1280,196 C1254,168 1230,176 1210,152" strokeWidth="2.2" />
              </svg>
              <div className="absolute left-6 top-1/2 z-[6] hidden -translate-y-1/2 rotate-180 font-serif text-[12px] tracking-[.9em] text-white/40 [writing-mode:vertical-rl] lg:block">RAIZ · TERRA · ENCRUZILHADA</div>
              <div className="absolute right-6 top-1/2 z-[6] hidden -translate-y-1/2 font-serif text-[12px] tracking-[.9em] text-white/40 [writing-mode:vertical-rl] lg:block">7 REINOS · 7 CAÍDAS · 1 COROA</div>
              <div className="relative z-[6] flex flex-col items-center px-6 py-10 text-center">
                <SevenStarFire size={262} />
                <p className="mt-6 text-[12px] font-semibold uppercase tracking-[.5em] text-red-400">Família Ka'auna · Quimbanda Ypykuéra</p>
                <h2 className="mt-3 font-serif text-4xl font-black leading-none text-white md:text-6xl" style={{ textShadow: "0 3px 0 #000, 0 6px 26px #000" }}>
                  QUIMBANDA
                  <span className="mt-2 block text-3xl tracking-[.14em] md:text-5xl" style={{ color: "transparent", WebkitTextStroke: "1.6px #fff" }}>YPYKUÉRA</span>
                </h2>
                <p className="mt-4 max-w-2xl text-lg italic leading-relaxed text-stone-200" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                  Quimbanda de raiz, sem enfeite: <strong className="text-red-300">você conhece sua raiz e os guardiões da sua coroa.</strong>
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  <button onClick={() => setView("grimorio")} className="bg-gradient-to-b from-red-700 to-red-900 px-8 py-3.5 font-serif text-sm font-bold uppercase tracking-[.22em] text-white shadow-lg shadow-red-900/50 transition hover:brightness-125">
                    Tratado
                  </button>
                  <button onClick={() => setView("reinos")} className="border border-white/60 bg-black/50 px-8 py-3.5 font-serif text-sm font-bold uppercase tracking-[.22em] text-white transition hover:border-red-400 hover:text-red-200">
                    Ver os 7 Reinos
                  </button>
                </div>
              </div>
            </section>

            <section>
              <SecHeader eyebrow="Território sagrado" title="Os 7 Reinos" sub="Sete Reinos, sete leis. Toque num reino para abrir." />
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
                {kingdomsData.map((k, idx) => (
                  <button key={k.id} onClick={() => showKingdom(k.id)} className="group relative h-44 overflow-hidden rounded-lg border border-red-900/50 text-left shadow-xl">
                    <img src={KINGDOM_IMGS[k.id] || "/reino_almas.jpg"} alt="" className="absolute inset-0 h-full w-full object-cover brightness-[.65] sepia-[.3] transition duration-500 group-hover:scale-110 group-hover:brightness-90" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-3 pb-3 pt-10 text-center">
                      <span className="font-serif text-[11px] tracking-[.3em] text-red-400">{ROMANOS[idx]}</span>
                      <span className="block font-serif text-sm font-bold uppercase tracking-wide text-white">{k.name}</span>
                      <span className="block text-xs italic text-stone-300">{k.subhead}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <SecHeader eyebrow="Atendimento sacerdotal" title="Consultas" sub="Quem conduz o jogo e atende você." />
              <div className="grid gap-6 md:grid-cols-2">
                {[
                  { img: tataPerfilImg, name: "Tata Quimbanda Andyrá", desc: "Sacerdote e dirigente da casa. Jogo completo das sete caídas, quebra de demanda e trabalhos nos sete reinos." },
                  { img: rosaPerfilImg, name: "Rosa Kibolongonyo", desc: "Oraculista da casa. Leitura das caídas, revelação de Exu e Pombagira de coroa e cuidado de quem chega." },
                ].map((p) => (
                  <div key={p.name} className="overflow-hidden rounded-xl border border-red-900/50 bg-black/70 shadow-2xl">
                    <img src={p.img} alt={p.name} className="h-72 w-full object-cover object-[center_30%] brightness-90 sepia-[.25]" />
                    <div className="px-7 pb-8 pt-2 text-center">
                      <h4 className="font-serif text-xl font-bold tracking-wide text-white">{p.name}</h4>
                      <p className="mt-3 text-base italic leading-relaxed text-stone-300">{p.desc}</p>
                      <button onClick={() => setView("consultas")} className="mt-6 border border-red-500/70 px-7 py-3 font-serif text-[11px] font-bold uppercase tracking-[.28em] text-red-200 transition hover:bg-red-950/80 hover:text-white">
                        Agendar consulta
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {view === "oraculo" && (
          <div className="space-y-8 rounded-2xl border border-red-500/45 p-4 shadow-[0_30px_80px_rgba(0,0,0,.85)] md:p-8" style={{ background: "linear-gradient(165deg, rgba(28,6,4,.94), rgba(10,2,1,.96))" }}>
            <SecHeader eyebrow="Família Ka'auna" title="Oráculo das 7 Caídas" sub="Prévia do jogo para todo mundo. O jogo completo, com as 7 caídas, abre no plano Anual." />
            <OracleReading
              hasSubscription={planPermissions.canAccessOracle}
              canAccessKingdomCombinations={planPermissions.canAccessKingdomCombinations}
              isAdmin={false}
              initialMode="ritual"
              onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
            />
          </div>
        )}

        {view === "reinos" && (
          <div className="space-y-10">
            <SecHeader eyebrow="Território sagrado" title="Os 7 Reinos" sub="Sete Reinos. Cada um com seu povo, sua lei e quem guarda a casa." />
            <figure className="relative overflow-hidden rounded-2xl border border-red-500/40 shadow-2xl">
              <img src={KINGDOM_IMGS[activeKingdom.id] || "/reino_almas.jpg"} alt="" className="h-[220px] w-full object-cover" style={{ filter: "brightness(.65) sepia(.5) hue-rotate(-16deg) saturate(1.3) contrast(1.2)" }} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-6 pb-5 pt-16 text-center font-serif text-sm uppercase tracking-[.3em] text-white" style={{ textShadow: "0 2px 12px #000" }}>
                Território Sagrado · {activeKingdom.name}
              </figcaption>
            </figure>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
              {kingdomsData.map((k, idx) => (
                <button key={k.id} onClick={() => setKingdomId(k.id)} className={`group relative h-48 overflow-hidden rounded-lg border text-left shadow-xl ${k.id === kingdomId ? "border-red-400 shadow-[0_0_24px_rgba(255,60,0,.35)]" : "border-red-900/50"}`}>
                  <img src={KINGDOM_IMGS[k.id] || "/reino_almas.jpg"} alt="" className="absolute inset-0 h-full w-full object-cover brightness-[.65] sepia-[.3] transition duration-500 group-hover:scale-110 group-hover:brightness-90" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-3 pb-3 pt-10 text-center">
                    <span className="font-serif text-[11px] tracking-[.3em] text-red-400">{ROMANOS[idx]}</span>
                    <span className="block font-serif text-sm font-bold uppercase tracking-wide text-white">{k.name}</span>
                    <span className="block text-xs italic text-stone-300">{k.subhead}</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-red-500/40 bg-black/70 p-6 text-center shadow-2xl md:p-8" style={{ backdropFilter: "blur(4px)" }}>
              <p className="text-[11px] font-semibold uppercase tracking-[.45em] text-red-400">Reino selecionado</p>
              <h3 className="mt-3 font-serif text-2xl font-bold text-white md:text-3xl" style={{ textShadow: "0 3px 16px #000" }}>{activeKingdom.name}</h3>
              <p className="mt-1 text-base italic text-stone-300">{activeKingdom.subhead}</p>
              <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-stone-200">{activeKingdom.fundamento}</p>
              <div className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-4 border-y border-red-900/50 py-4 text-center sm:grid-cols-4">
                {[
                  { rotulo: "Dia", valor: activeKingdom.esotericCorrespondences.day },
                  { rotulo: "Planeta", valor: activeKingdom.esotericCorrespondences.planet },
                  { rotulo: "Metal", valor: activeKingdom.esotericCorrespondences.metal },
                  { rotulo: "Elemento", valor: activeKingdom.esotericCorrespondences.element },
                ].map((c) => (
                  <div key={c.rotulo}>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[.3em] text-stone-500">{c.rotulo}</p>
                    <p className="mt-1 font-serif text-lg text-stone-100">{c.valor}</p>
                  </div>
                ))}
              </div>
              {(() => {
                const soberanos = (["exu", "pombagira"] as const).map((tipo) =>
                  ancestralEntities.find((e) => normReino(e.primaryKingdom) === normReino(activeKingdom.id) && e.type === tipo && /soberan/i.test(e.meaning))
                );
                return (
                  <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
                    {soberanos.map(
                      (ent, i) =>
                        ent && (
                          <button
                            key={ent.id}
                            type="button"
                            onClick={() => {
                              setEntidadeDestaque(ent.id);
                              setView("entidades");
                            }}
                            className={`group relative cursor-pointer overflow-hidden rounded-2xl border bg-black/85 p-5 text-left shadow-2xl transition hover:border-amber-400/70 ${
                              i === 0 ? "border-red-500/50" : "border-purple-400/40"
                            }`}
                          >
                            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent" />
                            <span className="flex items-center gap-4">
                              <EntidadeMedalhao ent={ent} size={58} porGenero />
                              <span className="min-w-0">
                                <span className={`block font-mono text-[10px] font-bold uppercase tracking-[.28em] ${i === 0 ? "text-red-300" : "text-purple-300"}`}>
                                  {i === 0 ? "Exu · Rei soberano" : "Pombagira · Rainha soberana"}
                                </span>
                                <span className="mt-1 block font-serif text-lg font-bold leading-tight text-white">{ent.name}</span>
                                <span className="mt-0.5 block text-sm italic leading-snug text-stone-400">{ent.meaning}</span>
                              </span>
                            </span>
                            <span className="mt-3 block font-mono text-[11px] font-bold uppercase tracking-widest text-amber-300 opacity-0 transition group-hover:opacity-100">Ver no catálogo →</span>
                          </button>
                        )
                    )}
                  </div>
                );
              })()}
              {planPermissions.isSubscribed ? (
                <>
              <div className="mx-auto mt-5 grid max-w-3xl gap-2 text-left text-base text-stone-200 md:text-lg">
                <p><strong className="text-red-300">Princípio:</strong> {activeKingdom.principle}</p>
                <p><strong className="text-red-300">Movimento:</strong> {activeKingdom.movement}</p>
                <p><strong className="text-red-300">Campo humano:</strong> {activeKingdom.humanField}</p>
              </div>
              <div className="mx-auto mt-6 grid max-w-4xl gap-3 text-left md:grid-cols-3">
                <div className="rounded-xl border border-red-900/50 bg-black/60 p-4"><p className="text-[11px] font-bold uppercase tracking-wider text-red-400">Amor</p><p className="mt-1.5 text-base leading-relaxed text-stone-200">{activeKingdom.domains.love}</p></div>
                <div className="rounded-xl border border-red-900/50 bg-black/60 p-4"><p className="text-[11px] font-bold uppercase tracking-wider text-red-400">Financeiro</p><p className="mt-1.5 text-base leading-relaxed text-stone-200">{activeKingdom.domains.financial}</p></div>
                <div className="rounded-xl border border-red-900/50 bg-black/60 p-4"><p className="text-[11px] font-bold uppercase tracking-wider text-red-400">Espiritual</p><p className="mt-1.5 text-base leading-relaxed text-stone-200">{activeKingdom.domains.spiritual}</p></div>
              </div>
              <div className="mx-auto mt-4 grid max-w-4xl gap-3 text-left md:grid-cols-2">
                <div className="rounded-xl border border-red-900/50 bg-black/60 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-red-300">Quando é favorável</p>
                  {(activeKingdom.whenFavorable || []).map((w, i) => <p key={i} className="mt-1.5 text-base leading-relaxed text-stone-200">• {w}</p>)}
                </div>
                <div className="rounded-xl border border-red-900/50 bg-black/60 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-red-300">Quando tensiona</p>
                  {(activeKingdom.whenTension || []).map((w, i) => <p key={i} className="mt-1.5 text-base leading-relaxed text-stone-200">• {w}</p>)}
                </div>
              </div>
              <p className="mx-auto mt-4 max-w-3xl text-sm italic text-stone-400">* {activeKingdom.rulersTradition.note} · {activeKingdom.esotericCorrespondences.note}</p>
                </>
              ) : (
                <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-red-500/40 bg-black/80 p-6 text-center">
                  <Lock className="mx-auto h-8 w-8 text-red-400" />
                  <h4 className="mt-3 font-serif text-xl font-bold text-white">Conteúdo completo para assinantes</h4>
                  <p className="mt-2 text-sm italic leading-relaxed text-stone-300">Você está vendo a prévia gratuita deste Reino. Fundamentos completos, domínios, territórios, povos e cruzamentos estão nos planos da Casa.</p>
                  <button onClick={() => setIsSubscriptionModalOpen(true)} className="mt-4 border border-red-500/70 bg-black/60 px-6 py-2.5 font-serif text-[11px] font-bold uppercase tracking-[.24em] text-red-200 transition hover:bg-red-950/80 hover:text-white">Ver Planos</button>
                </div>
              )}
            </div>

            {planPermissions.isSubscribed && (
              <>
            <div className="rounded-2xl border border-red-500/40 bg-black/70 p-6 text-center shadow-2xl md:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[.45em] text-red-400">{kingdomsTreatiseIntro.subtitle}</p>
              <h3 className="mt-3 font-serif text-2xl font-bold text-white md:text-3xl" style={{ textShadow: "0 3px 16px #000" }}>{kingdomsTreatiseIntro.title}</h3>
              <p className="mx-auto mt-4 max-w-3xl text-base italic leading-relaxed text-stone-200">{kingdomsTreatiseIntro.approach}</p>
              <p className="mx-auto mt-3 max-w-3xl font-serif text-base italic leading-relaxed text-stone-300">“{kingdomsTreatiseIntro.teiaDefinition}”</p>
            </div>

            <div>
              <h3 className="mb-4 font-serif text-sm font-bold uppercase tracking-[.24em] text-red-400">As 5 Dimensões de um Reino</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {kingdomsTreatiseIntro.dimensions.map((dim, idx) => (
                  <div key={idx} className="rounded-xl border border-red-900/50 bg-black/70 p-4">
                    <span className="block font-serif text-sm font-bold text-red-300">{dim.number}. {dim.title}</span>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-300">{dim.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-serif text-sm font-bold uppercase tracking-[.24em] text-red-400">As 7 Perguntas Essenciais dos Reinos</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {kingdomsTreatiseIntro.synthesis7Questions.map((sq, idx) => (
                  <div key={idx} className="rounded-xl border border-red-900/50 bg-black/70 p-4">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-red-400">{sq.kingdom}</span>
                    <p className="mt-1.5 font-serif text-sm italic leading-relaxed text-stone-200">“{sq.question}”</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-red-500/40 bg-black/70 p-6 shadow-2xl md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-xl font-bold text-white">{activeKingdom.territoriesAndMysteries.title}</h3>
                <span className="rounded-full border border-red-500/50 bg-red-950/60 px-3 py-1 text-xs font-bold text-red-200">{activeKingdom.territoriesAndMysteries.items.length} Tipologias &amp; Territórios</span>
              </div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {activeKingdom.territoriesAndMysteries.items.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-red-900/50 bg-black/60 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {item.category && <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">{item.category}</span>}
                      {item.badge && <span className="rounded-full border border-red-500/40 bg-red-950/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-200">{item.badge}</span>}
                    </div>
                    <h4 className="mt-2 font-serif text-base font-bold text-red-200">{item.label}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-300">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-red-500/40 bg-black/70 p-6 shadow-2xl md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-xl font-bold text-white">Os 7 Povos do Reino <span className="text-sm italic text-stone-400">(Codificação tradicional de 49 Povos)</span></h3>
                <span className="rounded-full border border-red-500/50 bg-red-950/60 px-3 py-1 text-xs font-bold text-red-200">7 Falanges</span>
              </div>
              <div className="mt-5 grid gap-4">
                {activeKingdom.peoples49.map((povo, idx) => (
                  <div key={idx} className="rounded-xl border border-red-900/50 bg-black/60 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="flex items-center gap-2 font-serif text-lg font-bold text-red-200">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-red-500/40 bg-red-950/70 font-mono text-xs text-red-200">{idx + 1}</span>
                        {povo.name}
                      </h4>
                      {povo.rulers && <span className="rounded-lg border border-red-500/40 bg-black px-3 py-1.5 text-xs font-bold text-red-100">Comando: {povo.rulers}</span>}
                    </div>
                    <p className="mt-2 text-base leading-relaxed text-stone-300 md:text-lg">{povo.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {planPermissions.canAccessKingdomCombinations ? (
            <div className="rounded-2xl border border-red-500/40 bg-black/70 p-6 shadow-2xl md:p-8">
              <h3 className="font-serif text-xl font-bold text-white">Cruzamentos dos Reinos</h3>
              <p className="mt-2 text-sm italic text-stone-400">Os 28 cruzamentos: 7 do mesmo reino e 21 de reino com reino.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase text-stone-400">Reino 1 (Origem / Búzios)</label>
                  <select value={comboK1} onChange={(e) => setComboK1(e.target.value)} className="w-full rounded-xl border border-red-900/60 bg-black px-4 py-3 text-sm text-stone-100 outline-none focus:border-red-400">
                    {kingdomsData.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase text-stone-400">Reino 2 (Destino / Tridente)</label>
                  <select value={comboK2} onChange={(e) => setComboK2(e.target.value)} className="w-full rounded-xl border border-red-900/60 bg-black px-4 py-3 text-sm text-stone-100 outline-none focus:border-red-400">
                    {kingdomsData.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}
                  </select>
                </div>
              </div>
              {activeCombo && (
                <div className="mt-6 rounded-2xl border border-red-500/40 bg-black p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-red-900/50 pb-4">
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-red-400">Fórmula do Cruzo</span>
                      <h4 className="font-serif text-2xl font-bold text-white">{activeCombo.title} = {activeCombo.formula}</h4>
                    </div>
                    <span className="rounded-full border border-red-500/50 bg-red-950/60 px-3 py-1 text-xs font-bold text-red-200">
                      {comboK1 === comboK2 ? "Auto-Reforço do Reino" : `${comboK1.toUpperCase()} ➔ ${comboK2.toUpperCase()}`}
                    </span>
                  </div>
                  <p className="mt-4 font-serif text-base leading-relaxed text-stone-200">{activeCombo.summary}</p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-red-500/40 bg-red-950/30 p-4"><span className="block text-xs font-bold uppercase text-red-300">✓ Manifestação Aberta / Favorável</span><p className="mt-1.5 text-base leading-relaxed text-stone-200">{activeCombo.positive}</p></div>
                    <div className="rounded-xl border border-red-900/50 bg-black/60 p-4"><span className="block text-xs font-bold uppercase text-red-300">Tensão</span><p className="mt-1.5 text-sm leading-relaxed text-stone-300">{activeCombo.tension}</p></div>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-3">
                    <div className="rounded-xl border border-red-900/50 bg-black/60 p-4"><span className="block text-xs font-bold uppercase text-red-300">Amor</span><p className="mt-1.5 text-sm leading-relaxed text-stone-300">{activeCombo.love}</p></div>
                    <div className="rounded-xl border border-red-900/50 bg-black/60 p-4"><span className="block text-xs font-bold uppercase text-red-300">Financeiro</span><p className="mt-1.5 text-sm leading-relaxed text-stone-300">{activeCombo.financial}</p></div>
                    <div className="rounded-xl border border-red-900/50 bg-black/60 p-4"><span className="block text-xs font-bold uppercase text-red-300">Espiritual</span><p className="mt-1.5 text-sm leading-relaxed text-stone-300">{activeCombo.spiritual}</p></div>
                  </div>
                </div>
              )}
              <input value={comboFilter} onChange={(e) => setComboFilter(e.target.value)} placeholder="Buscar nos 28 cruzamentos (7 puros + 21 cruzados)..." className="mt-6 w-full rounded-full border border-red-500/50 bg-[#120504] px-5 py-3 text-[15px] text-stone-100 outline-none focus:border-red-400" />
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {filteredCombinations.map((c) => (
                  <button key={c.id} onClick={() => { setComboK1(c.k1); setComboK2(c.k2); }} className="rounded-xl border border-red-900/50 bg-black/60 p-4 text-left transition hover:border-red-400">
                    <span className="block font-serif text-sm font-bold text-red-200">{c.title}</span>
                    <span className="mt-0.5 block text-xs italic text-stone-400">{c.formula}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-stone-300 line-clamp-3">{c.summary}</span>
                  </button>
                ))}
                {filteredCombinations.length === 0 && <p className="text-sm italic text-stone-400">Nenhum cruzamento encontrado para essa busca.</p>}
              </div>
            </div>
            ) : (
              <div className="mx-auto max-w-2xl rounded-2xl border border-red-500/40 bg-black/80 p-6 text-center">
                <Lock className="mx-auto h-8 w-8 text-red-400" />
                <h4 className="mt-3 font-serif text-xl font-bold text-white">Os 28 cruzamentos</h4>
                <p className="mt-2 text-sm italic leading-relaxed text-stone-300">Os cruzamentos dos Reinos abrem no plano Trimestral e no Anual.</p>
                <button onClick={() => setIsSubscriptionModalOpen(true)} className="mt-4 border border-red-500/70 bg-black/60 px-6 py-2.5 font-serif text-[11px] font-bold uppercase tracking-[.24em] text-red-200 transition hover:bg-red-950/80 hover:text-white">Ver Planos</button>
              </div>
            )}

            <div className="rounded-2xl border border-red-900/50 bg-black/60 p-6">
              <p className="font-serif text-sm font-bold tracking-wide text-red-300">{kingdomsEditorialRules.title}</p>
              <p className="mt-1 text-sm italic text-stone-400">{kingdomsEditorialRules.subtitle}</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {kingdomsEditorialRules.categories.map((cat, idx) => (
                  <div key={idx} className="rounded-xl border border-red-900/50 bg-black/60 p-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-300">{cat.badge} · {cat.type}</span>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-300">{cat.description}</p>
                  </div>
                ))}
              </div>
            </div>
              </>
            )}
          </div>
        )}

        {view === "grimorio" && (
          <div className="space-y-8">
            <SecHeader eyebrow="Tratado completo" title="Tratado Ypykuéra" sub="Nossa cosmologia: os 7 Reinos, seus povos, pontos riscados e a lei de cada Reino." />
            <figure className="relative overflow-hidden rounded-2xl border border-red-500/40 shadow-2xl">
              <img src="/quimbanda_buzios_trident.jpg" alt="" className="h-[320px] w-full object-cover brightness-90 sepia-[.25]" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-6 pb-5 pt-16 text-center font-serif text-sm uppercase tracking-[.3em] text-white" style={{ textShadow: "0 2px 12px #000" }}>
                Tridente, búzios e pontos riscados
              </figcaption>
            </figure>
            <div className="mx-auto grid max-w-3xl gap-1">
              {historyChapters.map((ch, idx) => (
                <button key={ch.id} onClick={() => setChapterIdx(idx)} className={`flex items-baseline justify-between gap-4 border-b border-dotted border-red-500/30 px-2 py-2.5 text-left text-base transition hover:text-white ${idx === chapterIdx ? "text-white" : "text-stone-100"}`} style={idx === chapterIdx ? { background: "linear-gradient(90deg, rgba(170,12,0,.85), rgba(95,4,0,.6))" } : undefined}>
                  <span><strong className="font-serif text-red-300">Tomo {ROMANOS[idx] || idx + 1}</strong> — {ch.title}</span>
                  <span className="text-sm italic text-stone-400">ler no tratado ↓</span>
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-red-500/40 bg-black/80 p-6 shadow-2xl md:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[.45em] text-red-400">Tomo {ROMANOS[chapterIdx] || chapterIdx + 1} · {activeChapter.subtitle}</p>
              <h3 className="mt-3 font-serif text-2xl font-bold text-white md:text-3xl" style={{ textShadow: "0 3px 16px #000" }}>{activeChapter.title}</h3>
              {chapterLocked ? (
                <div className="mt-6 text-center">
                  <Lock className="mx-auto h-10 w-10 text-red-400" />
                  <p className="mx-auto mt-4 max-w-xl text-base italic leading-relaxed text-stone-300">Este capítulo abre com a assinatura da casa — o Prólogo está liberado pra leitura.</p>
                  <button onClick={() => setIsSubscriptionModalOpen(true)} className="mt-6 bg-gradient-to-b from-red-700 to-red-900 px-8 py-3 font-serif text-sm font-bold uppercase tracking-[.22em] text-white shadow-lg transition hover:brightness-125">
                    Assinar para ler o tratado completo
                  </button>
                </div>
              ) : (
                <div className="mt-5 space-y-6 overflow-y-auto pr-2 text-left" style={{ maxHeight: 560 }}>
                  {(activeChapter.sections || []).map((s, si) => (
                    <div key={si}>
                      {s.title && <h4 className="mb-2 font-serif text-lg font-bold text-red-200">{s.title}</h4>}
                      <p className="whitespace-pre-line text-[17px] leading-relaxed text-stone-200" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{s.content}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {view === "simbologia" && (
          <div>
            <SecHeader eyebrow="Pontos riscados" title="Simbologia Sagrada" sub="Os sinais que a casa risca na pemba e guarda na raiz." />
            {!planPermissions.canAccessSymbology ? (
              <div className="rounded-3xl border border-red-500/40 bg-black/70 p-10 text-center shadow-2xl md:p-16">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-red-500/50 bg-red-950/60">
                  <Lock className="h-8 w-8 text-red-400" />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-bold text-white md:text-3xl">Simbologia, Pontos Riscados &amp; Arte Ancestral</h3>
                <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-stone-300">Disponível a partir do Plano Semanal (R$ 47,00) — os grafismos, pembas e tridentes da casa abertos pra você.</p>
                <button onClick={() => setIsSubscriptionModalOpen(true)} className="mt-7 bg-gradient-to-b from-red-700 to-red-900 px-8 py-3 font-serif text-sm font-bold uppercase tracking-[.22em] text-white shadow-lg transition hover:brightness-125">
                  Assinar para Desbloquear Simbologia
                </button>
              </div>
            ) : (
              <SymbologySection
                isSubscribed={isSubscribed}
                isAdmin={isAdmin}
                onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
                onSelectKingdom={(kingId) => showKingdom(kingId)}
                onAdminCopy={handleAdminCopy}
              />
            )}
          </div>
        )}

        {view === "lua" && (
          <div>
            <Moon3D />
            <LunarMagicSection
              isSubscribed={isSubscribed}
              isAdmin={isAdmin}
              canAccessFullLunar={planPermissions.canAccessLunar}
              onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
              onSelectKingdom={(kingId) => showKingdom(kingId)}
              onAdminCopy={handleAdminCopy}
            />
          </div>
        )}

        {view === "ervas" && (
          <div>
            <SecHeader eyebrow="Guia de Ka'a · Fitologia Sagrada" title="Ervas Sagradas" sub="Folha pra cada demanda: banhos, defumações e firmezas do seu reino." />
            {planPermissions.isSubscribed ? (
              <ErvasView />
            ) : (
              <div className="rounded-3xl border border-red-500/40 bg-black/70 p-10 text-center shadow-2xl md:p-16">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-red-500/50 bg-red-950/60">
                  <Lock className="h-8 w-8 text-red-400" />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-bold text-white md:text-3xl">Guia de Ervas Sagradas</h3>
                <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-stone-300">Disponível nos planos da Casa, do Semanal ao Anual VIP — banhos, defumações e firmezas de cada erva, na folha certa pra sua demanda.</p>
                <button onClick={() => setIsSubscriptionModalOpen(true)} className="mt-7 bg-gradient-to-b from-red-700 to-red-900 px-8 py-3 font-serif text-sm font-bold uppercase tracking-[.22em] text-white shadow-lg transition hover:brightness-125">
                  Assinar para Desbloquear as Ervas
                </button>
              </div>
            )}
          </div>
        )}

        {view === "dicionario" && (
          <div>
            <SecHeader eyebrow="Filologia & Memória · Cinco Troncos" title="Dicionário Etimológico e Ritual" sub="Tupi Antigo, Tupi-Guarani, Bantu Congo-Angola (Kikongo, Kimbundu, Umbundu), Yorùbá e Mandinka — grafia, fonética e história." />
            <DicionarioView />
          </div>
        )}

        {view === "entidades" && (
          <div>
            <SecHeader eyebrow="Catálogo da casa" title="Exus e Pombagiras" sub="Guardiões de coroa e de frente dos 7 reinos — catálogo completo da casa." />
            <EntidadesView selInicialId={entidadeDestaque} entidadeLiberada={planPermissions.isSubscribed ? planPermissions.isEntityUnlocked : (entityId) => PRINCIPAL_KINGDOM_ENTITY_IDS.has(entityId)} previaGratuita={!planPermissions.isSubscribed} onVerPlanos={() => setIsSubscriptionModalOpen(true)} />
          </div>
        )}

        {view === "consultas" && (
          <div className="space-y-10">
            <SecHeader eyebrow="Atendimento sacerdotal" title="Consultas" sub="Quem conduz o jogo e atende você." />
            <PriesthoodAttendanceSection isAdmin={isAdmin} onOpenTataStudio={() => setView("tata")} />
            <FeedbackConsultaAudio />

            <div className="rounded-xl border border-red-900/50 bg-black/70 p-6 text-left shadow-xl">
              <h3 className="mb-4 font-serif text-sm font-bold uppercase tracking-[.24em] text-red-400">Como funciona a consulta</h3>
              {[
                ["1 — Agende pelo WhatsApp", "direto com o Tata ou a Rosa, sem intermediários"],
                ["2 — Jogo completo das 7 Caídas", "cabeça, amor, dinheiro, saúde, demanda, caminhos e raiz ancestral"],
                ["3 — Sua raiz e seus ancestrais", "seus guardiões de coroa, pelo nome"],
                ["4 — Áudio, escrita e prescrição", "consulta completa + 3 perguntas · banhos, firmezas e acompanhamento"],
              ].map((r) => (
                <div key={r[0]} className="flex items-baseline justify-between gap-4 border-b border-dotted border-red-500/30 px-2 py-2.5 text-base text-stone-100">
                  <span>{r[0]}</span>
                  <span className="text-right text-sm italic text-stone-400">{r[1]}</span>
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-center font-serif text-3xl font-bold text-white" style={{ textShadow: "0 3px 18px #000" }}>Opções de Consulta</h3>
              <div className="mx-auto my-5 h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
              <p className="mx-auto mb-10 max-w-xl text-center text-base italic text-stone-300">Escolha o formato da sua consulta — o agendamento é direto pelo WhatsApp.</p>
              <div className="grid gap-5 text-left sm:grid-cols-2 xl:grid-cols-4">
                {[
                  {
                    titulo: "Consulta Completa",
                    desc: "O Oráculo completo das 7 Caídas, com o exame de cada caída e a revelação da sua coroa.",
                    extra: "3 perguntas objetivas · áudio e escrita",
                    msg: "Olá, Tata Andyrá! Quero agendar a Consulta Completa do Oráculo das 7 Caídas (+ 3 perguntas objetivas).",
                  },
                  {
                    titulo: "Consulta Completa + 7 Perguntas",
                    desc: "A consulta completa do Oráculo, com espaço para 7 perguntas objetivas.",
                    extra: "7 perguntas objetivas · áudio e escrita",
                    msg: "Olá, Tata Andyrá! Quero agendar a Consulta Completa do Oráculo das 7 Caídas (+ 7 perguntas objetivas).",
                  },
                  {
                    titulo: "Jogo Duplo para Casal",
                    desc: "Dois jogos completos do Oráculo para o casal, com bom desconto em relação a dois jogos separados.",
                    extra: "2 jogos completos · desconto para o casal",
                    msg: "Olá, Tata Andyrá! Quero informações sobre o Jogo Duplo para Casal (2 jogos completos com desconto para o casal).",
                  },
                  {
                    titulo: "Jogo para Negócios e Empresas",
                    desc: "Consulta do Oráculo voltada a negócios, empresas e aconselhamento.",
                    extra: "Aconselhamento para negócios e empresa",
                    msg: "Olá, Tata Andyrá! Quero agendar um Jogo para Negócios e Empresas (aconselhamento).",
                  },
                ].map((o) => (
                  <div key={o.titulo} className="flex flex-col rounded-2xl border border-red-900/50 bg-black/70 p-6">
                    <h4 className="font-serif text-xl font-bold text-white">{o.titulo}</h4>
                    <p className="mt-3 flex-1 text-sm italic leading-relaxed text-stone-300">{o.desc}</p>
                    <p className="mt-3 border-t border-dotted border-red-500/30 pt-3 font-mono text-[12px] font-bold uppercase tracking-wider text-red-200/90">{o.extra}</p>
                    <a
                      href={`https://wa.me/5551995749630?text=${encodeURIComponent(o.msg)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="wa-btn-tata mt-5 inline-block border-2 border-amber-500/80 bg-black/90 px-6 py-2.5 text-center font-serif text-[11px] font-bold uppercase tracking-[.24em] text-amber-100 transition hover:bg-stone-900 hover:text-white"
                    >
                      Agendar pelo WhatsApp
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-center font-serif text-3xl font-bold text-white" style={{ textShadow: "0 3px 18px #000" }}>Planos da Casa</h3>
              <div className="mx-auto my-5 h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
              <p className="mx-auto mb-10 max-w-xl text-center text-base italic text-stone-300">O grimório inteiro, aberto no seu tempo.</p>
              <div className="grid gap-5 text-left sm:grid-cols-2 xl:grid-cols-4">
                {PLAN_OPTIONS.map((p) => {
                  const hot = (p as { highlight?: boolean }).highlight;
                  return (
                    <div key={p.id} className={`relative flex flex-col rounded-2xl border p-6 ${hot ? "border-red-400 bg-gradient-to-b from-red-950/70 to-black shadow-[0_0_34px_rgba(255,60,0,.3)]" : "border-red-900/50 bg-black/70"}`}>
                      {hot && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-red-400/70 bg-gradient-to-r from-red-800 to-red-950 px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
                          Com o Oráculo completo
                        </span>
                      )}
                      <p className="mb-3">
                        <span className={`inline-block rounded-full border px-3 py-1 font-serif text-[10px] font-bold uppercase tracking-[.18em] ${p.badgeColor}`}>{p.badge}</span>
                      </p>
                      <h4 className="font-serif text-xl font-bold text-white">{p.name}</h4>
                      <p className="mt-2">
                        <span className="font-serif text-3xl font-black text-white">{p.formattedPrice}</span>
                        <span className="mt-0.5 block text-sm italic text-stone-400">{p.periodLabel}</span>
                      </p>
                      <p className="mt-3 text-sm italic leading-relaxed text-stone-300">{p.description}</p>
                      <ul className="mt-4 space-y-2">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm leading-relaxed text-stone-200">
                            <span className="font-bold text-red-400">✓</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                      {p.restrictions.length > 0 && (
                        <ul className="mt-4 space-y-1.5 border-t border-dotted border-red-500/30 pt-3">
                          {p.restrictions.map((r) => (
                            <li key={r} className="flex items-start gap-2 text-[13px] italic leading-relaxed text-stone-400">
                              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <button onClick={() => setIsSubscriptionModalOpen(true)} className="mt-5 border border-red-500/70 bg-black/60 px-6 py-2.5 font-serif text-[11px] font-bold uppercase tracking-[.24em] text-red-200 transition hover:bg-red-950/80 hover:text-white">
                        Assinar
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {view === "privacidade" && (
          <PrivacidadeLgpd />
        )}

        {view === "tata" && (
          <div>
            {!planPermissions.canAccessTataStudio ? (
              <div className="rounded-3xl border border-red-500/40 bg-black/70 p-10 text-center shadow-2xl md:p-16">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-red-500/50 bg-red-950/60">
                  <Lock className="h-8 w-8 text-red-400" />
                </div>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-wider text-red-300">Acesso restrito ao sacerdócio · Tata Quimbanda Andyrá</p>
                <h3 className="mt-3 font-serif text-2xl font-bold text-white md:text-3xl">Área do Tata e prontuário do jogo</h3>
                <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-stone-300">
                  Esta área é só do Tata: lançar as consultas, editar ancestrais de raiz, emitir prontuários e gerenciar senhas.
                </p>
                <button onClick={() => setIsAdminModalOpen(true)} className="mt-7 bg-gradient-to-b from-red-700 to-red-900 px-8 py-3 font-serif text-sm font-bold uppercase tracking-[.22em] text-white shadow-lg transition hover:brightness-125">
                  Acessar como Tata
                </button>
              </div>
            ) : (
              <TataConsultationStudio onClose={() => setView("inicio")} isAdmin={isAdmin} onOpenAdminModal={() => setIsAdminModalOpen(true)} />
            )}
          </div>
        )}
      </main>

      <footer className="relative z-10 mt-12 border-t border-zinc-900 bg-black/70 py-8 text-center text-xs text-stone-500">
        <p className="font-serif text-sm tracking-[.3em] text-stone-300">QUIMBANDA YPYKUÉRA</p>
        <button onClick={() => setIsAdminModalOpen(true)} className="mt-3 cursor-pointer bg-transparent px-3 py-1 font-serif text-sm uppercase tracking-[.35em] text-stone-400 transition-colors hover:text-white" title="Acesso">
          KA'AUNA
        </button>
        <div className="mt-3">
          <button onClick={() => setView("privacidade")} className="cursor-pointer bg-transparent px-3 py-1 font-serif text-xs font-bold uppercase tracking-[.25em] text-stone-400 underline-offset-4 transition-colors hover:text-white hover:underline">
            Privacidade e LGPD
          </button>
        </div>
        <div className="mt-3">
          <PWAInstallButton />
        </div>
      </footer>

      <CookieNotice onOpenPrivacy={() => setView("privacidade")} />

      {!isAdmin && <AntiCopyProtection userEmail={subscription.userEmail} subscriberId={subscription.subscriberId} isAdmin={isAdmin} />}

      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
        subscription={subscription}
        onUpdateSubscription={updateSubscription}
        onOpenPrivacy={() => {
          setIsSubscriptionModalOpen(false);
          setView("privacidade");
        }}
      />

      <AdminAccessModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onUpdateSubscription={updateSubscription}
        isAdmin={isAdmin}
        onOpenBookPdfModal={() => setIsBookPdfModalOpen(true)}
        onOpenTataConsultation={() => {
          setIsAdminModalOpen(false);
          setView("tata");
        }}
      />

      {isAdmin && <AdminBookPdfModal isOpen={isBookPdfModalOpen} onClose={() => setIsBookPdfModalOpen(false)} />}
    </div>
  );
}
