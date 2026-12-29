# VOLUME 8 — LUA, HORAS PLANETÁRIAS, NUMEROLOGIA E MATRIARCADO

> Fonte integral: `src/data/lunar_astro.ts` · Renderização campo a campo, sem resumo nem corte. Gerado em 11/12/2026 a partir dos dados vivos do app.

Ordem caldaica e regentes dos dias, horas planetárias, 8 estações da lua sobre as 4 fases rituais, 7 dias planetários, numerologia ancestral 1–9, números mestres (3·7·9·14·21·63) e o Tratado do Matriarcado — tudo integral. Funções de cálculo (`calculateLunarState`, `calculatePlanetaryHours`) continuam no código-fonte.

---

## CHALDEAN_ORDER

- Saturno
- Júpiter
- Marte
- Sol
- Vênus
- Mercúrio
- Lua

---

## DAY_RULER_BY_WEEKDAY

**0:** Sol

**1:** Lua

**2:** Marte

**3:** Mercúrio

**4:** Júpiter

**5:** Vênus

**6:** Saturno

---

## EIGHT_MOON_STAGES

#### 1. Lua Nova

**index:** 0

**Nome:** Lua Nova

**tupi:** Îasy-Pyau

**fraction:** 0

**Chave:** nova

#### 2. Crescente Côncava

**index:** 1

**Nome:** Crescente Côncava

**tupi:** Îasy-Kurusú-Ypy

**fraction:** 0.125

**Chave:** crescente

#### 3. Quarto Crescente

**index:** 2

**Nome:** Quarto Crescente

**tupi:** Îasy-Yvaté

**fraction:** 0.25

**Chave:** crescente

#### 4. Crescente Gibosa

**index:** 3

**Nome:** Crescente Gibosa

**tupi:** Îasy-Guasu-Rupi

**fraction:** 0.375

**Chave:** crescente

#### 5. Lua Cheia

**index:** 4

**Nome:** Lua Cheia

**tupi:** Îasy-Guasu

**fraction:** 0.5

**Chave:** cheia

#### 6. Minguante Gibosa

**index:** 5

**Nome:** Minguante Gibosa

**tupi:** Îasy-Oguejy

**fraction:** 0.625

**Chave:** minguante

#### 7. Quarto Minguante

**index:** 6

**Nome:** Quarto Minguante

**tupi:** Îasy-Monhanga-Teó

**fraction:** 0.75

**Chave:** minguante

#### 8. Lua Negra / Balsâmica

**index:** 7

**Nome:** Lua Negra / Balsâmica

**tupi:** Îasy-Pytuna

**fraction:** 0.875

**Chave:** nova

---

## PLANET_HOUR_MEANINGS

**Sol:** **Planeta:** Sol

**symbol:** ☉

**Título:** Hora do Sol (Koaracy)

**categoryTag:** ouro

**vibration:** Ouro, Coroa, Revelação, Vitalidade e Triunfo Público

**bestFor:** Firmar autoridade, buscar brilho profissional, abrir caminhos de riqueza, revelar mentiras ocultas, fortalecer a saúde e consagrar objetos de ouro, cobre ou latão.

**ritualElements:** Vela amarela/dourada, moedas correntes, louro, alecrim, canela e bebida solar.

**caution:** Evite trabalhos que exijam segredo absoluto ou ocultamento, pois o Sol tudo ilumina e expõe.

**colorClass:** text-amber-300

**badgeBgClass:** bg-amber-500/15 border-amber-500/40 text-amber-300

**Lua:** **Planeta:** Lua

**symbol:** ☽

**Título:** Hora da Lua (Îasy)

**categoryTag:** amor

**vibration:** Magnetismo, Vidência, Feitiçaria Feminina, Águas e Mistério Noturno

**bestFor:** Jogos oraculares, banhos de magnetismo, trabalhos com Pombagiras, magias de encantamento mental, sonhos proféticos, limpeza emocional e ritos ligados à Kalunga Grande e às Águas.

**ritualElements:** Vela branca, prateada ou preta, taça com água/perfume, prata, artemísia, jasmim e rosas brancas.

**caution:** Evite decisões puramente frias ou contratos rígidos se o emocional estiver agitado.

**colorClass:** text-slate-100

**badgeBgClass:** bg-slate-400/15 border-slate-400/40 text-slate-200

**Marte:** **Planeta:** Marte

**symbol:** ♂

**Título:** Hora de Marte (Guarini / Tatá)

**categoryTag:** guerra

**vibration:** Ferro, fogo, defesa, corte de demanda e coragem

**bestFor:** Trabalhos de defesa, corte e firmeza; decisões que exigem coragem e clareza.

**ritualElements:** Vela vermelha ou preta, ferro, pimenta-da-costa, dendê e aroeira.

**caution:** Não realize trabalhos de conciliação, adoçamento ou paz familiar nesta hora, pois a corrente é marcial e cortante.

**colorClass:** text-red-400

**badgeBgClass:** bg-red-500/15 border-red-500/40 text-red-300

**Mercúrio:** **Planeta:** Mercúrio

**symbol:** ☿

**Título:** Hora de Mercúrio (Ybytu / Mensageiro)

**categoryTag:** comercio

**vibration:** Palavra Encantada, Comércio, Jogo, Estrada, Astúcia e Comunicação

**bestFor:** Abertura rápida de vendas e negócios, destrancar documentos, estudos de pontos riscados, sorte em jogos (Tecoara-Itaiúba), chamadas pelo vento (fumaça de petum) e viagens.

**ritualElements:** Charuto/cachimbo (Petum), moedas, dados, vela amarela ou bicolor, hortelã, levante e erva-doce.

**caution:** Cuidado com promessas levianas; a palavra lançada na hora de Mercúrio corre rápido nos dois sentidos.

**colorClass:** text-cyan-300

**badgeBgClass:** bg-cyan-500/15 border-cyan-500/40 text-cyan-300

**Júpiter:** **Planeta:** Júpiter

**symbol:** ♃

**Título:** Hora de Júpiter (Ubixaba / Caramenguá)

**categoryTag:** ouro

**vibration:** Expansão, Fartura, Justiça Real, Favores de Poderosos e Riqueza Sólida

**bestFor:** Trabalhos de grande prosperidade, abertura de cofres, causas judiciais justas, acordos comerciais de alto valor, confirmação de coroa sacerdotal e pedidos aos Exus Reis e Pombagiras Rainhas.

**ritualElements:** Vela dourada, roxa ou vermelha/preta, uísque ou vinho, folhas de louro, abre-caminho e noz-moscada.

**caution:** Evite mesquinharia; Júpiter exige dignidade, postura real e palavra cumprida.

**colorClass:** text-purple-300

**badgeBgClass:** bg-purple-500/15 border-purple-500/40 text-purple-300

**Vênus:** **Planeta:** Vênus

**symbol:** ♀

**Título:** Hora de Vênus (Syguaraiy / Estrela d'Alva)

**categoryTag:** amor

**vibration:** Amor, desejo, beleza, atração e encanto

**bestFor:** Trabalhos de Pombagira e Exus da Lira ligados a relações, atração, autoestima e encanto.

**ritualElements:** Vela vermelha ou rosa, rosas vermelhas, champanhe ou licor, mel ou açúcar mascavo, canela, hibisco e perfume.

**caution:** Priorize trabalhos de atração e cuidado afetivo; para outros fundamentos, siga a orientação da casa.

**colorClass:** text-rose-300

**badgeBgClass:** bg-rose-500/15 border-rose-500/40 text-rose-300

**Saturno:** **Planeta:** Saturno

**symbol:** ♄

**Título:** Hora de Saturno (Teó / Itá / Kalunga)

**categoryTag:** kalunga

**vibration:** Silêncio da Cova, Tempo, Ancestralidade, Rocha, Trancamento e Fim de Ciclo

**bestFor:** Trabalhos de encerramento, proteção e ancestralidade ligados à Kalunga Pequena e ao Reino das Almas.

**ritualElements:** Vela preta ou roxa, pemba branca ou preta, pedra (Itá), terra de firmeza, cipreste, arruda e pinhão-roxo.

**caution:** Esta hora é associada a trabalhos de limite e encerramento; não a trate como regra para decisões comerciais.

**colorClass:** text-stone-300

**badgeBgClass:** bg-stone-500/15 border-stone-500/40 text-stone-300

---

## ancestralNumerology

#### 1. O Princípio, a Lança e o Comando

**Número:** 1

**Nome:** O Princípio, a Lança e o Comando

**Subtítulo:** A Centelha Única do Maioral (Ubixaba)

**tupiConcept:** Oiepé (O Único, a Primeira Faísca, o Eixo Vertical)

**astrologicalLink:** Sol (☉ Koaracy) · Fogo Primordial (Tatá)

**planetKey:** Sol

**sacredGeometry:** O Ponto Central e a Linha Vertical

**quimbandaFoundation:** Representa o Maioral, o início absoluto de um trabalho, a vontade individual inquebrantável e a primeira batida no chão que acorda o espírito.

**ritualCountGuide:** 1 Vela central de comando, 1 Punhal cravado, 1 Coité (Kuia) ou 1 Otá principal.

**ritualApplication:** Indicada para iniciar projetos do zero, afirmar soberania pessoal, assumir comando e firmar o guardião chefe da coroa.

**shadowWarning:** Arrogância isolada ou agir sem consultar o oráculo.

#### 2. A Dualidade, o Espelho e o Casal Real

**Número:** 2

**Nome:** A Dualidade, o Espelho e o Casal Real

**Subtítulo:** O Equilíbrio entre Exu e Pombagira

**tupiConcept:** Mokõî (Os Dois Polos: Dia/Noite, Homem/Mulher, Vivo/Morto)

**astrologicalLink:** Lua (☽ Îasy) · O Espelho de Kalunga

**planetKey:** Lua

**sacredGeometry:** A Linha Horizontal da Kalunga e os Dois Polos

**quimbandaFoundation:** Na Quimbanda, nenhuma força caminha manca: o 2 é o casamento alquímico entre Exu (Tridente Quadrado) e Pombagira (Tridente Redondo), entre a Cara (Espiritual) e a Coroa (Material).

**ritualCountGuide:** 2 Velas (uma preta e uma vermelha), 2 Taças/Copos ou 2 Moedas de confirmação.

**ritualApplication:** Trabalhos de par (Exu e Pombagira atuando juntos), união afetiva, parcerias, vidência no espelho d'água e equilíbrio de polaridades.

**shadowWarning:** Dúvida, hesitação ou divisão interna de vontade.

#### 3. A Tríade do Movimento e o Tridente

**Número:** 3

**Nome:** A Tríade do Movimento e o Tridente

**Subtítulo:** Impulso, Caminho e Realização

**tupiConcept:** Mosapyr (As Três Pontas do Garfo, o Triângulo de Fogo)

**astrologicalLink:** Júpiter (♃) · A Lei Ternária da Magia

**planetKey:** Júpiter

**sacredGeometry:** O Triângulo Sagrado (Δ) e as 3 Pontas do Tridente

**quimbandaFoundation:** O número sagrado do Tridente de Exu e Pombagira, das 3 batidas na terra, das 3 baforadas de Petum e da encruzilhada em 'T' (três caminhos).

**ritualCountGuide:** 3 Baforadas de fumo, 3 Goles de marafo no chão, 3 Velas em triângulo ou 3 Ervas no banho.

**ritualApplication:** Destrancar situações paradas, dar movimento rápido a um pedido, consagrar objetos e abrir a comunicação na tronqueira.

**shadowWarning:** Dispersão de energia em várias direções sem foco.

#### 4. A Encruzilhada Aberta e os 4 Cantos

**Número:** 4

**Nome:** A Encruzilhada Aberta e os 4 Cantos

**Subtítulo:** A Firmeza Material sobre a Terra (Yby)

**tupiConcept:** Irundyk (Os Quatro Ventos, o Chão Firme da Matéria)

**astrologicalLink:** Terra & Saturno/Sol · Os 4 Momentos da Dikenga

**planetKey:** Saturno

**sacredGeometry:** A Cruz Cardinal (+) e o Quadrado da Terra

**quimbandaFoundation:** A estrutura material completa: Norte, Sul, Leste e Oeste; a encruzilhada de quatro braços (+) onde o destino humano é firmado e guardado.

**ritualCountGuide:** 4 Moedas nos 4 cantos, 4 Pontos de pemba ou firmeza nas 4 entradas da casa/comércio.

**ritualApplication:** Aterramento financeiro, proteção de casa ou empresa, compra de imóveis e estabilidade inabalável.

**shadowWarning:** Rigidez excessiva ou estagnação por medo de arriscar.

#### 5. O Pentagrama, o Sangue Vivo e o Movimento

**Número:** 5

**Nome:** O Pentagrama, o Sangue Vivo e o Movimento

**Subtítulo:** A Mão do Feiticeiro sobre os Elementos

**tupiConcept:** Ambó (Os Cinco Dedos da Mão que Manipula a Magia)

**astrologicalLink:** Mercúrio (☿) · Os 4 Elementos + O Espírito (Ngunzo)

**planetKey:** Mercúrio

**sacredGeometry:** A Estrela de 5 Pontas (Pentagrama)

**quimbandaFoundation:** Representa a mão de cinco dedos do Tata/Pajé e os cinco sentidos humanos acesos no transe e na feitiçaria, dominando Terra, Água, Fogo, Ar e Éter.

**ritualCountGuide:** 5 Moedas, 5 Cravos-da-índia, 5 Pimentas ou estrela de 5 pontas riscada.

**ritualApplication:** Mudança rápida de sorte, comércio, viagens, proteção do corpo físico e agilidade mental em negociações.

**shadowWarning:** Impulsividade, imprudência ou instabilidade.

#### 6. O Encanto, o Desejo e o Duplo Triângulo

**Número:** 6

**Nome:** O Encanto, o Desejo e o Duplo Triângulo

**Subtítulo:** A União do Fogo (Δ) com a Água (∇)

**tupiConcept:** Seis Pontas do Selo de Harmonia e Fascínio

**astrologicalLink:** Vênus (♀ Syguaraiy) · A Estrela de 6 Pontas

**planetKey:** Vênus

**sacredGeometry:** O Hexagrama (Estrela de 6 Pontas)

**quimbandaFoundation:** A união alquímica perfeita entre o masculino e o feminino, o alto e o embaixo. Rege a sedução, a beleza, os encantamentos amorosos da Lira e as 6 primeiras caídas de diagnóstico.

**ritualCountGuide:** 6 Rosas, 6 Moedas de cobre/douradas, 6 Velas em hexagrama ou 6 Gotas de perfume.

**ritualApplication:** Magia amorosa e passional, harmonia de relacionamentos, magnetismo pessoal, estética e sedução.

**shadowWarning:** Ilusão passional, vaidade cega ou apego excessivo.

#### 7. A Coroa Suprema da Quimbanda Ypykuéra

**Número:** 7

**Nome:** A Coroa Suprema da Quimbanda Ypykuéra

**Subtítulo:** O Número Sagrado da Perfeição Mágica

**tupiConcept:** Sete Pontas do Heptagrama Flamejante

**astrologicalLink:** Os 7 Astros Antigos & Os 7 Reinos da Quimbanda

**planetKey:** Lua

**sacredGeometry:** O Heptagrama Flamejante (Estrela de 7 Pontas)

**quimbandaFoundation:** A chave mestra da nossa tradição: 7 Reinos, 7 Búzios, 7 Caídas Oraculares, 7 Encruzilhadas, 7 Cruzeiros, 7 Saias, 7 Facadas, 7 Catacumbas, 7 Ondas, 7 Sombras.

**ritualCountGuide:** 7 Velas, 7 Moedas, 7 Charutos/Cigarrilhas, 7 Rosas, 7 Pimentas ou 7 Ervas.

**ritualApplication:** Grandes obrigações, coroamentos, abertura ou fechamento nos 7 Reinos, desmanches profundos e pedidos de alta magia.

**shadowWarning:** Jamais quebrar um juramento firmado sob o número 7.

#### 8. A Balança de Caramenguá, a Justiça e o Infinito

**Número:** 8

**Nome:** A Balança de Caramenguá, a Justiça e o Infinito

**Subtítulo:** Colheita de Destino, Riqueza e Poder Material

**tupiConcept:** Oito Caminhos da Roda de Fortuna e Lei

**astrologicalLink:** Saturno (♄) · O Tempo, a Pedra (Itá) e a Justiça

**planetKey:** Saturno

**sacredGeometry:** O Octograma e o Laço do Infinito (∞)

**quimbandaFoundation:** Representa a lei implacável de ação e reação na feitiçaria: tudo o que é plantado é colhido. Governa tanto a grande fortuna patrimonial quanto a cobrança severa de inimigos.

**ritualCountGuide:** 8 Moedas de alto valor, 8 Pedras (Otás) de contenção ou 8 Velas em roda de justiça.

**ritualApplication:** Processos judiciais, cobrança de dívidas, encerramento de demandas injustas e consolidação material.

**shadowWarning:** Avareza ou tentar cobrar justiça sem estar de mãos limpas.

#### 9. A Plenitude Ancestral, a Gestação e as Legiões

**Número:** 9

**Nome:** A Plenitude Ancestral, a Gestação e as Legiões

**Subtítulo:** As 9 Luas da Vida e os 9 Povos de Cada Reino

**tupiConcept:** Nove Luas do Ventre e do Renascimento

**astrologicalLink:** Marte (♂) & Lua Profunda · Os Ancestrais (Ypykuéra)

**planetKey:** Marte

**sacredGeometry:** O Eneagrama (3 × 3 Triângulos de Força)

**quimbandaFoundation:** Nove luas leva uma criança para nascer do ventre materno; 9 Povos formam cada um dos 7 Reinos (9 × 7 = 63 Povos). É o número da realização máxima, da Kalunga, das Almas e da vitória final.

**ritualCountGuide:** 9 Velas para as Almas/Kalunga, 9 Bolas de farinha/ossos no ebó ou 9 Dias de firmeza.

**ritualApplication:** Encerramento definitivo de ciclos, trabalhos com o Reino das Almas e Kalunga, cura profunda e chamada de legião inteira.

**shadowWarning:** Insistir em manter vivo aquilo que o ciclo já mandou encerrar.

---

## lunarPhasesCatalog

#### 1. Lua Nova & Lua Negra (Îasy-Pyau / Pytuna)

**ID:** nova

**Nome:** Lua Nova & Lua Negra (Îasy-Pyau / Pytuna)

**tupiName:** Îasy-Pyau / Îasy-Pytuna (A Lua no Útero da Escuridão)

**bantuConcept:** Luvemba / Mpimbi (Meia-Noite Cósmica, Germinação Oculta e Segredo de Ku-Mpemba)

**illuminationRange:** 0% a 12% de Iluminação

**archetype:** A Feiticeira Oculta, o Ventre Subterrâneo e o Sêmen do Mistério

**feminineFace:** A Senhora do Segredo, da Cova e do Casulo Escuro

**pombagiraRegency:** Pombagira Dama da Noite • Pombagira Rosa Caveira • Pombagira Rainha das Almas • Pombagira Maria Mulambo da Kalunga

**exuRegency:** Exu Meia-Noite • Exu Maioral • Exu Marabô • Exu Caveira • Exu das Sete Sombras • Exu Veludo

**elementalTide:** A seiva das plantas e o sangue da Terra recolhem-se para o fundo das raízes. O céu escuro sem reflexo lunar abre os portais da invisibilidade mágica.

**favorableMagic:** - Trabalhos de ocultamento, invisibilidade espiritual e fechamento de corpo (camuflagem de Jenipapo e Pemba Preta)
- Feitiços secretos de incubação (plantar uma semente de intenção que ninguém pode descobrir antes de brotar)
- Ritos profundos na Kalunga Pequena (Cemitério) e no Reino das Almas
- Recolhimento, estudo e encerramento de ciclos, conforme o fundamento da casa
- Trabalhos de proteção e afastamento de conflitos, sem retaliação contra pessoas

**avoidMagic:** Trabalhos que busquem fama imediata, exposição pública ou inauguração barulhenta de comércio

**herbHarvestRule:** Colhem-se as RAÍZES, tubérculos e cascas subterrâneas na calada da noite, pois toda a força vital (Ngunzo) da planta desceu para debaixo da terra.

**ritualSecret:** A Lua Nova é associada a recolhimento e início de ciclos; o trabalho e o local devem seguir o fundamento da casa.

#### 2. Lua Crescente (Îasy-Yvaté)

**ID:** crescente

**Nome:** Lua Crescente (Îasy-Yvaté)

**tupiName:** Îasy-Yvaté (A Lua que Sobe e Engrossa o Arco)

**bantuConcept:** Musoni / Kala (O Nascer da Força, O Movimento que Sobe à Vida)

**illuminationRange:** 13% a 87% (Crescendo)

**archetype:** A Guerreira das Estradas, a Caçadora e a Força de Expansão

**feminineFace:** A Amazona Livre, Conquistadora e Abridora de Caminhos

**pombagiraRegency:** Pombagira Rainha das Sete Encruzilhadas • Pombagira Cigana da Estrada • Pombagira Maria Quitéria • Pombagira das Matas

**exuRegency:** Exu Tranca Ruas • Exu Rei das Sete Encruzilhadas • Exu Tiriri • Exu Chama Dinheiro • Exu das Matas • Exu Giramundo

**elementalTide:** A luz lunar aumenta noite após noite, puxando a seiva das raízes pelo tronco acima em direção aos galhos e folhas novas. Tudo o que é tocado nesta fase tende a crescer e multiplicar.

**favorableMagic:** - Abertura de caminhos profissionais, comerciais e financeiros (Caramenguá e Tecoara-Itaiúba)
- Atração de clientes, fartura, crescimento de negócios e prosperidade material
- Fortalecimento de saúde, vigor físico, coragem de combate (Guarini) e ânimo vital
- Imantação de patuás, guias e talismãs para que ganhem força progressiva
- Firmezas de Ngunzo positivo (+) quando o oráculo aponta caminho aberto

**avoidMagic:** Jamais faça trabalhos de corte de doenças, secagem de tumores/vícios ou banimento na Lua Crescente, pois o que você tentar cortar pode crescer ainda mais

**herbHarvestRule:** Colhem-se os BROTOS, CAULES e FOLHAS JOVENS de ervas mornas e solares para banhos de atração, prosperidade e abertura de caminhos.

**ritualSecret:** Apresente suas moedas, chaves de comércio ou ferramentas de trabalho olhando para o arco crescente da Lua, pedindo que sua fortuna cresça assim como a luz dela cresce no céu.

#### 3. Lua Cheia (Îasy-Guasu / Plenilúnio)

**ID:** cheia

**Nome:** Lua Cheia (Îasy-Guasu / Plenilúnio)

**tupiName:** Îasy-Guasu / Îasy-Obaé (A Grande Lua de Rosto Inteiro)

**bantuConcept:** Tukula (O Apogeu do Poder, a Coroa Iluminada e o Sangue em Ebulição)

**illuminationRange:** 88% a 100% de Iluminação

**archetype:** A Imperatriz Soberana, a Senhora do Sangue, do Fascínio e do Cabaré

**feminineFace:** A Rainha Coroada do Desejo, do Ouro e do Magnetismo Absoluto

**pombagiraRegency:** Pombagira Maria Padilha Rainha da Lira • Pombagira Rainha do Cabaré • Pombagira Sete Saias • Pombagira da Praia • Pombagira Rosa Vermelha • Pombagira Cigana do Ouro

**exuRegency:** Exu Lucifér • Exu Rei da Lira • Exu do Ouro • Exu Marabô • Exu Sete da Lira • Exu Marechal da Praia

**elementalTide:** Maré de Sizígia no ápice: o oceano sobe, a seiva transborda no topo das folhas, flores e frutos, os animais noturnos caçam na mata e o psiquismo humano fica totalmente aberto e vulnerável ao magnetismo mágico.

**favorableMagic:** - Alta magia passional, sedução, magnetismo sexual, amarração, adoçamento e domínio do desejo (Syguaraiy)
- Grandes oferendas de coroamento aos Reis e Rainhas dos 7 Reinos
- Trabalhos de riqueza radiante, ouro, fama, brilho social e vitórias retumbantes
- Consagração de perfumes, espelhos, taças, punhais e pedras de poder sob o luar direto
- Oráculos de alta vidência (a luz cheia de Îasy reflete com nitidez máxima no espelho de Kalunga)

**avoidMagic:** Trabalhos que exijam discrição fria ou apaziguamento de ânimos exaltados, pois a Lua Cheia inflama o sangue e as paixões

**herbHarvestRule:** Colhem-se as FLORES, FRUTOS e FOLHAS AROMÁTICAS no auge do perfume e dos óleos essenciais (especialmente à meia-noite de Lua Cheia).

**ritualSecret:** Na Lua Cheia, água ou perfume em taça ou coité pode compor uma firmeza de Pombagira ligada à atração, conforme o fundamento da casa.

#### 4. Lua Minguante (Îasy-Oguejy)

**ID:** minguante

**Nome:** Lua Minguante (Îasy-Oguejy)

**tupiName:** Îasy-Oguejy (A Lua que Desce, Seca e Limpa)

**bantuConcept:** Luvemba (A Descida para a Terra, a Decomposição do Mal e a Sabedoria dos Antigos)

**illuminationRange:** 87% a 13% (Minguando)

**archetype:** A Anciã Ceifadora, a Curandeira Raizeira e a Guardiã da Vassoura e da Foice

**feminineFace:** A Sábia Implacável que Varre a Demanda e Seca o Veneno

**pombagiraRegency:** Pombagira Maria Mulambo • Pombagira Rosa Caveira • Pombagira da Figueira • Pombagira do Lodo • Pombagira Sete Catacumbas

**exuRegency:** Exu Caveira • Exu Tatá Caveira • Exu Arranca Toco • Exu do Lodo • Exu Curador (Posanongara) • Exu Brasa • Exu Omulu

**elementalTide:** A luz diminui a cada madrugada; as marés recuam e a energia vital retrai-se da superfície para o interior. Tudo o que é cortado na Lua Minguante seca, míngua e perde a força de brotar novamente.

**favorableMagic:** - Ebós de corte, sacudimentos pesados, quebra de feitiços, pragas, olho-gordo e demandas (−)
- Banhos de descarrego com ervas quentes para arrancar larvas astrais, miasmas e obsessores
- Encerramento de hábitos nocivos e afastamento de situações que causam conflito
- Limpeza de casas e comércios, conforme o fundamento da casa, sem devolver dano a terceiros
- Poda de árvores sagradas e colheita de madeiras que não devem apodrecer nem dar cupim

**avoidMagic:** Evite inaugurar negócios, firmar novos amores ou plantar sementes financeiras que dependam de expansão rápida

**herbHarvestRule:** Colhem-se as ERVAS QUENTES DE DESCARREGO, CASCAS SECAS, CIPÓS DE CORTE e RESINAS para defumação de limpeza e banimento.

**ritualSecret:** Na Lua Minguante, varrer a casa de dentro para fora até a porteira com vassoura de ervas (como picão-preto, aroeira ou vassourinha) e despachar na água ou encruza leva embora o azar sem retorno.

---

## matriarchyTreatise

#### 1. A Tríade Sagrada: A Conexão Indissolúvel entre a Lua (Îasy), a Terra (Yby) e a Mulher

**ID:** triade-lua-terra-mulher

**numeral:** I

**Título:** A Tríade Sagrada: A Conexão Indissolúvel entre a Lua (Îasy), a Terra (Yby) e a Mulher

**Subtítulo:** Por que os povos antigos reconheciam no corpo feminino o próprio relógio astronômico e telúrico do universo

**epigraph:** A Lua puxa o mar, o mar banha a Terra, e a Mulher sangra no mesmo compasso da Lua: quem não entende o ventre da mulher jamais entenderá o segredo da Terra nem o feitiço da noite.

**epigraphAuthor:** Sabedoria Ancestral Ka'auna

**paragraphs:** - Para os nossos antepassados indígenas de Pindorama e para as matrizes africanas Bantu-Kongo, o universo nunca foi governado por uma abstração masculina distante do mundo físico. Na observação direta da natureza, os antigos perceberam uma verdade biológica, astronômica e espiritual incontestável: a Lua (Îasy), a Terra (Yby) e a Mulher (Kunhã) funcionam como um único organismo vivo sincronizado.
- O ciclo sinódico da Lua no céu dura cerca de 29,5 dias, atravessando quatro fases de cerca de 7 dias cada — exatamente o mesmo tempo do ciclo menstrual e ovulatório do corpo feminino. Enquanto a Lua no alto governa o movimento das marés oceânicas (Kalunga Grande), a subida e descida da seiva nas árvores da floresta (Ka'a) e a umidade do solo fértil, a mulher carrega dentro do próprio corpo a 'lua de sangue' capaz de gerar a vida humana, ligar o mundo dos espíritos ao mundo da carne e sentir no ventre as mudanças do tempo e do astral.
- Essa conexão faz da Mulher a ponte natural entre o Céu Noturno e o Chão. Enquanto a energia masculina atua como a faísca elétrica, a flecha ou o raio vertical que fecunda e corta, a Terra e a Mulher detêm o poder do Cálice, da Kuia e do Casulo (Ysoko): somente o princípio feminino possui a capacidade de receber uma semente invisível, alimentá-la com o próprio sangue no escuro e entregá-la materializada, viva e concreta sobre a Terra.

**Pilares:**

**1. O Sangue Lunar (Menga da Vida)**

**Título:** O Sangue Lunar (Menga da Vida)

**Subtítulo:** A Alquimia Biológica e Espiritual

**Descrição:** Entre os antigos, o ciclo feminino nunca foi impureza: era o momento de máximo poder psíquico e oracular, quando o corpo da mulher abria naturalmente o portal entre Ku-Nseke (vivos) e Ku-Mpemba (espíritos).

**2. A Terra (Yby) como Corpo Feminino**

**Título:** A Terra (Yby) como Corpo Feminino

**Subtítulo:** O Ventre que Gera e que Recolhe

**Descrição:** Tudo o que nasce brota do ventre escuro da Terra, e tudo o que morre na Kalunga retorna ao mesmo ventre para ser transmutado. Por isso, pisar descalço na terra é tocar a Grande Mãe.

**3. A Gravidade das Águas e da Mente**

**Título:** A Gravidade das Águas e da Mente

**Subtítulo:** Por que a Lua Domina as Emoções

**Descrição:** Se a Lua move bilhões de toneladas de água nos oceanos, ela move com a mesma força o sangue e a água que compõem mais de 70% do corpo humano — explicando o domínio lunar sobre a paixão, a loucura, o sonho e o feitiço.

#### 2. O Matriarcado Ancestral: As Senhoras da Pajelança e as Rainhas Nganga antes do Patriarcado Colonial

**ID:** matriarcado-ancestral-historia

**numeral:** II

**Título:** O Matriarcado Ancestral: As Senhoras da Pajelança e as Rainhas Nganga antes do Patriarcado Colonial

**Subtítulo:** O resgate histórico da autoridade espiritual feminina que a Inquisição e o colonialismo tentaram apagar

**epigraph:** Eles queimaram as bruxas na Europa e perseguiram as pajés e feiticeiras no Brasil porque sabiam que um povo guiado por mulheres livres jamais aceita escravidão.

**epigraphAuthor:** Memória de Resistência Abaúna

**paragraphs:** - Antes da invasão europeia e da imposição violenta do patriarcado judaico-cristão, as sociedades que formaram o DNA da nossa Quimbanda reverenciavam a mulher no centro do poder sagrado e político. Entre os povos Tupi-Guarani originários, as mulheres eram as guardiãs da agricultura sagrada da mandioca e do milho, as mestras ceramistas que desenhavam os labirintos espirituais nas urnas funerárias (Igaçabas), as preparadoras do Cauim ritual e as grandes profetisas e curandeiras (Posanongaras) cujo canto decidia o destino da tribo.
- Do outro lado do Atlântico, nos reinos Bantu de Kongo, Ndongo (Angola) e Matamba — berço direto da Kimbanda —, a estrutura social era profundamente matrilinear: a linhagem real, a herança de sangue e o poder mágico oculto (Kundu) eram transmitidos pelo ventre materno. Soberanas guerreiras e iniciadas como a Rainha Njinga Mbandi comandavam exércitos e rituais de Nganga, provando que a coroa feminina nunca foi subalterna.
- Quando o colonizador impôs a cruz e o código penal, seu maior pavor foi justamente a mulher insubmissa: a índia conhecedora de ervas e venenos, a negra feiticeira das senzalas e quilombos, a cigana leitora da sorte e a mulher livre da noite que recusava o casamento servil. A Quimbanda recolheu todas essas mulheres perseguidas, ergueu-as em tronos de fogo e ouro e coroou-as sob o nome sagrado de Pombagira.

**Pilares:**

**1. Matrilinearidade Bantu-Kongo**

**Título:** Matrilinearidade Bantu-Kongo

**Subtítulo:** O Sangue da Mãe como Lei

**Descrição:** Na tradição antiga de Angola e Kongo, o poder espiritual e o direito de chefia vinham do útero materno, pois a mãe é a certeza absoluta da raiz ancestral.

**2. As Posanongaras e Ceramistas Tupi**

**Título:** As Posanongaras e Ceramistas Tupi

**Subtítulo:** Donas do Barro, da Folha e do Veneno

**Descrição:** As mulheres indígenas dominavam a química da mandioca-brava (transformando veneno mortal em alimento) e os grafismos sagrados que guiavam as almas.

**3. A Subversão do Estigma Colonial**

**Título:** A Subversão do Estigma Colonial

**Subtítulo:** Da Mulher Marginalizada à Rainha Coroada

**Descrição:** Onde a moral hipócrita via pecado, bruxaria e escândalo, a Quimbanda reconheceu soberania, liberdade absoluta sobre o próprio corpo e poder espiritual.

#### 3. Por Que na Nossa Quimbanda as Pombagiras Têm Tanto Poder Sobre a Terra

**ID:** soberania-pombagira-sobre-a-terra

**numeral:** III

**Título:** Por Que na Nossa Quimbanda as Pombagiras Têm Tanto Poder Sobre a Terra

**Subtítulo:** O mistério do Tridente Redondo, do Sangue, do Desejo e da Materialização no Plano Terreno

**epigraph:** Exu abre a estrada com a ponta da lança, mas quem faz o ouro brilhar na mão, o coração bater no peito e a semente virar fruto na Terra é o giro da saia de Pombagira.

**epigraphAuthor:** Fundamento da Família Ka'auna

**paragraphs:** - Muitos perguntam por que, dentro da Quimbanda autêntica, as Pombagiras possuem um poder tão avassalador, rápido e palpável sobre a Terra e sobre a vida humana. A resposta está na própria física oculta da natureza: o plano material (a Terra / Yby) possui polaridade magnética e receptivo-geradora — a mesma polaridade do Tridente Redondo (o Cálice e a Lua) de Pombagira.
- Na vida terrena, quase tudo o que move os seres humanos — a ambição pelo ouro e pelo luxo, a fome de poder, a paixão amorosa, a atração sexual, o ciúme, a vaidade, o medo da solidão, o sangue nas veias e a própria geração da vida — pertence ao domínio direto de Pombagira. Enquanto outras forças atuam no plano abstrato, Pombagira opera diretamente no sangue quente, nos cinco sentidos, no subconsciente noturno e na terra onde o pé pisa.
- É por isso que na Quimbanda Ypykuéra a Pombagira jamais é tratada como 'esposa submissa' ou 'auxiliar' de Exu: ela é Rainha Soberana de coroa própria nos 7 Reinos. Quando Maria Padilha, Rainha das Sete Encruzilhadas, Maria Mulambo, Rosa Caveira, Dama da Noite, Sete Saias ou Pombagira das Matas gira na terra sob a luz da Lua, ela une os três poderes invencíveis da criação: o magnetismo astral da Lua (Îasy), a força bruta de materialização da Terra (Yby) e o fogo livre do espírito feminino (Syguaraiy). Quem honra a Mulher, a Lua e a Terra tem as portas da Quimbanda abertas; quem desrespeita uma mulher ou subestima uma Pombagira fecha contra si mesmo o próprio chão em que caminha.

**Pilares:**

**1. O Tridente Redondo na Terra**

**Título:** O Tridente Redondo na Terra

**Subtítulo:** O Cálice que Retém e Materializa

**Descrição:** A base curva em meia-lua do tridente de Pombagira funciona como um ímã astral: ela puxa a energia invisível da Lua e a condensa em resultado físico na Terra.

**2. Senhoras do Sangue e do Desejo**

**Título:** Senhoras do Sangue e do Desejo

**Subtítulo:** O Comando sobre a Mente Humana

**Descrição:** Pombagira conhece o coração humano sem máscaras; por governar o desejo, o encanto e a autoestima, ela vira cabeças, abre portas fechadas e dobra os orgulhosos.

**3. Lei de Honra Feminina no Terreiro**

**Título:** Lei de Honra Feminina no Terreiro

**Subtítulo:** Fundamento Ético Inegociável

**Descrição:** Na tradição Ka'auna, a reverência à Pombagira exige respeito absoluto à dignidade e à soberania feminina: a força que reina no altar é a mesma que protege a mulher na terra.

---

## quimbandaMasterNumbers

#### 1. A Lei do Tridente e do Ponto de Ignição

**Número:** 3

**Fórmula:** 1 + 1 + 1 (As 3 Pontas)

**Título:** A Lei do Tridente e do Ponto de Ignição

**Significado:** Nenhuma força se move sem três polos: o Impulso (Espírito), o Caminho (Meio) e a Realização (Matéria). Por isso o garfo tem 3 pontas e saudamos o chão com 3 toques.

**practicalUse:** 3 baforadas de fumo, 3 borrifadas de marafo e 3 chamadas pelo nome do guardião.

#### 2. A Coroa Septenária dos 7 Reinos

**Número:** 7

**Fórmula:** 4 (Matéria) + 3 (Espírito)

**Título:** A Coroa Septenária dos 7 Reinos

**Significado:** A soma do quadrado da Terra (4) com o triângulo do Fogo espiritual (3). É a assinatura da Quimbanda Ypykuéra e do Heptagrama Sagrado.

**practicalUse:** Base de quase todas as entregas completas, banhos de 7 ervas e firmezas de 7 dias.

#### 3. As 9 Legiões de Cada Reino e o Tempo das Almas

**Número:** 9

**Fórmula:** 3 × 3 (Tríade de Tríades)

**Título:** As 9 Legiões de Cada Reino e o Tempo das Almas

**Significado:** Cada um dos 7 Reinos subdivide-se em 9 Povos. O 9 comanda o mistério da gestação, dos mortos e da transmutação completa.

**practicalUse:** Usado em ebós de Kalunga, firmezas para o Reino das Almas e cortes definitivos.

#### 4. O Equilíbrio Dual dos 7 Reinos (Exu e Pombagira)

**Número:** 14

**Fórmula:** 7 × 2 (O Duplo Sete)

**Título:** O Equilíbrio Dual dos 7 Reinos (Exu e Pombagira)

**Significado:** Os 7 Reinos regidos pelos seus 7 Reis (Exus) e suas 7 Rainhas (Pombagiras), além dos 14 dias que separam a Lua Nova da Lua Cheia.

**practicalUse:** Trabalhos cruzados de casal real (7 elementos para Exu + 7 elementos para Pombagira).

#### 5. A Força Máxima de Cruzamento e Demanda

**Número:** 21

**Fórmula:** 7 × 3 (Sete Vezes o Tridente)

**Título:** A Força Máxima de Cruzamento e Demanda

**Significado:** As 21 combinações inter-reinos e a potência triplicada do número 7. Representa uma ordem espiritual irreversível.

**practicalUse:** Grandes obrigações de 21 dias, 21 moedas, 21 pimentas ou 21 velas em trabalhos de alta patente.

#### 6. A Totalidade dos 63 Povos da Quimbanda

**Número:** 63

**Fórmula:** 7 Reinos × 9 Povos

**Título:** A Totalidade dos 63 Povos da Quimbanda

**Significado:** O exército espiritual completo da Quimbanda: todos os 63 Povos distribuídos nos 7 Reinos sob o comando do Maioral (6 + 3 = 9).

**practicalUse:** Invocado nas grandes rezas de abertura de mesa e coroamentos sacerdotais.

---

## sevenPlanetaryDays

#### 1.

**ID:** lua-segunda

**dayIndex:** 1

**dayName:** Segunda-Feira

**Planeta:** Lua

**planetSymbol:** ☽

**tupiStarName:** Îasy (Senhora da Noite, das Marés e das Águas)

**ancestralAstronomy:**

Para os antigos Pajés e Ngangas, a Lua (Îasy / Ngonde) é a rainha imediata do céu noturno: ela governa o regime das chuvas, o movimento dos peixes, a subida da seiva, a menstruação feminina e a abertura do portal das Almas na primeira noite útil da semana.

**sacredNumber:** 2

**Metal:** Prata

**stoneMineral:** Pedra da Lua, Quartzo Branco, Pérola & Selenita

**Elemento:** Água ('Y) & Éter Noturno (Pytuna)

**candleColors:** Preta, Branca, Prateada ou Roxa

**incenseAndResins:** Mirra, Jasmim, Dama-da-Noite, Sândalo Branco e Cânfora

**energeticEssence:** O dia tradicionalmente consagrado às Almas, à Encruzilhada Noturna, ao psiquismo profundo, à vidência e ao chamado de Exu e Pombagira na abertura da semana.

**magicalDomination:** Vidência oracular, sonhos reveladores, limpeza emocional, feitiçaria feminina, domínio sobre as marés da mente e comunicação com os espíritos antigos (Abaúna / Almas).

**kingdomsAligned:** Reino das Almas • Reino das Encruzilhadas • Reino da Praia (Kalunga Grande) • Reino da Kalunga Pequena

**rulingEntities:** Exu Rei das Almas, Pombagira Rainha das Almas, Exu Meia-Noite, Exu Marabô, Exu Tranca Ruas das Almas, Pombagira da Praia, Maria Mulambo.

**idealWorks:** Padê tradicional de segunda-feira para Exu abrir e guardar a semana • Trabalhos no Reino das Almas, Lomba, Cruzeiro e Kalunga • Consultas oraculares, banhos de intuição, limpeza emocional e magia lunar

**avoidWorks:** Negligenciar a firmeza da porteira no início da semana.

**herbsOfTheAstro:** Artemísia • Colônia • Erva-de-Santa-Maria • Picão-Preto • Jasmim • Dama-da-Noite

#### 2.

**ID:** marte-terca

**dayIndex:** 2

**dayName:** Terça-Feira

**Planeta:** Marte

**planetSymbol:** ♂

**tupiStarName:** Tatá-Guarini (Estrela Vermelha da Guerra e do Ferro)

**ancestralAstronomy:** Na correspondência da casa, Marte se liga ao ferro, à coragem, à defesa e ao corte de demandas.

**sacredNumber:** 9

**Metal:** Ferro Forjado & Aço Temperado

**stoneMineral:** Hematita, Granada Vermelha, Jaspe Sanguíneo & Minério de Ferro

**Elemento:** Fogo (Tatá / Anhangaratá)

**candleColors:** Vermelha e Preta

**incenseAndResins:** Sangue-de-Dragão, Enxofre Vegetal, Pimenta-da-Costa e Casca de Alho

**energeticEssence:** Dia de Marte, associado ao ferro, à coragem, à defesa e ao corte de demandas.

**magicalDomination:** Defesa espiritual, corte de feitiçaria hostil, proteção da tronqueira e firmeza diante de disputas.

**kingdomsAligned:** Reino das Encruzilhadas • Reino das Matas

**rulingEntities:** Exu Tiriri, Exu Quebra Galho, Exu Sete Facadas, Exu Arranca Toco, Exu Pinga Fogo, Exu Tranca Ruas, Pombagira Maria Quitéria.

**idealWorks:** Trabalhos de defesa e firmeza da tronqueira • Corte de demandas conforme o fundamento da casa • Trabalhos com ferramentas de ferro, sob orientação do Tata

**avoidWorks:** Rituais delicados de reconciliação amorosa ou acordos pacíficos.

**herbsOfTheAstro:** Aroeira • Comigo-Ninguém-Pode • Espada-de-São-Jorge • Urtiga • Pimenta-Malagueta • Cansanção

#### 3.

**ID:** mercurio-quarta

**dayIndex:** 3

**dayName:** Quarta-Feira

**Planeta:** Mercúrio

**planetSymbol:** ☿

**tupiStarName:** Ybytu-Tatá (O Astro Rápido do Vento e das Estradas)

**ancestralAstronomy:**

O astro que caminha mais perto do Sol e cruza o horizonte com velocidade extrema. Representa para os mestres antigos a inteligência estratégica, o domínio das línguas, os sinais gráficos (Pontos Riscados), o comércio e o sopro de fumaça (Ybytu).

**sacredNumber:** 5

**Metal:** Mercúrio (Azougue), Latão & Liga de Bronze

**stoneMineral:** Ágata, Olho-de-Tigre & Citrino

**Elemento:** Ar (Ybytu) & Terra em Movimento

**candleColors:** Amarela, Vermelha ou Bicolor

**incenseAndResins:** Tabaco Sagrado (Petum), Benjoim, Anis-Estrelado e Alecrim

**energeticEssence:** Regido por Mercúrio, o senhor da inteligência estratégica, das línguas, do comércio rápido, das estradas e da astúcia.

**magicalDomination:** Abertura de vendas, destrancamento de papéis, estudo da ciência dos Pontos Riscados, sorte nos jogos, comunicação espiritual e magia com fumaça.

**kingdomsAligned:** Reino das Encruzilhadas • Reino da Lira • Reino das Matas

**rulingEntities:** Exu Marabô (Mestre das Línguas e da Estratégia), Exu Giramundo, Exu Ventania, Exu Sete Poeiras, Zé Pelintra, Pombagira Cigana.

**idealWorks:** Destrancar negócios, vendas, contratos, processos e viagens • Estudo de Pontos Riscados, línguas ancestrais e abertura de oráculo • Defumações e envio de chamadas espirituais através do fumo (Petum)

**avoidWorks:** Estagnação, acordos mal lidos ou quebra de palavra.

**herbsOfTheAstro:** Alecrim • Erva-Doce • Levante • Hortelã • Tabaco (Petum) • Samambaia

#### 4.

**ID:** jupiter-quinta

**dayIndex:** 4

**dayName:** Quinta-Feira

**Planeta:** Júpiter

**planetSymbol:** ♃

**tupiStarName:** Ubixaba-Tatá (A Grande Estrela da Coroa e da Fartura)

**ancestralAstronomy:** O maior planeta do firmamento, de brilho majestoso e soberano. Na tradição ancestral, rege os Morubixabas (chefes supremos), os Reis de Reino, o trovão nas matas, a justiça maior e a arca da riqueza (Caramenguá).

**sacredNumber:** 3

**Metal:** Estanho, Ouro & Cobre Real

**stoneMineral:** Ametista, Safira, Lápis-Lazúli & Pirita

**Elemento:** Fogo Etéreo & Madeira Sagrada (Ka'a)

**candleColors:** Dourada, Amarela, Roxa ou Vermelha/Preta

**incenseAndResins:** Olíbano (Incenso Real), Estoraque, Cravo e Noz-Moscada

**energeticEssence:** Regido por Júpiter, astro da realeza, da justiça maior, da expansão patrimonial e das grandes árvores da floresta.

**magicalDomination:** Prosperidade de grande porte, causas judiciais, autoridade sacerdotal, confirmação de coroa e alianças com pessoas de poder.

**kingdomsAligned:** Reino das Matas • Reino dos Cruzeiros • Reino da Lira

**rulingEntities:** Exu Rei das Matas, Exu Rei das Sete Encruzilhadas, Exu Rei dos Sete Cruzeiros, Exu Veludo, Exu do Ouro, Pombagira Rainha das Matas.

**idealWorks:** Trabalhos de prosperidade sólida, expansão de empresas e abertura de cofres (Caramenguá) • Pedidos de justiça, vitória em causas judiciais e prestígio • Firmezas de bate-folha e oferendas aos Reis e Rainhas de coroa

**avoidWorks:** Avareza, quebra de juramento ou desrespeito à hierarquia.

**herbsOfTheAstro:** Louro • Abre-Caminho • Folha-da-Fortuna • Jurema-Preta • Guiné • Manjericão

#### 5.

**ID:** venus-sexta

**dayIndex:** 5

**dayName:** Sexta-Feira

**Planeta:** Vênus

**planetSymbol:** ♀

**tupiStarName:** Iasy-Tatá-Guasu / Syguaraiy (Estrela d'Alva e Vespertina)

**ancestralAstronomy:**

A joia mais brilhante do crepúsculo e da alvorada (Iasy-Tatá-Guasu). Para os povos antigos e para a Quimbanda, ela anuncia tanto o cair da noite (quando o cabaré e a magia despertam) quanto o vencer da madrugada: é a estrela soberana das Pombagiras.

**sacredNumber:** 6

**Metal:** Cobre Vermelho & Ouro Rosé

**stoneMineral:** Quartzo Rosa, Rubi, Esmeralda & Granada

**Elemento:** Água Doce/Perfumada & Fogo Passional

**candleColors:** Vermelha, Rosa, Azul-Escura, Preta/Vermelha ou Dourada

**incenseAndResins:** Rosas Vermelhas, Canela, Patchouli, Almíscar, Verbena e Baunilha

**energeticEssence:** A grande noite de Vênus: o dia supremo das Pombagiras, do Reino da Praia (Kalunga Grande) e das noites ardentes do Reino da Lira, regendo o amor, a sedução, a beleza e o feitiço que domina corações.

**magicalDomination:** Atração, autoestima, encanto e cuidado das relações, sem coerção de outra pessoa.

**kingdomsAligned:** Reino da Praia (Kalunga Grande) • Reino da Lira • Reino das Encruzilhadas

**rulingEntities:** Pombagira da Praia, Exu Marechal da Praia, Pombagira Maria Padilha, Rainha das Sete Encruzilhadas, Rainha do Cabaré, Sete Saias, Dama da Noite, Cigana, Rosa Vermelha, Exu Sete da Lira.

**idealWorks:** Trabalhos de atração amorosa, sedução, união, domínio passional e fascínio • Banhos de rosas, canela, hibisco e perfumes imantados para autoestima e magnetismo • Festas, ofertas de champanhe, licores, cigarrilhas e flores para as Pombagiras

**avoidWorks:** Desleixo com o próprio corpo ou tristeza ao arriar oferta para Pombagira.

**herbsOfTheAstro:** Rosa Vermelha • Hibisco • Canela • Cravo-da-Índia • Patchouli • Verbena • Erva-Doce

#### 6.

**ID:** saturno-sabado

**dayIndex:** 6

**dayName:** Sábado

**Planeta:** Saturno

**planetSymbol:** ♄

**tupiStarName:** Teó-Itá (O Astro Antigo do Tempo, da Pedra e da Kalunga)

**ancestralAstronomy:**

O mais lento e distante dos 7 astros visíveis a olho nu. Na ciência oculta ancestral, Saturno é o guardião do limiar do tempo, dos ossos dos antepassados, da rocha inabalável (Itá) e da sentença irreversível da Kalunga (Teó).

**sacredNumber:** 8

**Metal:** Chumbo & Ferro Negro

**stoneMineral:** Obsidiana, Ônix, Turmalina Negra & Pedra de Cemitério

**Elemento:** Terra Profunda (Yby / Kalunga) & Pedra (Itá)

**candleColors:** Preta, Roxa ou Preta/Branca

**incenseAndResins:** Mirra Preta, Cipreste, Arruda Seca, Café Amargo e Breu

**energeticEssence:** Regido por Saturno, o senhor implacável do Tempo, da Morte (Teó), das ossadas, da memória dos antepassados e do limite definitivo.

**magicalDomination:** Trancamento absoluto, banimento de demandas mortais, cura de doenças crônicas por troca vital, proteção pelos mortos e perenidade de assentamentos.

**kingdomsAligned:** Reino da Kalunga Pequena (Cemitério) • Reino das Almas • Reino dos Cruzeiros

**rulingEntities:** Exu Rei da Kalunga, Exu Caveira, Tatá Caveira, João Caveira, Exu Sete Catacumbas, Exu Omulu, Exu do Lodo, Pombagira Rosa Caveira, Maria Mulambo.

**idealWorks:** Trabalhos pesados de cemitério (Kalunga Pequena), cura de enfermidades graves e troca vital • Corte definitivo de demandas mortais, feitiços enterrados e perseguições • Assentamento de pedras (Otás) e blindagem de longo prazo

**avoidWorks:** Brincadeiras, falta de seriedade ou curiosidade profana nos portões da Kalunga.

**herbsOfTheAstro:** Cipreste • Arruda • Pinhão-Roxo • Mamona • Figueira • Babosa • Sete-Sangrias

#### 7.

**ID:** sol-domingo

**dayIndex:** 0

**dayName:** Domingo

**Planeta:** Sol

**planetSymbol:** ☉

**tupiStarName:** Koaracy (O Astro Rei do Fogo Solar e da Verdade)

**ancestralAstronomy:**

No cosmograma Bantu da Dikenga, o Sol no zênite (Tukula) e o Sol da meia-noite (Mpimbi) formam o eixo vertical do poder espiritual; para os Tupi, Koaracy é a fonte do calor vital que faz o ouro brilhar e desmascara toda traição.

**sacredNumber:** 1

**Metal:** Ouro Puro

**stoneMineral:** Pirita, Pedra do Sol, Topázio Imperial & Âmbar

**Elemento:** Fogo Solar (Koaracy)

**candleColors:** Amarela, Dourada, Laranja ou Branca

**incenseAndResins:** Olíbano Dourado, Louro, Canela em Pau, Girassol e Casca de Laranja

**energeticEssence:** Regido pelo Sol: dia de triunfo, clareza mental, recuperação da energia vital após batalhas espirituais e atração de ouro.

**magicalDomination:** Sucesso público, autoridade, vitalidade física, iluminação da mente, riqueza dourada e revelação de inimigos ocultos.

**kingdomsAligned:** Reino da Lira • Reino dos Cruzeiros • Reino da Praia

**rulingEntities:** Exu Lucifér, Exu do Ouro, Exu Sol da Meia-Noite, Exu Rei dos Sete Cruzeiros, Pombagira Rainha do Sol e da Lira, Cigana do Ouro.

**idealWorks:** Banhos de vigor vital, brilho pessoal, sucesso e superação de depressão/esgotamento • Trabalhos de revelação da verdade (derrubar máscaras de traidores) • Imantação de ouro, moedas e talismãs solares ao meio-dia

**avoidWorks:** Ritos de ocultamento sombrio no pico do meio-dia.

**herbsOfTheAstro:** Girassol • Alecrim • Calêndula • Camomila • Louro • Macela • Canela

---

