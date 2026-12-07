/**
 * Motor Dinâmico de SEO Semântico & Indexação por Aba (Quimbanda Ypykuéra)
 * Atualiza automaticamente <title>, <meta name="description">, OpenGraph e Twitter Cards
 * conforme a navegação do usuário ou rastreador.
 */

export interface TabSeoMetadata {
  title: string;
  description: string;
  keywords: string;
}

export const TAB_SEO_MAP: Record<string, TabSeoMetadata> = {
  book: {
    title: "Tratado Quimbanda Ypykuera — Oráculo, Grimório & Consultas | Família Ka'auna",
    description:
      "Grimório e Tratado Sagrado de Quimbanda Ypykuéra (Família Ka'auna). Consultas de Oráculo das 7 Caídas com Tata Quimbanda Andyrá e Rosa Kibolongonyo, 7 Reinos, Pontos Riscados e Ervas.",
    keywords:
      "quimbanda, tratado de quimbanda, grimório de quimbanda, consulta de quimbanda, jogo de búzios exu, tata quimbanda andyrá, rosa kibolongonyo, família ka'auna, quimbanda ypykuera, livro de quimbanda",
  },
  priesthood: {
    title: "Consultas de Oráculo & Trabalhos Espirituais — Tata Andyrá & Rosa Kibolongonyo",
    description:
      "Agende sua Consulta no Oráculo Sagrado das 7 Caídas pelo WhatsApp com Tata Quimbanda Andyrá e Rosa Kibolongonyo. Revelação de Exu e Pombagira de Coroa, abertura de caminhos, amor e quebra de demandas.",
    keywords:
      "consulta de quimbanda whatsapp, jogo de búzios quimbanda, oráculo de exu e pombagira, tata quimbanda andyrá, rosa kibolongonyo, descobrir meu exu e pombagira, trabalho espiritual quimbanda, abertura de caminhos, amarração pombagira, quebra de demanda",
  },
  kingdoms: {
    title: "Os 7 Reinos da Quimbanda, 63 Povos & Cruzamentos — Grimório Ypykuera",
    description:
      "Estudo completo dos 7 Reinos da Quimbanda: Encruzilhadas, Cruzeiros, Matas, Kalunga Pequena (Cemitério), Almas, Lira (Cabaré) e Praia. Reis, Rainhas, 63 Povos e 28 Cruzamentos Rituais.",
    keywords:
      "7 reinos da quimbanda, reino das encruzilhadas, reino da lira, reino da kalunga, reino das matas, reino das almas, reino dos cruzeiros, reino da praia, exu rei, pombagira rainha, 63 povos da quimbanda",
  },
  symbology: {
    title: "Pontos Riscados, Tridentes & Simbologia Ancestral da Quimbanda",
    description:
      "Geometria sagrada dos Pontos Riscados de Exu e Pombagira, Heptagrama de 7 Pontas, Cosmograma Bantu Dikenga, Grafismos Tupi-Guarani e chaves gráficas de invocação e firmeza.",
    keywords:
      "pontos riscados exu, pontos riscados pombagira, simbologia da quimbanda, tridente de exu, tridente de pombagira, estrela de 7 pontas quimbanda, dikenga kongo, pemba quimbanda",
  },
  lunar: {
    title: "Magia Lunar (Îasy), Horas Planetárias ao Vivo, Numerologia & Matriarcado",
    description:
      "Observatório Lunar em tempo real para feitiçaria e bate-folha: fase da Lua agora, tabela das 24 Horas Planetárias Caldeias, Numerologia de Quimbanda e o Tratado do Matriarcado e Pombagira.",
    keywords:
      "fases da lua na quimbanda, horas planetárias em tempo real, magia lunar pombagira, qual a melhor lua para trabalho espiritual, numerologia quimbanda, sagrado feminino pombagira",
  },
  oracle: {
    title: "Oráculo Sagrado das 7 Caídas — Búzios, Moeda e Tridente de Quimbanda",
    description:
      "Sistema Oracular Tradicional da Família Ka'auna: Jogo das 7 Caídas com Moeda, Tridente e 7 Búzios para diagnóstico espiritual e revelação da 7ª Caída de Raiz Ancestral e Guardiões de Coroa.",
    keywords:
      "oráculo de quimbanda, jogo das 7 caídas, jogo de búzios exu, consulta espiritual online, revelar exu de frente, qual minha pombagira",
  },
  herbs: {
    title: "Guia de Ervas Sagradas (Ka'a), Banhos de Descarrego, Atração & Defumação",
    description:
      "Enciclopédia botânica e mágica das Ervas da Quimbanda: folhas quentes, mornas e frias, banhos de descarrego, banhos de atração de Pombagira, defumações e preceitos de colheita.",
    keywords:
      "ervas de exu, ervas de pombagira, banho de descarrego quimbanda, banho de atração maria padilha, guia de ervas quimbanda, defumação quimbanda, bate-folha",
  },
  tupi: {
    title: "Dicionário de Línguas Ancestrais da Quimbanda — Tupi Antigo, Kimbundu & Kikongo",
    description:
      "Léxico ritual e pronúncia sagrada das palavras de poder da Quimbanda Ypykuéra: termos em Tupi Antigo (Nheengatu/Pajelança), Kimbundu, Kikongo e vocabulário tradicional de terreiro.",
    keywords:
      "dicionário kimbundu quimbanda, palavras em kikongo, tupi antigo pajelança, termos de quimbanda, língua ritual quimbanda, significado de ngunzo, kalunga, tata",
  },
  privacidade: {
    title: "Privacidade e LGPD — Quimbanda Ypykuéra | Família Ka'auna",
    description:
      "Política de Privacidade e LGPD do site Quimbanda Ypykuéra: quais dados tratamos, para que usamos, com quem compartilhamos e como exercer os seus direitos pela Lei nº 13.709/2018.",
    keywords:
      "lgpd quimbanda, política de privacidade quimbanda ypykuéra, proteção de dados pessoais oráculo, direitos do titular lgpd, família ka'auna privacidade",
  },
  entities: {
    title: "Catálogo de Entidades da Quimbanda — Exus, Pombagiras, Oferendas & Pontos",
    description:
      "Acervo completo dos grandes Exus e Pombagiras dos 7 Reinos: Exu Lucifér, Maioral, Tranca Ruas, Tiriri, Marabô, Caveira, Veludo, Maria Padilha, Mulambo, Rosa Caveira, Dama da Noite e mais.",
    keywords:
      "exu tranca ruas, exu tiriri, exu marabô, exu caveira, exu veludo, exu meia noite, exu do ouro, maria padilha, maria mulambo, pombagira rosa caveira, dama da noite, maria quitéria, oferendas de exu",
  },
};

export function applyDynamicSeoForTab(tabKey: string) {
  const seo = TAB_SEO_MAP[tabKey] || TAB_SEO_MAP.book;
  document.title = seo.title;

  const setMetaContent = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute("content", content);
    }
  };

  setMetaContent('meta[name="description"]', seo.description);
  setMetaContent('meta[name="keywords"]', seo.keywords);
  setMetaContent('meta[property="og:title"]', seo.title);
  setMetaContent('meta[property="og:description"]', seo.description);
  setMetaContent('meta[name="twitter:title"]', seo.title);
  setMetaContent('meta[name="twitter:description"]', seo.description);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical && typeof window !== "undefined") {
    canonical.setAttribute("href", window.location.origin + window.location.pathname);
  }
}
