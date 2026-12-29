import * as fs from "fs";
import * as path from "path";
import { entities } from "./src/data/entities.ts";
import { kingdoms, kingdomCombinations21, kingdomsTreatiseIntro, kingdomsEditorialRules, readingOrderGuide } from "./src/data/kingdoms.ts";
import { herbsData } from "./src/data/herbs.ts";
import { historyChapters, ORACLE_OPENING_PRAYER } from "./src/data/history.ts";
import { dictionaryData } from "./src/data/languages.ts";
import { oracleKingdoms, caidasDefinitions, CAIDA_RITUAL_SPECIFICS, getMacumbaFundamentoForCast } from "./src/data/oracle.ts";
import * as symb from "./src/data/symbology.ts";
import * as lunar from "./src/data/lunar_astro.ts";
import { TATA_KINGDOM_DETAILS, getTataPrescriptionForCaida } from "./src/data/tataPrescriptions.ts";
import { YPYKUERA_INTELLIGENCE_CODEX, CAIDA_FOUR_STATE_MATRIX } from "./src/data/tataMasterCodex.ts";

const OUT = path.join(process.cwd(), "CONHECIMENTO_COMPLETO");
fs.mkdirSync(OUT, { recursive: true });

const L: Record<string,string> = {
  id:"ID", name:"Nome", title:"Título", subtitle:"Subtítulo", subhead:"Subtítulo", description:"Descrição",
  content:"Texto integral", type:"Tipo", primaryKingdom:"Reino primário", secondaryKingdoms:"Reinos secundários",
  meaning:"Significado", beverage:"Bebida", smoke:"Fumo", offerings:"Oferendas", herbs:"Ervas",
  personalityArchetype:"Arquétipo de personalidade", ancestralRootRole:"Papel de raiz ancestral", oracleVoice:"Voz oracular",
  numberSeven:"Sete cabalístico", falanges:"Falanges",
  essentialQuestion:"Pergunta essencial", principle:"Princípio", movement:"Movimento", humanField:"Campo humano",
  keyPhrase:"Frase-chave", fundamento:"Fundamento", whenFavorable:"Quando favorável", whenTension:"Quando em tensão",
  domains:"Domínios", cowrieNumber:"Búzios abertos", cowrieSignificance:"Significado do número de búzios",
  oracleCaidas7:"Leitura pelas 7 Caídas", distinctionKey:"Chave de distinção", esotericCorrespondences:"Correspondências esotéricas",
  rulersTradition:"Soberanos da tradição", territoriesAndMysteries:"Territórios e mistérios", peoples49:"Povos/Legiões (49)",
  peoples63:"Os 63 Povos (lista de 9)", k1:"Reino 1", k2:"Reino 2", formula:"Fórmula", summary:"Síntese", positive:"Positivo",
  tension:"Tensão", love:"Amor", financial:"Financeiro", spiritual:"Espiritual", personalityImpact:"Impacto na personalidade",
  ancestralImpact:"Impacto ancestral", label:"Rótulo", items:"Itens", caidaNumber:"Caída nº", key:"Chave", value:"Valor",
  day:"Dia", planet:"Planeta", metal:"Metal", element:"Elemento", note:"Nota", exu:"Exu", pombagira:"Pombagira",
  rulers:"Soberanos", image:"Imagem", imageCaption:"Legenda da imagem",
  letra:"Letra", nomePopular:"Nome popular", nomeCientifico:"Nome científico", outrosNomes:"Outros nomes",
  familiaBotanica:"Família botânica", origem:"Origem", regioes:"Regiões", altura:"Altura", tipoDePlanta:"Tipo de planta",
  cicloDeVida:"Ciclo de vida", descricaoBotanica:"Descrição botânica", partes:"Partes utilizadas",
  usosEspirituais:"Usos espirituais", usosMagicos:"Usos mágicos", usosMedicinaisTridicionais:"Usos medicinais tradicionais",
  usosIndigenas:"Usos indígenas", usosAfroBrasileiros:"Usos afro-brasileiros", usosPopulares:"Usos populares",
  classificacaoEnergia:"Classificação de energia", elementos:"Elementos", planetaRegente:"Planeta regente",
  associacoes:"Associações (reinos/falanges/entidades)", magiaPositiva:"Magia positiva", magiaNegativa:"Magia negativa",
  precaucoes:"Precauções", simbolismo:"Simbolismo", reinos:"Reinos", explicacao:"Explicação",
  word:"Palavra", originalWriting:"Grafia original", pronunciation:"Pronúncia", variations:"Variações",
  originLanguage:"Língua de origem", literalMeaning:"Significado literal", culturalMeaning:"Significado cultural",
  spiritualMeaning:"Significado espiritual", historicalContext:"Contexto histórico", examplesOfUse:"Exemplos de uso",
  wordEvolution:"Evolução da palavra", currentUsageInBrazil:"Uso atual no Brasil", relatedWords:"Palavras relacionadas",
  historicalSource:"Fonte histórica", relevanceToTradition:"Relevância para a tradição",
  theme:"Tema", spiritualFocus:"Foco espiritual", materialFocus:"Foco material",
  positiveSpiritual:"Positivo — Cara (espiritual)", positiveMaterial:"Positivo — Coroa (material)",
  negativeSpiritual:"Negativo — Cara (espiritual)", negativeMaterial:"Negativo — Coroa (material)",
  tipoOperacao:"Tipo de operação", subtituloOperacao:"Subtítulo da operação", localDeEntrega:"Local de entrega",
  padeEAlquimiaMaterial:"Padê e alquimia material", complementoDoCruzamento:"Complemento do cruzamento",
  atoLiturgicoDaCaida:"Ato litúrgico da caídas", ervasRecommendadas:"Ervas recomendadas", banhoEDefumacao:"Banho e defumação",
  category:"Categoria", strokePrinciple:"Princípio do traço", meaningShort:"Significado breve", ritualUse:"Uso ritual",
  kingdomAssociations:"Reinos associados", examples:"Exemplos", rules:"Regras", operationalDirective:"Diretriz operacional",
  bloodCovenant:"Pacto de sangue", pillars:"Pilares", number:"Número", essence:"Essência", lovePositive:"Amor (positivo)",
  loveNegative:"Amor (negativo)", workPositive:"Trabalho (positivo)", workNegative:"Trabalho (negativo)",
  diaDaSemana:"Dia da semana", faseDaLua:"Fase da lua", tipoDeSacrificioAnimal:"Tipo de sacrifício / operação animal",
  oferendaPade:"Oferenda / padê", ervasQuentesCorte:"Ervas quentes (corte)", ervasMornasFirmeza:"Ervas mornas (firmeza)",
  modoPreparoBanho:"Modo de preparo do banho", defumacao:"Defumação", atoLiturgico:"Ato litúrgico",
  reinoKey:"Reino (chave)", reinoNome:"Reino", reinoKeyName:"Reino", caidaNumero:"Caída nº", caidaTitulo:"Caída",
  maioral:"Maioral", polarity:"Polaridade", coinFace:"Moeda", chosenEntityName:"Entidade escolhida",
  directionKingdomKey:"Reino de direção (chave)", directionKingdomName:"Reino de direção",
  localPositivo:"Local (positivo)", localNegativo:"Local (negativo)", elementosPositivo:"Elementos (positivo)",
  elementosNegativo:"Elementos (negativo)", luaPositiva:"Lua (positiva)", luaNegativa:"Lua (negativa)",
  sacrificioExu:"Sacrifício — Exu", sacrificioPombagira:"Sacrifício — Pombagira", sacrificioCortePesado:"Sacrifício — corte pesado",
  padePositivo:"Padê (positivo)", padeNegativo:"Padê (negativo)", banhoPositivo:"Banho (positivo)", banhoNegativo:"Banho (negativo)",
  defumacaoPositiva:"Defumação (positiva)", defumacaoNegativa:"Defumação (negativa)",
  primaryDayName:"Dia primário", secondaryDayName:"Dia secundário", positiveLunarId:"Lua positiva (id)",
  negativeLunarId:"Lua negativa (id)", ervasQuentes:"Ervas quentes", ervasMornas:"Ervas mornas",
  kingdomIdInCatalog:"Reino no catálogo", exemploDeElementos:"Exemplos de elementos",
  dos:"Domínios", preparationSteps:"Passos de preparação", prayerText:"Texto da reza",
};

function lab(k:string){ return L[k] || k; }
function isObj(v:any){ return v && typeof v==="object" && !Array.isArray(v); }

function renderVal(v:any, depth:number): string {
  if (v===null || v===undefined) return "—";
  if (typeof v==="string") return v;
  if (typeof v==="number" || typeof v==="boolean") return String(v);
  if (Array.isArray(v)) {
    if (v.length===0) return "_(vazio)_";
    if (v.every(x=>typeof x!=="object" || x===null)) {
      const j = v.map(String).join(" • ");
      if (j.length<=350 && depth>=2) return j;
      return v.map(x=>`- ${String(x)}`).join("\n");
    }
    return v.map((item,i)=>{
      if (isObj(item) || Array.isArray(item)) {
        const head = (item as any).title || (item as any).name || (item as any).label || (item as any).word || "";
        const pref = depth<=1 ? `#### ${i+1}. ${head}`.trim() : `**${i+1}. ${head}**`.trim();
        return `${pref}\n\n${renderVal(item, depth+1)}`;
      }
      return `- ${String(item)}`;
    }).join("\n\n");
  }
  if (isObj(v)) {
    if (depth>7) return "```json\n"+JSON.stringify(v,null,2)+"\n```";
    const parts:string[]=[];
    for (const [k,val] of Object.entries(v)) {
      if (val===undefined) continue;
      const rv = renderVal(val, depth+1);
      if (typeof val==="string" && val.length>220) parts.push(`**${lab(k)}:**\n\n${rv}`);
      else if (Array.isArray(val) && val.length>0 && typeof val[0]==="object") parts.push(`**${lab(k)}:**\n\n${rv}`);
      else parts.push(`**${lab(k)}:** ${rv}`);
    }
    return parts.join("\n\n");
  }
  return String(v);
}
function header(vol:string, title:string, source:string, intro:string){
  return `# ${vol} — ${title}\n\n> Fonte integral: \`${source}\` · Renderização campo a campo, sem resumo nem corte. Gerado em 11/12/2026 a partir dos dados vivos do app.\n\n${intro}\n\n---\n\n`;
}
function save(name:string, content:string){
  fs.writeFileSync(path.join(OUT,name), content, "utf-8");
  console.log(name, content.length, "chars", content.split("\n").length, "linhas");
}

// 01 REINOS
{
  let s = header("VOLUME 1","OS 7 REINOS, OS 63 POVOS E OS 28 CRUZAMENTOS","src/data/kingdoms.ts",
    `Contém integralmente: regras editoriais da casa, tratado introdutório dos 7 Reinos, os 7 Reinos completos (fundamento, correspondências, soberanos, domínios amor/finanças/espiritual, leitura pelas 7 Caídas, territórios/mistérios com todos os itens, **49 Povos/Legiões nomeados** e **lista dos 63 Povos**), as **28 combinações** (7 puras × + 21 cruzadas +) e o guia de ordem de leitura. Total de entradas: ${kingdoms.length} reinos · ${kingdomCombinations21.length} combinações.`);
  s += `## Regras editoriais da casa\n\n${renderVal(kingdomsEditorialRules,1)}\n\n---\n\n`;
  s += `## Tratado introdutório — dimensões e sete perguntas de síntese\n\n${renderVal(kingdomsTreatiseIntro,1)}\n\n---\n\n`;
  kingdoms.forEach((k:any,i:number)=>{
    s += `## Reino ${i+1} de 7 — ${k.name}\n\n${renderVal(k,1)}\n\n---\n\n`;
  });
  s += `# AS 28 COMBINAÇÕES (${kingdomCombinations21.length} entradas no array \`kingdomCombinations21\`)\n\n`;
  kingdomCombinations21.forEach((c:any,i:number)=>{
    s += `## ${i+1}. ${c.title}\n\n${renderVal(c,1)}\n\n---\n\n`;
  });
  s += `## Guia de ordem de leitura (a ordem dos dois reinos importa)\n\n${renderVal(readingOrderGuide,1)}\n`;
  save("01_REINOS_E_CRUZAMENTOS.md", s);
}
// 02 ENTIDADES
{
  let s = header("VOLUME 2","AS 112 ENTIDADES — EXUS E POMBAGIRAS DOS 7 REINOS","src/data/entities.ts",
    `**112 guardiões** (56 Exus + 56 Pombagiras), 16 por reino primário, na ordem do arquivo. Ficha integral de cada um: significado, bebida, fumo, oferendas, ervas, descrição, arquétipo de personalidade, papel de raiz ancestral e voz oracular.`);
  entities.forEach((e:any,i:number)=>{
    s += `## ${i+1}. ${e.name} — ${e.primaryKingdom}\n\n${renderVal(e,1)}\n\n---\n\n`;
  });
  save("02_ENTIDADES_112.md", s);
}
// 03 TRATADO / HISTÓRIA
{
  let s = header("VOLUME 3","TRATADO DA CASA — HISTÓRIA E COSMOLOGIA KA'AUNA","src/data/history.ts",
    `**${historyChapters.length} capítulos e ${historyChapters.reduce((a:any,c:any)=>a+c.sections.length,0)} seções** com o texto integral, mais a Reza de Abertura da Mesa Oracular.`);
  s += `## Reza de Abertura da Mesa Oracular\n\n${renderVal(ORACLE_OPENING_PRAYER,1)}\n\n---\n\n`;
  historyChapters.forEach((ch:any)=>{
    s += `# ${ch.title}\n\n*${ch.subtitle||""}*\n\n`;
    ch.sections.forEach((sec:any,i:number)=>{
      s += `## ${i+1}. ${sec.title}\n\n`;
      if (sec.image) s += `![${sec.title}](${sec.image})\n\n`;
      s += `${sec.content}\n\n`;
      if (sec.imageCaption) s += `*Legenda: ${sec.imageCaption}*\n\n`;
    });
    s += `---\n\n`;
  });
  save("03_TRATADO_HISTORIA.md", s);
}
// 04 ORÁCULO + CODEX + FUNDAMENTOS ENUMERADOS
{
  let s = header("VOLUME 4","ORÁCULO DAS 7 CAÍDAS — MESA, CAÍDAS, CÓDIGO YPYKUÉRA E FUNDAMENTOS DE MACUMBA","src/data/oracle.ts · src/data/tataMasterCodex.ts",
    `Os 7 Reinos no jogo (1–7 búzios), as 7 Caídas, as especificidades rituais por caídas × Maioral × moeda, o **Código Ypykuéra** (4 pilares + pacto de sangue), a **Matriz dos 4 Estados** de cada caídas e os **fundamentos de macumba enumerados** (Reino de origem × Reino de destino do tridente × Maioral +/− × moeda cara/coroa = 196 combinações, com a caídas nº 1; o ato litúrgico varia por caídas conforme a tabela de especificidades acima).`);
  s += `## Os 7 Reinos no jogo (búzios abertos)\n\n${renderVal(oracleKingdoms,1)}\n\n---\n\n`;
  s += `## Definição das 7 Caídas\n\n${renderVal(caidasDefinitions,1)}\n\n---\n\n`;
  s += `## Especificidades rituais por Caída (Maioral × Moeda)\n\n${renderVal(CAIDA_RITUAL_SPECIFICS,1)}\n\n---\n\n`;
  s += `## Código Ypykuéra — inteligência do Oráculo da casa\n\n${renderVal(YPYKUERA_INTELLIGENCE_CODEX,1)}\n\n---\n\n`;
  s += `## Matriz dos Quatro Estados de cada Caída (+CARA / +COROA / −CARA / −COROA)\n\n${renderVal(CAIDA_FOUR_STATE_MATRIX,1)}\n\n---\n\n`;
  s += `# FUNDAMENTOS DE MACUMBA ENUMERADOS (196 combinações da Caída 1)\n\n`;
  let n=0;
  for (let open=1; open<=7; open++) for (let dir=1; dir<=7; dir++) for (const maioral of ["positive","negative"] as const) for (const coin of ["espiritual","material"] as const) {
    const cast:any = { fallNumber:1, openCowries:open, maioral, coin, polarity: open<=4?"exu":"pombagira", tridentDirection:dir };
    const f:any = getMacumbaFundamentoForCast(cast);
    n++;
    s += `## ${n}. ${oracleKingdoms[open].name} ➔ ${oracleKingdoms[dir].name} · Maioral ${maioral==="positive"?"+":"−"} · Moeda ${coin==="espiritual"?"Cara":"Coroa"}\n\n${renderVal(f,1)}\n\n---\n\n`;
  }
  save("04_ORACULO_E_CODIGO.md", s);
}
// 05 ERVAS
{
  let s = header("VOLUME 5","ERVAS SAGRADAS — KA'A (257 FICHAS INTEGRAIS)","src/data/herbs.ts + herbs_part1…15.ts + herb_builder.ts",
    `**${herbsData.length} ervas** após deduplicação por id. Ficha completa de cada uma: botânica, partes, usos espirituais/mágicos/medicinais/indígenas/afro-brasileiros/populares, energia, elementos, planeta, associações de reino/falange/entidade, magia positiva e negativa, precauções e simbolismo.`);
  herbsData.forEach((h:any,i:number)=>{
    s += `## ${i+1}. ${h.nomePopular} — *${h.nomeCientifico}*\n\n${renderVal(h,1)}\n\n---\n\n`;
  });
  save("05_ERVAS_257.md", s);
}
// 06 DICIONÁRIO
{
  let s = header("VOLUME 6","DICIONÁRIO RITUAL — 108 VERBETES INTEGRAIS","src/data/languages.ts (tupi/bantu/brazil)",
    `**${dictionaryData.length} verbetes** únicos: grafia original, pronúncia, variações, língua de origem, significados literal/cultural/espiritual, contexto histórico, exemplos, evolução, uso atual no Brasil, palavras relacionadas, fonte e relevância para a tradição.`);
  dictionaryData.forEach((d:any,i:number)=>{
    s += `## ${i+1}. ${d.word} (${d.originalWriting||""}) — ${d.originLanguage}\n\n${renderVal(d,1)}\n\n---\n\n`;
  });
  save("06_DICIONARIO_108.md", s);
}
// 07 SIMBOLOGIA
{
  let s = header("VOLUME 7","SIMBOLOGIA, PONTOS RISCADOS E TRIDENTES","src/data/symbology.ts",
    `Tratado em 8 seções, 6 princípios geométricos do traço, 7 pigmentos sagrados, **22 selos sagrados**, 8 tipologias de tridente, **22 elementos do ponto riscado**, 7 arquétipos de assinatura de reino, 11 combinações de sinergia de selos e os 5 passos de leitura do ponto riscado — tudo integral.`);
  for (const [key,val] of Object.entries(symb as any)) {
    if (typeof val==="function") continue;
    s += `## ${key}\n\n${renderVal(val,1)}\n\n---\n\n`;
  }
  save("07_SIMBOLOGIA.md", s);
}
// 08 LUA
{
  let s = header("VOLUME 8","LUA, HORAS PLANETÁRIAS, NUMEROLOGIA E MATRIARCADO","src/data/lunar_astro.ts",
    `Ordem caldaica e regentes dos dias, horas planetárias, 8 estações da lua sobre as 4 fases rituais, 7 dias planetários, numerologia ancestral 1–9, números mestres (3·7·9·14·21·63) e o Tratado do Matriarcado — tudo integral. Funções de cálculo (\`calculateLunarState\`, \`calculatePlanetaryHours\`) continuam no código-fonte.`);
  const skip = new Set(["calculateLunarState","calculatePlanetaryHours"]);
  for (const [key,val] of Object.entries(lunar as any)) {
    if (typeof val==="function" || skip.has(key)) continue;
    s += `## ${key}\n\n${renderVal(val,1)}\n\n---\n\n`;
  }
  save("08_LUA_NUMEROLOGIA_MATRIARCADO.md", s);
}
// 09 PRESCRIÇÕES DO TATA
{
  let s = header("VOLUME 9","PRESCRIÇÕES E FUNDAMENTOS DE ATENDIMENTO DO TATA","src/data/tataPrescriptions.ts",
    `Detalhes integrais dos 7 reinos (dia primário/secundário, luas positiva/negativa, locais, elementos, sacrifícios, padês, ervas quentes×mornas, banhos, defumações) + **grelha completa de prescrições geradas**: 7 reinos × 7 caídas × Maioral +/− × Exu/Pombagira = **196 prescrições** (moeda Cara, entrega na matriz pura do próprio reino).`);
  s += `## Detalhes por Reino (TATA_KINGDOM_DETAILS)\n\n${renderVal(TATA_KINGDOM_DETAILS,1)}\n\n---\n\n`;
  let n=0;
  for (const [rk,det] of Object.entries(TATA_KINGDOM_DETAILS as any)) {
    for (let c=1;c<=7;c++) for (const maioral of ["positive","negative"] as const) for (const pol of ["exu","pombagira"] as const) {
      const caida = caidasDefinitions[c-1];
      const p:any = getTataPrescriptionForCaida(c, caida.title, rk, (det as any).kingdomIdInCatalog||rk, maioral, pol, { directionKingdomKey: rk, coinFace:"cara" });
      n++;
      s += `## ${n}. ${caida.title} — ${(det as any).kingdomIdInCatalog||rk} · Maioral ${maioral==="positive"?"+":"−"} · ${pol}\n\n${renderVal(p,1)}\n\n---\n\n`;
    }
  }
  save("09_PRESCRICOES_DO_TATA.md", s);
}
console.log("OK volumes 1-9 em", OUT);
