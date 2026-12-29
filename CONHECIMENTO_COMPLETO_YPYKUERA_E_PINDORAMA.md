# CONHECIMENTO COMPLETO — QUIMBANDA YPYKUÉRA (FAMÍLIA KA'AUNA) + PESQUISA HISTÓRICA DE PINDORAMA

**Documento de extração e síntese gerado em 11/12/2026**
**Raiz examinada:** `D:\Quimbanda plataforma completa dados\quimbanda` (909 arquivos fora `node_modules/.git/dist`, ~286 MB)
**Método:** inventário arquivo a arquivo do projeto + pesquisa histórica externa (genética antiga, arqueologia, linguística, demografia — IBGE/ISA). Onde a ciência **discorda ou não decidiu**, isso está escrito explicitamente. Nada aqui apaga ou resume à força o conteúdo autoral dos arquivos blindados — este documento **aponta e organiza**; o texto integral continua nos `.ts`, PDFs e no HTML do NotebookLM.

> **Como ler a doutrina da casa:** seu próprio arquivo `REGRAS_DO_PROJETO.md:9-37` e o NotebookLM impõem 4 etiquetas editoriais — `[HISTÓRICO] documentado`, `[TRADIÇÃO] tradição ritual`, `[COMPARATIVO] interpretação comparativa`, `[KA'AUNA] cosmologia Ka'auna`. Este documento mantém as duas coisas separadas: **Parte A = o que está no seu projeto**; **Parte B = história verificável fora dele**; **Parte C = onde elas se encontram e onde divergem.**

---

# PARTE A — EXTRAÇÃO TOTAL DA SUA QUIMBANDA

## A1. Identidade do projeto

- **Nome:** Tratado / Compêndio Sagrado da Quimbanda — **Quimbanda Ypykuéra**, **Família Ka'auna** (`index.html:6,24`, `REGRAS_DO_PROJETO.md:1`).
- **Dirigentes:** Tata Quimbanda Andyrá & Rosa Kibolongonyo (`index.html:30,76-80`).
- **Produto:** PWA "Oráculo das 7 Caídas" — consulta oracular com 7 reinos/caídas, grimório em PDF (341 pp.), ervas, dicionário ritual, simbologia/pontos riscados, lua/horas planetárias, agendamento de consultas.
- **Domínio/canônico:** `oraculoquimbanda.vercel.app` (`index.html:32`).
- **Planos comerciais no código** (`src/utils/licenseManager.ts`, `src/App.tsx:78-83`): Semanal R$ 47 (7 dias) · Mensal R$ 147 (30 dias) · Trimestral VIP R$ 333 (90 dias, "tudo menos oráculo") · Anual VIP 777 R$ 777 (365 dias, tudo + oráculo).
- **Stack:** React 19 + Vite + Tailwind 4 + Express/tsx (`server.ts`) + Gemini (`@google/genai`) + PWA (`vite-plugin-pwa`) + Vercel (`api/`, `vercel.json`). Rotas: `GET /api/health`, `GET /api/sync/bulk-get`, `POST /api/sync/bulk-save`, `POST /api/upload-photo`, `POST /api/gemini/consultation-advice` (prompt doutrinário em `server.ts:153-214`).

## A2. Constituição doutrinária (resumo fiel de `REGRAS_DO_PROJETO.md`)

1. **Blindagem:** nunca apagar/resumir `entities.ts`, `kingdoms.ts`, `herbs*.ts`+`herb_builder.ts`, `history.ts`, `languages*.ts`, `oracle.ts`+`OracleReading.tsx`, `tataPrescriptions.ts`+`TataConsultationStudio.tsx`, `lunar_astro.ts`, `symbology.ts`, mídias/PDFs de `public/`. Só edição cirúrgica quando o autor mandar (`REGRAS_DO_PROJETO.md:9-19`).
2. **Matriz:** Quimbanda Tradicional Brasileira **Bantu-Indígena (Congo-Angola / Tupi-Guarani)**, culto soberano a **Maioral, Exus e Pombagiras** (`:24`).
3. **Proibido:** moralismo judaico-cristão/kardecista ("pecado", "perdão divino", "carma/lei do retorno", "evolução espiritual", "espíritos de luz vs atrasados", "redenção", "anjo da guarda cristão") e ocultismo europeu moderno (Qliphoth, Goécia, Thelema, Wicca, New Age, cabala hermética, "magia do caos") (`:25-30`).
4. **Tese central:** Exu/Pombagira não são demônios bíblicos nem arquétipos psicológicos — são **ancestrais divinizados, forças vivas da natureza, senhores de encruzilhadas, matas, kalungas, almas, lira e fogo** (`:30`).
5. **Obediência:** só executar o ordenado; não inventar modas; isolamento total de outros projetos (`:34-37`).

## A3. Mapa físico do repositório (e o problema das 3 cópias)

| Pasta | Arquivos | O que é |
|---|---:|---|
| `src/` (raiz) | 70 | **Versão viva.** 30 arquivos em `src/data/`, 22 componentes, `App.tsx` 1.807 linhas |
| `novo-projeto/` | 250 | **Cópia idêntica da raiz** nos dados (`entities.ts`/`kingdoms.ts`/`history.ts` byte a byte iguais) + 112 imagens de entidades em `public/entidades/` |
| `quimbanda/` | 191 | **Cópia divergente/mais antiga:** `App.tsx` tem 4.062 linhas/250 KB (vs. 1.807/107 KB da raiz), `symbology.ts` e `oracle.ts` maiores. Risco de bifurcação de versão — decidir qual é a canônica |
| `Pokemon-new/` | 245 | **Outro projeto** (Pokémon, Capacitor/Android) morando dentro da pasta — não misturar (viola sua própria regra de isolamento) |
| `public/` | 73 | PDFs do grimório, 22 selos PNG, imagens de reinos (11), depoimentos `.ogg` (8), fotos do Tata/Rosa, áudio/vídeo |

Scripts de manutenção na raiz: ~50 arquivos `fix-*.cjs`/`clean-*.cjs` (mousepad de correções cirúrgicas: caídas, geomancia, reinos, oráculo, paywall/VIP).

## A4. Os 7 Reinos (`src/data/kingdoms.ts:161`, 1.920 linhas)

Cada reino tem: pergunta essencial, princípio, movimento, campo humano, frase-chave, fundamento, 5 condições favoráveis, 5 de tensão, domínios (amor/finanças/espiritual), **número de búzios**, 7 leituras-oráculo (uma por caídas), correspondências esotéricas (dia/planeta/metal/elemento), soberanos da tradição (Exu + Pombagira), territórios/mistérios, **7 povos-legião nomeados (=49)** e **lista de 9 povos (=63)**.

| # | Reino (id) | Búzios | Territórios de atuação (resumo) |
|---|---|---|---|
| 1 | **Das Encruzilhadas** (`encruzilhada`) | 1 | Rua/estrada, lira, lombo, trilhos, matas, kalungas, praça, espaço, praia (11 itens) |
| 2 | **Dos Cruzeiros** (`cruzeiro`) | 2 | Estrada/rua, praça, lira, mata, kalunga, almas, espaço, praia, mar (6) |
| 3 | **Das Matas** (`matas`) | 3 | Árvores, parques, mata da praia, campinas, serras/minas, montanhas, cobras, flores, sementeiras (6) |
| 4 | **Da Kalunga Pequena — Cemitério** (`cemiterio`) | 4 | Porteira, tumbas/catacumbas, forno, caveiras, mata da kalunga, lombo, mirongas (5) |
| 5 | **Das Almas** (`almas`) | 5 | Lombo, cativeiro, velório, hospitais/templos, praia, igrejas, mato, kalunga, Oriente (5) |
| 6 | **Da Lira (Cabaré)** (`lira`) | 6 | Inferno, cabaré, lira, ciganos, Oriente, malandros, lixo, luar, comércio/ouro, praças (5) |
| 7 | **Da Praia — Kalunga Grande** (`praia`) | 7 | Rios, cachoeiras, pedras/pedreiras, marinheiros, lodo, mar, baianos, ventos, ilha (5) |

**Povos/Legiões (49)** — 7 por reino, ex.: Encruzilhadas: das Ruas/Estradas, da Lira, da Lomba, dos Trilhos, das Matas, da Kalunga Pequena, da Kalunga Grande. Lira: do Inferno, do Cabaré, dos Malandros, do Oriente, do Ouro, das Praças, do Comércio. (Lista integral em `kingdoms.ts` e na Parte II do NotebookLM.)

**Cruzamentos:** o array chama-se `kingdomCombinations21` (`kingdoms.ts:1476`) e contém **28 entradas verificadas por grep**: 7 puras (`X × X`) + 21 cruzadas (`X + Y`, ex.: `encruzilhada_lira:1649`, `matas_lira:1784`, `cemiterio_almas:1814`, `lira_praia:1889`). O "21" do nome = pares distintos; o NotebookLM/SEO fala "28 combinações/cruzamentos" contando as puras. Pedagogia de leitura em `readingOrderGuide:1905` ("Encruzilhada → Lira" ≠ "Lira → Encruzilhada": a ordem importa).

## A5. As 112 Entidades (`src/data/entities.ts:3`, 1.273 linhas) — 56 Exus + 56 Pombagiras

Organização: **16 por reino primário (8 pares Exu/Pombagira)**, com `id`, reino primário/secundários, significado, bebida, fumo, oferendas, ervas, descrição, arquétipo de personalidade, papel de raiz ancestral, "voz oracular". **Nenhum `malandro`/`mirim` preenchido** no array (só o tipo existe em `src/types.ts:99-116`). Imagens: 112 JPGs correspondentes em `novo-projeto/public/entidades/`.

- **Lira:** Exu Lucifér/Rei da Lira + Maria Padilha Rainha da Lira · Rei dos Sete Infernos + Rainha dos Sete Infernos · Rei dos Cabarés + Rainha dos Cabarés · Zé Pelintra + Maria Navalha · Exu Pagão + Pombagira do Oriente · Chama Dinheiro ×2 · Exu Veludo + Sete Saias · Exu Cigano + Cigana das Sete Saias
- **Almas:** Rei das Almas + Rainha das Almas · Sete Lombas + Maria Mulambo das Sete Lombas · Marabá + Pombagira das Almas · Curador + Maria Quitéria · das Matas ×2 · Tatá Caveira + Rosa Caveira · Sete Almas ×2 · Sete Poeiras ×2
- **Cruzeiros:** Rei dos Cruzeiros + Rainha dos Cruzeiros · Tranca Tudo + dos Sete Cruzeiros · Sete Cruzeiros da Lira ×2 · Tranca Ruas das Almas + Maria Padilha das Almas · Figueira ×2 · dos Sete Cruzeiros + Mulambo do Cruzeiro · Kirombó + do Cruzeiro da Praça · Maré + do Cruzeiro da Praia
- **Encruzilhadas:** Rei das Sete Encruzilhadas + Rainha · Tranca Ruas das Encruzilhadas + Maria Padilha das Encruzilhadas · Sete Encruzilhadas ×2 · das Almas ×2 (variante) · Marabô + Maria dos Trilhos · Tiriri + das Encruzilhadas das Matas · Sete Caveiras ×2 · Meia Noite + Sete Gargalhadas
- **Matas:** Pantera Negra + Rainha das Matas · Mangueira + das Matas · Morcego + Maria Farrapo da Praça · Kaminaloá + das Matas da Praia · Campina + das Campinas · Serra Negra ×2 · Sete Pedreiras ×2 · Sete Montanhas ×2
- **Praia/Kalunga Grande:** Rei das Praias + Rainha das Praias · dos Rios ×2 · das Sete Cachoeiras ×2 · Pedra Lisa + da Pedra Preta · Marinheiro + Maria do Cais · do Lodo ×2 · Maré + Menina da Praia · Ventania + Rosa dos Ventos
- **Cemitério/Kalunga Pequena:** Rei/Omulu + Rainha do Cemitério · Sete Porteiras ×2 · Sete Catacumbas + Rainha das Sete Catacumbas · Pinga Fogo + Rainha do Forno · Caveira ×2 · Pimenta + Maria Pimenta · Corcunda + Rainha da Lomba · Malê + Rainha da Mironga

(Fonte linha a linha: `entities.ts:9-1261` por blocos de reino; homônimos desambiguados por `id`.)

## A6. Oráculo das 7 Caídas (`src/data/oracle.ts`, 1.120 linhas + `tataMasterCodex.ts` + `tataPrescriptions.ts`)

**Mecânica:** jogam-se **7 caídas**. Cada caídas sorteia: **reino (1–7 búzios abertos)**, **Maioral** (aberto `+` / fechado `−`), **moeda** (cara=espiritual / coroa=material), **direção do tridente (1–7)** — que aponta o reino de cruzamento. Daí sai a entidade de frente do cruzamento.

**As 7 caídas** (`oracle.ts:252-308`): 1 Personalidade & Estado Atual · 2 Vida Amorosa & Sentimental · 3 Material/Trabalho/Finanças · 4 Saúde & Espiritualidade · 5 Vitória & Demanda · 6 Destino & Caminhos · **7 Ancestralidade & Raiz de Coroa** (a soberana: revela Exu/Pombagira de coroa).

**Os 4 estados cirúrgicos** (`tataMasterCodex.ts:128,161`): `+CARA`, `+COROA`, `−CARA`, `−COROA` (Maioral × Moeda) para cada caídas = matriz 7×4. **Método de leitura por caídas:** geomancia/símbolo (`KINGDOM_PRIMARY_SEALS`), selos temáticos por caídas (ubixaba, syguaraiy, caramengua, posanongara, guarini, ybytu, abauna), exame completo com anatomia da causa, movimento do tabuleiro, diretriz prática, ordem sacerdotal, guardião ativo, geometria do tridente, tempo astro-lunar e prescrição (`tataMasterCodex.ts:40-85,236`).

**Prescrição do Tata** (`tataPrescriptions.ts:427`): por reino×polaridade — local de entrega, padê/oferenda, ervas quentes (corte) × mornas (firmeza), banho/defumação, ato litúrgico, dia da semana, fase da lua, sacrifício. Ex.: Encruzilhadas quentes = Arruda, Guiné, Espada-de-São-Jorge, Aroeira, Pinhão-Roxo, Urtiga. `MacumbaFundamento` (`oracle.ts:573-778`) cruza reino × caídas × polaridade × moeda.

Código Ypykuéra (`tataMasterCodex.ts:86`): 4 pilares — I Pureza doutrinária/fidelidade ao sangue · II Engenharia cirúrgica das peças · III 4 estados de jogo · IV Teia das 7 caídas e soberania da 7ª.

Exemplos reais salvos na raiz: `consulta_teste.txt` (06/12/2026, Tata Andyrá: 4 caídas abertas / 3 em alerta), `consulta_organizada.txt`, `consulta_formatada.txt`, `consulta_diretamente.txt` (19 KB, leitura completa ordenada).

## A7. Ervas — Ka'a (`herbs.ts` + `herbs_part1–15.ts` + `herb_builder.ts`)

- **257 ervas únicas** (289 brutas − 32 duplicatas por `id`, deduplicação em `herbs.ts:2014-2024`). Ficha completa por erva (`src/data/types.ts:68-112`): nome popular/científico, família, origem, regiões, botânica, partes usadas, usos espirituais/mágicos/medicinais tradicionais/indígenas/afro-brasileiros/populares, energia, elementos, planeta regente, associações de reino/falange/entidade, magia positiva/negativa, precauções, simbolismo.
- **Base (22):** Aroeira-Vermelha, Boldo-do-Chile, Cipó-Mil-Homens, Dinheiro-em-Penca, Espada-de-São-Jorge, Guiné, Jurema-Preta, Alecrim, Barbatimão, Copaíba, Pinhão-Roxo, Andiroba, Breu-Branco, Cumaru, Embaúba, Espinheira-Santa, Guaco, Jatobá, Mulungu, Priprioca, Sucupira-Branca, Urucum.
- **Partes 1–15:** Arruda/Manjericão/Alfazema/Levante… (p1, 10) · Hortelã/Camomila/Losna/Sálvia/Louro (p2, 10) · Coentro/Girassol/Assa-Peixe/Ipê-Roxo (p3, 5) · **Pau-Brasil**, Imburana, Pariparoba, Baleeira, Jurubeba, Catuaba, Uxi, Carqueja (p4, 8) · Capeba/Crajiru/Jenipapo/Araticum/Pequi/Buriti/Bacaba/Tucum (p5, 10 — cerrado/amazônia) · Cambará/Cabreúva/Pau-Ferro/Jaborandi/Guaraná/Jambu/Pitanga (p6, 10) · Jabuticaba/Ingá/Carnaúba/Babaçu/Juçara (p7, 7) · grandes fichas via `buildHerb` (p8–p15, 35+35+38+20+33+9+16+21). Lista nominal completa por parte: ver `herbs_part*.ts` / Parte VIII do NotebookLM (A–Z).
- `herb_builder.ts:52-150` normaliza 11 nomes de reino para os 7 canônicos e deriva linhagem de falange/entidade por reino+energia+planeta.

## A8. Línguas — Dicionário Ritual (108 verbetes únicos)

`languages.ts` funde/deduplica/ordena: **41 tupi** (`languages_tupi.ts` — Abá, Açaí, Acará, Anhanga, Arara, Coaraci, Cunhã, Curupira, Iagarapé/Igarapé, Ipê, Jaguar, Ka'a, Pajé, Paranã, Pirá, Sabiá, Taba, Tupã, Y, Yby, Ybyra, Ybytyra, Yboty, Yíara, Îasy/Jaci, Tatá, Ubixaba…) · **27 bantu** (`languages_bantu.ts` — Kikongo 11: Kalunga, Mpungu, Nkisi, Ntoto, Nzambi…; Kimbundu 10: Muxima, Tata, Quiumba…; Yorùbá 5: Asé, Èṣù, Ẹbọ…; Umbundu 1) · **40 brasileiras** (`languages_brazil.ts` — Abacaxi, Burandá, Cachimbo, Caçula, Cafuné, Camba, Capivara, Carioca, Catimbó, Curimba, Dendê, Fubá, Jabuti, Jacaré, Jiboia, Jurema, **Kimbanda**, Moleque, Mucama, Pajelança, Pemba, Peteca, Piranha, **Quilombo**, Quitanda, Saravá, Samba, Tatu, Tucano, Urubu…).

## A9. Simbologia / Pontos Riscados (`symbology.ts`, 2.128 linhas — o maior tratado visual)

- **Tratado em 8 seções** (I Grafismo ancestral sangue/floresta · II Encontro pemba bantu-kongo × grafismo indígena · III Heptagrama Ypykuéra · IV Pontos riscados e tridentes · V Sete cores da pemba · VI Ferro/barro/madeira · VII Quatro classes de pontos · VIII Fechamento de corpo/patuás/selos).
- **6 princípios geométricos:** eixo vertical, horizontal (limiar da Kalunga), cruzamento (ponto de ignição), arco/círculo (Kuia), ângulo agudo, espiral.
- **7 pigmentos:** Pemba Branca (Mpemba/Tabatinga), Preta, Vermelha, Amarela/Dourada, Verde, Roxa, Fogo (Anhangaratá).
- **22 selos sagrados** (`sacredSymbols22`): YBYTU, PYTUNA, CARAMENGUÁ, GUARINI, ANHANGARATÁ, YBY, SYGUARAIY, KUIA, IAGUARA, KOARACY, POSANONGARA, IASY-TATÁ-GUASU, Y (água), TEÓ, ITÁ, ANHANGÁ, KA'A, YSOKO, ABAÚNA, TECOARA-ITAIÚBA, TATÁ, UBIXABA — PNGs homônimos em `public/`.
- **8 tipologias de tridente** (quadrado, redondo, "V", duplo, direção das pontas, hastes, triplo/candelabro 3×3, composto), **22 elementos de ponto riscado** (círculo, quadrado, triângulo, encruzilhada +/X, espada/mbele, caveira, coração/taça/rosa, moedas/balança, flecha/serpente/folha, lua/sol, ondas/espiral, escada, âncora, corrente/cadeado, cachimbo, coroa/trono, olho flamejante, taça-serpente, raio…), **7 arquétipos de assinatura de reino**, **11 combos de sinergia de selos**, **5 passos de leitura** (campo → eixo → tridentes → ferramentas → vetor/contagem).

## A10. Lua, dias planetários, numerologia, matriarcado (`lunar_astro.ts`, 1.152 linhas)

- **Ordem caldaica:** Saturno→Júpiter→Marte→Sol→Vênus→Mercúrio→Lua; regente do dia por weekday (`:101-112`); horas planetárias diurnas/noturnas calculadas (`calculatePlanetaryHours:410`).
- **Luas:** catálogo de 4 fases rituais (Nova/Negra Îasy-Pyau/Pytuna, Crescente Îasy-Yvaté, Cheia Îasy-Guasu, Minguante Îasy-Oguejy) sobre 8 estações lunares; estado lunar calculado por data (`calculateLunarState:260`).
- **7 dias planetários** segunda/Lua … domingo/Sol.
- **Numerologia ancestral 1–9** (1 Princípio/Lança · 2 Dualidade/Espelho · 3 Tridente · 4 Encruzilhada · 5 Pentagrama/Sangue · 6 Encanto · **7 Coroa Suprema Ypykuéra** · 8 Balança de Caramenguá · 9 Plenitude/Gestação).
- **Números mestres:** 3, 7, 9 (legião/povos), 14 (7×2 Exu×Pombagira), 21 (cruzamentos), 63 (totalidade dos povos).
- **Tratado do Matriarcado** (3 seções): tríade Lua Îasy × Terra Yby × Mulher; matriarcado ancestral; por que as Pombagiras têm poder sobre a Terra. Casa com o "matriarcado de Pindorama" de Oswald de Andrade (ver B1).

## A11. Tratado histórico da casa (`src/data/history.ts`, 10 capítulos / 44 seções + reza de abertura)

Prólogo *Visão Primordial* (Dikenga × Ypykuéra, Maioral/abismo) · **Cap.1 Pindorama antes da invasão** (Kelp Highway; paisagem domesticada — Omáguas, Kuikuro, Terra Preta, sítio de Teotônio; 1.300 línguas/Nheengatu; Poranga/Hekuramou, Maír deus-aranha, Yvy Marane'y, perspectivismo; farmacopeia — petum, ayahuasca, jurema, caxiri; Anhangá e Jurupari/Yurupari) · Cap.2 Invasão, navio negreiro, **calundu**, Palmares/Catucá, mutação semiótica de Exu/Pombagira · Cap.3 Código Penal 1830, **art. 157 de 1890**, confisco de objetos sagrados · Cap.4 Umbanda 1908/higienização moral, estigma da "esquerda", recusa radical · Cap.5 Maioral (Ubixaba/Nzambi Mpungu, acima bem/mal) · Cap.6 Grande Teia (Ngünzo, mineral/vegetal/sangue, 4 elementos, Jaci/Guaraci, lei da troca) · Cap.7 Cosmologia/7 pilares, espelho da Kalunga (Ku-Nseke/Ku-Mpemba), soberania litúrgica sem mistura com orixá · Cap.8 Antepassado × Ancestral, tabus, pós-morte do quimbandeiro · Cap.9 "Quem faz um Tata são os espíritos" (soberania do sangue × linhagens de vitrine). Reza de abertura da mesa oracular em `ORACLE_OPENING_PRAYER:536`.

## A12. Interface, componentes e mídias

- **12 views** (`src/App.tsx:33`): Início · Oráculo · 7 Reinos · Tratado (grimório) · Simbologia · Lua · Ervas (A–Z + filtro de energia) · Dicionário · Entidades (filtro por reino) · Consultas · Tata (estúdio sacerdotal) · Privacidade (LGPD).
- **22 componentes** em `src/components/`: maiores = `TataConsultationStudio.tsx` (3.211 l.), `AdminBookPdfModal.tsx` (PDF do livro 341 pp., 2.399 l.), `QuimbandaBoardGame.tsx` (jogo de tabuleiro digital, 1.759 l.), `OracleReading.tsx` (1.669 l.), `SymbologySection.tsx`, `LunarMagicSection.tsx`, `TataCaidaFullOracleCard.tsx`, `SubscriptionModal.tsx` (planos/Kiwify), `AntiCopyProtection`, `PWAInstallButton`, `Moon3D/EmbersCanvas/FlamingSevenStar/SevenStarFire` (efeitos), `CookieNotice`, `PrivacidadeLgpd`…
- **Grimório PDF:** `public/001-100.pdf` (7,7 MB) + `101-200.pdf` + `201-300.pdf` + `301-341.pdf` = **341 páginas**.
- **NotebookLM:** `notebooklm/Quimbanda-Ypykuera-Completo-NotebookLM.html` (2,8 MB, 2.015 headings) e PDF homônimo (16,8 MB na raiz) — 11 partes: I Fundamentos · II 7 Reinos · III 28 Cruzamentos · IV 112 Entidades · V Tratado (história) · VI Oráculo · VII Simbologia · VIII 257 Ervas · IX 108 Verbetes · X Lua/Numerologia/Matriarcado · XI Prescrições do Tata.
- **Mídias:** foto Tata Andyrá/Rosa Kibolongonyo, altar/búzios/tridente, 11 imagens de "reino_*" (incl. das Águas/Terra/Oriente/Trevas/Africanos — camada visual mais ampla que os 7 canônicos), selos PNG tupi, 8 áudios de depoimento (.ogg), música `Leather_and_Earth.mp3`, vídeo de divulgação.

---

# PARTE B — PESQUISA HISTÓRICA PROFUNDA: PINDORAMA, MILHARES DE ANOS ANTES

## B1. O nome: Pindorama

Do tupi **pindó-rama / pindó-retama = "terra/lugar/região das palmeiras"** (outra leitura: pin'dob "palmeira" + -orama "espetáculo" = "espetáculo das palmeiras"; circula também "terra livre dos males"). Era a designação dos povos **tupi-guaranis** para o litoral oriental sul-americano — ou seja, **Pindorama não é o nome indígena do "Brasil" inteiro**: é um nome de um povo (tupi) para a sua terra. Oswald de Andrade, no *Manifesto Antropófago* (1928), falou do "matriarcado de Pindorama" — imagem literária, não etnografia. Hoje ativistas indígenas usam Pindorama como nome do território todo (paralelo a Abya Yala, nome guna para as Américas).

**Implicação para a sua obra:** no eixo Ka'auna, "Pindorama" funciona como raiz tupi-guarani do fundamento (Ka'a = erva/mata, Yby = terra, Îasy = lua, Tatá = fogo) — legítimo como **cosmologia da casa [KA'AUNA]**; como afirmação histórica, o correto é: **centenas de povos, não um só**.

## B2. Tempo profundo: como a América foi povoada (consenso + debates abertos)

**Fatos genéticos centrais** (Willerslev & Meltzer, *Nature* 2021; Posth et al., *Cell* 2018; Moreno-Mayar et al., *Science* 2018):

1. O *Homo sapiens* surge na África há ~300 mil anos; as migrações que povoam Ásia/Oceania/Europa datam de ~50–60 mil anos (talvez antes).
2. A população ancestral dos ameríndios separa-se das do Leste Asiático há **~36 mil anos**, mistura-se na Sibéria com os "Antigos Eurasiáticos do Norte" (ANE) e fica isolada na **Beríngia** (ponte Sibéria–Alasca emergida no Último Máximo Glacial, 26–19 mil AP) até ~22 mil AP.
3. A partir de ~16 mil AP expande-se rapidamente para o sul; ramificação norte/sul ~17,5–14,6 mil AP. Linhagens fundadoras: mtDNA A2, B2, C1, D1, D4h3a, X2a; Y quase só Q-L472.
4. **Rota costeira do Pacífico ("kelp highway")** é hoje a hipótese dominante para a primeira entrada: a costa desglaciou entre ~17–15 mil AP (Lesnek et al. 2018), com florestas de algas produtivas e necessidade de barcos em trechos. O corredor interior entre as geleiras só abriu ~13–12 mil AP — tarde demais para explicar os sítios antigos. Sítios costeiros iniciais estão em grande parte **submersos** (mar subiu ~100 m).

**Marcos e controvérsias:**
- **Fim do "Clovis First":** por 70 anos a cultura Clovis (~13,25–12,8 mil AP) era tida como a primeira; caiu com Buttermilk Creek (~15,5 mil AP), Paisley Caves (~14,3 mil AP, coprólitos), Monte Verde II, Arroyo Seco 2, Huaca Prieta.
- **Pegadas de White Sands (Novo México):** 61+ pegadas em sedimentos do lago Otero datadas por sementes de *Ruppia* em **21–23 mil AP** (Bennett et al., *Science* 2021), reforçadas por pólen/OSL (Pigati et al. 2023) e datação independente do lamaçal (Holliday et al. 2025: >23,6–17 mil cal AP) — mas criticadas pelo efeito "água velha" (Madsen et al. 2022) e por mistura sedimentar. **Status: evidência crescente, ainda disputada.**
- **Monte Verde II (Chile, ~14,5 mil cal AP tradicional):** acampamento selado em turfeira com preservação orgânica excepcional (tendas, roupas, cordas, pegada, batata selvagem, 9 espécies de algas marinhas a 60 km do Pacífico — assinatura marítima). Aceito após visita de 12 especialistas em 1997. É a prova-âncora da rota costeira. (Reavaliações recentes da estratigrafia estão em disputa — trate a data como dominante, não intocável.)
- **Rejeitados:** Cerutti Mastodon (~130 mil AP, sem fósseis humanos) e hipótese solutreana/europeia (genoma de Anzick-1, ~12,6 mil AP, afinidade siberiana total).

## B3. O Brasil: quantos milhares de anos? (a resposta honesta em camadas)

| Camada | Idade | Avaliação |
|---|---|---|
| **Consenso atual** | **ocupação do atual Brasil há ~12–13 mil anos**; todo o país ocupado há ~12 mil AP | Tradição Umbu no Sul (~12–13 mil AP), Lagoa Santa, Serra da Capivara (níveis Serra Talhada) |
| Pedra Furada / Serra da Capivara (PI) | equipe de Niède Guidon alega 59–5 mil AP (carvões, líticos, ocre) | **Não aceita pela maioria**: carvões podem ser fogos naturais, "ferramentas" indistinguíveis de geofatos — e macacos-prego do próprio parque lascam pedra (Proffitt et al., *Nature* 2016). Ocupação densa a partir de ~12 mil AP é consensual |
| Abrigo de Santa Elina (MT) | ossos de preguiça-gigante modificados ~27 mil AP (Vialou et al. 2017) | Possível, não consensual (marcas podem ser naturais) |
| Toca da Tira Peia (PI) | OSL 22–20 mil AP (Lahaye et al. 2013) | Idem: alegação da equipe, sob crítica |
| Pegadas de White Sands | 21–23 mil AP | Fora do Brasil; se confirmadas, recuam a entrada nas Américas para o máximo glacial |

**Síntese segura:** "pelo menos 13 mil anos" (como diz a literatura de referência sobre povos indígenas do Brasil), com sinais controversos de 20–27 mil e alegações não comprovadas de 30–60 mil. Para o grimório: apresentar os dois lados com os critérios (contexto estratigráfico, artefato × geofato, ausência de ossos humanos/DNA nas camadas antigas) — exatamente a sua etiqueta `[HISTÓRICO]`.

**Luzia e Lagoa Santa (MG):** mulher de 20–24 anos, Lapa Vermelha IV, ~**11.243–11.710 cal AP** (Fontugne 2013). Nos anos 1990, Walter Neves propôs duas ondas (uma "australoide" ~14 mil AP, outra "mongoloide" ~12 mil AP). O DNA antigo (Posth et al. 2018) enterrou a hipótese: indivíduo(s) de Lagoa Santa/Lapa do Santo têm **ancestralidade 100% ameríndia**, ligando-se ao tronco comum (mtDNA D4h3a = o mesmo do bebê Clovis). Resta um sinal de 1–3% ("População Y", linhagem irmã profunda do Leste Asiático antigo — Castro e Silva et al., *PNAS* 2021), não uma migração australiana separada. O sítio-irmão **Lapa do Santo** guarda o grafismo rupestre mais antigo bem datado das Américas (~10–10,5 mil AP) e práticas funerárias complexas já no Holoceno inicial (descarnamento, cremação, possível canibalismo ritual — em debate).

## B4. Linha do tempo (da Beríngia a 1500)

| Quando | O que |
|---|---|
| ~36 mil AP | Separação da população ancestral ameríndia (Sibéria) |
| 26–19 mil AP | Último Máximo Glacial; Beríngia emergida; isolamento |
| 21–23 mil AP | Pegadas de White Sands (disputado) |
| ~17–15 mil AP | Costa do Pacífico desglacia; expansão costeira para o sul |
| ~16–14,5 mil AP | Ramificação norte/sul; Monte Verde II no extremo sul; entrada na América do Sul pelo Panamá |
| ~13,2 mil AP | Cultura Clovis (América do Norte) — não é a primeira |
| ~12–11,5 mil AP | Brasil ocupado de facto (Umbu, Lagoa Santa, Pedra Pintada) |
| 10–8 mil AP | Lapa do Santo: arte datável, rituais funerários elaborados |
| 8–2 mil AP | **Sambaquis** no litoral (sedentários pescadores-coletores; maiores: 30 m × 200 m) |
| ~8–3 mil AP | Cerâmica amazônica (Pedra Pintada/Monte Alegre) — das mais antigas das Américas; domesticação da mandioca a partir da Amazônia sudoeste |
| 3 mil AP → 1500 | Expansões linguísticas formam o mosaico: tronco **Tupi** (da Amazônia para o litoral = Pindorama tupi), **Macro-Jê**, Arawak, Karib, Pano, Tukano…; sociedades complexas: Marajoara (tesos), Santarém, Guarita, geoglifos do Acre (Aquiry), Xingu (Kuikuro), Teotônio (Madeira) |
| 1492–1500 | Europa "descobre" um continente povoado há >12 milênios |

## B5. População: quantos/eram milhões — e o colapso

- **Em 1500**, no território do atual Brasil: estimativas variam por método (extrapolação de densidade × área útil; crônicas; arqueologia). A referência usual fala em **"vários milhões"** (2–5 milhões é a faixa mais citada para o Brasil; para as Américas, Denevan estimou ~54 milhões). Para a Amazônia pré-colombiana, propostas vão de ~1 milhão (Meggers, solos pobres) a 5–10 milhões (escola da "paisagem domesticada") — **o debate é real e gira em torno da Terra Preta e dos sítios densos**.
- **Colapso:** guerras, escravização e sobretudo doenças (varíola, sarampo, gripe — populações sem imunidade) derrubaram a população para **~150 mil em meados do séc. XX**, quando ainda caía. A virada demográfica veio só nos anos 1980.
- **Hoje:** Censo IBGE 2022 = **1.693.535 autodeclarados indígenas (~0,8% do país)**; ISA conta ~266 povos (~790 mil pessoas, sobretudo em terras indígenas) + **mais de 100 registros de povos isolados**; mais de 200 etnias têm menos de 3 mil pessoas. Milhões de brasileiros têm ancestralidade indígena sem se declarar indígenas (mestiçagem).

## B6. Etnias/povos: não existe "o índio"

"Índio" é invenção europeia (Colombo julgou ter chegado às Índias). Em 1500 **não havia identidade pan-indígena**: havia centenas de povos em guerra e aliança entre si, com nomes quase sempre dados por vizinhos/inimigos — ex.: "caiapó" (nome tupi, "semelhante a macaco"). No litoral à chegada, dominavam os **tupi-guaranis** (Tupinambá, Tupiniquim, Potiguara, Caeté, Tabajara, Guarani…), com tapuias genéricos (Jê, Karib) no interior. Alguns nomes de povos antigos que as crônicas registraram e que sumiram: Goitacá, Tamoio, Aimoré. **Hoje:** ~266 povos reconhecidos pelo ISA (mais os isolados e os "emergentes"). Exemplos vivos por tronco/família: Yanomami, Guarani-Kaiowá, Terena, Kaingang, Xavante, Kayapó (Mebêngôkre), Kuikuro, Wauja, Yawalapiti, Ashaninka, Huni Kuin (Kaxinawá), Tikuna, Tukano, Baniwa, Macuxi, Wapichana, Pataxó, Tupinambá, Guajajara, Zo'é, Rikbaktsa, Bororo, Enawenê-Nawê… (lista nunca fecha: povos isolados são conhecidos só por vestígios).

## B7. Línguas: o tesouro e a perda

- **Línguas vivas hoje (IBGE): 295** línguas indígenas (+ 1 língua de sinais kaapor). Contagens por critério variam (~270). Muitas com <50 falantes (ofaié <20; guató <50; uaioró ~80) — entre as mais ameaçadas do mundo.
- **Em 1500:** a ordem de grandeza aceita é **mais de mil línguas/variedades** no território brasileiro (o seu Cap.1 fala 1.300 — defensável como estimativa alta por critério "língua = variedade distinta"; o ponto factual: a maioria extinguiu-se sem deixar registro).
- **Classificação (ISA/Rodrigues 1986, atualizada):** troncos **Tupi** (Ariquém, Aueti, Juruna, Maué, Mondé, Mundurucu, Tupari, Tupi-Guarani I–VIII — tupi antigo, nheengatu, línguas gerais) e **Macro-Jê** (Bororo, Camacã†, Cariri†, Fulniô, Guató, Jabuti, Jê, Maxakali, Puri†, Rikbaktsá); famílias fora dos troncos: Arawá, Aruaque/Arawak, Karib, Katukina, Chapacura-Wanham, Ianomâmi, Makú/Nadahup, Mataco-Guaicuru, Mura-Pirahã, Nambikwara, Pano-Tacana, Tukano; **isoladas**: Tikuna, Trumaí, Kwazá, Aikanã, Sapé, Irantxe; **não classificadas/extintas**: dezenas marcadas † (Tarairiú, Tremembé, Xukuru, Aticum…). Primeiras classificações coloniais: só "tupis × tapuias"; Martius (1867) 8 grupos; Ehrenreich (1892) 9.
- **Nheengatu** ("língua geral amazônica", tupi-guarani III) é a única língua indígena cooficial em municípios (São Gabriel da Cachoeira/AM desde 2002) e a primeira a receber a Constituição traduzida (2023).

## B8. Culturas: de caçadores-coletores a paisagens domesticadas

O erro clássico ("Amazônia intocada, povos nômades primitivos") caiu. O quadro atual:

1. **Paleoamericanos (12–8 mil AP):** caçadores-coletores móveis, indústria lítica (Umbu no Sul; Serra Talhada no Nordeste), arte rupestre (Capivara, Lapa do Santo), extinção da megafauna (preguiças-gigantes, gliptodontes, mastodontes) por clima+caça.
2. **Sambaquieiros (8–2 mil AP, litoral):** sedentários, montes de conchas de até 30 m, zoólitos, pesca intensa — prova de que sedentarismo precede a agricultura.
3. **Ceramistas amazônicos:** Pedra Pintada (Monte Alegre/PA) com cerâmica/pinturas de ~10–7 mil AP; horizontes **Policrômico** (Marajoara, Guarita — branco/preto/vermelho, geometria) e **Inciso-Ponteado** (Santarém, Itacoatiara).
4. **Sociedades complexas tardias:** **Marajoara** (Ilha de Marajó; tesos/aterros de habitação 400 a.C.–1300 d.C.; urnas funerárias policromas), **Santarém** (Baixo Amazonas; cerâmica incisa), **Aquiry/geoglifos do Acre** (séc. VIII a.C.–IX d.C.; dezenas de milhares de centros cerimoniais; estimativa maximal de 1,6–3,8 milhões de habitantes — **contestada**, serve como teto da escola "alta densidade"), **Taquara-Itararé** (Jê do Sul, cerâmica), tradição **Guarani** (pintada, expansão costeira tardia).
5. **Engenharia de solos — Terra Preta de Índio (TPI):** solo escuro, fértil e **antropogênico** (carvão pirogênico/biochar + cerâmica + matéria orgânica + fósforo/cálcio) criado por ocupação densa pré-colombiana nos solos pobres da Amazônia; permanece fértil por séculos. Evidência central de que a floresta é, em parte, **um jardim de milênios** (açaizais e buritizais manejados, roças de mandioca/milho/abóbora/feijão, redes de troca).
6. **Contribuições ao mundo:** mandioca, milho, batata-doce, pimenta, caju, abacaxi, amendoim, mamão, abóbora, feijão, guaraná, cacau/cupuaçu; rede de dormir; banho diário; milhares de topônimos e nomes de plantas/animais no português (o seu dicionário de 108 verbetes é uma amostra viva disso).

## B9. Cosmovisões pré-colombianas que tocam o seu fundamento

- **Perspectivismo** (conceito de Viveiros de Castro a partir dos Araweté/Tupi): humanos, animais e espíritos compartilham cultura/visão de mundo — "multinaturalismo". Não é "animismo ingênuo": é ontologia sistematizada.
- **Complexo Yurupari/Jurupari** (Alto Rio Negro/Noroeste Amazônico): He/Yurupari legislador, flautas sagradas, iniciação masculina, proibição de mulheres verem — o seu Cap.1 trata a "inversão do mito" (demonização jesuítica de Anhangá/Jurupari como "demônios").
- **Farmacopeias rituais:** tabaco/petum ("beber fumo" — tabaco xamânico), ayahuasca (Banisteriopsis + chacruna), jurema (Mimosa tenuiflora — eixo do catimbó/jurema nordestino), caxiri (bebida fermentada de mandioca). Seu `herbs.ts` inclui jurema-preta; a dieta de planta e a pajelança são o elo documentável com a tradição de cura cabocla.
- **Mitos como história:** genealogias míticas registram migrações (esp. tupi-guarani da Amazônia para o litoral — o "caminho de Maír", deus-aranha citado no seu Cap.1).

## B10. 1500 → hoje: catástrofe, resistência, direitos

1500 direitos (encomienda/aldeamentos jesuíticos; guerras tupis × portugueses × franceses — Confederação dos Tamoios; escravidão indígena até séc. XVII–XVIII) → bandeiras e interiorização → proibição da escravidão indígena (séc. XVIII) → SPI (1910) → FUNAI (1967) → **Parque do Xingu (1961**, Villas-Boas, primeiro parque multicultural) → **Constituição de 1988** (direitos originários sobre a terra, línguas cooficiais municipais) → demarcações, povos isolados protegidos, retomadas/emergentes. O colapso demográfico (B5) é o fato central; a recuperação desde os anos 1980 é o fato presente.

## B11. O outro rio: Bantu-Kongo e a gênese da Quimbanda (a ponte com a Parte A)

A Quimbanda nasce do **encontro forçado** de dois pacotes civilizacionais no Brasil colonial:

1. **África Centro-Ocidental (Congo-Angola):** falantes de **kikongo/kimbundu** (línguas bantu) traficados a partir do séc. XVI para o Nordeste (Pernambuco/Bahia — os "calundus" são documentados no Recife do séc. XVII) e depois para todo o país. Conceitos-chave que o seu dicionário preserva: **kalunga** (mar/calunga grande; mundo dos mortos), **quimbanda** (< kimbundu *kimbanda*, o adivinho/curandeiro), **kilombo → quilombo**, **nkisi/nganga** (força/espírito; *nganga* = sábio/sacerdote), **mpemba/pemba**, **nzambi** (Deus soberano), **muxima** (coração/alma), **tatá/tata** no uso local. Catucá, Palmares (quilombo de matriz bantu e afro-indígena dos mocambos) e o calundu são as formas históricas documentadas que o seu Cap.2 trabalha.
2. **Substrato tupi-guarani + matriz cabocla:** ervas (ka'a), pemba, jejum/dieta, pajés e benzedeiras, grafismos e pontos, a própria geografia sagrada (matas, rios, praias) — o seu sistema de 7 Reinos lê o território brasileiro (encruzilhadas urbanas, trilhos, lombo, kalungas) com lógica bantu-kongo de **limiares** (dikenga: nascimento-vida-morte-renascimento; o espelho kalunga entre Ku-Nseke/Ku-Mpemba e Ypykuéra).
3. **Perseguição e recusa:** Código Penal imperial (1830, curandeirismo), **art. 157 do Código Penal de 1890** (prática de espiritismo/magia/cura não licenciada), batidas e confisco de objetos (Cap.3); depois a **higienização moral de 1908** (fundação da Umbanda codificada "de branco" que expulsa Exu/Pombagira para a "esquerda") — e a recusa quimbandeira (Cap.4): **sangue e dendê** como matéria de culto, sem submissão a santos nem a guias de "luz". É aqui que a sua doutrina é **tradição de resistência [TRADIÇÃO]**, não folclore europeu.

## B12. Síntese: seu Ka'auna × história verificável (onde concorda, onde diverge)

| Afirmação | Status |
|---|---|
| Migração pela Beríngia/costa do Pacífico há >14 mil anos; Brasil ocupado há ≥12–13 mil anos | ✅ Consenso (com White Sands/Pedra Furada como fronteira disputada) |
| "1.300 línguas / Pindorama domesticada / Terra Preta / Teotônio / Kuikuro" (Cap.1) | ✅ Direção correta; número exato de línguas é estimativa por critério (hoje 295 vivas) |
| "Matriarcado de Pindorama" | ⚠️ Imagem de Oswald de Andrade; etnografia mostra sociedades diversas, muitas com chefia masculina de guerra — tratar como [KA'AUNA]/literário |
| Maioral = movimento primordial acima de bem/mal; Exu/Pombagira = ancestrais de poder, não demônios | ✅ Doutrina da casa, coerente com a crítica histórica à demonização jesuítica (Anhangá/Jurupari); não é afirmação arqueológica |
| 7 Reinos / 63 Povos / 112 entidades / 257 ervas / 22 selos | ✅ Sistema ritual construído e codificado no projeto (camada [TRADIÇÃO]+[KA'AUNA]); a geografia dos reinos dialoga com territórios reais de culto afro-brasileiro |
| Pedra Furada 30–60 mil anos como fato | ❌ Não comprovado — manter como hipótese da equipe Guidon, com a crítica dos macacos lascadores |

---

# PARTE C — FONTES E CAUTELAS

**História/genética:** Posth et al. 2018 *Cell* 175 (Lagoa Santa); Moreno-Mayar et al. 2018 *Science* 362; Willerslev & Meltzer 2021 *Nature* 594; Castro e Silva et al. 2021 *PNAS* 118 (População Y); Bennett et al. 2021 *Science* 373 + Pigati et al. 2023 *Science* 382 + Holliday et al. 2025 *Sci. Adv.* (White Sands) × Madsen et al. 2022 (crítica); Dillehay et al. 2008 *Science* 320 (Monte Verde/algas); Guidon & Delibrias 1986 *Nature* 321 × Meltzer/Adovasio/Dillehay 1994 *Antiquity* 68; Lahaye et al. 2013 *JAS* 40 (Tira Peia); Proffitt et al. 2016 *Nature* 539 (macacos lascadores); Vialou et al. 2017 *Antiquity* 91 (Santa Elina); Fontugne 2013 *Radiocarbon* 55 (Luzia); Lesnek et al. 2018 *Sci. Adv.* 4 (desglaciação costeira); Erlandson et al. 2007/2011 (kelp highway).
**Demografia/línguas/culturas:** IBGE Censo 2022 (1.693.535 indígenas); ISA (266 povos, >100 isolados); classificação ISA/Rodrigues (1997/1986), Ethnologue (2005), BDCN/Ribeiro-Jolkesky (2009), Rascov (2020); Wikipedia PT consultada via API em 11/12/2026: *Povos indígenas do Brasil*, *Línguas indígenas do Brasil*, *História pré-cabralina do Brasil*, *Pindorama*, *Terra preta*, *Sambaqui*, *Tradição Umbu* (a busca web retornou HTTP 402; os recortes foram obtidos por `webfetch`/API da Wikipédia).
**Seu acervo:** `src/data/*`, `src/components/*`, `notebooklm/Quimbanda-Ypykuera-Completo-NotebookLM.html`, `public/*.pdf`, `REGRAS_DO_PROJETO.md`, `index.html`, `consulta_*.txt`.

**Cautelas de uso editorial:** (1) datas >20 mil anos no Brasil = "alegadas, não consensuais"; (2) Luzia ≠ "australoide/africana" — geneticamente ameríndia; (3) estimativas populacionais pré-1500 variam por método (use faixas, não números únicos); (4) `quimbanda/` divergente da raiz — antes de publicar qualquer número deste documento (28 cruzamentos, 257 ervas), confira na cópia canônica que você eleger.

*Extremidade do trabalho: inventário completo da Parte A conferível arquivo a arquivo (`file:line`); Parte B deliberadamente separa consenso, hipótese ativa e alegação rejeitada.*
