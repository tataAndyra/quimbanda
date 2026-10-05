export interface HerbAssociation {
  reinos: string[];
  falanges: string[];
  entidades: string[];
  explicacao: string;
}

export interface HerbMagiaPositiva {
  aberturaCaminhos: string;
  protecao: string;
  prosperidade: string;
  amor?: string;
  "domínio afetivo"?: string;
  justica: string;
  cura: string;
  mediunidade: string;
  ancestralidade: string;
  sonhos: string;
  transformacao: string;
  purificacao: string;
  [key: string]: string | undefined;
}

export interface HerbMagiaNegativa {
  banimento: string;
  banhos: string;
  defumacoes: string;
  amuletos: string;
  pos: string;
  oleos: string;
  incensos: string;
  garrafadas: string;
  chas: string;
  [key: string]: string | undefined;
}

export interface HerbPrecaucoes {
  toxicidade: string;
  contraindicacoes: string;
  riscoParaAnimais: string;
  riscoParaCriancas: string;
  riscoParaGestantes: string;
  [key: string]: string | undefined;
}

export interface HerbSimbolismo {
  mitos: string;
  lendas: string;
  folclore: string;
  curiosidades: string;
  referenciasHistoricas: string;
  [key: string]: string | undefined;
}

export interface HerbPartsUtilized {
  folhas: boolean;
  flores: boolean;
  raizes: boolean;
  sementes: boolean;
  frutos: boolean;
  caule: boolean;
  cascas: boolean;
  resina: boolean;
  seiva: boolean;
  detalhePartes: string;
}

export interface Herb {
  id: string; // Internal ID
  letra: string; // Primary indexing letter (A-Z)
  nomePopular: string;
  nomeCientifico: string;
  outrosNomes: string[];
  familiaBotanica: string;
  origem: string;
  regioes: string[];
  
  // Descrição botânica
  altura: string;
  tipoDePlanta: string;
  cicloDeVida: string;
  descricaoBotanica: string;
  
  // Partes utilizadas
  partes: HerbPartsUtilized;

  // Usos tradicionais
  usosEspirituais: string;
  usosMagicos: string;
  usosMedicinaisTridicionais: string;
  usosIndigenas: string;
  usosAfroBrasileiros: string;
  usosPopulares: string;

  // Energia e Elemento
  classificacaoEnergia: "Planta Quente" | "Planta Morna" | "Planta Fria";
  elementos: ("Fogo" | "Água" | "Terra" | "Ar" | "Lua")[];
  planetaRegente: "Sol" | "Lua" | "Mercúrio" | "Vênus" | "Marte" | "Júpiter" | "Saturno" | "Urano" | "Netuno" | "Plutão" | "Outro";
  
  // Associações
  associacoes: HerbAssociation;

  // Práticas e Magias
  magiaPositiva: HerbMagiaPositiva;
  magiaNegativa: HerbMagiaNegativa;

  // Segurança
  precaucoes: HerbPrecaucoes;

  // Folclore e Tradição
  simbolismo: HerbSimbolismo;
}
