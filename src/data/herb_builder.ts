import {
  Herb,
  HerbPartsUtilized,
  HerbAssociation,
  HerbMagiaPositiva,
  HerbMagiaNegativa,
  HerbPrecaucoes,
  HerbSimbolismo,
} from "./types";

interface HerbInput {
  id: string;
  letra: string;
  nomePopular: string;
  nomeCientifico: string;
  outrosNomes?: string[];
  familiaBotanica?: string;
  origem?: string;
  regioes?: string[];
  altura?: string;
  tipoDePlanta?: string;
  cicloDeVida?: string;
  descricaoBotanica?: string;
  partes?: Partial<HerbPartsUtilized>;
  usosEspirituais: string;
  usosMagicos?: string;
  usosMedicinaisTridicionais?: string;
  usosIndigenas?: string;
  usosAfroBrasileiros?: string;
  usosPopulares?: string;
  classificacaoEnergia?: "Planta Quente" | "Planta Morna" | "Planta Fria";
  elementos?: ("Fogo" | "Água" | "Terra" | "Ar" | "Lua")[];
  planetaRegente?:
    | "Sol"
    | "Lua"
    | "Mercúrio"
    | "Vênus"
    | "Marte"
    | "Júpiter"
    | "Saturno"
    | "Urano"
    | "Netuno"
    | "Plutão"
    | "Outro";
  associacoes?: Partial<HerbAssociation>;
  magiaPositiva?: Partial<HerbMagiaPositiva>;
  magiaNegativa?: Partial<HerbMagiaNegativa>;
  precaucoes?: Partial<HerbPrecaucoes>;
  simbolismo?: Partial<HerbSimbolismo>;
}

const CANONICAL_REINOS_MAP: Record<string, string> = {
  "Reino das Encruzilhadas": "Reino das Encruzilhadas",
  "Reino dos Cruzeiros": "Reino dos Cruzeiros",
  "Reino das Matas": "Reino das Matas",
  "Reino da Kalunga Pequena (Cemitério)": "Reino da Kalunga Pequena (Cemitério)",
  "Reino do Cemitério (Kalunga Pequena)": "Reino da Kalunga Pequena (Cemitério)",
  "Reino das Almas": "Reino das Almas",
  "Reino da Lira": "Reino da Lira",
  "Reino da Praia (Kalunga Grande)": "Reino da Praia (Kalunga Grande)",
};

// Só os 7 planetas da casa. Fora disso, sem regência registrada ("Outro").
const PLANETAS_DA_CASA = ["Sol", "Lua", "Mercúrio", "Vênus", "Marte", "Júpiter", "Saturno"];

export function planetaDaCasa(planeta: string | undefined): Herb["planetaRegente"] {
  return (PLANETAS_DA_CASA.includes(planeta || "") ? planeta : "Outro") as Herb["planetaRegente"];
}

/**
 * Só devolve reino que já estava registrado na ficha.
 * Não infere reino, falange nem entidade: campo sem registro fica vazio
 * e a tela esconde. Fundamento não se inventa por template.
 */
export function normalizeHerbReinos(
  rawReinos: string[] | undefined,
  _energia?: string,
  _elementos?: string[],
  _planeta?: string,
  _textHint?: string
): string[] {
  const mapped: string[] = [];
  for (const r of rawReinos || []) {
    const clean = CANONICAL_REINOS_MAP[r.trim()];
    if (clean && !mapped.includes(clean)) mapped.push(clean);
  }
  return mapped;
}

/** Explicação só com o que a ficha registra: energia, planeta, elemento, reinos. */
export function explicacaoRegistrada(
  nome: string,
  reinos: string[],
  energia: string | undefined,
  elementos: string[] | undefined,
  planeta: string | undefined
): string {
  const partes: string[] = [];
  if (energia) partes.push(energia.toLowerCase());
  if (elementos && elementos.length > 0) partes.push(`elemento ${elementos.join(" e ")}`);
  partes.push(
    planeta && PLANETAS_DA_CASA.includes(planeta)
      ? `regência de ${planeta}`
      : "sem regência planetária registrada nesta ficha"
  );
  const base = `${nome}: ${partes.join(", ")}.`;
  return reinos.length > 0
    ? `${base} Reino registrado: ${reinos.join("; ")}.`
    : `${base} Sem reino registrado nesta ficha.`;
}

export function deriveQuimbandaLineage(
  nome: string,
  reinos: string[],
  energia: "Planta Quente" | "Planta Morna" | "Planta Fria",
  elementos: string[],
  planeta: string,
  _textHint?: string
): { falanges: string[]; entidades: string[]; explicacao: string } {
  // Sem registro próprio, falange e entidade ficam vazias. Não derivar.
  return {
    falanges: [],
    entidades: [],
    explicacao: explicacaoRegistrada(nome, reinos, energia, elementos, planeta),
  };
}

const semUso = (tema: string) => `Sem uso de ${tema} registrado para esta erva na casa.`;
const semPreparo = (preparo: string) =>
  `Sem ${preparo} ${preparo === "defumação" || preparo === "garrafada" ? "registrada" : "registrado"} para esta erva na casa. Não fazer sem orientação da casa.`;

// ---------------------------------------------------------------------------
// Coerência ausência × uso de preparo.
// Se um campo da ficha registra uso de banho/pó/defumação/garrafada/chá/
// amuleto/óleo/incenso, o campo específico desse preparo não pode declarar
// ausência: ele reflete a frase já registrada na ficha, sem inventar receita
// nem preparo novo. Compressa/xarope/gargarejo/inalação/cataplasma não têm
// campo próprio: refletem em cura, e não ficam servidos no campo errado
// (chá/garrafada). Vale no builder e de novo no texto servido (herbs.ts).
// ---------------------------------------------------------------------------

type CampoPreparo =
  | "banhos"
  | "defumacoes"
  | "amuletos"
  | "pos"
  | "oleos"
  | "incensos"
  | "garrafadas"
  | "chas";

const PREPAROS: { campo: CampoPreparo; rotulo: string; padrao: RegExp; ingerir: boolean }[] = [
  {
    campo: "banhos",
    rotulo: "banho",
    padrao: /\bbanhos?\b|\blavar (o corpo|a cabeça|os pés|as pernas|o cabelo|os cabelos)\b|\blavagem (da cabeça|do corpo|dos pés)\b|\bescalda-pés\b/i,
    ingerir: false,
  },
  {
    campo: "defumacoes",
    rotulo: "defumação",
    padrao:
      /defuma|queim\w+[^.]{0,60}\bbrasa|brasa[^.]{0,60}(fumaça|purifica)|fumaças? purificantes|queimar (as |os )?(folhas|ervas|cascas|resina|galhos)/i,
    ingerir: false,
  },
  {
    campo: "amuletos",
    rotulo: "amuleto",
    padrao:
      /amuleto|patuá|talismã|\b(guardad[oa]s?|levar|carregar|colocar|posto|posta)\b[^.]{0,60}\b(bolso|carteira|bolsa|chaveiro)\b/i,
    ingerir: false,
  },
  { campo: "pos", rotulo: "pó", padrao: /(?<![\wÀ-ÿ-])pó(s)?(?![\wÀ-ÿ-])|\bpara soprar\b/i, ingerir: false },
  { campo: "oleos", rotulo: "óleo", padrao: /(?<![\wÀ-ÿ])óleo(s)?(?![\wÀ-ÿ])|\bazeite\b/i, ingerir: false },
  { campo: "incensos", rotulo: "incenso", padrao: /\bincenso(s)?\b/i, ingerir: false },
  {
    campo: "garrafadas",
    rotulo: "garrafada",
    padrao:
      /garrafada|poç(ão|ões)|\bcurt\w*\b[^.]{0,60}\b(cachaça|álcool|vinho|pinga)\b(?![^.]{0,60}\b(passar|aplicar|esfregar|compressa)\b)/i,
    ingerir: true,
  },
  {
    campo: "chas",
    rotulo: "chá",
    padrao:
      /(?<![\wÀ-ÿ])chá(s)?(?![\wÀ-ÿ])|(?=.*(?<![\wÀ-ÿ])(infusão|infusões|decocção|decocções)(?![\wÀ-ÿ]))(?=.*\b(beber|tomar|ingerir|dose|doses|colher|colheres|bebida|bebido)\b)(?!.*\b(lavar|gargarejo|bochecho|banho|enxaguar|passar|compressa)\b)/i,
    ingerir: true,
  },
];

const PREPARO_SEM_CAMPO =
  /compressa|xarope|gargarejo|bochecho|inalação|cataplasma|emplastro|pomada/i;

function ehAusenciaPreparo(texto: string): boolean {
  return /^Sem (banho|defumação|amuleto|pó|óleo|incenso|garrafada|chá) registrad/i.test(
    (texto || "").trim()
  );
}

function frasesDe(texto: string): string[] {
  return (texto || "")
    .split(/(?<=[.!?])\s+/)
    .map((f) => f.trim())
    .filter(Boolean);
}

/** Frase com uso registrado do preparo; menção negada ("sem banho") não conta. */
function fraseComPreparo(texto: string, padrao: RegExp): string | null {
  for (const frase of frasesDe(texto)) {
    const m = frase.match(padrao);
    if (!m || m.index === undefined) continue;
    const antes = frase.slice(Math.max(0, m.index - 45), m.index);
    if (/\b(sem|não|nunca|proibid\w*|evitar)\b[^,;:]*$/i.test(antes)) continue;
    if (/^sem\b/i.test(frase)) continue;
    return frase;
  }
  return null;
}

function refletirRegistro(frase: string, ingerir: boolean, aplicar = false): string {
  const limpa = frase.replace(/\s+/g, " ").trim();
  const comPonto = /[.!?]$/.test(limpa) ? limpa : `${limpa}.`;
  const jaAvisa = /não (fazer|ingerir|aplicar|usar|tomar|beber)/i.test(comPonto);
  const aviso = jaAvisa
    ? ""
    : aplicar
      ? " Não aplicar na pele sem orientação da casa."
      : ingerir
        ? " Não fazer nem ingerir sem orientação da casa."
        : " Não fazer sem orientação da casa.";
  return `Registro nesta ficha: ${comPonto} Sem preparo detalhado registrado nesta ficha.${aviso}`;
}

export function reconciliarPreparos(herb: Herb): Herb {
  const out: Herb = {
    ...herb,
    magiaPositiva: { ...herb.magiaPositiva },
    magiaNegativa: { ...herb.magiaNegativa },
  };

  const fontes = (exceto?: string): { nome: string; texto: string }[] => [
    { nome: "usosMagicos", texto: out.usosMagicos },
    ...Object.entries(out.magiaPositiva).map(([k, v]) => ({ nome: `pos.${k}`, texto: v })),
    { nome: "usosPopulares", texto: out.usosPopulares },
    { nome: "usosEspirituais", texto: out.usosEspirituais },
    ...Object.entries(out.magiaNegativa)
      .filter(([k]) => k !== exceto)
      .map(([k, v]) => ({ nome: `neg.${k}`, texto: v })),
    { nome: "detalhePartes", texto: out.partes?.detalhePartes || "" },
  ];

  const buscar = (padrao: RegExp, exceto?: string, semDetalhe = false): string | null => {
    const candidatos: { frase: string; ordem: number }[] = [];
    fontes(exceto).forEach((fonte, ordem) => {
      if (semDetalhe && fonte.nome === "detalhePartes") return;
      const frase = fraseComPreparo(fonte.texto, padrao);
      // frase já refletida de outro campo só entra se nada próprio existir
      if (frase) candidatos.push({ frase, ordem: /^Registro nesta ficha:/i.test(frase) ? ordem + 100 : ordem });
    });
    candidatos.sort((a, b) => a.ordem - b.ordem || a.frase.length - b.frase.length);
    return candidatos[0]?.frase || null;
  };

  // Preparo sem campo servido no campo errado (chá/garrafada): a frase
  // preserva-se em cura; o campo errado volta a ausência e só reflete de
  // novo se houver registro próprio dele em outro campo.
  for (const campo of ["chas", "garrafadas"] as CampoPreparo[]) {
    const atual = out.magiaNegativa[campo];
    const padraoProprio = PREPAROS.find((p) => p.campo === campo)!.padrao;
    if (
      atual &&
      !ehAusenciaPreparo(atual) &&
      PREPARO_SEM_CAMPO.test(atual) &&
      !fraseComPreparo(atual, padraoProprio)
    ) {
      const frase = fraseComPreparo(atual, PREPARO_SEM_CAMPO) || atual;
      const aplicar = /compressa|cataplasma|emplastro|pomada/i.test(frase);
      const registro = refletirRegistro(frase, !aplicar, aplicar);
      out.magiaPositiva.cura = /^Sem uso de cura registrado/i.test(out.magiaPositiva.cura)
        ? registro
        : out.magiaPositiva.cura.includes(frase.slice(0, 40))
          ? out.magiaPositiva.cura
          : `${out.magiaPositiva.cura} ${registro}`;
      out.magiaNegativa[campo] = semPreparo(campo === "chas" ? "chá" : "garrafada");
    }
  }

  // Compressa/xarope/gargarejo/inalação/cataplasma registrados × cura ausente.
  if (/^Sem uso de cura registrado/i.test(out.magiaPositiva.cura)) {
    const frase = buscar(PREPARO_SEM_CAMPO);
    if (frase) {
      const aplicar = /compressa|cataplasma|emplastro|pomada/i.test(frase);
      out.magiaPositiva.cura = refletirRegistro(frase, !aplicar, aplicar);
    }
  }

  // Campo específico ausente × uso registrado em outro campo.
  for (const preparo of PREPAROS) {
    if (!ehAusenciaPreparo(out.magiaNegativa[preparo.campo])) continue;
    const frase = buscar(preparo.padrao, preparo.campo, preparo.campo === "oleos");
    if (frase) out.magiaNegativa[preparo.campo] = refletirRegistro(frase, preparo.ingerir);
  }

  // Reverso: uso mágico/espiritual ausente × preparo ou uso positivo registrado.
  const preparosComRegistro = PREPAROS.filter(
    (p) => !ehAusenciaPreparo(out.magiaNegativa[p.campo])
  ).map((p) => p.rotulo);
  if (/^Sem uso mágico registrado/i.test(out.usosMagicos) && preparosComRegistro.length > 0) {
    out.usosMagicos = `Uso registrado nesta ficha nos preparos abaixo (${preparosComRegistro.join(", ")}); sem outro uso mágico registrado nesta ficha.`;
  }
  const positivoComRegistro = Object.values(out.magiaPositiva).some(
    (v) => v && !/^Sem uso de/i.test(v)
  );
  if (/^Sem uso espiritual registrado/i.test(out.usosEspirituais) && positivoComRegistro) {
    out.usosEspirituais =
      "Uso registrado nesta ficha nos campos abaixo; sem outro uso espiritual registrado nesta ficha.";
  }

  // Sinônimo de preparo (mezinha, cozimento, decocção, infusão, xarope,
  // gargarejo, cataplasma, emplastro, beber, engolir) em campo servido sem
  // aviso ganha aviso no próprio campo. Precauções são o campo de aviso e
  // ficam como estão; banho/lavagem externos avisam contra ingerir.
  const SINONIMO_PREPARO =
    /mezinhas?|cozimentos?|decocç(ão|ões)|infus(ão|ões)|xaropes?|gargarejos?|cataplasmas?|emplastros?|\bbeber\b|\bengolir\b/i;
  const JA_AVISA =
    /não (fazer|ingerir|aplicar|usar|tomar|beber|passar)|sem orientação|proibid|evitar|contraindicad|não é receita/i;
  const comAviso = (texto: string): string => {
    if (!texto || !SINONIMO_PREPARO.test(texto) || JA_AVISA.test(texto)) return texto;
    if (/cataplasma|emplastro|compressa|gargarejo|enxaguar|passar/i.test(texto))
      return `${texto} Não fazer nem aplicar sem orientação da casa.`;
    if (/\bbanhos?\b|lavar|lavagem/i.test(texto))
      return `${texto} Não ingerir sem orientação da casa.`;
    return `${texto} Não fazer nem ingerir sem orientação da casa.`;
  };
  out.usosEspirituais = comAviso(out.usosEspirituais);
  out.usosMagicos = comAviso(out.usosMagicos);
  out.usosPopulares = comAviso(out.usosPopulares);
  out.descricaoBotanica = comAviso(out.descricaoBotanica);
  out.partes = { ...out.partes, detalhePartes: comAviso(out.partes.detalhePartes) };
  for (const k of Object.keys(out.magiaPositiva) as (keyof HerbMagiaPositiva)[])
    out.magiaPositiva[k] = comAviso(out.magiaPositiva[k]);
  for (const k of Object.keys(out.magiaNegativa) as (keyof HerbMagiaNegativa)[])
    out.magiaNegativa[k] = comAviso(out.magiaNegativa[k]);
  for (const k of Object.keys(out.simbolismo) as (keyof HerbSimbolismo)[])
    out.simbolismo[k] = comAviso(out.simbolismo[k]);

  return out;
}

export function buildHerb(input: HerbInput): Herb {
  const nome = input.nomePopular;
  const energia = input.classificacaoEnergia || "Planta Morna";
  const elementos = input.elementos || [];
  const planeta = planetaDaCasa(input.planetaRegente);

  const defaultPartes: HerbPartsUtilized = {
    folhas: false,
    flores: false,
    raizes: false,
    sementes: false,
    frutos: false,
    caule: false,
    cascas: false,
    resina: false,
    seiva: false,
    detalhePartes: "Parte usada e descrição botânica ainda não registradas nesta ficha.",
    ...input.partes,
  };

  const reinos = normalizeHerbReinos(input.associacoes?.reinos);

  const defaultAssociacoes: HerbAssociation = {
    reinos,
    falanges: input.associacoes?.falanges || [],
    entidades: input.associacoes?.entidades || [],
    explicacao:
      input.associacoes?.explicacao ||
      explicacaoRegistrada(
        nome,
        reinos,
        input.classificacaoEnergia,
        input.elementos,
        input.planetaRegente
      ),
  };

  const defaultMagiaPositiva: HerbMagiaPositiva = {
    aberturaCaminhos: semUso("abertura de caminhos"),
    protecao: semUso("proteção"),
    prosperidade: semUso("prosperidade"),
    amor: semUso("amor"),
    justica: semUso("justiça"),
    cura: semUso("cura"),
    mediunidade: semUso("mediunidade"),
    ancestralidade: semUso("ancestralidade"),
    sonhos: semUso("sonhos"),
    transformacao: semUso("transformação"),
    purificacao: semUso("purificação"),
    ...input.magiaPositiva,
  };

  const defaultMagiaNegativa: HerbMagiaNegativa = {
    banimento:
      "Sem uso de banimento registrado para esta erva na casa. Carga pesada, sujeira de demanda e espírito encostado no corpo se tratam com orientação da casa, não por receita de ficha.",
    banhos:
      energia === "Planta Quente" && input.classificacaoEnergia
        ? "Planta quente: banho só do pescoço para baixo, com orientação da casa."
        : semPreparo("banho"),
    defumacoes: semPreparo("defumação"),
    amuletos: semPreparo("amuleto"),
    pos: semPreparo("pó"),
    oleos: semPreparo("óleo"),
    incensos: semPreparo("incenso"),
    garrafadas: semPreparo("garrafada"),
    chas: semPreparo("chá"),
    ...input.magiaNegativa,
  };

  const defaultPrecaucoes: HerbPrecaucoes = {
    toxicidade:
      "Toxicidade não registrada nesta ficha. Não ingerir, não passar na pele nem nos olhos sem orientação da casa.",
    contraindicacoes:
      "Contraindicação não registrada nesta ficha. Não ingerir, não passar na pele nem nos olhos sem orientação da casa.",
    riscoParaAnimais:
      "Risco para animais não registrado nesta ficha. Manter fora do alcance de animais.",
    riscoParaCriancas:
      "Risco para crianças não registrado nesta ficha. Manter fora do alcance de crianças e não usar em criança sem orientação da casa.",
    riscoParaGestantes:
      "Segurança na gestação não registrada nesta ficha. Não ingerir nem usar sem orientação da casa e de profissional de saúde.",
    ...input.precaucoes,
  };

  const defaultSimbolismo: HerbSimbolismo = {
    mitos: "Sem mito registrado no acervo da casa.",
    lendas: "Sem lenda registrada no acervo da casa.",
    folclore: "Sem registro de folclore no acervo da casa.",
    curiosidades: "Sem curiosidade registrada no acervo da casa.",
    referenciasHistoricas: "",
    ...input.simbolismo,
  };

  return reconciliarPreparos({
    id: input.id,
    letra: input.letra,
    nomePopular: input.nomePopular,
    nomeCientifico: input.nomeCientifico,
    outrosNomes: input.outrosNomes || [],
    familiaBotanica: input.familiaBotanica || "",
    origem: input.origem || "",
    regioes: input.regioes || [],
    altura: input.altura || "",
    tipoDePlanta: input.tipoDePlanta || "",
    cicloDeVida: input.cicloDeVida || "",
    descricaoBotanica:
      input.descricaoBotanica ||
      "Parte usada e descrição botânica ainda não registradas nesta ficha.",
    partes: defaultPartes,
    usosEspirituais: input.usosEspirituais,
    usosMagicos: input.usosMagicos || "Sem uso mágico registrado para esta erva na casa.",
    // Sem fonte especificada, estes campos ficam vazios e a tela esconde.
    // Não restaurar texto de outra tradição como fundamento da casa.
    usosMedicinaisTridicionais: "",
    usosIndigenas: "",
    usosAfroBrasileiros: "",
    usosPopulares: input.usosPopulares || "Sem uso popular registrado para esta erva na casa.",
    classificacaoEnergia: energia,
    elementos: elementos,
    planetaRegente: planeta,
    associacoes: defaultAssociacoes,
    magiaPositiva: defaultMagiaPositiva,
    magiaNegativa: defaultMagiaNegativa,
    precaucoes: defaultPrecaucoes,
    simbolismo: defaultSimbolismo,
  });
}
