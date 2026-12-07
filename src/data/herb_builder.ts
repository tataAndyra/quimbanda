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
  reinos?: string[];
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
  "Reino das Tronqueiras": "Reino dos Cruzeiros",
  "Reino do Comércio": "Reino da Lira",
  "Reino dos Healers": "Reino das Almas",
};

export function normalizeHerbReinos(
  rawReinos: string[] | undefined,
  energia: "Planta Quente" | "Planta Morna" | "Planta Fria",
  elementos: string[],
  planeta: string,
  textHint: string
): string[] {
  const mapped: string[] = [];
  const lower = textHint.toLowerCase();

  if (rawReinos && rawReinos.length > 0) {
    for (const r of rawReinos) {
      const clean = CANONICAL_REINOS_MAP[r.trim()] || r.trim();
      if (
        [
          "Reino das Encruzilhadas",
          "Reino dos Cruzeiros",
          "Reino das Matas",
          "Reino da Kalunga Pequena (Cemitério)",
          "Reino das Almas",
          "Reino da Lira",
          "Reino da Praia (Kalunga Grande)",
        ].includes(clean) &&
        !mapped.includes(clean)
      ) {
        mapped.push(clean);
      }
    }
  }

  // Infer natural kingdoms from liturgical traits if missing or single after deduplication
  const inferSecondary = (): string => {
    if (
      /kalunga|cemitério|tumba|caveira|osso|morte|obsessor|kiumba|desobsess|exorcism/.test(lower) ||
      planeta === "Saturno"
    ) {
      return mapped.includes("Reino da Kalunga Pequena (Cemitério)")
        ? "Reino dos Cruzeiros"
        : "Reino da Kalunga Pequena (Cemitério)";
    }
    if (
      /amor|seduç|paixão|ouro|moeda|dinheiro|comércio|sorte|client|riqueza|cabaré|cigano/.test(lower) ||
      planeta === "Vênus" ||
      planeta === "Júpiter"
    ) {
      return mapped.includes("Reino da Lira") ? "Reino das Encruzilhadas" : "Reino da Lira";
    }
    if (
      /praia|mar|rio|cachoeira|água|lodo|vento|tempestade|onda|areia/.test(lower) ||
      elementos.includes("Água")
    ) {
      return mapped.includes("Reino da Praia (Kalunga Grande)")
        ? "Reino das Almas"
        : "Reino da Praia (Kalunga Grande)";
    }
    if (/cruzeiro|porteira|guarda|sentinela|tranca|demanda|guerra/.test(lower) || planeta === "Marte") {
      return mapped.includes("Reino das Encruzilhadas")
        ? "Reino dos Cruzeiros"
        : "Reino das Encruzilhadas";
    }
    if (/alma|lomba|ancestral|sonho|intuiç|oráculo|calma|repouso/.test(lower) || planeta === "Lua") {
      return mapped.includes("Reino das Almas") ? "Reino dos Cruzeiros" : "Reino das Almas";
    }
    return mapped.includes("Reino das Matas") ? "Reino das Encruzilhadas" : "Reino das Matas";
  };

  if (mapped.length === 0) {
    const first = inferSecondary();
    mapped.push(first);
  }
  if (mapped.length === 1) {
    const sec = inferSecondary();
    if (!mapped.includes(sec)) {
      mapped.push(sec);
    } else {
      const fallback =
        mapped[0] === "Reino das Encruzilhadas" ? "Reino dos Cruzeiros" : "Reino das Encruzilhadas";
      mapped.push(fallback);
    }
  }

  return mapped.slice(0, 2);
}

export function deriveQuimbandaLineage(
  nome: string,
  reinos: string[],
  energia: "Planta Quente" | "Planta Morna" | "Planta Fria",
  elementos: string[],
  planeta: string,
  textHint: string
): { falanges: string[]; entidades: string[]; explicacao: string } {
  const lower = `${nome} ${textHint}`.toLowerCase();
  const falanges: string[] = [];
  const entidades: string[] = [];

  for (const reino of reinos) {
    if (reino === "Reino das Encruzilhadas") {
      if (energia === "Planta Quente" || planeta === "Marte" || /corte|demanda|defesa|porteira|espada|espinho/.test(lower)) {
        falanges.push("Povo/Legião das Encruzilhadas das Ruas/Estradas", "Povo/Legião das Encruzilhadas dos Trilhos");
        entidades.push("Exu Tranca Ruas das Encruzilhadas", "Exu Tiriri", "Exu Marabô");
      } else if (/ouro|dinheiro|comércio|abertura|caminho/.test(lower)) {
        falanges.push("Povo/Legião das Encruzilhadas da Lira", "Povo/Legião das Encruzilhadas das Ruas/Estradas");
        entidades.push("Exu Rei das Sete Encruzilhadas", "Maria Padilha das Encruzilhadas", "Exu Veludo da Lira");
      } else {
        falanges.push("Povo/Legião das Encruzilhadas das Matas", "Povo/Legião das Encruzilhadas da Lomba");
        entidades.push("Exu Sete Encruzilhadas", "Pombagira Sete Encruzilhadas", "Exu Meia Noite");
      }
    } else if (reino === "Reino dos Cruzeiros") {
      if (energia === "Planta Quente" || /guarda|tranca|corte|feitiç/.test(lower)) {
        falanges.push("Povo/Legião dos Cruzeiros da Estrada/Rua", "Povo/Legião dos Cruzeiros da Kalunga Pequena");
        entidades.push("Exu Rei dos Cruzeiros", "Exu Tranca Tudo", "Exu dos Sete Cruzeiros");
      } else {
        falanges.push("Povo/Legião dos Cruzeiros das Almas", "Povo/Legião dos Cruzeiros das Matas");
        entidades.push("Pombagira Rainha dos Cruzeiros", "Maria Mulambo do Cruzeiro", "Exu Figueira");
      }
    } else if (reino === "Reino da Kalunga Pequena (Cemitério)") {
      if (/osso|caveira|casca|raiz|veneno|tóxic|corte/.test(lower) || energia === "Planta Quente") {
        falanges.push("Povo/Legião das Caveiras", "Povo/Legião da Porteira da Kalunga Pequena");
        entidades.push("Exu Tatá Caveira", "Rosa Caveira", "Exu Caveira", "Exu Sete Porteiras");
      } else {
        falanges.push("Povo/Legião das Tumbas", "Povo/Legião das Mirongas", "Povo/Legião da Kalunga da Mata");
        entidades.push("Exu Pimenta", "Pombagira Rainha do Cemitério", "Exu Malê", "Exu Sete Catacumbas");
      }
    } else if (reino === "Reino das Almas") {
      if (/cura|bálsamo|pulmão|fígado|estômago|chá|calm|banho/.test(lower)) {
        falanges.push("Povo/Legião das Almas da Mata", "Povo/Legião da Lomba");
        entidades.push("Exu Curador", "Exu Rei das Almas", "Pombagira Rainha das Almas");
      } else {
        falanges.push("Povo/Legião da Lomba", "Povo/Legião das Almas do Oriente");
        entidades.push("Exu Tranca Ruas das Almas", "Maria Padilha das Almas", "Pombagira Maria Quitéria", "Exu Sete Lombas");
      }
    } else if (reino === "Reino da Lira") {
      if (/amor|paixão|rosa|perfum|doce|atraç|feitiç|seduç/.test(lower) || planeta === "Vênus") {
        falanges.push("Povo/Legião do Cabaré", "Povo/Legião do Oriente");
        entidades.push("Maria Padilha Rainha da Lira", "Pombagira Sete Saias", "Pombagira Cigana", "Exu Veludo da Lira");
      } else {
        falanges.push("Povo/Legião do Ouro", "Povo/Legião do Comércio", "Povo/Legião dos Malandros");
        entidades.push("Exu Lúcifer / Rei da Lira", "Exu Chama Dinheiro", "Pombagira Chama Dinheiro", "Zé Pelintra");
      }
    } else if (reino === "Reino da Praia (Kalunga Grande)") {
      if (/vento|tempestade|ar|fumaç|defuma/.test(lower) || elementos.includes("Ar")) {
        falanges.push("Povo/Legião dos Ventos", "Povo/Legião das Cachoeiras");
        entidades.push("Exu Ventania", "Pombagira Rosa dos Ventos", "Pombagira das Sete Cachoeiras");
      } else if (/lodo|mangue|pântano|raiz|descarrego/.test(lower)) {
        falanges.push("Povo/Legião do Lodo", "Povo/Legião das Pedras");
        entidades.push("Exu do Lodo", "Pombagira do Lodo", "Exu Pedra Lisa");
      } else {
        falanges.push("Povo/Legião do Mar", "Povo/Legião dos Rios");
        entidades.push("Exu Rei das Praias", "Pombagira Rainha das Praias", "Exu Maré", "Pombagira Menina da Praia");
      }
    } else if (reino === "Reino das Matas") {
      if (energia === "Planta Quente" || /espinho|cipó|veneno|caça|guerra|defesa|corte/.test(lower)) {
        falanges.push("Povo/Legião das Árvores", "Povo/Legião das Serras");
        entidades.push("Exu Pantera Negra", "Pombagira Rainha das Matas", "Exu Marabá", "Exu Serra Negra");
      } else {
        falanges.push("Povo/Legião das Árvores", "Povo/Legião das Campinas");
        entidades.push("Exu Curador", "Exu das Matas", "Pombagira das Matas", "Exu Campina");
      }
    }
  }

  const uniqueFalanges = Array.from(new Set(falanges)).slice(0, 3);
  const uniqueEntidades = Array.from(new Set(entidades)).slice(0, 4);

  const explicacao = `Na liturgia da Quimbanda Ypykuéra, ${nome} (${energia.toLowerCase()}, regência de ${planeta} nos elementos ${elementos.join(
    " e "
  )}) responde diretamente à força do ${reinos.join(
    " e do "
  )}, sendo empregada em banhos rituais, defumações, pós e firmezas de assentamento para sustentação de corrente e operação mágica.`;

  return {
    falanges: uniqueFalanges,
    entidades: uniqueEntidades,
    explicacao,
  };
}

export function buildHerb(input: HerbInput): Herb {
  const nome = input.nomePopular;
  const energia = input.classificacaoEnergia || "Planta Morna";
  const elementos = input.elementos || ["Terra"];
  const planeta = input.planetaRegente || "Lua";
  const textHint = `${input.usosEspirituais || ""} ${input.usosMagicos || ""} ${input.usosAfroBrasileiros || ""}`;

  const defaultPartes: HerbPartsUtilized = {
    folhas: true,
    flores: false,
    raizes: false,
    sementes: false,
    frutos: false,
    caule: false,
    cascas: false,
    resina: false,
    seiva: false,
    detalhePartes: `As folhas e partes ativas de ${nome} concentram sua força vegetal e princípios voláteis utilizados nos preparos rituais de terreiro.`,
    ...input.partes,
  };

  const reinos = normalizeHerbReinos(
    input.associacoes?.reinos,
    energia,
    elementos,
    planeta,
    textHint
  );

  const derived = deriveQuimbandaLineage(nome, reinos, energia, elementos, planeta, textHint);

  const defaultAssociacoes: HerbAssociation = {
    reinos,
    falanges:
      input.associacoes?.falanges && input.associacoes.falanges.length > 0
        ? input.associacoes.falanges
        : derived.falanges,
    entidades:
      input.associacoes?.entidades && input.associacoes.entidades.length > 0
        ? input.associacoes.entidades
        : derived.entidades,
    explicacao: input.associacoes?.explicacao || derived.explicacao,
  };

  const defaultMagiaPositiva: HerbMagiaPositiva = {
    aberturaCaminhos: `${input.nomePopular}: desobstrui trancamentos nos ${input.reinos?.length > 0 ? input.reinos.map(r=>r.replace(/Reino da? /,"")).join(" e ") : "7 Reinos"} e fortalece a marcha ${input.classificacaoEnergia.toLowerCase()} do praticante.`,
    protecao: `Firma uma barreira vegetal ativa contra inveja, mau-olhado e projeções mentais hostis, alinhada à ${input.classificacaoEnergia.toLowerCase()} do ${input.nomePopular}.`,
    prosperidade: `Atrai fluxo de sustento e estabilidade material, favorecendo o movimento comercial e a sorte ${input.classificacaoEnergia.toLowerCase()} em ${input.reinos?.length > 0 ? input.reinos.map(r=>r.replace(/Reino da? /,"")).join(" e ") : "todos os reinos"}.`,
    amor: `Favorece o magnetismo pessoal, o respeito mútuo e o alinhamento afetivo sem submissão, sob a influência de ${input.planetaRegente || "Vênus"}.`,
    justica: `Sustenta a firmeza de palavra, a postura justa e a defesa contra calúnias e emboscadas, regido por ${input.classificacaoEnergia === "Planta Quente" ? "Marte" : "justiça equilibrada"}.`,
    cura: `Auxilia na recomposição vital do corpo energético após desgastes físicos e espirituais, com ação ${input.classificacaoEnergia.toLowerCase() === "planta quente" ? "revigorante" : "calmante"}.`,
    mediunidade: `Prepara e estabiliza o aparelho mediúnico para o acoplamento seguro da corrente em terra, fortalecido pela ${input.classificacaoEnergia.toLowerCase()}.`,
    ancestralidade: `Conecta o praticante à memória dos antigos mestres erveiros, pajés e guardiões da terra, especialmente os da linhagem ${input.reinos?.length > 0 ? input.reinos.map(r=>r.replace(/Reino da? /,"")).join(" e ") : "ancestrais"}.`,
    sonhos: `Protege o repouso noturno contra assédios astrais e favorece avisos lúcidos em sonho, usando a força ${input.classificacaoEnergia.toLowerCase()} de ${input.nomePopular}.`,
    transformacao: `Atua na virada de ciclos de estagnação, despertando atitude e poder de decisão ${input.classificacaoEnergia.toLowerCase() === "planta quente" ? "com fogo e determinação" : "com serenidade e foco"}.`,
    purificacao: `Limpa miasmas, larvas astrais e resíduos densos acumulados no campo vital, promovendo renovação ${input.classificacaoEnergia.toLowerCase() === "planta quente" ? "quente e intensa" : "fria e duradera"}.`,
    ...input.magiaPositiva,
  };

  const defaultMagiaNegativa: HerbMagiaNegativa = {
    banimento: `Expulsão direta de kiumbas, espíritos errantes e parasitas astrais alojados no ambiente ou na aura, usando a força ${input.classificacaoEnergia.toLowerCase()} de ${input.nomePopular}.`,
    banhos: input.classificacaoEnergia === "Planta Quente"
      ? `Banho ritual tomado estritamente do pescoço para baixo para corte de cargas densas e descarrego, com ${input.nomePopular}.`
      : `Banho ritual preparado por maceração ou infusão morna para limpeza e recomposição energética, com ${input.nomePopular}.`,
    defumacoes: `Queima das folhas ou partes secas em brasa viva para purificar o terreiro, o lar ou o comércio, usando ${input.nomePopular} e sua ${input.classificacaoEnergia.toLowerCase()} força.`,
    amuletos: `Elemento vegetal consagrado em patuás, guias ou firmezas de tronqueira para guarda contínua, consagrado a ${input.nomePopular}.`,
    pos: `Folhas secas piladas e reduzidas a pó fino (kuîgûara) para sopro ritual de abertura ou banimento${input.nomePopular ? " consagrado a " + input.nomePopular : ""}.`,
    oleos: `Maceração oleosa empregada na unção de velas, ferros e ferramentas rituais, com essência de ${input.nomePopular}.`,
    incensos: `Composição aromática natural para defumação de chamada e limpeza de atmosfera espiritual, usando ${input.nomePopular}.`,
    garrafadas: `Uso restrito à tradição fitoterápica popular sob conhecimento rigoroso de dosagem e toxicidade${input.nomePopular ? " com " + input.nomePopular : ""}.`,
    chas: `Emprego tradicional conforme a segurança fitoterápica da espécie, priorizando sempre o uso ritual externo${input.nomePopular ? " de " + input.nomePopular : ""}.`,
    ...input.magiaNegativa,
  };

  const defaultPrecaucoes: HerbPrecaucoes = {
    toxicidade: `Segura no uso ritual externo tradicional (banhos e defumações). Respeitar sempre a dosagem${input.nomePopular ? " em qualquer uso interno com " + input.nomePopular : ""}.`,
    contraindicacoes: `Evitar contato direto de infusões concentradas com mucosas sensíveis, olhos ou feridas abertas${input.nomePopular ? " para " + input.nomePopular : ""}.`,
    riscoParaAnimais: `Manter folhas, sementes e preparados rituais${input.nomePopular ? " de " + input.nomePopular : ""} fora do alcance de cães, gatos e outros animais domésticos.`,
    riscoParaCriancas: `Armazenar ervas secas, pós e banhos${input.nomePopular ? " de " + input.nomePopular : ""} longe do alcance direto de crianças pequenas.`,
    riscoParaGestantes: `Gestantes devem restringir o uso a defumações suaves do ambiente${input.nomePopular ? " com " + input.nomePopular : ""}, evitando chás ou banhos quentes de descarrego.`,
    ...input.precaucoes,
  };

  const defaultSimbolismo: HerbSimbolismo = {
    mitos: `${input.nomePopular} — Reconhecida nas tradições rurais como planta de sentinela cuja força vegetal vigia os limites entre o que se cultiva e o que cresce selvagem.`,
    lendas: `A tradição oral ensina que ${input.nomePopular}, ao ser plantado ou colhido com intenção ritual, age como termômetro e escudo contra demandas dirigidas ao seu proprietário.`,
    folclore: `No saber popular brasileiro, os ramos de ${input.nomePopular} são empregados em benzimentos de corte de quebranto e abertura de sorte, especialmente quando ligados ao seu reino (${reinos.map(r=>r.replace('Reino da ','')).join(' e ')}) e à sua energia (${input.classificacaoEnergia}).`,
    curiosidades: `${input.nomePopular} adapta-se com vigor ao solo brasileiro, concentrando seus óleos e princípios ativos conforme a fase lunar (${input.planetaRegente}) e o horário da colheita.`,
    referenciasHistoricas: `Registrada nos cadernos de botânica médica e nos receituários tradicionais de raizeiros e pajés do Brasil, sob o domínio do Reino ${input.classificacaoEnergia === "Planta Quente" ? "Fogo" : input.classificacaoEnergia} e dos elementos ${input.elementos.join(", ")}.`,
    ...input.simbolismo,
  };

  return {
    id: input.id,
    letra: input.letra,
    nomePopular: input.nomePopular,
    nomeCientifico: input.nomeCientifico,
    outrosNomes: input.outrosNomes || [],
    familiaBotanica: input.familiaBotanica || "Botânica Tradicional",
    origem: input.origem || "Nativa ou Aclimatada no Brasil",
    regioes: input.regioes || ["Todo o Brasil"],
    altura: input.altura || "Porte variável",
    tipoDePlanta: input.tipoDePlanta || "Arbusto ou Erva",
    cicloDeVida: input.cicloDeVida || "Perene",
    descricaoBotanica:
      input.descricaoBotanica ||
      `${input.nomePopular} (${input.nomeCientifico}) é uma espécie vegetal de ${input.classificacaoEnergia.toLowerCase()} classificação, reconhecida pela potência de suas ${input.elementos?.length ? input.elementos.join(" e ").toLowerCase() : "folhas"} nos rituais de ${input.reinos?.length ? input.reinos.map(r=>r.replace(/Reino da? /,"")).join(" e ") : "fundamento"}.`,
    partes: defaultPartes,
    usosEspirituais: input.usosEspirituais,
    usosMagicos:
      input.usosMagicos ||
      `Empregada em banhos rituais de maceração ou decocção, defumações de limpeza e firmezas de ponto nos 7 Reinos da Quimbanda Ypykuéra.`,
    usosMedicinaisTridicionais:
      input.usosMedicinaisTridicionais ||
      `Utilizada na fitoterapia popular brasileira em infusões, decocções ou compressas tópicas conforme suas propriedades tradicionais.`,
    usosIndigenas:
      input.usosIndigenas ||
      `Empregada pelos povos originários e pajés em banhos de fortalecimento, defumações de cura e preparos da medicina da floresta.`,
    usosAfroBrasileiros:
      input.usosAfroBrasileiros ||
      `Planta de fundamento na Quimbanda Ypykuéra e na macumba antiga, utilizada em banhos de preparação, sacudimentos, lavagem de assentamentos e firmezas de força.`,
    usosPopulares:
      input.usosPopulares ||
      `Consagrada na sabedoria das antigas rezadeiras e raizeiros para banhos revigorantes, benzimentos e proteção doméstica.`,
    classificacaoEnergia: energia,
    elementos: elementos,
    planetaRegente: planeta,
    associacoes: defaultAssociacoes,
    magiaPositiva: defaultMagiaPositiva,
    magiaNegativa: defaultMagiaNegativa,
    precaucoes: defaultPrecaucoes,
    simbolismo: defaultSimbolismo,
  };
}
