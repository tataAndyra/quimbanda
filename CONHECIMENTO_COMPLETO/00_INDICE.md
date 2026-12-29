# CONHECIMENTO COMPLETO — QUIMBANDA YPYKUÉRA + PINDORAMA
## Índice-mestre da extração integral (11/12/2026)

Esta pasta é a **extração completa, sem resumo**, de tudo o que está nos arquivos-fonte do app, mais a pesquisa histórica profunda de Pindorama. Cada volume indica sua fonte (`file:line`-equivalente) e foi conferido por contagem automática.

| Vol. | Arquivo | Fonte | Conteúdo | Conferência |
|---|---|---|---|---:|
| 1 | `01_REINOS_E_CRUZAMENTOS.md` | `src/data/kingdoms.ts` | Regras editoriais, tratado introdutório, **7 Reinos integrais** (49 povos nomeados + lista dos 63), **28 cruzamentos**, guia de ordem de leitura | 7 reinos · 28 combinações |
| 2 | `02_ENTIDADES_112.md` | `src/data/entities.ts` | **112 fichas integrais** (56 Exus + 56 Pombagiras) | 112 headings |
| 3 | `03_TRATADO_HISTORIA.md` | `src/data/history.ts` | Reza de abertura + **10 capítulos / 44 seções**, texto integral | 44 seções |
| 4 | `04_ORACULO_E_CODIGO.md` | `oracle.ts` + `tataMasterCodex.ts` | 7 Reinos no jogo, 7 Caídas, especificidades rituais, Código Ypykuéra (4 pilares), Matriz dos 4 Estados, **196 fundamentos de macumba enumerados** | 196 combinações |
| 5 | `05_ERVAS_257.md` | `herbs.ts` + partes 1–15 | **257 fichas integrais** de ervas (botânica, usos, magia ±, precauções, simbolismo) | 257 headings |
| 6 | `06_DICIONARIO_108.md` | `languages*.ts` | **108 verbetes integrais** (tupi 41 · bantu 27 · brasileiras 40) | 108 headings |
| 7 | `07_SIMBOLOGIA.md` | `src/data/symbology.ts` | Tratado 8 seções, 6 princípios, 7 pigmentos, **22 selos**, 8 tridentes, **22 elementos**, 7 arquétipos, 11 sinergias, 5 passos | 9 blocos |
| 8 | `08_LUA_NUMEROLOGIA_MATRIARCADO.md` | `src/data/lunar_astro.ts` | Ordem caldaica, horas planetárias, 4 fases/8 estações, 7 dias, numerologia 1–9, mestres 3·7·9·14·21·63, Matriarcado | 9 blocos |
| 9 | `09_PRESCRICOES_DO_TATA.md` | `tataPrescriptions.ts` | Detalhes dos 7 reinos + **grelha de 196 prescrições** (7×7×Maioral×polaridade) | 196 prescrições |
| 10 | `10_TEXTOS_DOS_COMPONENTES.md` | `src/components/*.tsx`, `App.tsx`, `server.ts` | Frases em português embutidas na interface (apêndice; layout continua no código) | 75 textos |
| 11 | `11_PINDORAMA_TEMPO_PROFUNDO.md` | Pesquisa histórica | Beríngia, rotas, Clovis × pré-Clovis, Monte Verde, White Sands, Pedra Furada em debate, Luzia/Lagoa Santa, Umbu, linha do tempo | — |
| 12 | `12_PINDORAMA_POVOS_LINGUAS.md` | Pesquisa histórica | Etnias/povos em 1500 e hoje, populações, troncos e famílias linguísticas completas, Nheengatu, extinções | — |
| 13 | `13_PINDORAMA_CULTURAS_REGIONAIS.md` | Pesquisa histórica | Sambaquis, cerâmica, Marajoara, Santarém, geoglifos, Terra Preta, paisagens domesticadas, expansão Tupi-Guarani | — |
| 14 | `14_BANTU_CALUNDU_QUILOMBO_E_REPRESSAO.md` | Pesquisa histórica | Kikongo/Kimbundu, kalunga, kilombo, tráfico, calundu, Palmares, Código 1830, art. 157/1890, Umbanda 1908, recusa quimbandeira | — |

## Como foi gerado e conferido

- Volumes 1–9 renderizados **campo a campo** a partir dos objetos vivos importados com `tsx` — nenhum campo omitido (0 fallbacks JSON), nenhuma prosa encurtada. Os arquivos-fonte blindados **não foram alterados** (ver `REGRAS_DO_PROJETO.md`).
- Funções de cálculo (`generateCast`, `calculateLunarState` etc.) **executam** o conhecimento — por isso os volumes 4 e 9 **enumeram suas saídas** para todas as combinações, em vez de copiar código.
- Volumes 11–14: pesquisa com fontes primárias citadas (*Nature/Science/Cell/PNAS*, IBGE, ISA). Onde há disputa científica, o texto diz **consenso / hipótese / rejeitado**.

## Avisos de versão

- **Arquivo único:** `COMPENDIO_COMPLETO_UNICO.md` (3,43 milhões de caracteres, ~71 mil linhas) concatena os volumes 00–14 nesta ordem — pronto para upload único (ex.: NotebookLM). O gerador dos volumes 1–9 ficou em `_gerador-do-compendio.ts` nesta pasta.

- Existem **três cópias** no disco: raiz (= `novo-projeto/` nos dados) e `quimbanda/` divergente (App maior). Esta extração partiu da **raiz** (`src/`). Antes de republicar números, confirme a cópia canônica.
- `Pokemon-new/` é outro projeto; não entra nesta extração.
