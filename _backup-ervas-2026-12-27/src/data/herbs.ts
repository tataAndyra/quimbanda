import { Herb } from "./types";
import { normalizeHerbReinos, explicacaoRegistrada, planetaDaCasa } from "./herb_builder";
import { herbsPart1 } from "./herbs_part1";
import { herbsPart2 } from "./herbs_part2";
import { herbsPart3 } from "./herbs_part3";
import { herbsPart4 } from "./herbs_part4";
import { herbsPart5 } from "./herbs_part5";
import { herbsPart6 } from "./herbs_part6";
import { herbsPart7 } from "./herbs_part7";
import { herbsPart8 } from "./herbs_part8";
import { herbsPart9 } from "./herbs_part9";
import { herbsPart10 } from "./herbs_part10";
import { herbsPart11 } from "./herbs_part11";
import { herbsPart12 } from "./herbs_part12";
import { herbsPart13 } from "./herbs_part13";
import { herbsPart14 } from "./herbs_part14";
import { herbsPart15 } from "./herbs_part15";

export * from "./types";

const baseHerbs: Herb[] = [
 {
 id: "aroeira",
 letra: "A",
 nomePopular: "Aroeira-Vermelha",
 nomeCientifico: "Schinus terebinthifolius",
 outrosNomes: ["Aroeira-mansa", "Aroeira-pimenteira", "Aroeira-da-praia", "Aroeira-do-sertão"],
 familiaBotanica: "Anacardiaceae",
 origem: "Nativa do Brasil",
 regioes: ["Nordeste", "Sudeste", "Sul", "Centro-Oeste"],
 altura: "5 a 10 metros",
 tipoDePlanta: "Árvore de porte médio e copa densa",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore robusta e de alta adaptabilidade mecânica ao intemperismo solar. Possui casca escamosa de coloração cinza-escura com fendas longitudinais avermelhadas. Folhas pinadas compostas, de coloração verde-brilhante que emanam forte aroma balsâmico e resinoso quando maceradas manualmente. Flores minúsculas dispostas em panículas de tonalidade creme, que dão origem a pequenas drupas esféricas e brilhantes de intenso tom vermelho-róseo, amplamente conhecidas comercialmente como pimenta-rosa.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: true,
 frutos: true,
 caule: false,
 cascas: true,
 resina: true,
 seiva: false,
 detalhePartes: "As cascas do caule são ricas em taninos e usadas para desinfecção e adstringência. As folhas frescas atuam em banhos rituais fortes. A resina perfumada serve como incenso purificador ancestral.",
 },
 usosEspirituais: "No acervo da casa, a aroeira é associada à proteção, ao descarrego e ao corte.",
 usosMagicos: "Pode ser usada em defumações e preparos de corte, conforme o fundamento do trabalho.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Os usos variam entre povos e regiões; não atribuir uma prática específica sem indicar a comunidade e a fonte.",
 usosAfroBrasileiros: "Associada à proteção e ao corte em algumas tradições afro-brasileiras; os fundamentos variam entre casas.",
 usosPopulares: "Banhos de descarrego rústico das pernas e pés para pessoas que sentem dores crônicas ou peso excessivo ao caminhar, sob a crença de que afasta cargas pesadas sugadoras.",
 classificacaoEnergia: "Planta Quente",
 elementos: ["Fogo", "Terra"],
 planetaRegente: "Marte",
 associacoes: {
 reinos: ["Reino das Matas", "Reino do Cemitério (Kalunga Pequena)"],
 falanges: ["Falange dos Exus Guerreiros", "Falange dos Exus da Estrada"],
 entidades: ["Exu Sete Facadas", "Exu Quebra Ossos", "Exu Tranca Ruas", "Meia-Noite"],
 explicacao: "Associada a Marte e ao fogo, a aroeira aparece no acervo em trabalhos de proteção e corte.",
 },
 magiaPositiva: {
 aberturaCaminhos: "Associada a trabalhos de abertura e corte de obstáculos profissionais.",
 protecao: "Usada em trabalhos de proteção contra inveja e demandas.",
 prosperidade: "Associada a trabalhos de estabilidade e prosperidade material.",
 amor: "Planta quente demais para trabalho de reconciliação amorosa. Serve para reaver a dignidade de quem foi humilhado.",
 justica: "Associada a trabalhos de justiça e resolução de disputas.",
 cura: "Pode integrar trabalhos de cuidado e recomposição; não substitui atendimento médico.",
 mediunidade: "Associada a trabalhos de clareza e concentração mediúnica.",
 ancestralidade: "",
 sonhos: "Associada a práticas de proteção durante o sono.",
 transformacao: "Associada a ritos de transição e encerramento de ciclos.",
 purificacao: "Associada a trabalhos de limpeza; observar os cuidados de uso da planta.",
 },
 magiaNegativa: {
 banimento: "Usada em trabalhos de afastamento, conforme o fundamento da casa.",
 banhos: "O acervo orienta o uso do pescoço para baixo; seguir os preceitos da casa.",
 defumacoes: "",
 amuletos: "Pedaços pequenos de casca de aroeira guardados no bolso interno para proteção contra hostilidades no trabalho.",
 pos: "",
 oleos: "Óleo resinoso usado para ungir as velas de proteção contra inimigos declarados.",
 incensos: "Incenso manufaturado da resina seca triturada que emana fumo balsâmico altamente purificador.",
 garrafadas: "Uso medicinal tradicional de garrafada das cascas (apenas sob estrita dosagem) para fortalecimento geral.",
 chas: "Infusão das folhas secas usada com moderação extrema para males inflamatórios e gástricos sob prescrição.",
 },
 precaucoes: {
 toxicidade: "Seu manuseio direto de folhas verdes e seiva pode causar de forma recorrente dermatite de contato aguda e coceira intensa em peles sensíveis.",
 contraindicacoes: "Banhos não devem ser aplicados na cabeça (coroa) devido ao seu altíssimo impacto espiritual forte que pode desalinhar as percepções mediúnicas superiores de forma temporária.",
 riscoParaAnimais: "Altamente tóxica se mastigada por cães, gatos e equinos devido ao teor irritante de resinas fenólicas na folha.",
 riscoParaCriancas: "Mantenha bagas vermelhas de pimenta-rosa longe do alcance infantil direto, pois podem causar asfixia ou distúrbios digestivos em excesso.",
 riscoParaGestantes: "O uso interno das cascas e frutos é estritamente proibido para gestantes por suas marcantes propriedades uterotônicas e emenagogas, com risco de indução ao abortamento precoce.",
 },
 simbolismo: {
 mitos: "",
 lendas: "A lenda do 'Corta-Vento' afirma que galhos de aroeira postos sob o travesseiro impedem pesadelos de correntes de ar frio associados aos espíritos sem rumo da mata.",
 folclore: "No folclore da caatinga nordestina, diz-se de um guerreiro obstinado que foi 'forjado no cerne duro da aroeira', imune a facadas e rezas bravas contrárias.",
 curiosidades: "Os frutos secos da aroeira são as populares pimentas-rosas que, embora de gosto levemente adocicado rústico, não pertencem à família botânica das pimentas verdadeiras.",
 referenciasHistoricas: "A fonte histórica não está informada no acervo; não atribuir usos específicos sem referência verificável.",
 },
 },
 {
 id: "boldo-do-chile",
 letra: "B",
 nomePopular: "Boldo-do-Chile",
 nomeCientifico: "Peumus boldus",
 outrosNomes: ["Boldo-verdadeiro", "Boldo-baiano (Plectranthus barbatus - correlato brasileiro)"],
 familiaBotanica: "Monimiaceae",
 origem: "Introduzido, aclimatado no Brasil",
 regioes: ["Sudeste", "Sul", "Centro-Oeste"],
 altura: "3 a 6 metros",
 tipoDePlanta: "Arbusto perene lignificado ou árvore pequena",
 cicloDeVida: "Perene",
 descricaoBotanica: "Planta lenhosa de folhas coriáceas, ovaladas, dispostas de forma oposta, com margens levemente revolutas. Suas folhas apresentam superfície rugosa de coloração verde-acinzentada e face inferior com nervuras salientes cobertas por pequenos pelos. Emanam um aroma característico, intensamente penetrante, canforado e mentolado pós-fricção manual devido aos tricomas ricos em óleos essenciais voláteis. Flores pequenas de cor amarelada dispostas em racemos terminais.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: false,
 frutos: false,
 caule: false,
 cascas: false,
 resina: false,
 seiva: false,
 detalhePartes: "As folhas maduras secas ou frescas são as únicas partes amplamente exploradas na liturgia espiritual e nas aplicações farmacológicas devido à alta concentração de boldina e óleos essenciais.",
 },
 usosEspirituais: "Planta fria, de esfriar a cabeça. Usada quando a pessoa está quente de irritação, cobrança e desgaste, para baixar a fervura e firmar a coroa.",
 usosMagicos: "Banho de boldo para esfriar e limpar o corpo depois de conflito e desgaste. Banho de pés para baixar o peso e acalmar.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Utilizado originalmente por comunidades mapuches originárias nos vales áridos do sul como digestivo robusto contra indigestões pesadas por caça e erva térmica desinfetante contra parasitas intestinais.",
 usosAfroBrasileiros: "O Boldo desempenha um papel absolutamente central nos rituais afro-brasileiros de purificação espiritual do médium (Banhos ). É a folha por excelência indicada para 'esfriar a cabeça' dos neófitos em transe cambaleante e refazer o escudo protetor da coroa espiritual.",
 usosPopulares: "Registro popular de chá de boldo para ressaca e peso no fígado. Não é receita: boldo em excesso faz mal ao fígado e é proibido na gestação. Não ingerir sem orientação da casa e de profissional de saúde.",
 classificacaoEnergia: "Planta Fria",
 elementos: ["Água", "Lua"],
 planetaRegente: "Lua",
 associacoes: {
 reinos: ["Reino das Almas", "Reino das Almas"],
 falanges: ["Falange dos Exus das Almas"],
 entidades: ["Exu Curador", "Pomba Gira das Almas"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Abre caminhos de paz mental, desfazendo preocupações ansiosas de ruína material.",
 protecao: "Envolve a coroa espiritual de um manto de proteção pacífica imune a investidas fortes e ácidas.",
 prosperidade: "Sua calmaria atrai insights limpos e racionais para organizar finanças em colapso.",
 amor: "Facilita o perdão sincero em casais rompidos por pura teimosia arrogante de ego ferido.",
 justica: "Traz equilíbrio de diplomacia fria para que se tomem decisões justas sem impulsividade passional.",
 cura: "Atua na cura espiritual do fígado psíquico (repositório do ódio ancestral acumulado e mágoas antigas).",
 mediunidade: "A folha mais recomendada para limpar intuição do médium antes de sessões rituais fechadas.",
 ancestralidade: "Desperta a conexão serena com os avós ancestrais e guias protetores de firmeza compassiva.",
 sonhos: "Excepcional contra pesadelos violentos e insônias crônicas geradas por irritabilidade no lar.",
 transformacao: "Auxilia na transição de comportamentos explosivos e intolerantes para um estado de clareza mansa.",
 purificacao: "O banho de boldo é recurso emergencial para limpar o corpo sobrecarregado de quem atende e está exausto.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Banho de Boldo pode ser jogado na cabeça e coroa (exceção rara para ervas frias).",
 defumacoes: "",
 amuletos: "Folha prensada seca guardada no livro sagrado de cabeceira para induzir sono tranquilo e proteção noturna.",
 pos: "",
 oleos: "Óleo essencial diluído para massagem nas têmporas contra dores de cabeça por fadiga mental.",
 incensos: "Bastões de boldo seco atados que emanam fumaça purificante de tom verde-oliva balsâmico.",
 garrafadas: "Garrafadas tradicionais só sob prescrição estrita de erveiros, para alívio de intoxicação alimentar persistente. Não ingerir sem orientação da casa.",
 chas: "Chá simples por infusão rústica das folhas maduras maceradas sem açúcar para distúrbios gástricos agudos.",
 },
 precaucoes: {
 toxicidade: "Seu uso em doses massivas ou superdosadas por semanas contínuas é hepatotóxico devido à boldina concentrada.",
 contraindicacoes: "Estritamente proibido para portadores de obstrução biliar severa, hepatite aguda ou cálculo na vesícula detectado.",
 riscoParaAnimais: "Pode desencadear episódios de vômitos e tonturas graves se ingerido por felinos domésticos pequenos.",
 riscoParaCriancas: "Evitar a ingestão infantil regular por possuir alcaloides ativos potentes de metabolização hepática lenta.",
 riscoParaGestantes: "É expressamente abortivo por induzir contrações uterinas bruscas através do estímulo colinérgico indireto.",
 },
 simbolismo: {
 mitos: "Acredita-se no interior brasileiro que colocar uma folha de boldo atrás da orelha antes do nascer do sol impede que o calor atinja a mente.",
 lendas: "A lenda jesuítica relata que os padres andinos encontraram o boldo através da observação de ovelhas feridas que comiam suas folhas e cicatrizavam rapidamente de dores.",
 folclore: "Fazer banho de boldo na sexta-feira santa é tradição caipira de purificação do sangue e expurgação de maus pensamentos adquiridos no ano letivo.",
 curiosidades: "O Boldo-baiano (falso boldo) é facilmente encontrado em qualquer canteiro urbano brasileiro, competindo com maestria botânica contra ervas invasoras devido ao seu cheiro mentolado amargo.",
 referenciasHistoricas: "Mencionado formalmente pela primeira vez na farmacopeia botânica clássica francesa de 1875 como o tônico digestivo mais potente trazido da américa austral.",
 },
 },
 {
 id: "cipo-mil-homens",
 letra: "C",
 nomePopular: "Cipó-Mil-Homens",
 nomeCientifico: "Aristolochia triangularis",
 outrosNomes: ["Jarrinha", "Cipó-imbé", "aristolóquia", "Papo-de-peru"],
 familiaBotanica: "Aristolochiaceae",
 origem: "Nativa do Brasil",
 regioes: ["Sul", "Sudeste", "Norte", "Mata Atlântica original"],
 altura: "Cipó trepador volumoso de até 15 metros",
 tipoDePlanta: "Trepadeira lenhosa volumosa (Liana)",
 cicloDeVida: "Perene",
 descricaoBotanica: "Cipó lenhoso, trepador vigoroso de casca estriada que se enlaça firmemente ao tronco de árvores de grande porte. Folhas alternadas, de formato cordiforme (semelhante a corações alongados), de cor verde-escuro brilhante com nervuras salientes. Suas flores são absolutamente peculiares, assemelhando-se a pequenas jarras ou bolsas fechadas de tonalidade avermelhada-escura rajada de amarelo, projetadas para aprisionar temporariamente insetos polinizadores. Emanam aroma canforado pungente e sulfuroso de matéria vegetal úmida.",
 partes: {
 folhas: true,
 flores: false,
 raizes: true,
 sementes: false,
 frutos: false,
 caule: true,
 cascas: false,
 resina: false,
 seiva: false,
 detalhePartes: "O caule lignificado (cipó) é a principal parte macerada para banhos de defesa e curtida em cachaça antiga. As folhas são ricas em óleos ácidos aromáticos e voláteis.",
 },
 usosEspirituais: "Planta de imenso poder de banimento de espíritos encostados e mortos revoltos de alta periculosidade. O Cipó-mil-homens tem a propriedade forte de ligar a terra ao plano invisível, atuando como um condutor magnético de descargas terrestres que puxa as correntes paradas pós-ataques para dentro das profundezas frias do solo.",
 usosMagicos: "Indispensável na confecção de pós de proteção usados para espalhar ao redor de terreiros durante rituais pesados. Seu banho de descarrego das pernas elimina cargas de inveja crônica acumuladas por andar em locais nocivos como hospitais ou prisões.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Utilizado há séculos por tribos tupi-guaranis para estancar febres florestais prolongadas, febre amarela nativa e dores articulares crônicas degenerativas provocadas pela humidade excessiva das matas fechadas.",
 usosAfroBrasileiros: "Indispensável nos fundamentos de Exu de Matas (Exu Onça, Exu Pantera). Atua no desfazimento de magias de amarração forçada e feitiçarias enterradas nas encruzilhadas rústicas sob copas exuberantes.",
 usosPopulares: "Colocado de molho em pinga com mel para ser servido como 'garrafada de proteção contra todo mal do corpo' no sertão profundo brasileiro.",
 classificacaoEnergia: "Planta Quente",
 elementos: ["Terra", "Ar"],
 planetaRegente: "Saturno",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Encruzilhadas"],
 falanges: ["Falange dos Exus das Matas", "Falange dos Exus de Tronqueira"],
 entidades: ["Exu Onça", "Exu Pantera Negra"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Quebra correntes de paralisia profissional e prisões intelectuais provocadas por medos herdados.",
 protecao: "Ideal para blindar portões domésticos e fechar o corpo de médiuns recém-iniciados nas matas.",
 prosperidade: "Puxa a abundância das matas abundantes enraizando as pretensões de crescimento comercial sério.",
 amor: "",
 justica: "",
 cura: "Atua na revitalização espiritual de articulações e ossos do corpo físico desgastados.",
 mediunidade: "",
 ancestralidade: "Desperta memórias de guerreiros indígenas que defendiam as fronteiras das aldeias de mata.",
 sonhos: "",
 transformacao: "Poderosa liana de ligação para conduzir ritos de ressurreição emocional pós-perdas de entes queridos.",
 purificacao: "Banho com decocção morna e sal marinho para limpar a carga de infecções oportunistas da pele.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Proibido banhos de cabeça quente com cipó-mil-homens por ser de temperamento quente-saturado violento.",
 defumacoes: "",
 amuletos: "Pedaços pequenos do cipó amarrados com linha vermelha usados no peito como escudo defensivo físico.",
 pos: "",
 oleos: "Óleo curado com extrato de cipó para untar ferramentas de ferro ritual de corte de feitiço.",
 incensos: "Incenso manufaturado misturando o caule pulverizado com incenso de jurema de mata.",
 garrafadas: "Uso popular restrito de garrafada com cipó-mil-homens para reverter debilidades crônicas masculinas do corpo.",
 chas: "Consumo interno de chás é altamente arriscado e proibido farmacologicamente devido ao ácido aristolóquico.",
 },
 precaucoes: {
 toxicidade: "O gênero Aristolochia contém ácido aristolóquico, um potentíssimo composto fitotóxico, nefrotóxico comprovado e carcinogênico associado a danos renais irreversíveis no corpo humano.",
 contraindicacoes: "Absolutamente proibida qualquer ingestão interna (chás prolongados e garrafadas fortes sem dosagem profissional de erveiro). O uso estrito restringe-se a banhos externos de descarrego rústico.",
 riscoParaAnimais: "Altamente tóxico para gado de pasto, equinos, cães e gatos se houver ingestão de folhas ou hastes maduras.",
 riscoParaCriancas: "Mantenha raízes e flores secas fora do alcance infantil direto para evitar acidentes de intoxicação gástrica.",
 riscoParaGestantes: "É abortivo letal por causar necrose celular precoce do endométrio e contrações espasmódicas de alto perigo.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "No folclore caipira de Minas, amarrar cipó-mil-homens na perna direita durante caminhadas de matas fechadas impede que cobras peçonhentas visualizem o caminhante ou tentem o bote físico.",
 curiosidades: "As jarrinhas aprisionam os insetos através de tricomas inclinados para baixo que agem como portas de uma via, liberando-os sem danos após a transferência de pólen florido.",
 referenciasHistoricas: "Documentado em tratados de botânica médica militar do Império no século XIX como recurso vital obrigatório contra febres palustres que dizimavam batalhões inteiros.",
 },
 },
 {
 id: "dinheiro-em-penca",
 letra: "D",
 nomePopular: "Dinheiro-em-Penca",
 nomeCientifico: "Callisia repens",
 outrosNomes: ["Tostão", "Callisia", "Dinheirinho"],
 familiaBotanica: "Commelinaceae",
 origem: "Nativa da América Tropical, abundante no Brasil",
 regioes: ["Nordeste", "Sudeste", "Sul", "Centro-Oeste"],
 altura: "10 a 20 centímetros (planta rasteira pendente)",
 tipoDePlanta: "Herbácea rasteira suculenta de ramagem delicada",
 cicloDeVida: "Perene",
 descricaoBotanica: "Herbácea perene de hábito rasteiro ou pendente, formadora de densos tapetes verdes. Suas hastes são finas, delicadas e arroxeadas, ramificando-se de forma vegetativa intensa a partir de qualquer contato de nós foliares com a umidade do solo. Folhas carnosas minúsculas, ovadas, sésseis, de coloração verde-brilhante no ápice e leve matiz arroxeado na face inferior. Flores pequenas, raras e de cor branca dispostas na axila das folhas superiores.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: false,
 frutos: false,
 caule: true,
 cascas: false,
 resina: false,
 seiva: false,
 detalhePartes: "Toda a rama verde carnosa (hastes folhadas de tostão) é macerada viva para banhos ritmados de prosperidade ou preservada em vasos domésticos dedicados como ímã espiritual de entrada.",
 },
 usosEspirituais: "Planta de altíssima força atrativa concentrada no fluxo dinâmico da riqueza e do sustento em moedas da terra. O Dinheiro-em-penca atua limpando canais de desespero e ansiedade financeira, ancorando frequências sadias de merecimento material na vida do praticante de terreiro.",
 usosMagicos: "Utilizada em banhos de atração nas quintas-feiras de lua crescente ou cheia para expandir negócios em risco, atrair clientes comerciais e desatar travas espirituais de escassez familiar herdada.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "As hastes verdes eram esmagadas por comunidades do pantanal para aliviar coceiras de picadas de insetos aquáticos e compressas frescas contra queimaduras leves de sol de canoa.",
 usosAfroBrasileiros: "Indispensável na Quimbanda de Negócios e nos cultos de Exu do Ouro e Exu Mulambo. É depositada em vasos sob as tronqueiras ou colocada em ebós de encruzilhada de comércio com mel de jataí e farofa de dendê.",
 usosPopulares: "É costume consagrado deixar vasos grandes e pendentes de tostão perto de caixas registradoras com moedas douradas enterradas na terra úmida para atrair fartura financeira diária.",
 classificacaoEnergia: "Planta Morna",
 elementos: ["Terra", "Água"],
 planetaRegente: "Júpiter",
 associacoes: {
 reinos: ["Reino da Lira", "Reino das Matas"],
 falanges: ["Falange dos Exus do Comércio", "Falange dos Exus do Ouro"],
 entidades: ["Exu Chama Dinheiro", "Exu Sete Moedas", "Exu do Ouro", "Pomba Gira do Ouro"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "",
 prosperidade: "Desbloqueia fluxos estancados de ganhos justos estimulando retornos financeiros rápidos.",
 protecao: "Blinda os haveres materiais contra assaltantes físicos e drenagem oculta de parasitas invisíveis.",
 amor: "",
 justica: "Favorece a liberação favorável de heranças confiscadas por longas décadas judiciais em cartórios.",
 cura: "Atua dispersando a ansiedade nervosa crônica gerada por pressões de desemprego e dívidas recorrentes.",
 mediunidade: "Acalma o sistema nervoso periférico facilitando intuições lógicas de investimentos sadios.",
 ancestralidade: "Ativa as memórias de superação econômica familiar do praticante de terreiro.",
 sonhos: "Favorece noites tranquilas sem futilidade mental ou medos infundados de perda material.",
 transformacao: "",
 purificacao: "Limpa poeiras psíquicas acumuladas sobre balcões e caixas comerciais empoeirados.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Banho atrativo tomado do pescoço para baixo, de preferência na firmeza do dia com moedas sob os pés.",
 defumacoes: "",
 amuletos: "Três folhas tenras prensadas com mel guardadas na carteira de moedas corrente.",
 pos: "",
 oleos: "Óleo curado atrativo para untar velas douradas em rituais de queima para Júpiter.",
 incensos: "Incenso manufaturado rústico para defumar caixas de arquivo financeiro delicado.",
 garrafadas: "Não utilizada formalmente em garrafadas ritualísticas por seu baixo teor farmacológico de raiz.",
 chas: "",
 },
 precaucoes: {
 toxicidade: "Seu manuseio continuado em peles sensíveis de cães e gatos pode causar dermatite alérgica e eczema devido a compostos irritantes mínimos.",
 contraindicacoes: "Evitar o uso foliar excessivo sem lavagem prévia em poeiras urbanas para evitar alergias de banho.",
 riscoParaAnimais: "Altamente irritante para mucosas bucais de felinos curiosos que costumam mastigar ramagens tenras pendentes.",
 riscoParaCriancas: "Evitar que coloquem ramas verdes na boca por perigo mínimo de diarreia mecânica ou asfixia leve.",
 riscoParaGestantes: "O uso externo não acarreta riscos conhecidos, mas a ingestão de chás internos de tostão é proibida.",
 },
 simbolismo: {
 mitos: "Acredita-se no saber rústico de feirantes que quem ganha de presente um vaso de dinheiro-em-penca nunca passará de fome no ano corrente.",
 lendas: "",
 folclore: "No folclore caipira, roubar um raminho pequeno de um vaso de empresa próspera e plantar em casa em terra adubada atrai a sorte daquele negócio do comércio.",
 curiosidades: "Propaga-se com incrível facilidade mecânica: um fragmento de caule de apenas dois centímetros é capaz de gerar um vaso cheio em poucas semanas.",
 referenciasHistoricas: "Registrada em compêndios de plantas de jardim colonial português como a folha por excelência das senhoras aristocratas para canteiros suspensos de varanda.",
 },
 },
 {
 id: "espada-de-sao-jorge",
 letra: "E",
 nomePopular: "Espada-de-São-Jorge",
 nomeCientifico: "Dracaena trifasciata",
 outrosNomes: ["Sansevieria", "Rabo-de-lagarto", "Língua-de-sogra"],
 familiaBotanica: "Asparagaceae",
 origem: "Introduzida da África Ocidental, aclimatada de forma absoluta no Brasil",
 regioes: ["Em todas as regiões do Brasil devido à imensa adaptabilidade urbana"],
 altura: "70 a 120 centímetros (planta foliar aprumada)",
 tipoDePlanta: "Herbácea suculenta vertical acaule",
 cicloDeVida: "Perene",
 descricaoBotanica: "Herbácea suculenta, acaule, de crescimento estritamente vertical e aprumado. Suas folhas emergem diretamente do rizoma subterrâneo carnoso, apresentando textura coriácea, fibrosa, extremamente rígida e em formato lanceolado de espada. A coloração de sua epiderme é verde-escura com marcantes faixas transversais onduladas de tom verde-cinza claro, podendo apresentar margens de coloração amarelada vibrante (conhecida como Espada-de-Santa-Bárbara). Flores verde-claras, minúsculas, perfumadas dispostas em espigas verticais raras no verão.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: false,
 frutos: false,
 caule: false,
 cascas: false,
 resina: false,
 seiva: false,
 detalhePartes: "As folhas rígidas são fatiadas longitudinalmente de forma ritual ou mantidas inteiras aos pares cruzados na entrada para quebra de demandas e corte mecânico de correntes nocivas.",
 },
 usosEspirituais: "A Espada-de-São-Jorge é o maior símbolo vegetal de corte mecânico de forças contrárias, inveja agressiva, olho-gordo e perseguições espirituais pesadas. Atua como um verdadeiro 'pára-raios' do corpo, absorvendo poeiras de pensamentos agressivos alheios e quebrando de imediato magias densas no portão.",
 usosMagicos: "Utilizada ritualisticamente para 'cortar demandas' através do sacudimento foliar em cruz ou fatiamento da folha na água fria para banhos fortes de fechamento de corpo às terças-feiras.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Não utilizada por tribos americanas nativas originais de mata por ser exótica da África, porém adaptada pelos pajés modernos em banhos rituais rústicos das fronteiras devido a sua durabilidade mineral.",
 usosAfroBrasileiros: "Indispensável nos cultos e na Quimbanda sob o império e Exu de Tronqueira. É plantada em vasos imponentes postos à direita e esquerda de portões residenciais e templos para garantir a guarda armada silenciosa.",
 usosPopulares: "Limpar o chão doméstico passando água de molho de espadas com desinfetante após visitas indesejadas que emanam inveja evidente.",
 classificacaoEnergia: "Planta Quente",
 elementos: ["Fogo", "Terra"],
 planetaRegente: "Marte",
 associacoes: {
 reinos: ["Reino das Encruzilhadas", "Reino das Encruzilhadas"],
 falanges: ["Falange dos Exus de Guarda", "Falange dos Exus Guerreiros"],
 entidades: ["Exu Tiriri", "Exu Tranca Ruas", "Exu Porteira Sete Chaves"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Abre caminhos travados através da força agressiva de corte de obstáculos mecânicos.",
 protecao: "",
 prosperidade: "Impede o vazamento silencioso de economias financeiras drenadas por cargas pesadas sugadoras.",
 amor: "Corta invejas de terceiros bisbilhoteiros que tentam minar o casamento ou harmonia romântica.",
 justica: "Atrai vitórias em questões litigiosas agressivas e desonestas com firmeza de aço militar.",
 cura: "Atua na remoção de fadigas espirituais profundas localizadas nas solas dos pés do caminhante.",
 mediunidade: "Dá sustentação e firmeza em transe de médiuns de frente contra assédio espiritual violento.",
 ancestralidade: "Ativa a proteção espiritual de guerreiros escravizados de senzala que portavam lanças espirituais.",
 sonhos: "Purifica o espiritual doméstico impedindo terrores noturnos associados a correntes frias de fofoca.",
 transformacao: "Ideal para quebrar vícios crônicos comportamentais de preguiça mental incapacitante.",
 purificacao: "O banho de espada limpa com maestria resíduos grosseiros e carga de cemitério adquiridos por descuido.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Não recomendável para cabeça (coroa). O banho deve ser tomado do pescoço para baixo com restrições rígidas.",
 defumacoes: "Não utilizada comumente em defumações por seu alto teor de seiva úmida, mas as fibras secas queimam bem.",
 amuletos: "Fragmento pontiagudo da folha seca mantido no porta-luvas do carro para guarnecer viagens perigosas.",
 pos: "Não se faz pó desta folha: ela é fibrosa e difícil de moer.",
 oleos: "Não utilizada comumente em óleos aromáticos voláteis de unção ritualística.",
 incensos: "",
 garrafadas: "Uso interno proibido de forma absoluta na forma de garrafadas populares.",
 chas: "Consumo de chá é extremamente perigoso e estritamente proibido sob severo risco de envenenamento.",
 },
 precaucoes: {
 toxicidade: "Toda a folha de Dracaena trifasciata é rica em saponinas e glicosídeos ativos irritantes, sendo letal se ingerida em doses razoáveis de mastigação crua.",
 contraindicacoes: "Proibido uso interno na medicina caseira tradicional de forma absoluta. Uso exclusivamente ritualístico externo.",
 riscoParaAnimais: "Altamente tóxico para cães e gatos. A ingestão causa salivação abundante, vômitos severos de bile, diarreias persistentes e depressão respiratória aguda.",
 riscoParaCriancas: "Evitar a presença de espadas baixas de jardim em canteiros ao alcance infantil direto para evitar queimaduras de mucosa.",
 riscoParaGestantes: "Proibida qualquer decocção ou compressa estrita devido ao perigo de contaminação sistêmica.",
 },
 simbolismo: {
 mitos: "",
 lendas: "A lenda popular narra que cruzar duas folhas de espada no chão da porteira externa impede que ladrões e lobisomens adentrem a fazenda silenciosa.",
 folclore: "No folclore urbano, diz-se que se a folha secar de repente em canteiro de vaso é sinal claro de que ela absorveu uma terrível inveja direcionada à família.",
 curiosidades: "É considerada uma das maiores plantas purificadoras de ar de ambientes internos pela ciência contemporânea da NASA, absorvendo toxinas pesadas como benzeno e xileno com maestria botânica.",
 referenciasHistoricas: "Abundante em xilogravuras clássicas do século XIX documentando frentes de terreiros coloniais de Salvador de Bahia adornadas com suas folhas eretas.",
 },
 },
 {
 id: "guine",
 letra: "G",
 nomePopular: "Guiné",
 nomeCientifico: "Petiveria alliacea",
 outrosNomes: ["Pipi", "Amansa-Senhor", "Erva-de-alho", "Petivéria", "Guiné-pipi"],
 familiaBotanica: "Phytolaccaceae",
 origem: "Nativa do Brasil e América Tropical",
 regioes: ["Em todas as regiões do Brasil, abundante sob copas rústicas de matas ciliares"],
 altura: "50 a 100 centímetros (subarbusto heterófilo)",
 tipoDePlanta: "Subarbusto ereto herbáceo",
 cicloDeVida: "Perene",
 descricaoBotanica: "Subarbusto ereto, herbáceo e ramificado na base de caules finos. Suas folhas são opostas, lanceoladas, de cor verde-brilhante que exalam um aroma característico extremamente penetrante, assemelhado ao alho fresco macerado com enxofre em brasa devido à presença de compostos voláteis sulfatados nos tecidos celulares. Suas pequenas flores brancas ou róseas dispõem-se em racemos delgados e pendentes. Frutos em aquênios providos de espinhos ganchudos que aderem facilmente à pele de cães de mata de terreiro.",
 partes: {
 folhas: true,
 flores: false,
 raizes: true,
 sementes: false,
 frutos: false,
 caule: false,
 cascas: false,
 resina: false,
 seiva: false,
 detalhePartes: "As folhas frescas são amplamente maceradas para banhos de descarrego rítmicos. As raízes fibrosas ricas em petiverina concentrada servem para pós de banimento rústico de feitiçaria pesada.",
 },
 usosEspirituais: "Apaziguador potente de mentes coléricas e cortador enérgico de cargas e poeira de inveja concentradas no corpo do médium em atendimento. A guiné atua amansando a fúria irracional de espíritos encostados pesados de baixa força, neutralizando sentimentos de ódio persistentes direcionados.",
 usosMagicos: "Descarrego com guiné é trabalho da casa, do pescoço para baixo. Folha no calçado é registro popular de proteção no caminho; não passar na pele ferida nem levar à boca.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Macerado por indígenas da bacia Amazônica profunda para aliviar dores agudas de dentes de rios e aplicado em picadas de insetos peçonhentos venenosos para reter o inchaço severo epitelial.",
 usosAfroBrasileiros: "Indispensável na Quimbanda sob a regência dos espíritos curandeiros e do Exu Curador. É a planta por excelência das rezadeiras tradicionais caipiras para benzer 'quebranto' e 'cobreiro' em crianças chorosas rústicas.",
 usosPopulares: "Registro popular de chá de guiné para enxaqueca. Não fazer: guiné é tóxico e chá de guiné pode matar. Não ingerir de forma nenhuma sem orientação da casa e de profissional de saúde.",
 classificacaoEnergia: "Planta Quente",
 elementos: ["Fogo", "Terra"],
 planetaRegente: "Saturno",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Almas"],
 falanges: ["Falange dos Exus Curadores", "Falange dos Exus das Almas"],
 entidades: ["Exu Curador", "Exu das Matas"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Desbloqueia trâmites profissionais estancados por invejas diretas de rivais comerciais.",
 protecao: "",
 prosperidade: "Puxa estabilidade material limpando mentes confusas carregadas por dívidas recorrentes.",
 amor: "Amansa o orgulho feroz de parceiros em brigas dramáticas que destroem a calma do lar.",
 justica: "",
 cura: "Atua dispersando a ansiedade crônica e as dores corporais acumuladas na coluna vertebral periférica.",
 mediunidade: "",
 ancestralidade: "",
 sonhos: "Purifica o espiritual do quarto impedindo pesadelos de perseguição de mata fechada.",
 transformacao: "",
 purificacao: "O banho de guiné é o maior recurso ritual para limpar a carga e a poeira pesada depois do atendimento mediúnico.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Não recomendável para cabeça e coroa por ser de temperamento quente violento. Jogar do pescoço para baixo.",
 defumacoes: "",
 amuletos: "Três folhas tenras prensadas guardadas no bolso próximo ao coração para barrar fofocas no trabalho.",
 pos: "",
 oleos: "Óleo curado para untar ferramentas ritualísticas ou velas pretas protetoras de tronqueira.",
 incensos: "",
 garrafadas: "Proibido de forma absoluta devido ao severo potencial tóxico sistêmico no sangue.",
 chas: "Consumo de chá de guiné é altamente tóxico e perigoso, contraindicado na medicina clínica convencional.",
 },
 precaucoes: {
 toxicidade: "Toda a planta contém petiverina e compostos cumarínicos alcaloides ativos perigosos de ação nervosa central rápida. A ingestão pode causar cegueira temporária, paralisias nervosas motoras agudas, asfixia e morte em superdosagem.",
 contraindicacoes: "Banho não deve ser jogado na cabeça. Uso interno estritamente proibido.",
 riscoParaAnimais: "Altamente tóxico para gado de corte, cães e gatos domésticos com manifestações convulsivas imediatas.",
 riscoParaCriancas: "Mantenha as hastes do arbusto longe do alcance infantil direto para evitar dermatite ocular mecânica.",
 riscoParaGestantes: "É abortivo absoluto, uterotônico agudo de alta periculosidade sistêmica, materna e fetal.",
 },
 simbolismo: {
 mitos: "O nome popular 'Amansa-Senhor' recorda a lenda da época da escravidão em que as cozinheiras misturavam guiné na sopa do capataz cruel para neutralizar sua hostilidade física de chicote.",
 lendas: "",
 folclore: "",
 curiosidades: "Os aquênios de guiné aderem de forma perfeita a roupas e peles animais por possuírem pequenos ganchos microscópicos de alta eficiência biológica.",
 referenciasHistoricas: "Registrada por viajantes botânicos europeus do século XVIII como o tônico das rezadeiras de canteiros que impunha temor moral no gado indisciplinado.",
 },
 },
 {
 id: "jurema-preta",
 letra: "J",
 nomePopular: "Jurema-Preta",
 nomeCientifico: "Mimosa tenuiflora",
 outrosNomes: ["Jurema-mansa", "Jurema-embira", "Miracema"],
 familiaBotanica: "Fabaceae",
 origem: "Nativa do Nordeste do Brasil (Bioma Caatinga)",
 regioes: ["Nordeste profundo, agreste e bacias secas xerófitas"],
 altura: "3 a 8 metros",
 tipoDePlanta: "Árvore espinhosa rústica e robusta",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore ou arbusto lenhoso espinhoso de copa aberta. Suas hastes e ramificações antigas apresentam espinhos retos e curtos de alta perfuração mecânica. Casca rugosa de coloração cinza-escura a preta que se desprende em lâminas finas longitudinais revelando cerne vermelho-rubi de imensa dureza mecânica. Folhas bipinadas pequenas de cor verde-claro brilhante e sensibilidade ao toque físico. Flores perfumadas dispostas em espigas espalhadas brancas que dão origem a pequenas vagens secas.",
 partes: {
 folhas: true,
 flores: false,
 raizes: true,
 sementes: false,
 frutos: false,
 caule: false,
 cascas: true,
 resina: false,
 seiva: false,
 detalhePartes: "As cascas do caule e a entrecasca da raiz são as partes de maior concentração de alcaloides psicoativos (DMT). As folhas secas são usadas para defumações sagradas intensas.",
 },
 usosEspirituais: "A Jurema-Preta é tida como o portal cósmico vegetal mais sagrado de acesso direto à corrente espiritual de antepassados, falange de firmeza e mestres curadores d'além-túmulo. Atua como o condutor por excelência do transe de incorporação meditativa profunda, expandindo canais de telepatia e sonhos iniciáticos sagrados.",
 usosMagicos: "Utilizada na manufatura do vinho sagrado da Jurema (apenas em terreiros autorizados). Suas cinzas purificadas de queima são sopradas de leste a oeste para alinhar as correntes magnéticas cósmicas de cura do templo.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Indispensável na liturgia ancestral e xamanismo indígena do Nordeste profundo (Catimbó, Jurema sagrada, Toré). É o sacramento por excelência para conexão cósmica com divindades de rochas e espíritos tutelares de matas secas.",
 usosAfroBrasileiros: "Indispensável em rituais sincréticos de Jurema e na Quimbanda das Almas. Representa o 'tronco firme de amparo' no qual reside o conhecimento absoluto das curas florestais ancestrais.",
 usosPopulares: "Banhos de assento e cataplasmas com a casca cozida para reverter queimaduras graves de sol e feridas profundas que se recusam a cicatrizar.",
 classificacaoEnergia: "Planta Morna",
 elementos: ["Terra", "Lua"],
 planetaRegente: "Mercúrio",
 associacoes: {
 reinos: ["Reino das Almas", "Reino das Matas"],
 falanges: ["Falange dos Exus das Almas"],
 entidades: ["Exu das Almas"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "",
 protecao: "",
 prosperidade: "Puxa a estabilidade material estimulando economias reais e o corte de desperdícios no lar.",
 amor: "Facilita a reconciliação pacífica familiar curando desavenças antigas na base da diplomacia de mata.",
 justica: "",
 cura: "Atua na cura espiritual de cicatrizes e inflamações de pele e dores de cabeça por estresse contínuo.",
 mediunidade: "A planta central por excelência para indução ao transe focado lúcido, expandindo a clarividência real.",
 ancestralidade: "Conecta profundamente o praticante de terreiro com antepassados pajés e mestres curandeiros.",
 sonhos: "Induz sonhos de profecia lúcida e afasta terrores noturnos de cargas e correntes de ar frias.",
 transformacao: "Ideal para ritos de passagem e quebra de vícios comportamentais crônicos de dispersão.",
 purificacao: "O banho de folhas purifica de forma integral a alma expulsando resíduos densos de cemitério.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Banho de Jurema-Preta pode ser jogado suavemente na cabeça (coroa), exceção rara para conexão cósmica.",
 defumacoes: "",
 amuletos: "Pedaço de casca de raiz envolto em pano vermelho usado na carteira para guarnecer viagens perigosas.",
 pos: "",
 oleos: "Óleo curado com extrato de casca de jurema para ungir velas vermelhas protetoras nos rituais.",
 incensos: "Incenso manufaturado misturando cascas pulverizadas com incenso de jurema de mata.",
 garrafadas: "Uso restrito ritualístico por pajés iniciados do Catimbó sagrado tradicional.",
 chas: "Chá simples por infusão das folhas secas com moderação para males inflamatórios digestivos agudos.",
 },
 precaucoes: {
 toxicidade: "As cascas e raízes contêm alcaloides triptamínicos psicoativos (DMT), devendo ser manipuladas com extrema sabedoria ritual por pessoas iniciadas. O uso indevido vulgar fora de contexto litúrgico pode causar vômitos severos e desorientação espacial temporária.",
 contraindicacoes: "Proibido o consumo interno em casa, sem supervisão ritual e espiritual rigorosa.",
 riscoParaAnimais: "Tóxico se mastigado por felinos e cães domésticos por perigo de desorientação do sistema motor.",
 riscoParaCriancas: "Mantenha cascas e folhas de jurema fora do alcance infantil direto para evitar acidentes inflamatórios.",
 riscoParaGestantes: "Proibido o uso interno e banhos fortes, pelo potencial emenagogo e convulsivo.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "O DMT presente na jurema-preta não é ativo se ingerido de forma oral pura isolada, exigindo alquimias de plantas inibidoras para manifestação do transe.",
 referenciasHistoricas: "Primeiros registros de perseguição inquisitorial colonial datam do século XVIII, em que beberagens de jurema de negros eram consideradas heresias gravíssimas de bruxaria florestal.",
 },
 },
 {
 id: "alecrim",
 letra: "A",
 nomePopular: "Alecrim",
 nomeCientifico: "Salvia rosmarinus",
 outrosNomes: ["Alecrim-da-horta", "Alecrim-de-jardim", "Alecrim-comum"],
 familiaBotanica: "Lamiaceae",
 origem: "Mediterrâneo, naturalizado no Brasil",
 regioes: ["Sudeste", "Sul", "Nordeste", "Centro-Oeste"],
 altura: "1 a 2 metros",
 tipoDePlanta: "Subarbusto perene muito ramificado",
 cicloDeVida: "Perene",
 descricaoBotanica: "Subarbusto de base lenhosa com galhos quadrangulares e acinzentados quando maduros, repleto de folhas lineares opostas de margens revolutas e faces inferiores esbranquiçadas, que emanam forte fragrância canforada refrescante. Suas flores pequenas de tom azulado a violeta reúnem-se em densas espigas terminais que atraem polinizadores.",
 partes: {
 folhas: true,
 flores: true,
 raizes: false,
 sementes: false,
 frutos: false,
 caule: true,
 cascas: false,
 resina: false,
 seiva: false,
 detalhePartes: "As folhas maduras e as inflorescências secas são ricas em óleos voláteis estimulantes, sendo amplamente exploradas na liturgia e na fitoterapia.",
 },
 usosEspirituais: "Amplifica a irradiação luminosa do corpo, dissipando estados de melancolia profunda, confusões psíquicas e desvitalização do corpo.",
 usosMagicos: "Banhos rituais matinais renovadores que desfazem cargas de fofocas domésticas ou esgotamentos. Suas cinzas de queima purificam o ar e atraem corrente espiritual de sabedoria.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Introduzido na colônia e rapidamente adotado pelos rezadores das tribos para compor infusões tépidas de desinfecção bucal e resgates térmicos corporais pós-batalhas.",
 usosAfroBrasileiros: "Na Quimbanda das Almas, atua erguendo blindagem luminosa e restaurando a coroa.",
 usosPopulares: "Chá simples de alecrim bebido pelas manhãs para 'aquecer o estômago' e preparar o trabalhador rural para longas jornadas de trabalho agrícola.",
 classificacaoEnergia: "Planta Morna",
 elementos: ["Ar", "Fogo"],
 planetaRegente: "Sol",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Encruzilhadas"],
 falanges: [],
 entidades: [],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Abre canais mentais para novas ideias econômicas, favorecendo tomadas de decisão justas.",
 protecao: "Firma guarda que rebate pensamentos hostis e invejas cordiais falsas de terceiros.",
 prosperidade: "Renova a vitalidade e a disposição profissional de empreendedores cansados.",
 amor: "Suaviza mágoas acumuladas em conflitos familiares de longa data promovendo o perdão.",
 justica: "",
 cura: "Atua na inflamação espiritual de cicatrizes que se recusam a fechar fisicamente.",
 mediunidade: "",
 ancestralidade: "",
 sonhos: "",
 transformacao: "Restaura o otimismo em almas que sofrem com crises de amargura de perdas antigas.",
 purificacao: "O banho de alecrim harmoniza o corpo depois de limpezas pesadas.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Uso do pescoço para baixo, podendo também ser jogado na coroa espiritual por sua calmaria morna.",
 defumacoes: "",
 amuletos: "Pequeno galho seco guardado na carteira para dar vitalidade nas estradas do comércio.",
 pos: "",
 oleos: "Óleo essencial para ungir as velas rituais ou massagear têmporas contra dores.",
 incensos: "Bastão de alecrim atado seco que queima exalando fumaça cinzenta balsâmica.",
 garrafadas: "Alecrim curtido em vinho branco, recomendado tradicionalmente como estimulante físico. Não ingerir sem orientação da casa.",
 chas: "",
 },
 precaucoes: {
 toxicidade: "Uso interno em dose alta e por tempo longo pode irritar mucosas. Não ingerir sem orientação da casa.",
 contraindicacoes: "Evitar o consumo após o pôr do sol para não comprometer a indução natural do sono.",
 riscoParaAnimais: "Tóxico se ingerido em grande dose por gatos devido a irritações de vias digestivas e renais.",
 riscoParaCriancas: "Mantenha o extrato essencial longe do alcance infantil direto para evitar acidentes oculares.",
 riscoParaGestantes: "Evitar uso interno emenagogo concentrado durante o primeiro trimestre gestacional.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "Sua folha queima mesmo ligeiramente verde devido à enorme densidade de bolsas de óleo.",
 referenciasHistoricas: "Documentado na Água da Rainha da Hungria do século XIV como o rejuvenescedor secreto real.",
 },
 },
 {
 id: "barbatimao",
 letra: "B",
 nomePopular: "Barbatimão-Verdadeiro",
 nomeCientifico: "Stryphnodendron adstringens",
 outrosNomes: ["Barbatimão", "Casca-da-mocidade", "Ubatima", "Barbatimão-fêmea"],
 familiaBotanica: "Fabaceae",
 origem: "Nativa do Cerrado e Caatinga do Brasil",
 regioes: ["Centro-Oeste", "Sudeste", "Nordeste", "Norte"],
 altura: "4 a 6 metros",
 tipoDePlanta: "Árvore pequena de tronco tortuoso e casca espessa",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore de tronco severamente tortuoso cuja casca rugosa externa exibe profundas fendas longitudinais de cor cinza-escura a avermelhada interna. Suas folhas compostas bipinadas têm folíolos de coloração verde-oliva brilhante. Flores miúdas dispostas em racemos axilares, seguidas por frutos secos cilíndricos.",
 partes: {
 folhas: false,
 flores: false,
 raizes: false,
 sementes: false,
 frutos: false,
 caule: false,
 cascas: true,
 resina: false,
 seiva: false,
 detalhePartes: "A casca rugosa é o recurso por excelência de maior teor analgésico e adstringente devido à colossal concentração de taninos (até 30% da massa).",
 },
 usosEspirituais: "Grande força de adstringência do corpo espiritual, fechamento absoluto do corpo de médiuns e compressão de fendas espirituais no invisível. Age selando vazamentos de firmeza.",
 usosMagicos: "Empregado em banhos de contenção nos membros inferiores para retrair e estancar espíritos encostados. Sua casca é fixada na soleira de tronqueiras como protetor combativo.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Há milênios utilizado por povos indígenas do Cerrado para estancar perdas de sangue e acelerar a cicatrização de escaras de pele em ambientes úmidos.",
 usosAfroBrasileiros: "Consagrado nos cultos e rituais sob a influência e Exu Guerreiro. É o escudo impenetrável de ferro contra demandas de feitiços de cemitério.",
 usosPopulares: "Decocção das cascas fervidas em cataplasmas contra assaduras e inflamações de peles de lavradores rústicos com resultados tradicionais excelentes.",
 classificacaoEnergia: "Planta Quente",
 elementos: ["Terra", "Fogo"],
 planetaRegente: "Saturno",
 associacoes: {
 reinos: ["Reino das Encruzilhadas", "Reino do Cemitério (Kalunga Pequena)"],
 falanges: ["Falange dos Exus Guerreiros", "Falange dos Exus de Tronqueira"],
 entidades: ["Exu Quebra Ossos", "Exu Sete Porteiras", "Exu Tranca Ruas"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Elimina medos incapacitantes de pobreza mental motivando firmeza de trabalho.",
 protecao: "Ergue escudo impenetrável de casca de ferro contra agressões e demandas cruzadas.",
 prosperidade: "Ancora atitude financeira responsável disciplinando orçamentos de empresas.",
 amor: "Desfaz o jugo de amarras e paixões egoístas restabelecendo a calma moral.",
 justica: "",
 cura: "A maior casca para fechar cicatrizes e inflamações celulares físicas que se recusam a curar.",
 mediunidade: "Dá sustentação sólida de terra para incorporações de frente em Quimbanda.",
 ancestralidade: "Conecta à força férrea de antigos escravizados de senzalas rudes brasileiras.",
 sonhos: "",
 transformacao: "Ideal para romper vícios de autopiedade dolorosa transformando traumas em conquistas.",
 purificacao: "O banho de barbatimão limpa cargas densas de hospitais e de contatos de lutos.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Não usar na cabeça quente. Tomar do pescoço para baixo em terças-feiras de minguante.",
 defumacoes: "",
 amuletos: "Pedaço de casca guardado no porta-luvas do carro para guarnecer estradas perigosas.",
 pos: "O uso ritual das cascas depende do fundamento da casa; este guia não orienta uso de pólvora.",
 oleos: "Óleo curado para untar ferramentas rituais metálicas de tronqueiras.",
 incensos: "",
 garrafadas: "Uso interno proibido de forma absoluta rústica devido ao severo teor de tanino hepático.",
 chas: "Consumo de chá é contraindicado clinicamente sob alto risco de dores estomacais e vômito.",
 },
 precaucoes: {
 toxicidade: "O alto teor de compostos taníferos é hepatotóxico e nefrotóxico se houver ingestão de decocções.",
 contraindicacoes: "Proibido de modo absoluto o uso interno sem estrito controle médico de dosagem.",
 riscoParaAnimais: "Tóxico para bovinos e equinos se houver pastagem mecânica das folhas de Cerrado.",
 riscoParaCriancas: "Mantenha cascas e extratos longe do alcance infantil para evitar envenenamentos.",
 riscoParaGestantes: "É abortivo absoluto, uterotônico de ação rápida com elevado perigo inflamatório.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "O nome emana do tupi antigo 'yba-atemo', indicando a árvore que aperta as feridas do corpo.",
 referenciasHistoricas: "Documentada na Farmacopeia Imperial de 1876 como o adstringente de cirurgia florestal.",
 },
 },
 {
 id: "copaiba",
 letra: "C",
 nomePopular: "Copaíba-Verdadeira",
 nomeCientifico: "Copaifera langsdorffii",
 outrosNomes: ["Copaíba", "Copaiuva", "Bálsamo-do-brasil", "Óleo-de-copaíba"],
 familiaBotanica: "Fabaceae",
 origem: "Nativa da Amazônia e Cerrado do Brasil",
 regioes: ["Norte", "Centro-Oeste", "Nordeste", "Sudeste"],
 altura: "15 a 30 metros",
 tipoDePlanta: "Árvore de grande porte e tronco volumoso",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore de grande porte com tronco retilíneo de casca cinza lisa que exsuda óleo-resina dourado (Bálsamo do Brasil) do cerne do tronco. Suas folhas compostas pinadas têm folíolos coriáceos, enquanto suas flores alvas reúnem-se em panículas discretas que produzem vagens bivalves com sementes negras cobertas por arilo amarelo.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: true,
 frutos: false,
 caule: false,
 cascas: true,
 resina: true,
 seiva: true,
 detalhePartes: "O óleo-resina translúcido dourado extraído do tronco maduro, com diterpenos concentrados, usado para curas.",
 },
 usosEspirituais: "Consagração de conexões ancestrais de reconciliação diplomática, cura profunda de feridas afetivas de alma e harmonização espiritual de gerações.",
 usosMagicos: "O óleo de jupterine acende velas protetoras e unta amuletos de madeira para afiar visões de oráculos. Afasta carga de ciúmes.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Fricções corporais pós-guerra pelos povos do Amazonas (Kupa-yba) para acelerar a regeneração e evitar infecções florestais.",
 usosAfroBrasileiros: "Indispensável na Quimbanda sob a regência do Reino das Matas. Representa a seiva da floresta que sela contaminações.",
 usosPopulares: "Gotas ingeridas com mel de jataí em feiras tradicionais caipiras para aliviar infecções de garganta e bronquites severas.",
 classificacaoEnergia: "Planta Morna",
 elementos: ["Água", "Terra"],
 planetaRegente: "Júpiter",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Almas"],
 falanges: ["Falange dos Exus Curadores"],
 entidades: ["Exu Curador"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "",
 prosperidade: "Desbloqueia os canais atrativos limpando desvarios financeiros de pânicos domésticos.",
 protecao: "Unção diária de testa com óleo impede entrada de pensamentos depressivos direcionados alheios.",
 amor: "",
 justica: "",
 cura: "Atua na inflamação espiritual de órgãos afetados de vias urinárias e pulmões exaustos.",
 mediunidade: "",
 ancestralidade: "Conecta às memórias de pajés e curadores indígenas clássicos do Amazonas profundo.",
 sonhos: "",
 transformacao: "",
 purificacao: "O banho de folhas purifica profundamente retirando fétidas toxinas de sentimentos velhos.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Permitidos banhos de infusão de folhas na cabeça (coroa) para sintonizações e curas.",
 defumacoes: "",
 amuletos: "Sachê de sementes pretas guardado no porta-luvas protetor blindando contra acidentes.",
 pos: "",
 oleos: "Óleo essencial massageado em articulações desgastadas e rins dolorosos cansados.",
 incensos: "",
 garrafadas: "Garrafadas tradicionais só sob prescrição de erveiros. Não ingerir sem orientação da casa.",
 chas: "Infusão simples de folhas secas fervidas para desobstrução pulmonar de idosos rústicos.",
 },
 precaucoes: {
 toxicidade: "O óleo ingerido em grande dose crônica pode causar irritações graves de vias gástricas.",
 contraindicacoes: "Evitar uso oral em portadores de dermatites agudas severas ou insuficiência hepática.",
 riscoParaAnimais: "Altamente tóxico para gatos domésticos por sua metabolização lenta de terpenos.",
 riscoParaCriancas: "Mantenha embalagens longe de menores para evitar acidentes inflamatórios digestivos.",
 riscoParaGestantes: "Contraindicado interno por induzir contrações uterinas leves e prematuras.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "Sua folha queima mesmo ligeiramente verde revelando glândulas de óleo essencial.",
 referenciasHistoricas: "Primeiros registros de jesuítas no século XVI louvavam a copaíba como curadora ideal.",
 },
 },
 {
 id: "pinhao-roxo",
 letra: "P",
 nomePopular: "Pinhão-Roxo",
 nomeCientifico: "Jatropha gossypiifolia",
 outrosNomes: ["Pinhão-de-purga", "Jatrofa", "Pinhão-paraguaio-roxo"],
 familiaBotanica: "Euphorbiaceae",
 origem: "Nativa do Brasil e América Tropical",
 regioes: ["Nordeste", "Sudeste", "Norte", "Centro-Oeste"],
 altura: "1 a 3 metros",
 tipoDePlanta: "Subarbusto ramificado de seiva leitosa abundante",
 cicloDeVida: "Perene",
 descricaoBotanica: "Subarbusto lactescente de caules carnosos arroxeados. Suas folhas de coloração roxo-escura brilhante têm formato lobado e tricomas glandulares nas margens. Flores pequenas vermelho-púrpura dispostas em cimeiras terminais que produzem frutos esféricos triloculares com sementes oleaginosas ricas em toxinas.",
 partes: {
 folhas: true,
 flores: false,
 raizes: true,
 sementes: true,
 frutos: true,
 caule: false,
 cascas: false,
 resina: false,
 seiva: true,
 detalhePartes: "O látex leitoso abundante e as folhas roxas esmagadas são os recursos de corte mais rudes e duráveis de contrafeitiçaria.",
 },
 usosEspirituais: "Associada a trabalhos de proteção e corte em alguns fundamentos afro-brasileiros; a atribuição varia entre casas.",
 usosMagicos: "Indispensável em banhos de descarrego de encruzilhada (pescoço para baixo) para cortar demandas. Seu látex sela e protege ferramentas de ferro ritual de invasão espiritual.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Evitado de forma ordinária por pajés em chás internos por seu veneno, mas empregado ao redor de ocara para repelir feitiços vindos na direção do vento florestal.",
 usosAfroBrasileiros: "Indispensável nos terreiros de nação e na Quimbanda de Guerra. Plantado em latas de ferro próximas aos portões externos para vigiar a tronqueira constantemente.",
 usosPopulares: "Lavar o pátio de estabelecimentos comerciais com água de infusão fria de folhas arroxeadas nas terças de lua minguante para banir invejas secadoras.",
 classificacaoEnergia: "Planta Quente",
 elementos: ["Fogo", "Terra"],
 planetaRegente: "Marte",
 associacoes: {
 reinos: ["Reino das Encruzilhadas", "Reino do Cemitério (Kalunga Pequena)"],
 falanges: ["Falange dos Exus Guerreiros", "Falange dos Exus de Tronqueira"],
 entidades: ["Exu Porteira Sete Chaves", "Exu Sete Troncos", "Exu Tiriri"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Rompe de imediato correntes de paralisia e preguiças mentais herdadas.",
 protecao: "",
 prosperidade: "Estabiliza o comércio afastando parasitismos e clientes devedores de desonestidades de má-fé.",
 amor: "Corta amarrações sexuais devolvendo a dignidade moral e afetiva ao médium.",
 justica: "",
 cura: "Atua dispersando fadigas espirituais inflamadas nas solas dos pés cansados do caminhante.",
 mediunidade: "",
 ancestralidade: "",
 sonhos: "Impede o assédio de incubus ou terrores noturnos se posta uma folha seca sob o tapete.",
 transformacao: "Serve para romper ciclos persistentes de autocomiseração e ansiedades debilitantes.",
 purificacao: "O banho de folhas elimina cinzas e resíduos pesados pós-trabalho de combate da Quimbanda.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Estritamente proibido de modo absoluto sobre cabeça ou coroa por seu caráter muito quente-ferro.",
 defumacoes: "",
 amuletos: "Folha murchada guardada no porta-luvas do automóvel blindando contra acidentes viários.",
 pos: "",
 oleos: "Óleo com látex diluído para ungir dobradiças e cadeados protetores externos do portão.",
 incensos: "",
 garrafadas: "Proibido o uso interno, sob perigo de colapsos gastrointestinais.",
 chas: "Consumo de chá é altamente contraindicado e estritamente proibido sob risco fitotóxico letal.",
 },
 precaucoes: {
 toxicidade: "As sementes contêm toxofitoglobinas (jatrofina) perigosas. A ingestão causa vômitos hemorrágicos severos imediatos, colapso de circulação, dores renais crônicas e morte.",
 contraindicacoes: "Proibido qualquer consumo oral. De modo externo, banhos não devem atingir mucosas.",
 riscoParaAnimais: "Altamente letal para cachorros, equinos e gatos domésticos se houver ingestão de sementes.",
 riscoParaCriancas: "Mantenha arbustos elevados na calçada longe do contato de crianças para evitar envenenamentos.",
 riscoParaGestantes: "Abortivo fatal absoluto, provocando necrose do endométrio se em uso interno.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "Sua seiva leitosa coagula de imediato cicatrizando o próprio galho quebrado em sol forte.",
 referenciasHistoricas: "Documentado em compêndios provinciais de 1792 como o potente purgante forçado de senzalas.",
 },
 },
 {
 id: "andiroba",
 letra: "A",
 nomePopular: "Andiroba",
 nomeCientifico: "Carapa guianensis",
 outrosNomes: ["Carapa", "Andiroba-saruba", "Andiroba-comum", "Nhandiroba"],
 familiaBotanica: "Meliaceae",
 origem: "Nativa da bacia Amazônica e florestas tropicais úmidas",
 regioes: ["Norte", "Nordeste"],
 altura: "20 a 30 metros",
 tipoDePlanta: "Árvore de grande porte de copa densa",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore imponente da floresta de terra firme ou várzea, com tronco reto e cilíndrico de cascas espessas acinzentadas e escamosas. Apresenta folhas muito grandes, alternas e compostas pinadas de textura coriácea. Suas flores miúdas exalam perfume cítrico, dando origem a cápsulas lenhosas globosas de quatro valvas que ao amadurecer liberam sementes oleaginosas extremamente ricas em princípios amargos.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: true,
 frutos: true,
 caule: false,
 cascas: true,
 resina: false,
 seiva: false,
 detalhePartes: "As sementes são prensadas tradicionalmente para extração de um óleo denso e sumamente amargo. As cascas e folhas também possuem alcaloides de uso terapêutico.",
 },
 usosEspirituais: "Pórtico de drenagem de dores espirituais coletivas, promovendo regeneração profunda de traumas e fortalecimento do corpo. Atua consolidando as defesas do sistema.",
 usosMagicos: "Sementes inteiras são utilizadas em sacolas de proteção de viagens fluviais ou terrestres, e o óleo é untado no corpo para repelir espíritos encostados frios drenadores de calor vital.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Há milênios os povos da floresta banham-se com infusão das cascas e se besuntam com óleo de andiroba misturado com urucum para proteção ativa contra insetos e cicatrização rápida de escoriações provocadas por espinhos.",
 usosAfroBrasileiros: "Utilizado na Quimbanda das Almas como elemento regenerador pós-guerra ou expurgos pesados. como o bálsamo da terra que estanca fatigas.",
 usosPopulares: "Esfregar o óleo aquecido de andiroba nas pernas de crianças que sentem dores de crescimento ou em articulações de trabalhadores rurais fatigados.",
 classificacaoEnergia: "Planta Morna",
 elementos: ["Água", "Terra"],
 planetaRegente: "Saturno",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Almas"],
 falanges: ["Falange dos Exus Curadores"],
 entidades: ["Exu Curador"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Acalma o pânico econômico estrutural trazendo estabilidade interna para o trabalho físico.",
 protecao: "",
 prosperidade: "Consolida as bases do comércio por meio da perseverança e rigor de lucros.",
 amor: "",
 justica: "",
 cura: "O maior óleo de mata para sanar processos inflamatórios doloridos de ossos e peles maceradas.",
 mediunidade: "Ancoragem firme dos pés na terra, ideal para conter transes mediúnicos desordenados.",
 ancestralidade: "Conexão com rezadeiras ribeirinhas que manufaturavam remédios amargos sob candeeiros.",
 sonhos: "",
 transformacao: "Restaura o vigor muscular de quem se sente moído pelas perdas difíceis da vida.",
 purificacao: "O banho de folhas elimina lixos emocionais impregnados nos tecidos moles do corpo.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Não jogar na coroa (cabeça). Tomar do pescoço para baixo às terças da minguante.",
 defumacoes: "",
 amuletos: "Uso de um saquinho com casca de andiroba no peito como escudo ativo de saúde.",
 pos: "",
 oleos: "Óleo untado em velas brancas para purificar correntes de salas de atendimento terapêutico.",
 incensos: "",
 garrafadas: "Purgas amargas tradicionais do norte, só sob rigoroso controle, contra lombrigas. Não ingerir sem orientação da casa.",
 chas: "Decocção moderada das cascas secas para gargarejo desinfetante e bactericida local bucal.",
 },
 precaucoes: {
 toxicidade: "O óleo puro ingerido em grandes doses crônicas é hepatotóxico devido aos limonoides amargos.",
 contraindicacoes: "Contraindicado uso oral contínuo sem orientação profissional por irritar fígado e estômago.",
 riscoParaAnimais: "Tóxico para cães e gatos se ingerido em grande volume pelo risco de vômito bilioso intenso.",
 riscoParaCriancas: "Evitar contato das sementes com a boca infantil por causa do extremo amargor persistente.",
 riscoParaGestantes: "Não recomendado consumo interno pelo efeito tônico uterino que pode perturbar o feto.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "O saber das matas garante que queimar uma vela com óleo purifica qualquer casa de pestes.",
 curiosidades: "Andiroba deriva do tupi-guarani 'nhandi-roba', que traduz perfeitamente 'óleo amargo'.",
 referenciasHistoricas: "Utilizada nas vilas coloniais no século XVIII como combustível firmeza para as luminárias públicas.",
 },
 },
 {
 id: "breu-branco",
 letra: "B",
 nomePopular: "Breu-Branco",
 nomeCientifico: "Protium heptaphyllum",
 outrosNomes: ["Almécega", "Breu-almécega", "Chica", "Resina-de-breu"],
 familiaBotanica: "Burseraceae",
 origem: "Nativa da Amazônia e florestas tropicais de galeria brasileiras",
 regioes: ["Norte", "Nordeste", "Centro-Oeste"],
 altura: "10 a 20 metros",
 tipoDePlanta: "Árvore de médio a grande porte produtora de resina",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore marcante de copa arejada cuja casca cinzenta-escura exsuda voluntariamente, ou quando ferida, uma resina macia e sumamente aromática, de cor branco-acinzentada a amarelada que se solidifica em contato com o ar ambiente. Suas folhas compostas pinadas têm forte aroma resinoso balsâmico, enquanto suas flores diminutas verdes geram pequenos frutos drupáceos arroxeados.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: false,
 frutos: false,
 caule: false,
 cascas: true,
 resina: true,
 seiva: true,
 detalhePartes: "A resina sólida aromática seca é o ativo absoluto de elevação e defumação purificadora sagrada.",
 },
 usosEspirituais: "Chamado popularmente de 'Incenso da Amazônia'. Abre conexões com guias espirituais, acalma tormentos da psique e transmuta cargas densas do ambiente em ondas de puro relaxamento espiritual cristalino.",
 usosMagicos: "Utilizado como incenso em rituais iniciáticos ou consagrações de imagens sagradas. A queima da resina limpa a intuição do tarólogo e estabelece um pilar firme de sustentação espiritual.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Utilizada desde tempos memoriais por tribos amazônicas para vedar canoas rústicas, pintar corpos rituais e queimar nas cabanas de ritos purificantes para afastar maus espíritos e acalmar os curumins.",
 usosAfroBrasileiros: "Indispensável na defumação de terreiros para 'descarrego de poeira e poagem'. Atua diretamente trazendo paz meditativa profunda.",
 usosPopulares: "Inalação direta dos vapores da resina aquecida em água quente para dissolver catarros brônquicos velhos de pescadores.",
 classificacaoEnergia: "Planta Fria",
 elementos: ["Ar", "Lua"],
 planetaRegente: "Outro",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Almas"],
 falanges: [],
 entidades: [],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Acalma tensões mentais estressantes permitindo redescobrir soluções comerciais pacíficas.",
 protecao: "",
 prosperidade: "",
 amor: "Suaviza drásticos conflitos comunicacionais entre cônjuges estimulando o diálogo maduro.",
 justica: "",
 cura: "",
 mediunidade: "",
 ancestralidade: "Conexão com os antigos xamãs e sábios curandeiros da mata profunda primordial.",
 sonhos: "",
 transformacao: "",
 purificacao: "O mais sagrado incenso natural para purificar o ar doméstico e acalmar o ambiente de brigas.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Permitido lavar a coroa (cabeça) com a água em infusão fria de suas folhas cheirosas.",
 defumacoes: "A queima direta da resina em carvão vegetal em brasa é o expoente das defumações limpas.",
 amuletos: "Pedra de resina guardada num pingente de vidro no peito para sintonização espiritual elevada.",
 pos: "",
 oleos: "Óleo diluído aplicado nas têmporas massageando suavemente contra fortes enxaquecas mentais.",
 incensos: "Produção de incensos de breu misturado ao sândalo que exalam fumaça azulada perfumada.",
 garrafadas: "Raramente indicada por via interna, pelo teor oleoso que irrita as vias. Não ingerir sem orientação da casa.",
 chas: "Folhas secas consumidas mornas por infusão para acalmar tosses persistentes de noites frias.",
 },
 precaucoes: {
 toxicidade: "Toxicidade não registrada nesta ficha. Não ingerir a resina. Defumação só com orientação da casa, longe de quem tem asma.",
 contraindicacoes: "Evitar inalações crônicas superdosadas muito próximas a fumaças em pessoas gravemente asmáticas.",
 riscoParaAnimais: "Mantenha a queima longe de pássaros domésticos pequenos por causa de irritações respiratórias.",
 riscoParaCriancas: "Não deixar lascas de resina em locais baixos para crianças não engolirem pensando ser doce.",
 riscoParaGestantes: "Evitar consumo oral de derivados da árvore na gestação. Não ingerir nem usar sem orientação da casa e de profissional de saúde.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "O saber popular afirma que usam breu-branco para afugentar maus-olhados das crianças pequenas.",
 curiosidades: "Sua resina queima com enorme facilidade, mesmo sob condições de severa chuva úmida de floresta.",
 referenciasHistoricas: "Documentado por cronistas imperiais holandeses no século XVII como o insubstituível bálsamo indígena.",
 },
 },
 {
 id: "cumaru",
 letra: "C",
 nomePopular: "Cumaru",
 nomeCientifico: "Dipteryx odorata",
 outrosNomes: ["Fava-de-cumaru", "Baunilha-da-amazônia", "Cumaruzeiro"],
 familiaBotanica: "Fabaceae",
 origem: "Nativa da bacia Amazônica e florestas adjacentes do norte brasileiro",
 regioes: ["Norte", "Nordeste", "Centro-Oeste"],
 altura: "20 a 30 metros",
 tipoDePlanta: "Árvore de grande porte de madeira nobre e sementes perfumadas",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore magnífica de copa expandida e madeira extremamente dura (conhecida internacionalmente na marcenaria de luxo), com tronco liso amarelado a avermelhado. Suas folhas compostas pinadas de folíolos ovados. Suas flores róseas reúnem-se em panículas terminais, gerando drupas carnosas ovoides que abrigam uma única semente oblonga negra (Fava de Cumaru) de aroma inconfundível, doce e amendoado devido ao colossal teor de cumarina.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: true,
 frutos: true,
 caule: false,
 cascas: true,
 resina: false,
 seiva: false,
 detalhePartes: "As sementes pretas maduras e secas (favas) são a parte mais perfumada, ligada à atração e à prosperidade.",
 },
 usosEspirituais: "Forte ímã de atração e irradiação magnética mental positiva, dissolução ativa de corrente espiritual de escassez persistente e elevação espiritual de autoestima de médiuns cansados.",
 usosMagicos: "Sementes secas guardadas na carteira agem imantando o fluxo do dinheiro. A semente ralada serve como ingrediente aromático nobre de pós de atração e banhos.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Os povos tradicionais da mata ralavam as favas secas na água fria para lavar crianças com febres altas e usavam o aroma das sementes nos colares rituais para afastar fétidas doenças mentais.",
 usosAfroBrasileiros: "Indispensável na confecção de perfumes ritualísticos, e pós de Axé consagrados à Mamã. Representa a doçura que abranda e conquista o invisível rústico.",
 usosPopulares: "Colocar favas de cumaru divididas nas gavetas de roupas para perfumar tecidos e repelir traças domésticas.",
 classificacaoEnergia: "Planta Fria",
 elementos: ["Ar", "Água"],
 planetaRegente: "Vênus",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Encruzilhadas"],
 falanges: [],
 entidades: ["Pomba Gira Menina da Praia", "Exu do Ouro"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Abre com elegância caminhos comerciais e contatos de novos negócios prósperos.",
 protecao: "",
 prosperidade: "",
 amor: "Planta mansa excepcional para promover a união doce, a sedução digna e casamentos duradores.",
 justica: "Traz doçura eloquente para convencer corações de magistrados em litígios justos em fóruns.",
 cura: "",
 mediunidade: "",
 ancestralidade: "",
 sonhos: "Sachê perfumado no quarto garante noites de repouso restaurador e sonhos pacíficos de firmeza.",
 transformacao: "",
 purificacao: "O banho perfumado embeleza e purifica profundamente o campo magnético do corpo.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Permitidos e recomendados banhos aromáticos desde a coroa (cabeça) até as solas dos pés.",
 defumacoes: "",
 amuletos: "Uma fava inteira furada e usada no peito como pingente da sorte anual comercial.",
 pos: "",
 oleos: "Óleo para ungir ferramentas rituais.",
 incensos: "Bastões aromatizados contendo raspas secas que queimam exalando perfume doce canforado.",
 garrafadas: "Apenas xaropes caseiros tradicionais contra tosses crônicas. Não ingerir sem orientação da casa.",
 chas: "Folhas secas consumidas mornas em chás rituais para restabelecer a calma mental profunda.",
 },
 precaucoes: {
 toxicidade: "O consumo oral excessivo das sementes é hepatotóxico devido ao volumoso teor de cumarina.",
 contraindicacoes: "Proibida ingestão oral abusiva sem acompanhamento especializado sob risco de hemorragias.",
 riscoParaAnimais: "Perigoso para animais se engolirem as favas.",
 riscoParaCriancas: "Evitar que portem favas pequenas para evitar perigos mecânicos de aspiração nasal ou asfixia.",
 riscoParaGestantes: "Uso interno de sementes estritamente contraindicado por risco de hemorragias maternas severas.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "As sementes secas cristalizam minúsculas agulhas de cumarina branca e pura em sua casca exterior.",
 referenciasHistoricas: "Exportada largamente para a Europa no século XIX para aromatizar rapé de fumo imperial e tabacos de luxo.",
 },
 },
 {
 id: "embauba",
 letra: "E",
 nomePopular: "Embaúba",
 nomeCientifico: "Cecropia pachystachya",
 outrosNomes: ["Árvore-da-preguiça", "Imbaúba", "Umbaúba", "Torém", "Ambaíba"],
 familiaBotanica: "Urticaceae",
 origem: "Nativa de capoeiras e matas degradadas em regeneração brasileiras",
 regioes: ["Sudeste", "Sul", "Nordeste", "Centro-Oeste", "Norte"],
 altura: "8 a 12 metros",
 tipoDePlanta: "Árvore de crescimento rápido, caule oco e copa esparsa",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore pioneira de caule ereto cinzento e medula oca e dividida em gomos, frequentemente habitada por formigas protetoras agressivas. Suas folhas dão um visual marcante: são imensas, peltadas de lobos profundamente divididos, com a página inferior coberta de pelos prateados brilhantes que refletem ao vento. Inflorescências dispostas em espigas semelhantes a dedos de luvas.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: false,
 frutos: true,
 caule: false,
 cascas: true,
 resina: false,
 seiva: false,
 detalhePartes: "As grandes folhas prateadas secas são ativo indispensável para banhos de descarrego e rituais sagrados.",
 },
 usosEspirituais: "Forte canalizador de reequilíbrio emocional e digestão de choques psíquicos profundos. Sua medula oca representa o canal limpo que escoa impurezas, drenando-as para a terra.",
 usosMagicos: "Folhas prateadas são queimadas em rituais de desintoxicação de ambientes enfraquecidos por brigas de familiares pesados. Atua no invisível retirando as farpas de malícia.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "As tribos antigas usavam o tronco oco para confeccionar flautas e canudos rituais de sopros de ervas, e queimavam as grandes folhas prateadas para produzir cinzas finas medicinais contra feridas purulentas.",
 usosAfroBrasileiros: "Suas folhas prateadas representam a calma e a velhice sábia que aplaca as tormentas da juventude de mentes.",
 usosPopulares: "Chá das folhas para acalmar tosses nervosas noturnas crônicas colhido diretamente sob o sol da manhã.",
 classificacaoEnergia: "Planta Morna",
 elementos: ["Ar", "Água"],
 planetaRegente: "Lua",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Almas"],
 falanges: [],
 entidades: [],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Abre caminhos de resoluções de problemas intelectuais graves por meio de paciência.",
 protecao: "",
 prosperidade: "Equilibra despesas comerciais impetuosas evitando gastos fúteis de vaidades.",
 amor: "",
 justica: "",
 cura: "",
 mediunidade: "",
 ancestralidade: "",
 sonhos: "",
 transformacao: "Ideal para desacelerar mentes aceleradas exaustas de metas de comércios modernos.",
 purificacao: "O banho de embaúba lava e alivia dores acumuladas de fadigas etéricas pesadas pós-atendimentos.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Lavar as folhas em água de bacia permitida banho de coroa (cabeça) e do corpo inteiro.",
 defumacoes: "",
 amuletos: "Pedra de cinzas prensadas da casca guardada em saquinho branco no peito purificador.",
 pos: "",
 oleos: "",
 incensos: "Bastão seco atado de folhas grandes que exala fumaça prateada aromática mansa e suave.",
 garrafadas: "",
 chas: "Infusão morna de folhas secas, muito terapêutica em noites de frio intenso.",
 },
 precaucoes: {
 toxicidade: "Extremamente seguro externamente. O uso oral em altíssimas doses por longos períodos requer cautela.",
 contraindicacoes: "Evitar consumo interno abusivo se houver diagnóstico de grave hipotensão (pressão baixa) crônica.",
 riscoParaAnimais: "Evitar que cães ingiram folhas frescas da planta no jardim.",
 riscoParaCriancas: "Mantenha galhos e folhas prateadas em áreas altas para evitar ingestões inconsequentes de miolos.",
 riscoParaGestantes: "Evitar uso oral contínuo durante a gravidez por cautela no tônico cardiovascular.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "As formigas do gênero Azteca moram no caule oco protegendo a árvore de herbívoros vorazes.",
 referenciasHistoricas: "Documentada na expedição alemã de Martius no século XIX pelas imensas utilidades acústicas.",
 },
 },
 {
 id: "espinheira-santa",
 letra: "E",
 nomePopular: "Espinheira-Santa",
 nomeCientifico: "Monteverdia ilicifolia",
 outrosNomes: ["Cancerosa", "Salva-vidas", "Espinheira-divina", "Sombra-de-touro", "Maytenus ilicifolia"],
 familiaBotanica: "Celastraceae",
 origem: "Nativa da região Sul e Sudeste do Brasil",
 regioes: ["Sul", "Sudeste"],
 altura: "1 a 3 metros",
 tipoDePlanta: "Arbusto ou arvoreta perene de folhas espinhosas",
 cicloDeVida: "Perene",
 descricaoBotanica: "Arbusto lenhoso muito ramificado de crescimento lento. Suas folhas coriáceas, verde-escuras e brilhantes exibem margens denteadas com espinhos rígidos e agudos muito conspícuos nos ramos inferiores. Flores pequeninas de tom esverdeado a amarelado dispostas em fascículos axilares, produzindo cápsulas ovoides de cor avermelhada que se abrem revelando sementes pretas envoltas por arilo branco.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: false,
 frutos: false,
 caule: false,
 cascas: true,
 resina: false,
 seiva: false,
 detalhePartes: "As folhas coriáceas denteadas secas concentram todos os potentes taninos, flavonoides e triterpenos cicatrizantes essenciais para o estômago.",
 },
 usosEspirituais: "Grande força de purificação de amarguras digestivas emocionais, absorção de raivas recalcadas e blindagem de boca do estômago enfraquecido. Atua limpando as irritações ácidas do invisível.",
 usosMagicos: "Folhas secas guardadas na cabeceira da cama protegem o médium de investidas e espíritos encostados pesados que atacam o estômago espiritualmente na noite de sono pesado.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Os guaranis do Sul do Brasil usavam as folhas esmagadas em compressas mornas para cicatrizar ferimentos rebeldes de guerras florestais e bebiam o chá contra dores internas graves de ventre.",
 usosAfroBrasileiros: "grande fundamento litúrgico em banhos de limpeza sob. Age neutralizando as toxicidades e sentimentos corrosivos acumulados no dia a dia.",
 usosPopulares: "Beber o chá de espinheira-santa trinta minutos antes das principais refeições diárias para evitar azias, queimações e refluxos gástricos de forma tradicional.",
 classificacaoEnergia: "Planta Fria",
 elementos: ["Fogo", "Terra"],
 planetaRegente: "Marte",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Almas"],
 falanges: ["Falange dos Exus Curadores"],
 entidades: ["Exu Curador"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "",
 protecao: "",
 prosperidade: "",
 amor: "Suaviza mágoas acumuladas e temperamentos extremamente coléricos ou rancorosos na união doméstica.",
 justica: "",
 cura: "",
 mediunidade: "Protege eficazmente a boca do estômago do médium que absorve comumente correntes pesadas nos ritos.",
 ancestralidade: "Conexão com avós sábios que conheciam as curas simples medicinais de quintais rurais.",
 sonhos: "Afasta distúrbios e dores noturnas pondo três folhas denteadas secas sob o travesseiro.",
 transformacao: "",
 purificacao: "O banho de folhas elimina lixos espirituais e impurezas ácidas do corpo do médium.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Permitido banho da coroa (cabeça) e do corpo inteiro na minguante.",
 defumacoes: "",
 amuletos: "Três folhas secas guardadas na carteira blindando o médium contra fofocas ácidas comerciais.",
 pos: "",
 oleos: "",
 incensos: "",
 garrafadas: "Não ingerir sem orientação da casa.",
 chas: "",
 },
 precaucoes: {
 toxicidade: "Evitar uso interno abusivo das sementes. Não ingerir sem orientação da casa.",
 contraindicacoes: "Contraindicado uso crônico em portadoras de carcinomas mamários sensíveis a estrogênio.",
 riscoParaAnimais: "Evitar que animais da casa comam a planta no jardim.",
 riscoParaCriancas: "Mantenha folhas inteiras em locais altos para evitar ferimentos mecânicos de espinhos corporais.",
 riscoParaGestantes: "Estritamente proibido uso oral em gestantes por inibir a fixação do embrião e reduzir a lactação.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "Suas folhas coriáceas duram meses secas sem perder a cor verde-oliva característica brilhante.",
 referenciasHistoricas: "Documentada cientificamente no início do século XX pelo médico e botânico brasileiro Aluízio Monteiro.",
 },
 },
 {
 id: "guaco",
 letra: "G",
 nomePopular: "Guaco",
 nomeCientifico: "Mikania glomerata",
 outrosNomes: ["Guaco-de-cheiro", "Cipó-catinga", "Erva-serpente", "Guaco-liso", "Cipó-guaco"],
 familiaBotanica: "Asteraceae",
 origem: "Nativa de florestas úmidas e matas de galeria brasileiras",
 regioes: ["Sul", "Sudeste", "Centro-Oeste"],
 altura: "Até 10 metros de ramificações trepadoras",
 tipoDePlanta: "Liana ou trepadeira perene de caules lignificados",
 cicloDeVida: "Perene",
 descricaoBotanica: "Liana vigorosa e volúvel de caules cilíndricos e lenhosos em sua base. Suas folhas inteiras, ovaladas de margens lisas e base cordada, têm textura coriácea e exalam expressivo perfume amendoado doce quando secas ou atritadas. Flores diminutas de tom branco-creme dispostas em capítulos florais densamente aglomerados.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: false,
 frutos: false,
 caule: true,
 cascas: false,
 resina: false,
 seiva: false,
 detalhePartes: "As folhas verdes frescas e ramos secos contêm elevadas quantidades de cumarina altamente broncodilatadora.",
 },
 usosEspirituais: "Grande força de doçura purificadora, que abre a garganta (fala) e o peito. Libera amarras de tristezas, pigarros emocionais e sentimentos de sufoco respiratório no invisível.",
 usosMagicos: "A queima das folhas atrai correntes espirituais benévolas de pacificação familiar e remove cargas do lar que se alimentam de prantos. Seus banhos perfumam o corpo do médium triste.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Utilizada milenarmente por xamãs do sul brasileiro para tratar febres pulmonares graves de friagem e ferimentos inflados de flechas venenosas, dita de grande eficácia tradicional.",
 usosAfroBrasileiros: "grande fundamento nos terreiros de nação em banhos litúrgicos,. Age desinfetando o corpo larval de médiuns.",
 usosPopulares: "Registro popular de xarope caseiro de guaco com mel para tosse. Não fazer nem dar a criança sem orientação da casa e de profissional de saúde.",
 classificacaoEnergia: "Planta Morna",
 elementos: ["Ar", "Água"],
 planetaRegente: "Mercúrio",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Almas"],
 falanges: [],
 entidades: [],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Abre canais de comunicação comerciais e diálogo com clientelas facilitando vendas.",
 protecao: "",
 prosperidade: "Estabiliza o ânimo profissional de trabalhadores cansados de climas pesados.",
 amor: "",
 justica: "",
 cura: "",
 mediunidade: "Desbloqueia os canais respiratórios e purifica a garganta do médium para a fala mediúnica fluida.",
 ancestralidade: "",
 sonhos: "",
 transformacao: "",
 purificacao: "O banho perfumado desinfeta o corpo do médium depois de trabalhos densos de tronqueira.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Permitido banho da coroa (cabeça) até as solas dos pés pós-rituais de descarregos.",
 defumacoes: "",
 amuletos: "Folha madura desidratada guardada no porta-documentos da carteira para sorte profissional.",
 pos: "",
 oleos: "",
 incensos: "",
 garrafadas: "Não ingerir sem orientação da casa.",
 chas: "",
 },
 precaucoes: {
 toxicidade: "Excelente nível de segurança ordinária. O uso abusivo crônico por meses a fio deve ser evitado pelo teor cumarínico.",
 contraindicacoes: "Evitar uso oral contínuo em portadores de graves moléstias hepáticas ou anemias ativas.",
 riscoParaAnimais: "Não oferecer decocção da planta a animais domésticos.",
 riscoParaCriancas: "Não dar xarope de guaco a criança sem orientação da casa e de profissional de saúde. Registro popular não é receita.",
 riscoParaGestantes: "Contraindicado consumo oral contínuo durante o primeiro trimestre gestacional por segurança profilática.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "Sua folha exala expressivo aroma adocicado canforado de mel se desidratada lentamente sob a sombra.",
 referenciasHistoricas: "Primeiros estudos farmacológicos detalhados datam do fim do século XIX comprovando o valor clínico béquico nacional.",
 },
 },
 {
 id: "jatoba",
 letra: "J",
 nomePopular: "Jatobá",
 nomeCientifico: "Hymenaea courbaril",
 outrosNomes: ["Pau-de-copal", "Jatobá-do-campo", "Jataí", "Árvore-copal", "Jatobazeiro"],
 familiaBotanica: "Fabaceae",
 origem: "Nativa da Amazônia, Mata Atlântica e Cerrado do Brasil",
 regioes: ["Norte", "Nordeste", "Centro-Oeste", "Sudeste"],
 altura: "15 a 45 metros de porte monumental na floresta",
 tipoDePlanta: "Árvore de portal majestoso e madeira extremamente pesada",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore de porte colossal com tronco cilíndrico de casca cinzenta-escura lisa que exsuda rica resina copal quando perfurada. Suas folhas compostas têm apenas dois folíolos semelhantes a chifres de textura coriácea espessa. Frutos são vagens lenhosas contendo sementes envoltas em polpa farinácea seca de forte aroma adocicado.",
 partes: {
 folhas: true,
 flores: false,
 raizes: false,
 sementes: true,
 frutos: true,
 caule: false,
 cascas: true,
 resina: true,
 seiva: true,
 detalhePartes: "As cascas espessas do tronco fornecem decocções potentes revigorantes. A resina copal seca age como soberba purificação espiritual sagrada.",
 },
 usosEspirituais: "Forte portal de conexão da coroa com correntes espirituais ancestrais de pajés curadores silvícolas. Fornece insubstituível energia de vigor, firmeza moral, aterramento e cura profunda de esgotamentos mentais doloridos.",
 usosMagicos: "A queima da resina copal nas brasas purifica ambientes familiares contra desânimos crônicos e limpa o corpo de tarólogos. A casca ferve em banhos que restabelecem o vigor profissional.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Utilizada desde tempos pré-colombianos por povos indígenas para confeccionar canoas robustas, curar ferimentos profundos de flechas e comer a polpa farinácea nutritiva.",
 usosAfroBrasileiros: "altíssimo fundamento sagrado na Quimbanda sob a influência Cobra Coral. Representa a seiva vital e força de madeira inquebrável que protege templos.",
 usosPopulares: "Decocção clássica das cascas bebida com melaço de cana-de-açúcar pelas manhãs por lenhadores tradicionais como tônico restaurador físico florestal.",
 classificacaoEnergia: "Planta Quente",
 elementos: ["Fogo", "Terra"],
 planetaRegente: "Sol",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Almas"],
 falanges: ["Falange dos Exus Curadores"],
 entidades: ["Exu Curador"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "",
 protecao: "",
 prosperidade: "Estabiliza lucros comerciais por meio da perseverança moral e rigor do trabalho diário.",
 amor: "",
 justica: "",
 cura: "O maior tônico de cascas de mata para sanar fraquezas, asmas crônicas e esgotamentos musculares do médium.",
 mediunidade: "",
 ancestralidade: "Ponto de comunhão nas rezas antigas com pajés e caciques sábios.",
 sonhos: "",
 transformacao: "",
 purificacao: "O banho de cascas e folhas expulsa toxinas espirituais densas revigorando corpos exaustos.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Não usar na cabeça. Tomar do pescoço para baixo nas terças de minguante.",
 defumacoes: "",
 amuletos: "Pedaço de casca esculpida guardado na mochila ou automóvel blindando contra estradas perigosas.",
 pos: "O uso ritual das cascas depende do fundamento da casa; este guia não orienta uso de pólvora.",
 oleos: "",
 incensos: "Bastões aromatizados de serragem de jatobá com resinas que queimam exalando fumaça balsâmica.",
 garrafadas: "Não ingerir sem orientação da casa.",
 chas: "Decocção prolongada das cascas, tomada morna.",
 },
 precaucoes: {
 toxicidade: "Excelente nível de segurança ordinária externamente. Ingestões internas orais abusivas de decocções fortes devem ser regradas.",
 contraindicacoes: "Evitar o consumo oral de xaropes açucarados concentrados de jatobá por pessoas diabéticas.",
 riscoParaAnimais: "Mantenha cascas e sementes grandes em locais altos para cães pequenos não as engolirem por enganos de brincadeiras.",
 riscoParaCriancas: "Evitar que portem sementes rústicas na boca para evitar perigos mecânicos de aspirações bucais.",
 riscoParaGestantes: "Não indicado consumo abusivo interno oral pelo teor e efeito uterotônico.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "Sua madeira possui propriedades mecânicas tão excepcionais que resiste à biodegradação fúngica natural de solos.",
 referenciasHistoricas: "Amparada em comissões científicas dos tempos do Império em 1860 como tônico tísico inestimável.",
 },
 },
 {
 id: "mulungu",
 letra: "M",
 nomePopular: "Mulungu",
 nomeCientifico: "Erythrina mulungu",
 outrosNomes: ["Corticeira", "Mulungu-coral", "Bico-de-papagaio", "Eritrina", "Árvore-de-coral"],
 familiaBotanica: "Fabaceae",
 origem: "Nativa de matas de galeria e solos úmidos de Cerrado e Caatinga brasileiros",
 regioes: ["Nordeste", "Sudeste", "Centro-Oeste", "Sul"],
 altura: "10 a 15 metros",
 tipoDePlanta: "Árvore espinhosa perene de exuberantes flores vermelhas",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore de copa elegante e esparsa, com ramos guarnecidos de espinhos curtos e cônicos. Seu tronco exibe casca rugosa levemente corticosa. No período de inverno seco brasileiro, perde todas as suas folhas compostas de três folíolos verdes e explode em majestosas inflorescências de flores coral-avermelhadas.",
 partes: {
 folhas: true,
 flores: true,
 raizes: false,
 sementes: true,
 frutos: false,
 caule: false,
 cascas: true,
 resina: false,
 seiva: false,
 detalhePartes: "A casca espessa e rugosa e os ramos secos contêm alcaloides de efeito calmante.",
 },
 usosEspirituais: "Forte portal de apaziguamento íntimo de dores afetivas espirituais agudas, dissolução de tempestades psíquicas e de pânicos domésticos e exaustões do corpo. Traz calmaria e serenidade.",
 usosMagicos: "As cascas secas em infusão morna de banhos acalmam médiuns excessivamente tensos descontrolados emocionalmente antes de transe ritual. Suas flores enfeitam canastras consagradas.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Os pajés tradicionais bebiam pequenas infusões da casca antes de profundos ritos oraculares soturnos para fixar visões, e usavam as sementes vermelhas para confeccionar colares rituais protetores e artesanatos.",
 usosAfroBrasileiros: "elevado rituais calmantes de cabeças médiuns. Age aplacando desequilíbrios psíquicos severos provocados por espíritos encostados revoltos.",
 usosPopulares: "Chá simples da casca fervida ralada tomado pelas noites frias de insônias rebeldes no interior para relaxar músculos do braço cansados.",
 classificacaoEnergia: "Planta Fria",
 elementos: ["Água", "Lua"],
 planetaRegente: "Lua",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Almas"],
 falanges: [],
 entidades: [],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Abre caminhos por meio do freio de ansiedades e histerias mentais comerciais ruins.",
 protecao: "",
 prosperidade: "Acalma o pânico econômico doméstico permitindo organizar finanças produtivas.",
 amor: "",
 justica: "",
 cura: "",
 mediunidade: "Acalma o sistema do receptor evitando possessões trêmulas ou dores cervicais violentas.",
 ancestralidade: "",
 sonhos: "",
 transformacao: "",
 purificacao: "O banho morno sela de imediato vazamentos de forças do corpo provocados por temores.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Permitido lavar a coroa (cabeça) e do corpo inteiro com a infusão das cascas frias.",
 defumacoes: "",
 amuletos: "Duas sementes vermelhas e pretas guardadas na carteira blindando o médium de sustos civis.",
 pos: "",
 oleos: "",
 incensos: "",
 garrafadas: "Não ingerir sem orientação da casa.",
 chas: "",
 },
 precaucoes: {
 toxicidade: "As sementes vermelhas contêm alcaloides potencialmente fitotóxicos graves se consumidas inteiras, secas e cruas.",
 contraindicacoes: "Evitar o uso oral concomitante com medicamentos sedativos e ansiolíticos sintéticos comerciais.",
 riscoParaAnimais: "Tóxico para animais se ingerirem as sementes vermelhas caídas no jardim.",
 riscoParaCriancas: "Mantenha sementes vermelhas fora do alcance infantil por perigos gastrointestinais e asfixias.",
 riscoParaGestantes: "Contraindicado uso oral interno contínuo por cautela clínica com hipotensão e contração uterina.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "Sua folha possui a propriedade de curar-se de ranhuras expelindo aminoácidos.",
 referenciasHistoricas: "Documentada nos primeiros inventários farmacológicos nacionais em 1916 pelo valor clínico ansiolítico.",
 },
 },
 {
 id: "priprioca",
 letra: "P",
 nomePopular: "Priprioca",
 nomeCientifico: "Cyperus articulatus",
 outrosNomes: ["Piri-piri", "Capim-priprioca", "Priprioca-verdadeira", "Junco-aromático"],
 familiaBotanica: "Cyperaceae",
 origem: "Nativa de capins úmidos de igapó e igarapés bacia Amazônica brasileira",
 regioes: ["Norte", "Nordeste"],
 altura: "1 a 2 metros de folhagens e hastes cilíndricas",
 tipoDePlanta: "Grama palustre perene de rizomas extremamente perfumados",
 cicloDeVida: "Perene",
 descricaoBotanica: "Herbácea perene palustre que cresce em brejos lodosos de várzea ou terra-firme úmida. Possui colmos eretos e cilíndricos com folhas reduzidas a bainhas na base. Seu verdadeiro esplendor reside abaixo do solo: um sistema ramificado de pequenos tubérculos e rizomas avermelhados de textura lenhosa.",
 partes: {
 folhas: false,
 flores: false,
 raizes: true,
 sementes: false,
 frutos: false,
 caule: false,
 cascas: false,
 resina: false,
 seiva: false,
 detalhePartes: "Os rizomas e tubérculos secos, escuros e perfumados concentram o óleo nobre de atração e limpeza.",
 },
 usosEspirituais: "Forte magnetismo de atração de correntes espirituais perfumadas amorosas sinceras, farturas, clarezas mentais e elevação de autoestima. Age neutralizando as dores de solidões da alma e acalmando raivas.",
 usosMagicos: "Os rizomas secos fervidos purificam o corpo de médiuns em banhos, chamando de forma doce a prosperidade anual. O óleo essencial unta velas sagradas amorosas.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "As mulheres indígenas da Amazônia ralavam rizomas frescos na água fria para lavar cabelos de curumins e perfumar cabanas sagradas nos ritos matrimoniais tradicionais.",
 usosAfroBrasileiros: "Indispensável na confecção do lendário banho de 'cheiro-do-pará' e nos terreiros. Representa a doçura que abranda as correntes rudes no Invisível florestal.",
 usosPopulares: "Esfregar rizomas secos de priprioca em sapatilhas de danças ou roupas para atrair sorte comercial nas feiras livres caipiras do alto Norte do Brasil.",
 classificacaoEnergia: "Planta Morna",
 elementos: ["Água", "Ar"],
 planetaRegente: "Vênus",
 associacoes: {
 reinos: ["Reino das Matas", "Reino da Praia (Kalunga Grande)"],
 falanges: ["Falange das Pomba Giras do Sol"],
 entidades: ["Pomba Gira Menina da Praia", "Pomba Gira Rosa Vermelha"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "Abre de imediato caminhos comerciais de atendimentos e novos rendimentos doces.",
 protecao: "",
 prosperidade: "",
 amor: "A maior raiz aromática do norte para reconciliações doces, atração digna e casamentos venturosos.",
 justica: "",
 cura: "",
 mediunidade: "Aperfeiçoa as conexões intuitivas e traz calmaria antes de transe oracular do médium.",
 ancestralidade: "",
 sonhos: "",
 transformacao: "",
 purificacao: "O banho perfumado embeleza e purifica o corpo.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Permitido banho da coroa (cabeça) até as solas dos pés pós-limpezas pesadas de terreiros.",
 defumacoes: "",
 amuletos: "Rizoma inteiro perfumado guardado na bolsa protetora para boa fortuna anual comercial.",
 pos: "",
 oleos: "Óleo essencial nobre massajado suavemente contra tensões nervosas e têmporas irritadas das vistas.",
 incensos: "",
 garrafadas: "Curtido em cachaça ou vinhos finos aromáticos tradicionais em feiras do Ver-o-Peso.",
 chas: "",
 },
 precaucoes: {
 toxicidade: "Evitar ingestão interna abusiva e por tempo longo. Não ingerir sem orientação da casa.",
 contraindicacoes: "Nenhuma conhecida em doses tradicionais rústicas recomendadas de infusões.",
 riscoParaAnimais: "Mantenha raízes inteiras em locais altos para cães pequenos não as engolirem por enganos de brincadeiras.",
 riscoParaCriancas: "Evitar que portem tubérculos pequenos na boca para evitar perigos mecânicos de asfixias bucais.",
 riscoParaGestantes: "Evitar ingestão oral concentrada na gestação. Não ingerir nem usar sem orientação da casa e de profissional de saúde.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "Seus rizomas retêm o aroma característico inconfundível por dezenas de anos secos.",
 referenciasHistoricas: "Documentada nos dicionários botânicos provinciais do século XIX como a mais notável raiz odorífera do Grão-Pará.",
 },
 },
 {
 id: "sucupira",
 letra: "S",
 nomePopular: "Sucupira-Branca",
 nomeCientifico: "Pterodon emarginatus",
 outrosNomes: ["Sucupira", "Fava-de-sucupira", "Fava-de-santo-antônio", "Sucupira-do-cerrado", "Pau-de-fava"],
 familiaBotanica: "Fabaceae",
 origem: "Nativa de pastagens e cerrados secos rochosos do Brasil",
 regioes: ["Centro-Oeste", "Sudeste", "Nordeste", "Sul"],
 altura: "10 a 15 metros",
 tipoDePlanta: "Árvore de médio porte de madeira muito resistente e vagens oleosas",
 cicloDeVida: "Perene",
 descricaoBotanica: "Árvore de tronco tortuoso com casca cinza lisa de madeira eminentemente rígida e pesada. Suas folhas compostas pinadas. Seus frutos são sâmaras ovadas de cor marrom, envoltas por casca lenhosa e oleosa extremamente rígida, contendo uma semente plana e brilhante impreganda de óleo sumamente amargo.",
 partes: {
 folhas: false,
 flores: false,
 raizes: false,
 sementes: true,
 frutos: true,
 caule: false,
 cascas: true,
 resina: false,
 seiva: false,
 detalhePartes: "As favas oleosas de casca rígida lenhosa são os exponenciais absolutos de maior ação anti-inflamatória e protetora.",
 },
 usosEspirituais: "Forte fechamento de corpo, repressão severa de cargas em articulações espirituais de médiuns e anulação combativa de pragas rogadas ou invejas crônicas na tronqueira. Transmuta fraquezas em férrea firmeza de caráter sob a firmeza estruturante de Saturno-Fogo.",
 usosMagicos: "Sementes secas inteiras são postas em tronqueiras de proteção guerreira ou levadas no bolso para afastar males e demandas de invejas de concorrências. Banhos rituais fortalecem ossos.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Os pajés antigos do Cerrado furavam ou quebravam as duras favas oleosas com pedras e aplicavam o óleo amargo em machucaduras musculares de guerreiros sobreviventes e infecções ósseas de velhos da tribo.",
 usosAfroBrasileiros: "elevado e Exu nos terreiros de naçã. Representa a couraça de ferro inquebrável que protege de demandas cruzadas e males de feitiços de beiras de estradas.",
 usosPopulares: "Registro popular de semente de sucupira curtida em cachaça para dor de junta e de coluna. Não é receita e não se toma por conta própria: uso diário sem orientação faz mal. Não ingerir sem orientação da casa e de profissional de saúde.",
 classificacaoEnergia: "Planta Quente",
 elementos: ["Fogo", "Terra"],
 planetaRegente: "Saturno",
 associacoes: {
 reinos: ["Reino das Encruzilhadas", "Reino do Cemitério (Kalunga Pequena)"],
 falanges: ["Falange dos Exus Guerreiros", "Falange dos Exus de Tronqueira"],
 entidades: ["Exu Quebra Ossos", "Exu Porteira"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "",
 protecao: "",
 prosperidade: "",
 amor: "",
 justica: "",
 cura: "Sem uso de cura registrado para esta erva na casa. Dor de osso, coluna e junta se trata com profissional de saúde.",
 mediunidade: "",
 ancestralidade: "",
 sonhos: "Afasta distúrbios noturnos de pânicos murchando duas favas furadas secas na cabeceira da cama.",
 transformacao: "",
 purificacao: "O banho de cascas expulsa toxinas espirituais densas e carga de lutos e cemitérios do médium.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Estritamente proibido de modo absoluto sobre cabeça quente. Tomar do pescoço para baixo em minguante.",
 defumacoes: "",
 amuletos: "A fava de sucupira usada no chaveiro blindando contra roubos diários.",
 pos: "",
 oleos: "Óleo resinoso das favas untado nas velas rituais Guerreiro ou dobradiças de tronqueiras rudes.",
 incensos: "",
 garrafadas: "Sem garrafada registrada para esta erva na casa. Não fazer nem ingerir sem orientação da casa.",
 chas: "Sem chá registrado para esta erva na casa. Não ingerir sem orientação da casa.",
 },
 precaucoes: {
 toxicidade: "Toxicidade não registrada nesta ficha. Não ingerir óleo nem semente de sucupira sem orientação da casa e de profissional de saúde.",
 contraindicacoes: "Nenhuma conhecida em doses normais recomendadas, mas evitar em portadores de graves úlceras sangrentas.",
 riscoParaAnimais: "Mantenha sementes duras em locais altos para cães pequenos não engasgarem por enganos mecânicos.",
 riscoParaCriancas: "Evitar contato das favas pequenas com a boca infantil por riscos graves de asfixias mecânicas de bicos.",
 riscoParaGestantes: "Contraindicado uso oral interno de garrafadas por segurança preventiva profilática uterina materna.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "As sementes são tão duras que resistem intactas a longos incêndios nativos periódicos de Cerrado.",
 referenciasHistoricas: "Documentada nos relatórios científicos nas primeiras expedições imperiais médicas em 1840 pelo valor militar.",
 },
 },
 {
 id: "urucum",
 letra: "U",
 nomePopular: "Urucum",
 nomeCientifico: "Bixa orellana",
 outrosNomes: ["Urucu", "Achiote", "Anato", "Colorau", "Árvore-do-urucum"],
 familiaBotanica: "Bixaceae",
 origem: "Nativa da América Tropical e floresta Amazônica brasileira",
 regioes: ["Norte", "Nordeste", "Centro-Oeste", "Sudeste"],
 altura: "3 a 5 metros",
 tipoDePlanta: "Arbusto grande ou arvoreta perene de sementes vermelhas",
 cicloDeVida: "Perene",
 descricaoBotanica: "Arbusto de copa arredondada com folhas inteiras de formato cordiforme verde-claras brilhantes. Suas flores róseas vistosas dão origem a cápsulas ovoides cobertas de cerdas macias, que revelam dezenas de pequenas sementes vermelhas.",
 partes: {
 folhas: true,
 flores: false,
 raizes: true,
 sementes: true,
 frutos: true,
 caule: false,
 cascas: false,
 resina: false,
 seiva: false,
 detalhePartes: "As sementes vermelhas ricas em bixina e as folhas frescas cozidas são os ativos sagrados para pinturas protetoras e banhos.",
 },
 usosEspirituais: "Elevadíssima força solar protetora combativa, abertura imensa de vitalidade, anulação de feitiçaria e demanda pela irradiação quente do fogo solar, e ativação de cura do corpo do médium.",
 usosMagicos: "As sementes vermelhas maceradas em óleos vegetais servem para ungir amuletos rituais metálicos e Exu de Tronqueiras, e pintar a testa em cruz protegendo caminhos oculares do tarólogo.",
 usosMedicinaisTridicionais: "Uso popular atribuído à planta, sem fonte específica no acervo; não usar como orientação de tratamento.",
 usosIndigenas: "Utilizada milenarmente por todas as tribos das Américas em pinturas corporais estéticas rituais sagradas protetoras contra forças sombrias do mato cerrado, sol forte de bacia e picadas de insetos.",
 usosAfroBrasileiros: "grande fundamento sagrado rituais e banhos de descarrego nos terreiros de naçã. Representa o fogo purificador vermelho vivo que esmaga sombras densas de Almas perdidas.",
 usosPopulares: "Moer as sementes fritas raladas finas com farinha de mandioca produzindo o famoso colorau de mesa culinário de excelente sabor tempero doméstico diário.",
 classificacaoEnergia: "Planta Quente",
 elementos: ["Fogo", "Terra"],
 planetaRegente: "Sol",
 associacoes: {
 reinos: ["Reino das Matas", "Reino das Encruzilhadas"],
 falanges: ["Falange dos Exus Guerreiros"],
 entidades: ["Exu Porteira"],
 explicacao: "",
 },
 magiaPositiva: {
 aberturaCaminhos: "",
 protecao: "",
 prosperidade: "",
 amor: "",
 justica: "",
 cura: "",
 mediunidade: "Fortalece a intuição e protege centros superiores no transe ritual.",
 ancestralidade: "",
 sonhos: "",
 transformacao: "",
 purificacao: "O banho de folhas limpa toxinas densas ácidas etéricas pós-limpezas pesadas de terreiros desta terra.",
 },
 magiaNegativa: {
 banimento: "",
 banhos: "Não usar na cabeça. Tomar do pescoço para baixo nas terças de minguante, ao sol da manhã.",
 defumacoes: "",
 amuletos: "Saco branco contendo sementes vermelhas do ouriço guardado no comércio para atração.",
 pos: "",
 oleos: "Óleo untado em velas e ferramentas rituais metálicas protetoras.",
 incensos: "",
 garrafadas: "",
 chas: "",
 },
 precaucoes: {
 toxicidade: "Altíssimo nível de segurança ordinária. O consumo abusivo de sementes cruas de ouriço cru deve ser dosado.",
 contraindicacoes: "Evitar o consumo oral de decocções fortes por pessoas com extrema hipoglicemia ativa sem controle.",
 riscoParaAnimais: "Evitar que cães pequenos mastiguem as sementes duras caídas no jardim.",
 riscoParaCriancas: "Mantenha cápsulas de ouriço em locais altos para evitar ferimentos mecânicos de cerdas rígidas.",
 riscoParaGestantes: "Evitar o consumo oral de sementes cruas em doses elevadas e prolongadas na gestação.",
 },
 simbolismo: {
 mitos: "",
 lendas: "",
 folclore: "",
 curiosidades: "As cerdas do ouriço servem para amparar as sementes protegendo de intempéries de ventos úmidos.",
 referenciasHistoricas: "Primeira planta descrita por Pero Vaz de Caminha na carta de achamento de 1500 pela notável cor de rezas.",
 },
 },
];

const mergedWithSource: { herb: Herb; part: number }[] = [
  ...baseHerbs.map((herb) => ({ herb, part: 0 })),
  ...herbsPart1.map((herb) => ({ herb, part: 1 })),
  ...herbsPart2.map((herb) => ({ herb, part: 2 })),
  ...herbsPart3.map((herb) => ({ herb, part: 3 })),
  ...herbsPart4.map((herb) => ({ herb, part: 4 })),
  ...herbsPart5.map((herb) => ({ herb, part: 5 })),
  ...herbsPart6.map((herb) => ({ herb, part: 6 })),
  ...herbsPart7.map((herb) => ({ herb, part: 7 })),
  ...herbsPart8.map((herb) => ({ herb, part: 8 })),
  ...herbsPart9.map((herb) => ({ herb, part: 9 })),
  ...herbsPart10.map((herb) => ({ herb, part: 10 })),
  ...herbsPart11.map((herb) => ({ herb, part: 11 })),
  ...herbsPart12.map((herb) => ({ herb, part: 12 })),
  ...herbsPart13.map((herb) => ({ herb, part: 13 })),
  ...herbsPart14.map((herb) => ({ herb, part: 14 })),
  ...herbsPart15.map((herb) => ({ herb, part: 15 })),
];

// ---------------------------------------------------------------------------
// Limpeza do texto servido.
//
// Regra: termo de outra tradição não vira
// fundamento da casa por troca de nome. A atribuição sai da frase; se a frase
// só era atribuição, a frase sai. Campo que era template repetido em dezenas
// de ervas vira declaração honesta de ausência de registro. Os 4 campos sem
// fonte especificada (medicinal, indígena, afro-brasileiro, referência
// histórica) ficam vazios e a tela esconde.
// ---------------------------------------------------------------------------

const AUSENCIA = {
  uso: (tema: string) => `Sem uso de ${tema} registrado para esta erva na casa.`,
  preparo: (preparo: string) =>
    `Sem ${preparo} ${preparo === "defumação" || preparo === "garrafada" ? "registrada" : "registrado"} para esta erva na casa. Não fazer sem orientação da casa.`,
  toxicidade:
    "Toxicidade não registrada nesta ficha. Não ingerir, não passar na pele nem nos olhos sem orientação da casa.",
  contraindicacoes:
    "Contraindicação não registrada nesta ficha. Não ingerir, não passar na pele nem nos olhos sem orientação da casa.",
  animais: "Risco para animais não registrado nesta ficha. Manter fora do alcance de animais.",
  criancas:
    "Risco para crianças não registrado nesta ficha. Manter fora do alcance de crianças e não usar em criança sem orientação da casa.",
  gestantes:
    "Segurança na gestação não registrada nesta ficha. Não ingerir nem usar sem orientação da casa e de profissional de saúde.",
};

// Frases-template copiadas em muitas ervas sem relação entre si. Não são
// registro da erva: viram ausência. (Contagem conferida nos dados servidos.)
const TEMPLATES = new Set([
  "Fortalece e expande a intuição do médium de comunicações calmas de curas.",
  "Segura externamente em quintais da casa, não induz riscos químicos a cães da casa.",
  "O banho de cascas expulsa cargas do estômago e fluidos de lutos do corpo dos médiuns.",
  "Atrai calmas movimento no comércio nas carteiras mansas afastando consumos de pânicos.",
  "Atrai calmas movimento no comércio através do carinho honesto nas palavras do comércio.",
  "Conecta com antepassadas parteiras bondosas que curtiam xaropes em panelas rústicas.",
  "Fortalece a clareza de pensamento, a firmeza da palavra e a abertura de caminhos profissionais e materiais.",
  "Não usar na cabeça quente. Tomar do pescoço para baixo em terças de minguantes de tarde frias.",
  "Não usar na cabeça quente. Tomar do pescoço para baixo em segundas de minguantes de tarde frias.",
  "Pó das cascas queimadas com sândalo soprado ao leste chamando acordos de ventos pacíficos.",
  "Pó das folhas queimadas com sândalo soprado ao leste chamando acordos de ventos pacíficos.",
  "Defumação de cascas secas com louro para expurgo de calúnias e fiascos residenciais.",
  "Defumação de folhas secas com louro para expurgo de calúnias e fiascos residenciais.",
  "Consumo moderado de cascas por decocção prolongada de panelas muito terapêutica.",
  "Garante manto lilás suave que desconcerta as invejas e fofocas agressivas de rivais ruins.",
  "Abre de forma equilibrada caminhos de empregos tirando as invejas no invisível.",
  "Traz reconciliação mansa e conformidade conjugal eliminando as intrigas domésticas.",
  "Traz reconciliação e mansa afeição conjugal eliminando as intrigas domésticas.",
  "Excelente para transmutar sentimentos de perdas doloridas em tranquila conformidade.",
  "Semente alada seca guardada na carteira garantindo moedas no mês.",
  "Oferece calma racional de argumentos ponderados sinceros em tribunais cíveis.",
  "Oferece ponderação mansa racional para depoimentos sinceros diante juizados cíveis de leis.",
  "Evitar dar cascas duras na boca infantil por perigos de asfixias bucais mecânicas.",
  "Expulsão de espíritos encostados parasitas melancólicos perdidos que geravam dores laringites domésticas.",
  "Expulsão agressiva imediata de espíritos encostados de mentes que atacavam o cofre.",
  "Mezinhas tradicionais contra tosses crônicas.",
  "O banho de folhas murchas desobstrui a garganta (fala) limpando o corpo dos médiuns de feiras.",
  "Forte fechamento de corpo contra vampirismos, anulação de feitiçaria fria demanda e irradiação quente que descongestiona o ventre (corpo) de mentes doentias do corpo.",
  "Consagrada na sabedoria das antigas rezadeiras e raizeiros para banhos revigorantes, benzimentos e proteção doméstica.",
  // padrões antigos do builder (não inventar uso)
  "Desobstrui trancamentos cotidianos e fortalece a marcha material e espiritual do praticante.",
  "Firma uma barreira vegetal ativa contra inveja, mau-olhado e projeções mentais hostis.",
  "Atrai fluxo de sustento, movimento comercial e estabilidade material.",
  "Favorece o magnetismo pessoal, o respeito mútuo e o alinhamento afetivo sem submissão.",
  "Sustenta a firmeza de palavra, a postura justa e a defesa contra calúnias e emboscadas.",
  "Auxilia na recomposição vital do corpo após desgastes físicos e espirituais.",
  "Prepara e estabiliza o aparelho mediúnico para o acoplamento seguro da corrente em terra.",
  "Conecta o praticante à memória dos antigos mestres erveiros, pajés e guardiões da terra.",
  "Protege o repouso noturno contra espírito encostado e favorece avisos lúcidos em sonho.",
  "Atua na virada de ciclos de estagnação, despertando atitude e poder de decisão.",
  "Limpa sujeira de demanda, cargas pesadas e resíduos densos acumulados no corpo.",
  "Expulsão direta de espíritos encostados e Almas perdidas alojados no ambiente ou no corpo.",
  "Queima das folhas ou partes secas em brasa viva para purificar o terreiro, o lar ou o comércio.",
  "Elemento vegetal consagrado em patuás, guias ou firmezas de tronqueira para guarda contínua.",
  "Folhas secas piladas e reduzidas a pó fino (kuîgûara) para sopro ritual de abertura ou banimento.",
  "Maceração oleosa empregada na unção de velas, ferros e ferramentas rituais.",
  "Composição aromática natural para defumação de chamada e limpeza de atmosfera espiritual.",
  "Uso restrito à tradição fitoterápica popular sob conhecimento rigoroso de dosagem e toxicidade.",
  "Emprego tradicional conforme a segurança fitoterápica da espécie, priorizando sempre o uso ritual externo.",
  "Reconhecida pelos antigos mestres raizeiros como planta de sentinela e fundamento vivo da terra.",
  "A tradição oral ensina que sua presença no quintal ou na porteira atua como termômetro e escudo contra demandas.",
  "No saber popular brasileiro, seus ramos são empregados em benzimentos de corte de quebranto e abertura de sorte.",
  "Adapta-se com vigor ao solo brasileiro, concentrando seus óleos e princípios ativos conforme a fase lunar e o horário da colheita.",
  "Banho ritual preparado por maceração ou infusão morna para limpeza e recomposição espiritual.",
  "Banho ritual tomado estritamente do pescoço para baixo para corte de cargas densas e descarrego.",
]);

const OUTRA_TRADICAO =
  /(?<![A-Za-zÀ-ÿ])(Umbanda|Candomblé|amaci|amacis|Oxalá|Oxum|Iemanjá|Iansã|Ogum|Xangô|Nanã|Obaluaê|Obaluaiê|Oxóssi|Ossaim|Cosme e Damião|Cosmes|Pretos Velhos|Preto Velho|Caboclos|Caboclo|Caboclas|Cabocla)(?![A-Za-zÀ-ÿ])/i;

function neutralizarAtribuicao(s: string): string {
  let out = s
    // atribuição entre parênteses ou com preposição: sai
    .replace(/\s*\((?:amaci|amacis)\)/gi, "")
    .replace(/\b(de|em|nos|nas|do|da)\s+(amacis?)\b/gi, "")
    .replace(/\bamacis?\b/gi, "")
    // atribuição a orixá/entidade de outra tradição: sai, não troca de nome
    .replace(
      /\b(consagrad[oa]s?|dedicad[oa]s?|vinculad[oa]s?|ligad[oa]s?|pertence|sob comando|sob regência|sob a irradiação sagrada|sob irradiação|de fundamento|fundamento|axé|regência|comando|irradiação sagrada|irradiação)\s+(a|à|ao|de|da|do|das|dos)\s+(o\s+|a\s+)?(orixá\s+)?(Oxalá|Oxum|Iemanjá|Iansã|Ogum|Xangô|Nanã(?:\s+Buruquê)?|Obaluaê|Obaluaiê|Oxóssi|Ossaim|Cosme e Damião|Cosmes|Pretos Velhos|Preto Velho|Caboclos?|Caboclas?|Umbanda|Candomblé)(\s+(de|do|da|das|dos)\s+[\wÀ-ÿ-]+)?/gi,
      ""
    )
    .replace(
      /\b(na|no|em|de|da|do|das|dos|nos|nas|para|com|sob|e)\s+(o\s+|a\s+)?(orixá\s+)?(Oxalá|Oxum|Iemanjá|Iansã|Ogum|Xangô|Nanã(?:\s+Buruquê)?|Obaluaê|Obaluaiê|Oxóssi|Ossaim|Cosme e Damião|Cosmes|Pretos Velhos|Preto Velho|Caboclos?|Caboclas?|Umbanda|Candomblé)(\s+(de|do|da|das|dos)\s+[\wÀ-ÿ-]+)?/gi,
      ""
    )
    .replace(
      /\b(Oxalá|Oxum|Iemanjá|Iansã|Ogum|Xangô|Nanã(?:\s+Buruquê)?|Obaluaê|Obaluaiê|Oxóssi|Ossaim|Cosme e Damião|Cosmes|Pretos Velhos|Preto Velho|Caboclos?|Caboclas?|Umbanda|Candomblé)(?![A-Za-zÀ-ÿ])/gi,
      ""
    );
  // limpa restos gramaticais da remoção
  out = out
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([,.;:])/g, "$1")
    .replace(/,\s*,/g, ",")
    .replace(/\b(de|da|do|das|dos|e|para|com|em|a|o|sob)\s*([.;])/gi, "$2")
    .replace(/^\s*(e|de|da|do|para|com)\s+/i, "")
    .replace(/\s+(de|da|do|das|dos|e|para|com|em|sob)\s*$/i, "")
    .trim();
  return out;
}

// Correções editoriais das fichas servidas (concordância, palavra inventada,
// frase sem sentido, duplicação, adjetivo solto). Pares exatos sobre o texto
// já limpo; não inventam fundamento novo da erva.
const CORRECOES_ERVAS: [string, string][] = [
  ["galas de aroeira postas", "galhos de aroeira postos"],
  ["diz-se de um guerreiro obstinado e insolúvel que ele foi", "diz-se de um guerreiro obstinado que foi"],
  ["investidas forte ácidas", "investidas fortes e ácidas"],
  ["(exceção absoluta raras vezes concedida para ervas frias)", "(exceção rara para ervas frias)"],
  ["Tradicionais sob prescrição estrita de erveiros para alívio de intoxicação alimentar persistente.", "Garrafadas tradicionais só sob prescrição estrita de erveiros, para alívio de intoxicação alimentar persistente. Não ingerir sem orientação da casa."],
  ["causados por carga flutuantes no quarto", "causados por cargas flutuantes no quarto"],
  ["Absorve carga de infecções oportunistas da pele lavando com decocção morna e sal marinho purificado.", "Banho com decocção morna e sal marinho para limpar a carga de infecções oportunistas da pele."],
  ["expulsar carga de vícios do lar", "expulsar cargas de vícios do lar"],
  ["anula de imediato carga de parasitas espirituais inferiores", "anula de imediato cargas de parasitas espirituais"],
  ["Expulsão mansa de carga e corrente espiritual de ruína material doentia de casas de comércio decadentes.", "Expulsão mansa de cargas e da corrente de ruína material de casas de comércio decadentes."],
  ["perseguições espirituais pesada", "perseguições espirituais pesadas"],
  ["os antigos sacerdotes nagôs, as espadas são as lanças que o orixá fincou na terra vermelha para proclamar sua vitória das matas.", "Para os antigos sacerdotes nagôs, as espadas são as lanças fincadas na terra vermelha em sinal de vitória das matas."],
  ["se a folha secar repentina em canteiro de vaso", "se a folha secar de repente em canteiro de vaso"],
  ["cargas e poeira de inveja concentrados no corpo de atendimento do médium", "cargas e poeira de inveja concentradas no corpo do médium em atendimento"],
  ["blindando o corpo psíquica contra", "blindando o corpo contra"],
  ["limpar cargas e poeira pesadas pós-atendimento mediúnico", "limpar a carga e a poeira pesada depois do atendimento mediúnico"],
  ["Conecta com antepassados rezadeiras indígenas e erveiros escravizados tradicionais das senzalas.", "Conecta com rezadeiras indígenas e erveiros escravizados das senzalas."],
  ["vitimização crônica incapacitante do enfermeiro", "vitimização crônica incapacitante"],
  ["alta periculosidade sistêmica materna e fetal precoces", "alta periculosidade sistêmica, materna e fetal"],
  ["apenas em terreiros autorizados de alta de rezas", "apenas em terreiros autorizados"],
  ["estimulando economias reais e desfez de desperdícios no lar", "estimulando economias reais e o corte de desperdícios no lar"],
  ["terrores noturnos de carga e correntes de ar frias", "terrores noturnos de cargas e correntes de ar frias"],
  ["pode ser jogado suavemente da cabeça e coroa (exceção rara para conexão cósmica)", "pode ser jogado suavemente na cabeça (coroa), exceção rara para conexão cósmica"],
  ["Proibido consumo interno vulgar em casa de forma vulgar sem supervisão ritual e espiritual rigorosa.", "Proibido o consumo interno em casa, sem supervisão ritual e espiritual rigorosa."],
  ["Proibido de forma absoluta interno ou banhos fortes devido ao potencial emenagogo convulsivo precoce.", "Proibido o uso interno e banhos fortes, pelo potencial emenagogo e convulsivo."],
  ["desfazem carga de fofocas domésticas", "desfazem cargas de fofocas domésticas"],
  ["antepassados da colônia rural que operavam de cura por rezas mansas", "antepassados da colônia rural que curavam com rezas mansas"],
  ["se postas duas folhas sob a fronha do travesseiro", "se forem postas duas folhas sob a fronha do travesseiro"],
  ["Curtido em vinho branco de mesa recomendado tradicionalmente como estimulante físico.", "Alecrim curtido em vinho branco, recomendado tradicionalmente como estimulante físico. Não ingerir sem orientação da casa."],
  ["banhos de contenção sob membros inferiores", "banhos de contenção nos membros inferiores"],
  ["Sua liana é fixada na soleira de tronqueiras", "Sua casca é fixada na soleira de tronqueiras"],
  ["paixões de baixo clero egoístas", "paixões egoístas"],
  ["murchando pequenas lascas sob o colchão de deitar", "pondo pequenas lascas sob o colchão"],
  ["velhos curandeiros caipiras de Cerrine", "velhos curandeiros caipiras do Cerrado"],
  ["Proibido de forma absoluta rústica devido ao severo teor de tanino hepático", "Proibido de forma absoluta devido ao severo teor de tanino hepático"],
  ["extraído tronco maduro concentrados diterpenos potentes para curas", "extraído do tronco maduro, com diterpenos concentrados, usado para curas"],
  ["Aterra o boca do estômago do médium harmonizando passagens espirituais frontais de frente", "Aterra a boca do estômago do médium, harmonizando passagens espirituais de frente"],
  ["Afasta perturbações tencionais se posta uma gota no travesseiro de deitar", "Afasta perturbações se for posta uma gota no travesseiro"],
  ["Permitidos banhos de infusão de folhas de cabeça (coroa)", "Permitidos banhos de infusão de folhas na cabeça (coroa)"],
  ["Óleo essencial massajado em articulações", "Óleo essencial massageado em articulações"],
  ["Tradicionais sob prescrição de erveiros curandeiros com copas curativas de copa.", "Garrafadas tradicionais só sob prescrição de erveiros. Não ingerir sem orientação da casa."],
  ["contrações uterinas vaginais leves prematuras", "contrações uterinas leves e prematuras"],
  ["passar o óleo nas pernas afasta carrapatos do solo de bacia", "passar o óleo nas pernas afasta carrapatos"],
  ["Rompe de imediato correntes de paralisia e preguicas mentais herdadas ancestrais", "Rompe de imediato correntes de paralisia e preguiças mentais herdadas"],
  ["Corta amarrações sexuais pretas de baixo clero devolvendo", "Corta amarrações sexuais devolvendo"],
  ["fadigas espirituais inflamadas de solados de pés cansados", "fadigas espirituais inflamadas nas solas dos pés cansados"],
  ["Decidido para romper ciclos persistentes", "Serve para romper ciclos persistentes"],
  ["blindando contra acidentes viárias", "blindando contra acidentes viários"],
  ["Proibido de forma absoluta interna sob severo perigo iminente de colapsos gastrointestinais", "Proibido o uso interno, sob perigo de colapsos gastrointestinais"],
  ["necrose endométrica precoce vaginal se em uso interno", "necrose do endométrio se em uso interno"],
  ["os pajés nagôs do Norte, o pinhão-roxo contém as lanças de ferro.", "Para os pajés nagôs do Norte, o pinhão-roxo guarda as lanças de ferro."],
  ["fortalecimento do corpo de sustentação do corpo", "fortalecimento do corpo"],
  ["o óleo é untado nos corpo e instinto para repelir", "o óleo é untado no corpo para repelir"],
  ["A Andiroba traz formidáveis suas formidáveis e amplas propriedades", "A Andiroba traz suas amplas propriedades"],
  ["Oferece forte amparada estrutura moral estável", "Oferece forte estrutura moral estável"],
  ["Tradicionais purgas amargas do norte indicadas sob rigoroso controle para lombrigas rudes.", "Purgas amargas tradicionais do norte, só sob rigoroso controle, contra lombrigas. Não ingerir sem orientação da casa."],
  ["Decocção moderada das cascas seca para gargarismo desifetante", "Decocção moderada das cascas secas para gargarejo desinfetante"],
  ["a andirobeira possui um falange sentinela protetor", "a andirobeira possui uma falange sentinela protetora"],
  ["Abre e gruda conexões elevadíssimas com guias espirituais", "Abre conexões com guias espirituais"],
  ["transmuta cargas densas ambientes em ondas", "transmuta cargas densas do ambiente em ondas"],
  ["estabelece um pilar purificado firmeza de sustentação espacial espiritual", "estabelece um pilar firme de sustentação espiritual"],
  ["Oferece forte amparada intuição para argumentar", "Oferece forte intuição para argumentar"],
  ["Afasta perturbações noturnos se queimada", "Afasta perturbações noturnas se for queimada"],
  ["acalmar corrente espiritual de brigas", "acalmar o ambiente de brigas"],
  ["incensos de breu misturado à sândalo", "incensos de breu misturado ao sândalo"],
  ["Raramente indicada de forma interna devido ao teor oleoso insolúvel que irrita vias.", "Raramente indicada por via interna, pelo teor oleoso que irrita as vias. Não ingerir sem orientação da casa."],
  ["Uso de defumadores aromáticos seguro, evitar consumos orais de quaisquer derivados da árvore.", "Defumação aromática é segura; evitar consumo oral de derivados da árvore."],
  ["os usam breu-branco para afugentar", "usam breu-branco para afugentar"],
  ["As sementes pretas maduras secas (favas) são ápice do perfume que protege caminhos de atração de prosperidade.", "As sementes pretas maduras e secas (favas) são a parte mais perfumada, ligada à atração e à prosperidade."],
  ["Atrai com velocidade imprevistos dinheiros e abundância financeira mansa ao lar", "Atrai com velocidade dinheiro inesperado e abundância financeira mansa ao lar"],
  ["equilíbrio respiratório e do peito e corpo cansado do médium", "equilíbrio da respiração e do peito cansado do médium"],
  ["antepassados que operavam a doçura curativa em benzimentos de colos", "antepassados que benziam com doçura e cuidado"],
  ["Seringar sachê perfumado garante", "Sachê perfumado no quarto garante"],
  ["espíritos encostados viciados in tormentos sexuais", "espíritos encostados viciados em tormentos sexuais"],
  ["Apenas xaropes caseiros fitoterápicos indicados clinicamente para combater tosses crônicas.", "Apenas xaropes caseiros tradicionais contra tosses crônicas. Não ingerir sem orientação da casa."],
  ["medula oco e dividida em gomos", "medula oca e dividida em gomos"],
  ["banhos de descarrego que apaziguam e rituais sagrados", "banhos de descarrego e rituais sagrados"],
  ["escoa impurezas forte drenando-as para a terra", "escoa impurezas, drenando-as para a terra"],
  ["Pedas de caules ocos (flautas rituais)", "Pedaços de caule oco (flautas rituais)"],
  ["O rei das caules ocos para combater presses arteriais agudas e asmas rebeldes de peitos doentes.", "Ajuda a combater a pressão arterial alta e asmas rebeldes."],
  ["pondo pedaço de caule oco sob a fronha de dormir na noite", "pondo pedaço de caule oco sob a fronha"],
  ["Pedaço de caule oco guardado sob o colchão de dormir blindando de perigos noturnos ruins", "Pedaço de caule oco guardado sob o colchão, protegendo de perigos noturnos"],
  ["Tradicionais mezinhas de fígados indica contra tosses crônicas e asmas de idosas tradicionais.", "Mezinhas tradicionais contra tosses crônicas e asmas. Não ingerir sem orientação da casa."],
  ["Consumo por infusão morna de folhas secas altamente terapêuticos de noites de frio intenso.", "Infusão morna de folhas secas, muito terapêutica em noites de frio intenso."],
  ["ouvir as canções dos falange", "ouvir as canções das falanges"],
  ["espíritos encostados pesadas que atacam o estômago", "espíritos encostados pesados que atacam o estômago"],
  ["A Espinheira-Santa traz formidáveis suas potentes capacidades regeneradoras de estômago e pele sob Marte-Fogo. Seus espinhos foliares representam a barreira de ferro que protege as frágeis mucosas do corpo e físicas de corrosões amargas.", "A Espinheira-Santa traz suas potentes capacidades regeneradoras de estômago e pele, sob Marte-Fogo. Seus espinhos foliares representam a barreira de ferro que protege as mucosas do corpo de corrosões amargas."],
  ["Protege eficazmente o boca do estômago do médium", "Protege eficazmente a boca do estômago do médium"],
  ["Conexão com avósábios que conheciam", "Conexão com avós sábios que conheciam"],
  ["impurezas ácidas do campo etérico do médium", "impurezas ácidas do corpo do médium"],
  ["Tradicionais em mezinhas de feiras rurais contra males crônicos de estômagos fatigados.", "Mezinhas tradicionais de feiras rurais contra males crônicos de estômago. Não ingerir sem orientação da casa."],
  ["fixação do embrião uterino de dias e reduzir lactação", "fixação do embrião e reduzir a lactação"],
  ["cumarina altamente broncodilatadora em exaustões", "cumarina altamente broncodilatadora"],
  ["Grande força de doçura purificadora e expansão fluídica da garganta (fala) e cardíaco.", "Grande força de doçura purificadora, que abre a garganta (fala) e o peito."],
  ["pacificação familiar calmança e remove", "pacificação familiar e remove"],
  ["Seus banhos perfumam o espiritual do médium tristonho.", "Seus banhos perfumam o corpo do médium triste."],
  ["representam os brasileiros braços de cura", "representam braços de cura"],
  ["Afasta perturbações tencionais pondo uma folha aromática sob a fronha de dormir na noite", "Afasta perturbações pondo uma folha aromática sob a fronha"],
  ["desinfeta o campo magnético do médium pós-trabalhos densos de tronqueiras", "desinfeta o corpo do médium depois de trabalhos densos de tronqueira"],
  ["fixados nos pulmões de asilos de idosos cansados", "fixados nos pulmões de idosos cansados"],
  ["Tradicionais em feiras do interior com raízes quentes contra tosses e gripes de inverno.", "Mezinhas tradicionais de feiras do interior contra tosses e gripes de inverno. Não ingerir sem orientação da casa."],
  ["conexão coronária com correntes espirituais ancestrais", "conexão da coroa com correntes espirituais ancestrais"],
  ["Oferece forte amparada sustentação ética", "Oferece forte sustentação ética"],
  ["Aterra fortemente o boca do estômago de médiuns", "Aterra fortemente a boca do estômago de médiuns"],
  ["Ponto absoluto de comungação de rezas antigas com pajés e antigos indígenas caciques sábios", "Ponto de comunhão nas rezas antigas com pajés e caciques sábios"],
  ["murchando lascas de cascas sob o travesseiro de dormir", "pondo lascas de cascas sob o travesseiro"],
  ["Consumo por decocção prolongada das cascas em águas ferventes tomado morno excelente desta terra.", "Decocção prolongada das cascas, tomada morna."],
  ["pessoas diabéticas de saúde", "pessoas diabéticas"],
  ["efeito uterotônico militar", "efeito uterotônico"],
  ["Tradicionais em feiras do sertão do Brasil indicadas para restauração pulmonar.", "Mezinhas tradicionais de feiras do sertão para restauração pulmonar. Não ingerir sem orientação da casa."],
  ["A casca espessa rugosa e ramos secos contêm potentes alcaloides farmacológicos altamente ansiolíticos calmas.", "A casca espessa e rugosa e os ramos secos contêm alcaloides de efeito calmante."],
  ["dissolução de tempestades psíquicas, espíritos encostados tensos de pânicos domésticos e exaustões do corpo", "dissolução de tempestades psíquicas e de pânicos domésticos e exaustões do corpo"],
  ["Suas flores enfeitam canastras consagradas ricas.", "Suas flores enfeitam canastras consagradas."],
  ["insônias rebeldes do peito médium", "insônias rebeldes do médium"],
  ["se posta folha vermelha no colchão", "se for posta uma folha vermelha no colchão"],
  ["espíritos encostados malicosos fixados", "espíritos encostados maliciosos fixados"],
  ["Duas sementes vermelhas pretas guardadas", "Duas sementes vermelhas e pretas guardadas"],
  ["soprando ao nascer do lua leste purificadora", "soprando ao nascer do sol, rumo ao leste"],
  ["soprado ao nascer do lua leste purificadora", "soprado ao nascer do sol, rumo ao leste"],
  ["se consumidos inteiros secos cru", "se consumidas inteiras, secas e cruas"],
  ["o mulungu é a coroa esmaltada coralina consagrada por Deus falange", "o mulungu é a coroa coralina consagrada"],
  ["Tradicionais em feiras livres indicadas sob regrado controle para o 'sossego d'alma' cansada.", "Mezinhas tradicionais de feiras livres, sob controle, para o 'sossego d'alma'. Não ingerir sem orientação da casa."],
  ["Os rizomas perfumados tubérculos secos escuros avermelhados concentram", "Os rizomas e tubérculos secos, escuros e perfumados concentram"],
  ["purificam o corpo de médiuns in banhos", "purificam o corpo de médiuns em banhos"],
  ["A Priprioca traz formidáveis sua soberba energia de atração, perfume amoroso, beleza e abundância comercial sob a regência de Vênus-Água.", "A Priprioca traz sua energia de atração, perfume amoroso, beleza e abundância comercial, sob a regência de Vênus-Água."],
  ["pondo um pedaço de raiz cheirosa na fronha de deitar na noite", "pondo um pedaço de raiz cheirosa na fronha"],
  ["purifica globalmente o campo magnético etérico do corpo", "purifica o corpo"],
  ["Óleo essencial escuro massajado em pequenas doses nas têmporas irritadas das vistas", "Óleo essencial escuro massageado em pequenas doses nas têmporas, contra tensões"],
  ["Curtido em cachaça de cana pura é o estimulante tradicional dos pajés de aldeias.", "Rizoma curtido em cachaça de cana pura, estimulante tradicional dos pajés. Não ingerir sem orientação da casa."],
  ["Perfumes e banhos seguro, evitar ingestões orais emenagogas concentradas em excesso.", "Perfumes e banhos são seguros; evitar ingestão oral concentrada em excesso."],
  ["A casca amarela espessa do tronco e sementes duras ovais são os exponenciais absolutos de maior ação regeneradora celular.", "A casca amarela espessa do tronco e as sementes duras ovais têm a maior ação regeneradora celular."],
  ["espíritos encostados de gastos insolúveis", "espíritos encostados de gastos inúteis"],
  ["velhos escravizados que suportavam duras de chãos frios e úmidos de senzalas", "velhos escravizados que suportavam o chão frio e úmido das senzalas"],
  ["murchando lascas de cascas sob o colchão de deitar", "pondo lascas de cascas sob o colchão"],
  ["Banho de cascas expulsa de imediato carga de lutos", "Banho de cascas expulsa de imediato cargas de lutos"],
  ["incenso de teor resinoso duro lenhoso semente caipira", "incenso de caráter resinoso e lenhoso da semente"],
  ["desintegram lagartas de solo de bacia", "desintegram lagartas do solo"],
  ["Tradicionais em feiras sertanejas de cascas secas indicadas para hérnias e inflamações fortes.", "Mezinhas tradicionais de feiras sertanejas contra hérnias e inflamações fortes. Não ingerir sem orientação da casa."],
  ["Anulação de feitiçaria fria demanda através da irradiação quente purificadora.", "Anulação de feitiçaria e demanda pela irradiação quente purificadora."],
  ["Suas sementes são usadas para ungir amuletos e Exu de Tronqueiras e pintar a testa em cruz carmim protegendo caminhos oculares de tarólogos.", "Suas sementes são usadas para ungir amuletos e pintar a testa em cruz carmim, protegendo o caminho do tarólogo."],
  ["Moer sementes fritas raladas em farinhas para produzir colorau de sabor tempero.", "Moer as sementes com farinha para produzir colorau, tempero de sabor suave."],
  ["pinturas de guerreiros de proteção do invisível etérico", "pinturas de guerreiros de proteção do invisível"],
  ["imantando o contra invejas profissionais", "protegendo-o contra invejas profissionais"],
  ["derrete frios de sentimentos de desinteresses conjugais", "derrete a frieza e o desinteresse conjugal"],
  ["para defendas de verdades leis civis", "para defender a verdade nas leis civis"],
  ["Ativa os intuição mentais e protege centros superiores coronários", "Ativa a intuição e protege a coroa"],
  ["união rezas de pajés e antigos", "união nas rezas de pajés e antigos"],
  ["Pôr sob a cabeceira de deitar com segurança na noite", "Pôr sob a cabeceira"],
  ["expulsa toxinas etéricas desta terra", "expulsa toxinas desta terra"],
  ["Jogar do pescoço para baixo às vistas do sol quente matinal", "Jogar do pescoço para baixo ao sol da manhã"],
  ["Consumo por infusão morna de folhas secas murchas muito terapêutica.", "Infusão morna de folhas secas, muito terapêutica."],
  ["Tradicionais em feiras sertanejas de sementes secas indicadas para inflamações e queimaduras rudes.", "Mezinhas tradicionais de feiras sertanejas contra inflamações e queimaduras. Não ingerir sem orientação da casa."],
  ["evitar consumo interno de extrato alcoólico rústico na gestação de zelo", "evitar consumo interno de extrato alcoólico na gestação"],
  ["urucum é a semente sagrada da Deusa Sola", "urucum é a semente sagrada da deusa do Sol"],
  ["Proibida ingestão oral em doses rústicas", "Proibida a ingestão oral"],
  ["estimulando a fraternidade de alta esfera", "estimulando a fraternidade"],
  ["desconfianças cumentadas de anos", "desconfianças acumuladas de anos"],
  ["Conexão com velhas vovós curadoras", "Conexão com avós curadoras"],
  ["alivia digestão após pós-refeições pesadas rústicas", "alivia a digestão após refeições pesadas"],
  ["Tradicionais em mezinhas de feiras indicadas para alívio de tosses e bronquites leves.", "Mezinhas tradicionais de feiras contra tosses e bronquites leves. Não ingerir sem orientação da casa."],
  ["Segura externamente em jardins com animais, não induz riscos a crianças, cães ou gatos.", "Manter fora do alcance de crianças, cães e gatos."],
  ["Chá culinário leve seguro, evitar uso oral farmacológico concentrado extratos alcoólicos.", "Evitar uso oral farmacológico concentrado e extratos alcoólicos na gestação."],
  ["Traz uma apaziguamento da coroa", "Traz apaziguamento da coroa"],
  ["contra ataques de pensamento pesado agressivas noturnas", "contra ataques de pensamento pesado durante a noite"],
  ["criando manto azulado fluídico que escorrega os ódios", "criando manto azulado que afasta os ódios"],
  ["recuperação de corpo adoentados", "recuperação de corpos adoentados"],
  ["Seringar essência garante sonhos amparados por guias.", "Essência no quarto garante sonhos amparados por guias."],
  ["Limpeza de descalcificação psíquica de carga e cansaço", "Limpeza de cargas e cansaço"],
  ["Indicadas sob regramento para usos béquicos suaves no âmbito curativo tradicional calmo.", "Xaropes tradicionais contra a tosse, sob regramento. Não ingerir sem orientação da casa."],
  ["levanta ânimos murchados", "levanta ânimos abatidos"],
  ["Grande propulsor fluídico de ânimo", "Grande impulso de ânimo"],
  ["reconstrói malha magnética de corpo esburacados", "reconstrói o corpo esgotado"],
  ["Lavar as folhas em águas naturais permitidas banho na coroa segundas de manhã", "Banho de folhas em águas naturais, permitido na coroa às segundas de manhã"],
  ["Folha fresta guardada no bolso da camisa", "Folha fresca guardada no bolso da camisa"],
  ["infusão suave de folhas picadas deliciosa tônica", "infusão suave de folhas picadas, tônica"],
  ["o levante é chama vertical de falange de curas terrestres", "o levante é chama vertical das falanges de cura"],
  ["levantava gado caído de febriga e fraqueza", "levantava gado caído de febre e fraqueza"],
  ["porte folhar rústico", "folhagem resistente"],
  ["Tradicionais em feiras do Norte de raízes secas indicadas como tônico vigorante e diurético rústico.", "Mezinhas tradicionais de feiras do Norte como tônico e diurético. Não ingerir sem orientação da casa."],
  ["caule carmudo de porte herbáceo", "caule carnudo de porte herbáceo"],
  ["cristais de oxilato de cálcio", "cristais de oxalato de cálcio"],
  ["ralador etérico na tronqueira", "barreira na tronqueira"],
  ["olhares mais cumentados de invejas", "olhares mais carregados de invejas"],
  ["evita que o peso vire somatizações no corpo gástrico", "evita que o peso vire doença no corpo"],
  ["médiuns de transe em guerreiras rudes", "médiuns em transe"],
  ["blinda de cargas voadores noturnos", "blinda de cargas da noite"],
  ["Suco macerado diluído em baldes para limpezas pesadas de chão externo (jamais corporal).", "Suco macerado diluído em balde para limpeza pesada de chão externo, jamais no corpo."],
  ["causa coceiras severas de peles", "causa coceiras severas na pele"],
  ["asfixia mecânica de bicos por mastigar folhas", "asfixia por mastigar folhas"],
  ["criando manto de firmeza esmaltada branca que escorrega os ódios", "criando manto branco que afasta os ódios"],
  ["Abre o lar domiciliar mansa para farturas honestas", "Abre o lar para fartura honesta"],
  ["noites de calmas repousos", "noites de repouso calmo"],
  ["Banho de pétalas expulsa carga de melancolias", "Banho de pétalas expulsa cargas de melancolias"],
  ["desmanche de espíritos encostados de leitos encostados de leitos de hospitais e amarguras antigas", "desmanche de espíritos encostados de leitos de hospitais e amarguras antigas"],
  ["poções de doçura que ajuda quem precisa", "poções de doçura"],
  ["usada em banhos para atrair feitiço e carismas", "usada em banhos para atrair encanto e carisma"],
  ["queima de friezas espirituais de espíritos encostados oportunistas de leitos", "queima da frieza e afasta espíritos oportunistas"],
  ["Atrai imprevistos acordos comerciais vantajosos", "Atrai acordos comerciais inesperados e vantajosos"],
  ["quebra divórcios imunes gerados por mentiras", "evita divórcios gerados por mentiras"],
  ["facilitando consulta que ajuda quem precisa perfumada", "facilitando a consulta"],
  ["Seringar essência atrai sonhos de desejo desobstruindo o corpo.", "Essência no quarto atrai sonhos de desejo e desobstrui o corpo."],
  ["Banho de pétalas drena carga e cargas que parasitavam", "Banho de pétalas drena cargas que pesavam"],
  ["moedas e dinheiros constantes", "moedas e dinheiro constantes"],
  ["atrai dinheiros e amor", "atrai dinheiro e amor"],
  ["Pétalas queimadas finas em brasas", "Pétalas secas queimadas em brasas"],
  ["atrai olhares de Pombagiras de lei fáceis de firmeza", "atrai olhares de Pombagiras de lei"],
  ["Tradicionais em xaropes e licores indicadas para dores de garganta e resfriados leves.", "Xaropes e licores tradicionais contra dores de garganta e resfriados leves. Não ingerir sem orientação da casa."],
  ["Evitar ingestão oral farmacológica de pétalas importadas com agrotóxicos.", "Evitar ingestão oral de pétalas importadas com agrotóxicos."],
  ["atração umbilical", "atração"],
  ["Banhos e usos aromáticos permitidos perfeitamente, evitar uso oral farmacológico.", "Evitar uso oral farmacológico na gestação; uso aromático só com orientação da casa."],
  ["quebra carga de estagnação mental e medos falidos de pobreza", "quebra carga de estagnação e medo da pobreza"],
  ["imanta o bolso de moedas seguras e defumações com açúcar chamam abundâncias", "atrai moedas para o bolso; defumações com açúcar chamam abundância"],
  ["acelera dinheiros em carteiras falidas no invisível", "acelera dinheiro em carteiras vazias"],
  ["protege em causas de leis de terras", "protege em causas de terra"],
  ["dores de colunas fatigadas sob excesso de cargas úmidas", "dores de coluna e cansaço"],
  ["Aterra o corpo gastro do médium de feiras", "Aterra o estômago do médium"],
  ["Pôr na cabeceira de dormir do lar", "Pôr na cabeceira"],
  ["expulsa vampirismos kiumbandas rudes", "expulsa cargas pesadas"],
  ["defumação de cravo com canela casca do cerrado e louro para chamar clientes ritos", "defumação de cravo com canela e louro para chamar clientes"],
  ["Pó de cravo com pólvora soprado na encruzilhada para abrir caminho de dinheiro.", "Sem pó registrado para esta erva na casa."],
  ["Tradicionais em licores de feiras indicadas como estimulante digestivo e afrodisíaco calmo.", "Licores tradicionais de feiras como estimulante digestivo. Não ingerir sem orientação da casa."],
  ["era o preservativo de múmias e dentes mortos", "era usado para preservar múmias e dentes"],
  ["derrete gelo de ventre (corpo) e medos", "derrete o gelo do corpo e os medos"],
  ["sob o Sol-Ar perfeitas.", "sob o Sol-Ar."],
  ["Atrai imprevistos dinheiros a carteiras falidas", "Atrai dinheiro inesperado a carteiras vazias"],
  ["doçura que ajuda quem precisa e atração", "doçura e atração"],
  ["Fortalece o campo magnético do médium em incorporações de feiras", "Fortalece o médium nas incorporações"],
  ["pau de canela sob o colchão de deitar para sono calmo na noite", "pau de canela sob o colchão para sono calmo"],
  ["velas de rituais protetoras", "velas de rituais de proteção"],
  ["traz dinheiros no ano calmo", "traz dinheiro no ano"],
  ["Tradicionais em mezinhas e licores de feiras indicadas para resfriados e atração comercial.", "Mezinhas e licores tradicionais de feiras contra resfriados. Não ingerir sem orientação da casa."],
  ["Ampliada clarividência e intuição da coroa, reequilíbrio de ciclo menstrual feminino e anulação drástica de corrente espiritual de dores antigas de oráculos.", "Amplia a clarividência e a intuição da coroa, reequilibra o ciclo menstrual e anula dores antigas."],
  ["descongestiona o fígado espiritual do médium", "descongestiona o fígado do médium"],
  ["canal de visões do oraculista etérico", "fortalece as visões do oraculista"],
  ["rebate as visíveis fofocas", "rebate as fofocas"],
  ["limpa lar de comércios", "limpa lar e comércio"],
  ["dores de ventres fustigados por estresse menstrual agudo dolorido", "dores do ventre por estresse menstrual"],
  ["Banho de infusão expulsa carga e descalcifica a coroa desobstruindo a garganta de médiuns.", "Banho de infusão expulsa cargas, limpa a coroa e desobstrui a garganta do médium."],
  ["Jogar infusão morna fria do pescoço para baixo", "Jogar infusão morna do pescoço para baixo"],
  ["Defumação de folhas secas para sintonização espiritual elevada oráculo.", "Defumação de folhas secas para sintonização do oráculo."],
  ["incensos de folhas que sintonizam sintonias de oráculos limpos", "incensos de folhas que favorecem a sintonia do oráculo"],
  ["Tradicionais em feiras rurais indicadas sob controle para dores menstruais e verminoses.", "Mezinhas tradicionais de feiras rurais, sob controle, contra dores menstruais e verminoses. Não ingerir sem orientação da casa."],
  ["Evitar uso oral devido à idade preventive", "Evitar uso oral na infância, por prevenção"],
  ["estímulo uterino militar", "estímulo uterino"],
  ["brilham à firmeza da lua", "brilham ao luar"],
  ["para clarear a mente e movimentar.", "para clarear a mente e movimentar os caminhos."],
  ["quebra rotinas desabadas", "quebra rotinas desgastadas"],
  ["gripes exaustas de climas úmidos frios", "gripes de tempo úmido e frio"],
  ["Conexão com velhas bizas que curavam", "Conexão com avós que curavam"],
  ["pondo folha na bacia de deitar na noite", "pondo folha na cabeceira"],
  ["Banho de folhas escorre poluídas etéricas e limpa o corpo de carga de lutos.", "Banho de folhas limpa o corpo da carga de lutos."],
  ["Banho de infusão morna fria permitida deitando", "Banho de infusão morna permitido pela manhã"],
  ["Tradicionais em mezinhas de feiras indicadas para digestão e respiração.", "Mezinhas tradicionais de feiras para digestão e respiração. Não ingerir sem orientação da casa."],
  ["Forte acalmador de mentes", "Forte calmante de mentes"],
  ["corrente espiritual de doçuras ricas domésticas lavando brigas de casais", "doçura para o lar, lavando brigas de casais"],
  ["acalma corpo tensos permitindo sono digno de noites", "acalma o corpo tenso e permite sono digno"],
  ["Chá calmante a bebês e massagens de ventres com óleo morno.", "Chá calmante e massagem no ventre com óleo morno. Não fazer sem orientação de profissional de saúde."],
  ["O Erva-Doce traz seu consolador espiritual", "O Erva-Doce traz seu consolador"],
  ["desmana feitiços amargos", "desmancha feitiços amargos"],
  ["comunicações lógicas calmas rústicas", "comunicações lógicas e calmas"],
  ["Seringar infusão tranquiliza medos infantis e impede ataques fustigados rudes na noite.", "Infusão no quarto tranquiliza medos infantis e impede ataques durante a noite."],
  ["Banho de sementes escorrendo toda rigidez muscular de costas de médiuns.", "Banho de sementes solta toda a rigidez muscular das costas do médium."],
  ["Sem indicações de garrafadas quentes devido à extrema sutileza floral de sementes.", "Sem garrafada registrada para esta erva na casa."],
  ["Sem indicações de garrafadas quentes rústicas devido à extrema sutileza foliar de pétalas.", "Sem garrafada registrada para esta erva na casa."],
  ["Sem indicações de garrafadas quentes devido à extrema sutileza floral.", "Sem garrafada registrada para esta erva na casa."],
  ["erva-doce fresca de valas impede", "erva-doce fresca impede"],
  ["As flores secas maduras concentram ricos dotes de azuleno calmante.", "As flores secas concentram ricos teores de azuleno calmante."],
  ["Atrai moedas calmas e bons tratos comerciais", "Atrai prosperidade com paz e bons tratos comerciais"],
  ["firma laços afetivos sólidos de mentes", "firma laços afetivos"],
  ["caminhos de trabalhos lucros honestos", "caminhos de trabalhos e lucros honestos"],
  ["Atrai calmas farturas constantes", "Atrai fartura constante"],
  ["Oferece ponderação mansa racional para depor depoimentos diante autoridades", "Oferece ponderação para depor diante das autoridades"],
  ["Banho de flores expulsa carga para deitar cargas pesadas frios", "Banho de flores tira cargas pesadas"],
  ["melancólicos cantos frios de salas de deitar domésticos", "melancólicos dos cantos frios da casa"],
  ["corrente espiritual de falange espiritual pacíficos", "falanges pacíficas"],
  ["chamando dinheiros calmos ao mês", "chamando dinheiro no mês"],
  ["óleo untado no garganta", "óleo untado na garganta"],
  ["dores ligeiras de dentes d'oro", "dores ligeiras de dente"],
  ["Chá culinário seguro, evitar abusos orais farmacológicos concentrados alcoólicos.", "Evitar abuso oral farmacológico e concentrados alcoólicos na gestação."],
  ["Queimaduras frias tratadas", "Queimaduras tratadas"],
  ["Forte cortador de preguiças rudes e medos crônicos, repressão de cargas em corpo esplênicos e desmanche de fetiches de intrigas.", "Forte cortador de preguiça e medos crônicos, reprime cargas no corpo e desmancha fetiches e intrigas."],
  ["eliminando carrascos espíritos encostados podres de vidas", "eliminando espíritos encostados"],
  ["espancando falsidades de concorrentes", "quebrando falsidades de concorrentes"],
  ["eloquência retilínea severa", "eloquência firme"],
  ["ativador do motor digestivo gástrico de doentes anêmicos cansados de males crônicos", "ativa a digestão de doentes anêmicos e cansados"],
  ["murchando ramos sob a cabeceira de dormir do lar em noites de minguantes", "pondo ramos sob a cabeceira em noites de minguante"],
  ["expulsa toxinas densas de cemitérios puristas", "expulsa toxinas densas de cemitério"],
  ["Estritamente proibido corporais na cabeça quente. Tomar do pescoço para baixo.", "Banho no corpo proibido na cabeça. Tomar do pescoço para baixo."],
  ["Estritamente proibidas corporais na cabeça quente. Tomar do pescoço para baixo.", "Não usar na cabeça. Tomar do pescoço para baixo."],
  ["defumação de folhas com cascas rústicas de pinho de carvão com folhas", "defumação de folhas com cascas de pinho em carvão"],
  ["Folhas queimadas finas em brasas", "Folhas secas queimadas em brasas"],
  ["Óleo inexistente na caatinga e cerrados, sem uso tradicional.", "Sem óleo registrado para esta erva na casa."],
  ["herança amarga de falange caídos que tocavam as águas doces", "herança amarga que tocava as águas doces"],
  ["Forte clareador e limpador de mentes, purificação fina de salas sob lutos antigos de desencarnados e estabilização de temperamentos exaltados de famílias.", "Clareia e limpa mentes, purifica salas de lutos antigos e estabiliza temperamentos exaltados de famílias."],
  ["reconstrói as correntes vitais cansadas de espíritos", "reconstrói forças cansadas"],
  ["eflúvios de calmas dignidades divinas", "com calma e dignidade"],
  ["desmana feitiços de invejas", "desmancha feitiços de invejas"],
  ["regenerador de corpo desburacados", "regenerador de corpos esgotados"],
  ["Banho de folhas expulsa carga para deitar cargas pesadas", "Banho de folhas tira cargas pesadas"],
  ["infusão deliciosa digestiva e calma de mofo bucal", "infusão digestiva, boa para a boca"],
  ["As folhas secas coriáceas e aromáticas concentram", "As folhas secas coriáceas e aromáticas concentram"],
  ["Ímã de prosperidades comerciais e vitórias de lutas em feiras e ativação celular de ânimos morais.", "Ímã de prosperidade e vitórias comerciais, ativa ânimos morais."],
  ["Atrai dinheiros e proteção", "Atrai dinheiro e proteção"],
  ["Atrai imprevistos acordos de negócios", "Atrai acordos de negócios inesperados"],
  ["Fortalece o campo magnético do médium em incorporações de frente rudes", "Fortalece o médium nas incorporações de frente"],
  ["Pôr folha na cabeceira de dormir do lar na noite", "Pôr folha na cabeceira"],
  ["farturas de dinheiros na carteira rústica", "dinheiro na carteira"],
  ["velas rituais Guerreiro de porteira", "velas rituais de porteira"],
  ["Segura externamente em jardins, cães devem ser desencorajados de morder folhas.", "Manter cães longe das folhas."],
  ["As folhas e flores concentram ricos dotes de citral", "As folhas e flores concentram ricos teores de citral"],
  ["cura corações rompidos sofridos", "cura corações partidos"],
  ["Chás aromatizam o lar domiciliar esvaindo agressividades de mentes domésticas de salas do lar", "Chá perfuma a casa e dissipa a agressividade doméstica"],
  ["usada como chá de carinho de mentes tradicionais", "usada como chá, gesto de carinho"],
  ["consolador espiritual refinado e doçura celestina", "consolador e doçura"],
  ["Banho de folhas expulsa carga de melancolias", "Banho de folhas expulsa cargas de melancolias"],
  ["amuleto de calmaria de ênfases físicas", "amuleto para trazer calmaria"],
  ["soprando aos ventos espiritual de paz", "soprando aos ventos de paz"],
  ["corrente espiritual de salas domésticas", "ambiente das salas da casa"],
  ["atrai feitiço sinceras nos namoros", "atrai encanto sincero nos namoros"],
  ["folhar rasteiro", "folhagem rasteira"],
  ["Forte purificador de pulmões espirituais, dreno de melancolias fustigadas de lutos e desobstrução de gargantas travadas de médiuns.", "Forte purificador do peso no peito, drena melancolias de lutos e desobstrui gargantas travadas de médiuns."],
  ["limpa poeiras de caminhos cansados de doentes enfraquecidos nas camas", "limpa o peso de doentes enfraquecidos"],
  ["usada em xaropes caseiros contra asmas febres.", "Usada em xaropes caseiros contra asmas e febres. Não fazer sem orientação da casa."],
  ["purificante de mentes doentias do corpo", "purificante da carga poluída do corpo"],
  ["Atrai calmas farturas familiares de feiras", "Atrai fartura familiar"],
  ["peitos cansados de deitar frios", "peitos cansados"],
  ["Conexão com velhas médicas de roças que batiam xaropes", "Conexão com velhas curandeiras da roça que faziam xaropes"],
  ["desobstruindo garganta de médiuns", "desobstruindo a garganta do médium"],
  ["Banho de infusão jogado do pescoço para baixo segundas tarde de frio", "Banho de infusão jogado do pescoço para baixo às segundas à tarde"],
  ["óleo untado no peito de respirados doloridos", "óleo untado no peito dolorido"],
  ["com cera de mel doce deliciosa", "com mel"],
  ["Forte limpador e fortalecedor de corpo exaustas por contaminações de mentes poluídas, ativação do coroa e solar e atração de inteligência comercial e vitórias.", "Limpa e fortalece corpos exaustos por contaminações e mentes poluídas, ativa a coroa e atrai inteligência comercial e vitórias."],
  ["contra trabalhos rurais de corrente espiritual", "contra trabalhos"],
  ["escorrendo fluidos frios de mentes zombeteiras do corpo calmo", "limpa o corpo de fluidos frios e pensamentos zombeteiros"],
  ["cura afetos rompidos deitaires", "cura afetos rompidos"],
  ["clareia a mental de médiuns", "clareia a mente de médiuns"],
  ["para caldos sonos", "para sono calmo"],
  ["limpando corpo dos médiuns de feiras", "limpando profundamente o corpo dos médiuns"],
  ["corrente espiritual celestas de curas", "falanges de cura"],
  ["falange curadores terrestres", "falanges curadoras"],
  ["consolador de dores de gargantas e peitos de médiuns machucados, alinhamento de garganta e fechamento de fendas do corpo.", "Consola dores de garganta e peito de médiuns machucados, alinha a garganta e fecha fendas do corpo."],
  ["Oferece ponderação mansa racional para depor", "Oferece ponderação para depor"],
  ["contra mofos gástricos", "contra inflamações gástricas"],
  ["calmaria noturna infantil na noite", "calmaria noturna"],
  ["tranquila conformidade que ajuda quem precisa", "tranquila conformidade"],
  ["melancolias e dores laringites domésticas", "melancolias e dores de garganta"],
  ["amuleto de proteção dócil de falas limpas", "amuleto de proteção da fala"],
  ["peitos de respirados cansados", "peitos cansados"],
  ["Banhos e usos aromáticos seguro e ideais, evitar uso oral farmacológico.", "Evitar uso oral farmacológico na gestação; banhos só com orientação da casa."],
  ["paz de deuses do Hades", "paz"],
  ["machucaduras frias", "feridas"],
  ["Forte liberador de rancores do boca do estômago, dreno de raivas contidas e desmanche de espíritos encostados mentais zombeteiras.", "Libera rancores da boca do estômago, drena raivas contidas e desmancha espíritos zombeteiros."],
  ["Atrai dinheiros e sorte", "Atrai dinheiro e sorte"],
  ["purificante de ventres fustigados por estresse menstrual agudo, desentope energia pesada de fígados afetando mentes.", "Purifica ventres fustigados por estresse menstrual e desentope o peso do fígado que afeta as mentes."],
  ["espíritos encostados sugadores de fígados fixados nas costas", "espíritos encostados fixados nas costas"],
  ["proibido na cabeça quente rituais. Tomar do pescoço para baixo.", "proibido na cabeça. Tomar do pescoço para baixo."],
  ["evitar uso oral sementado crônico excessivo", "evitar uso oral crônico excessivo das sementes"],
  ["a fenda mitológica oriental de sementes de trigos espiritual", "a mitologia oriental, símbolo de fartura"],
  ["traz dinheiros e proteção", "traz dinheiro e proteção"],
  ["traz seu acalmador mental e axé de mansa calmaria de famílias em fúrias unificando corações com dotes", "traz calmaria a famílias em fúria e une corações"],
  ["azias de noites cansadas de comércios", "azias noturnas"],
  ["Seringar infusão afasta temores de cabeceiras noturnas agudas, pesadelos e espíritos encostados de salas de deitar.", "Infusão no quarto afasta temores, pesadelos e espíritos encostados."],
  ["solta rigidez muscular de costas de médiuns", "solta a rigidez muscular das costas do médium"],
  ["melancólicos cantos frios de salas domésticos", "melancólicos dos cantos frios da casa"],
  ["infusão saborosa infantil de panela quente excelente gástrica", "infusão das sementes, boa para o estômago. Não ingerir sem orientação da casa"],
  ["fogo foi decido à terra", "fogo foi descido à terra"],
  ["As sementes maduras escuras concentram ricos dotes de óleo graxo", "As sementes maduras escuras concentram ricos teores de óleo graxo"],
  ["Forte irradiador de autoestima solar, abertura fenomenal de farturas e riquezas douradas de comércios e dreno de cargas frias de melancolias.", "Irradia autoestima solar, abre fartura e riqueza no comércio e drena cargas frias de melancolias."],
  ["expulsa espíritos encostados podres de cemitério", "expulsa espíritos encostados de cemitério"],
  ["Seus banhos brilha o corpo facilitando contratações e feitiço de patrões.", "Seus banhos fazem o corpo brilhar, facilitando contratações e o encanto diante de patrões."],
  ["vibrátil sintonia solar", "sintonia solar"],
  ["expulsa cargas frias kiumbandas", "expulsa cargas frias"],
  ["coincas financeiras", "conquistas financeiras"],
  ["derrete frios de desinteresses de camas", "derrete a frieza e o desinteresse conjugal"],
  ["verdade límpida de terras na corte", "verdade na corte"],
  ["Fortalece o campo magnético do médium em incorporações de frentes rudes", "Fortalece o médium nas incorporações de frente"],
  ["pondo sementes sob a cabeceira de deitar na noite", "pondo sementes sob a cabeceira"],
  ["amuleto de moedas fartas ano todo", "amuleto de moedas o ano todo"],
  ["Pó de pétalas com cedro relvado soprado", "Pó de pétalas com cedro soprado"],
  ["infusão simples de hortas tônica gástrica amena", "infusão simples das folhas, tônica gástrica suave"],
  ["consumo de folhas de matas", "consumo de folhas"],
  ["Evitar que bebês engulam sementes duras e dentes calhados", "Evitar que bebês engulam sementes duras, pelo risco de engasgo"],
  ["traz dinheiros e sorte", "traz dinheiro e sorte"],
  ["folhas lançoladas ásperas", "folhas lanceoladas ásperas"],
  ["concentram ricos dotes balsâmicos béquicos", "concentram propriedades balsâmicas contra a tosse"],
  ["Forte transmutador de correntes caídas sofridas em pulmões, dreno de melancolias de lutos antigos e restauração de ânimos de trabalhos.", "Transmuta o peso no peito, drena melancolias de lutos antigos e restaura o ânimo para o trabalho."],
  ["purifica de modo mansa", "purifica de modo manso"],
  ["usada em xaropes populares contra tosses e pneumonias rústicas.", "Usada em xaropes populares contra tosses. Não fazer sem orientação da casa."],
  ["peitos cansados canhotos de climas úmidos", "peitos cansados em clima úmido"],
  ["comunicações calmas de velhos de firmeza", "comunicações calmas com velhos de firmeza"],
  ["pondo folhas na bacia de cabeceira de deitar do lar na noite", "pondo folhas na cabeceira"],
  ["contra mofos gástricos", "contra males gástricos"],
  ["serve de vassoura e pasto de pastagens fustigadas, florindo em terras secas rochas", "serve de vassoura de pastagens, florindo em terras secas e pedregosas"],
  ["desaparecendo no inverno e dando espantoso lugar a flores", "desaparecendo no inverno e dando lugar a flores"],
  ["dissolve tumorações espirituais", "dissolve cargas no corpo"],
  ["expulsa mortos revoltos de cemitério, zombeteiros", "expulsa mortos revoltos e zombeteiros"],
  ["limpa o corpo de corpo esburacados", "limpa o corpo esgotado"],
  ["O rei das cascas de cerrados para combater tumores e inflamações crônicas de peles feridas.", "Casca forte contra tumores e inflamações crônicas da pele ferida."],
  ["fortalece Quimbandas de guerra", "fortalece a Quimbanda de guerra"],
  ["terrores de cabeceiras e pesadelos", "terrores noturnos e pesadelos"],
  ["pondo lascas sob a cabeceira de deitar do lar", "pondo lascas sob a cabeceira"],
  ["incenso de caráter duro lenhoso casca tradicional", "incenso de caráter duro e lenhoso da casca"],
  ["Tradicionais em feiras dotes e mezinhas indica contra cistos uterinos e cancros de peles.", "Mezinhas tradicionais contra cistos uterinos e cancros de pele. Não ingerir sem orientação da casa."],
  ["Consumo por decocção prolongada das cascas duras em águas ferventes tomada morna, muito terapêutica.", "Decocção prolongada das cascas duras, tomada morna, muito terapêutica."],
  ["Totalmente contraindicada uso interno devido à citotoxicidade", "Totalmente contraindicado o uso interno, pela citotoxicidade"],
  ["A madeira avermelhada densa e cascas do tronco é o exponencial forte de sustentação física.", "A madeira avermelhada densa e as cascas do tronco são a parte mais forte de sustentação física."],
  ["Forte irradiador de soberania e identidade nacional, blindagem contra perda de força e sustentação de tronqueiras diante vampirismos.", "Irradia soberania e identidade, blinda contra perda de força e sustenta tronqueiras diante de vampirismos."],
  ["corrente espiritual de reis nativos protetores de florestas contra asmas", "força dos reis nativos protetores das florestas"],
  ["estancando fraquezas e covardias em médiuns", "estanca fraqueza e covardia nos médiuns"],
  ["pondo lascas sob a cabeceira de deitar do lar na noite", "pondo lascas sob a cabeceira"],
  ["Cascas queimadas finas em brasas", "Cascas secas queimadas em brasas"],
  ["incenso de madeiras de ferros tropicais", "incenso de madeira dura tropical"],
  ["estômagos dolosos", "estômagos doloridos"],
  ["Consumo por decocção de raspas secas em águas ferventes tomada morna, muito terapêutica.", "Decocção de raspas secas, tomada morna, muito terapêutica."],
  ["zelo profilático preventivo gestacional", "prevenção na gestação"],
  ["Forte clareador e limpador de mentes, harmonização fina de famílias em fúrias e dreno de cargas frias de lutos.", "Clareia e limpa mentes, harmoniza famílias em fúria e drena cargas frias de lutos."],
  ["limpa carga de salas e atrai correntes ricas celestas puristas de farturas", "limpa cargas das salas e atrai correntes de fartura"],
  ["Atrai calmas farturas constantes pelo comércio alegre feito", "Atrai fartura constante pelo comércio alegre e honesto"],
  ["tranquila conformidade conformável", "tranquila conformidade"],
  ["banho de cascas mansa expulsa", "banho manso de cascas expulsa"],
  ["Banho de cascas doces resinadas d'ouro", "Banho de cascas doces e resinosas"],
  ["artes capipiras", "artes caipiras"],
  ["As folhas grandes moles concentram ricos dotes de óleo essencial", "As folhas grandes moles concentram ricos teores de óleo essencial"],
  ["Forte dreno de feitiçarias sob baço-fígado, destravamento de rins paralisados com força por medos de perdas e ativação solta de médiuns.", "Drena feitiçarias, destrava rins paralisados pelo medo de perdas e ativa o médium."],
  ["Folhas untadas em azeite doce sobre ventres", "Folhas untadas com azeite sobre o ventre"],
  ["Proteção com desmana de feitiços", "Proteção com desmanche de feitiços"],
  ["pondo folha sob o colchão de deitar para sonos tranquilos na noite", "pondo folha sob o colchão para sono tranquilo"],
  ["blindando de moinhos no emprego", "blindando contra intrigas no emprego"],
  ["incenso de folhas de vasos gigantescos calmos", "incenso de folhas grandes e úmidas"],
  ["Consumo por infusão morna de folhas grandes muito terapêutica.", "Infusão morna de folhas grandes, muito terapêutica."],
  ["folhas rescendentes com cheiro de tempero de caldos", "folhas com cheiro de tempero"],
  ["Forte reconstrutor do corpo esgotado, dreno de dores articulares dores de ossos do invisível e ativação de cura.", "Reconstrói o corpo esgotado, drena dores articulares e ativa a cura."],
  ["descarregos pesadas", "descarregos pesados"],
  ["O rei das folhas de praias para combater reumatismos e inflamações de juntas.", "Folha forte contra reumatismos e inflamações das juntas."],
  ["impede possessões mentais de frentes", "impede possessões"],
  ["velhos pescadores que suportavam de chãos secos rochosos", "velhos pescadores que suportavam chão seco e rochoso"],
  ["terrores de cabeceiras pondo folhas sob a fronha do leito na noite", "terrores noturnos pondo folhas sob a fronha"],
  ["As frutas esféricas amarelas e raízes concentram alcaloides solanina curativos.", "Os frutos esféricos amarelos e as raízes concentram alcaloides como a solanina."],
  ["Forte dreno do fígados e estômagos, destravamento de rins paralisados com força por medos de perdas e ativação solta de médiuns.", "Drena fígado e estômago, destrava rins paralisados pelo medo de perdas e ativa o médium."],
  ["descongestiona fígados espirituais de fiascos", "descongestiona o fígado cansado"],
  ["pondo frutas verdes na cabeceira de deitar", "pondo frutos verdes na cabeceira"],
  ["Pó de cascas com cedro relvado soprado", "Pó de cascas com cedro soprado"],
  ["incenso de teor amargo resinoso bagulhento sementudo tradicional", "incenso de caráter amargo e resinoso das sementes"],
  ["contra ressacas e enfartamentos de estômagos", "contra ressaca e má digestão"],
  ["Consumo por decocção de raízes em águas ferventes tomada morna, muito digestiva.", "Decocção de raízes, tomada morna, muito digestiva."],
  ["Forte estimulador de autoestima, dreno de fadigas psíquicas crônicas e abertura imensa de vitalidades em fígados e estômagos fatigados do invisível.", "Estimula a autoestima, drena fadigas psíquicas crônicas e abre vitalidade no corpo cansado."],
  ["corpo de médiuns cansados de rústicas e dão firmezas", "corpo de médiuns cansados dos trabalhos e dão firmeza"],
  ["Curtido em vinho para tomar cálices diariamente estimulando vigor.", "Curtido em vinho para tomar em cálices como estimulante. Não ingerir sem orientação da casa."],
  ["vigor moral ativo frentes", "vigor moral"],
  ["Atrai imprevistos acordos dinheiros de negócios", "Atrai acordos e dinheiro inesperados de negócios"],
  ["terrores de cabeceiras pondo lascas sob a fronha de camas na noite", "terrores noturnos pondo lascas sob a fronha"],
  ["expulsa carga de estômagos", "expulsa cargas do estômago"],
  ["Consumo por decocção de cascas em águas ferventes tomados morno muito estimulantes.", "Decocção de cascas, tomada morna, muito estimulante."],
  ["compostos bergenina curativos ativos", "compostos como a bergenina"],
  ["Forte reconstrutor de fígados e fendas do útero de médiuns em exaustão de fluidos, repressão de carga de cólicas e proteção de ventre (corpo).", "Reconstrói fígado e útero de médiuns exaustos, reprime cólicas e protege o ventre."],
  ["fortalecem malha de corpo e instinto e eliminam correntes de friagens de úteros cansados de noivas. Defesas de cofre comercial.", "fortalecem o corpo e eliminam a frieza do útero cansado."],
  ["desentope frestas etéricas em médiuns cansadas", "desentope o corpo de médiuns cansadas"],
  ["O rei das cascas da Amazônia para combater miomas e inflamações uterinas.", "Casca forte contra miomas e inflamações uterinas."],
  ["Conexão com velhas médicas de roças", "Conexão com velhas curandeiras da roça"],
  ["terrores de cabeceiras pondo caroço sob a fronha do leito", "terrores noturnos pondo caroço sob a fronha"],
  ["incenso de uxiramarelo", "incenso de uxi-amarelo"],
  ["Consumo por decocção de cascas em águas ferventes tomada morna, muito terapêutica.", "Decocção de cascas, tomada morna, muito terapêutica."],
  ["contrações de bico", "contrações"],
  ["machucaduras rústicas", "feridas"],
  ["ricos dotes de resinas amargueiras", "ricos teores de resinas amargas"],
  ["Forte cortador de preguiças e fadigas crônicas, dreno drástico de carga e fluidos ácidos no baço-fígado e anulação de invejas.", "Corta preguiça e fadigas crônicas, drena cargas e fluidos ácidos do fígado e anula invejas."],
  ["Aterra o corpo gastro sugado de fiascos do médium de feiras", "Aterra o estômago do médium"],
  ["sabor amargo e asas caulinares verdes espinhantes", "sabor amargo e caules alados verdes"],
  ["O rei dos caules amargos para combater fígados gordos", "Caule amargo forte contra fígado gorduroso"],
  ["pondo ramos na bacia de cabeceira de deitar do lar na noite", "pondo ramos na cabeceira"],
  ["contra ressacas e enfartamentos", "contra ressaca e má digestão"],
  ["Consumo por decocção de caules em águas ferventes tomada morna, muito digestiva.", "Decocção de caules, tomada morna, muito digestiva."],
  ["asas verdes de falange curadores", "asas verdes das falanges curadoras"],
  ["plantar carqueja ao redor impediam as cascavéis de quintais", "plantar carqueja ao redor impedia as cascavéis de entrar nos quintais"],
  ["contra calunias", "contra calúnias"],
  ["Forte dreno de feitiçarias sob baço-fígado, destravamento de rins paralisados com força por medos de perdas e ativação de cura.", "Drena feitiçarias, destrava rins paralisados pelo medo de perdas e ativa a cura."],
  ["Folhas untadas em azeite sobre ventres eliminam dores de fiascos", "Folhas untadas com azeite sobre o ventre eliminam dores"],
  ["pondo folha sob o colchão de deitar", "pondo folha sob o colchão"],
  ["Consumo por infusão morna de folhas grandes muito digestiva de matas.", "Infusão morna de folhas grandes, muito digestiva."],
  ["ricos dotes de antocianinas carmins", "ricos teores de antocianinas"],
  ["Forte irradiador de sangue de purificação de pensamentos, blindagem diante de fetiches de invejas de concorrências.", "Irradia purificação dos pensamentos e blinda contra perda de força e invejas de concorrentes."],
  ["Chá de folhas carmins contra úlceras de estômagos.", "Chá de folhas contra úlceras de estômago. Não ingerir sem orientação da casa."],
  ["terrores de camas pondo folhas sob a fronha de deitar na noite", "terrores noturnos pondo folhas sob a fronha"],
  ["óleo untado no corpo acalmando nervosas de fígados", "óleo untado no corpo, acalmando o corpo"],
  ["a planta de carajiru", "a planta de crajiru"],
  ["cipó-cruz impede cascavéis de quintais", "cipó-cruz impede cascavéis nos quintais"],
  ["seiva resinosa que ressuma de fissuras", "seiva resinosa que exsuda de fissuras"],
  ["nódulos minerais negros", "nódulos negros"],
  ["ricos dotes de triterpenos defumadores", "ricos teores de triterpenos de defumação"],
  ["Forte asfixiante e expulsador de espíritos encostados", "Expulsa espíritos encostados"],
  ["esmaga fetiches de feitiçarias pretas direcionadas cortando correntes de lutos", "esmaga feitiçarias direcionadas e corta correntes de luto"],
  ["caráter duro mineralo-resinoso e maior dreno químico de carga de cemitérios", "caráter duro e resinoso e maior dreno de carga de cemitério"],
  ["impede gastos imprevistos e mentiras cambas de vendas", "impede gastos imprevistos e mentiras nas vendas"],
  ["muralha de leis com integridade imparcial severa de leis", "muralha de leis com integridade imparcial e severa"],
  ["tosses rebeldes de noites", "tosses rebeldes noturnas"],
  ["velhos pajés que curtiam cinzas rituais", "velhos pajés que usavam cinzas rituais"],
  ["expulsa carga acumulada em velhos", "expulsa carga acumulada nos velhos"],
  ["soprando nas encruzilhadas protetoras rurais nas luas", "soprando nas encruzilhadas"],
  ["evitar derivados ressonantes de resinas", "evitar derivados de resina"],
  ["resinas caídas árvores", "resinas caídas das árvores"],
  ["são as lagrimas dos antigos", "são as lágrimas dos antigos"],
  ["defumações tracionais", "defumações tradicionais"],
  ["suco negro concentram", "suco negro concentra"],
  ["defesas com frutos e açúcar no cofre comercial do lar", "frutos com açúcar defendem o cofre do comércio"],
  ["coloração preta ativa defensiva obtida de frutos verdes", "coloração preta defensiva dos frutos verdes"],
  ["couraça facial dos guerreiros", "couraça dos guerreiros"],
  ["Abre caminhos de terra de empregos de lavouras de lojas", "Abre caminhos de emprego na lavoura e nas lojas"],
  ["pondo fruto sob a fronha de deitar na noite de minguante", "pondo fruto sob a fronha em noite de minguante"],
  ["expulsa carga de fígados", "expulsa carga do fígado"],
  ["limpa o corpo do médium de feiras", "limpa o corpo do médium"],
  ["amuleto de moedas fartas no mês calmo", "amuleto de moedas no mês"],
  ["contra ressacas de cachaças rudes", "contra ressaca"],
  ["seiva leitosa que ressumam de cortes", "seiva leitosa que exsuda de cortes"],
  ["alcaloides hancornina cicatrizantes actives", "alcaloide hancornina cicatrizante"],
  ["Forte clareador de mentes, pacificação de sonos, proteção contra perturbações noturnas e dreno de carga de melancolias.", "Clareia mentes, pacifica o sono, protege de perturbações noturnas e drena cargas de melancolias."],
  ["Seus frutos polposos no lar deitando fogueiras com sementes e açúcar chamam abundâncias e moedas.", "Seus frutos no lar e sementes com açúcar no fogo chamam abundância e moedas."],
  ["pondo folhas sob a fronha de deitar na noite", "pondo folhas sob a fronha"],
  ["sorvetes d'ouro", "sorvetes"],
  ["alcaloides anonamina curativos", "alcaloide anonamina"],
  ["desaparecendo e dando espantoso lugar a flores", "desaparecendo e dando lugar a flores"],
  ["limpam o corpo de fiascos direcionados de invejas", "limpam o corpo do peso das invejas"],
  ["couraça de casca espessa e espinhos agulhentos", "couraça de casca espessa e espinhos"],
  ["Abre lucros de lojas rurais de terras", "Abre lucros nas lojas e na terra"],
  ["pondo espinho na bacia de cabeceira de deitar do lar na noite", "pondo espinho na cabeceira"],
  ["perfurações de bicos e bicos graves", "perfurações graves"],
  ["impede cascavéis de quintais", "impede cascavéis nos quintais"],
  ["dores de pernas maciças", "dores de pernas doloridas"],
  ["compostos beta-carotenos", "compostos como o betacaroteno"],
  ["atrai correntes ricas celestas puras de farturas", "atrai correntes de fartura"],
  ["pondo folha sob a fronha de deitar na noite", "pondo folha sob a fronha"],
  ["Espinhos ausentes de cachos carregados de frutos escuros", "Cachos carregados de frutos escuros, sem espinhos"],
  ["vinho moído para tomar bem frio d'ouro", "vinho de bacaba do Pará, para tomar bem frio"],
  ["redes de fibras de buriti", "redes de fibras de bacaba"],
  ["caules recobertos de frentes por espinhos", "caules recobertos por espinhos"],
  ["Frutos globosos verdes pretos quando maduros copiosos", "Frutos globosos, verdes e pretos quando maduros"],
  ["armada de estipes", "conjunto de estipes"],
  ["terrores de cabeceiras pondo espinho sob a fronha de deitar na noite", "terrores noturnos pondo espinho sob a fronha"],
  ["Consumo por decocção de raízes em águas ferventes tomada morna, muito terapêutica.", "Decocção de raízes, tomada morna, muito terapêutica."],
  ["ferimentos mecânicos de peles infecciosos graves", "ferimentos graves e infecção na pele"],
  ["período gravídico de zelo preventor", "gestação"],
  ["alcaloides lantanina actives", "alcaloide lantanina"],
  ["Forte expectorante de peitos e tristezas, desmanche de espíritos encostados mentais zombeteiras e tônico do corpo esplênico.", "Expectorante do peito e das tristezas, desmancha espíritos zombeteiros e tonifica o médium."],
  ["defumações com açúcar desmana ecrégoras rudes de cabeceiras", "defumações com açúcar desmancham cargas rudes da casa"],
  ["xarope caseiro contra tosses e bronquites.", "Xarope caseiro contra tosses e bronquites. Não fazer sem orientação da casa."],
  ["acalmo mental", "calma mental"],
  ["Abre calúnias ruins de vias", "Quebra calúnias"],
  ["O rei das folhas ásperas para combater tosses e peitos fatigados de climas úmidos de invernos.", "Folha forte contra tosses e peitos cansados em clima úmido."],
  ["muda de states", "muda de estados"],
  ["Evitar consumo excessivo continuo sob chás devido à segurança gástrica do fígado tradicional", "Evitar consumo excessivo em chás, por segurança do fígado"],
  ["efeito iminente uterotônico uterino", "efeito uterotônico"],
  ["seiva resinosa que resuda de fissuras", "seiva resinosa que exsuda de fissuras"],
  ["Forte reconstrutor de corpos esburacados por vícios crônicos de mentes voadoras, dreno de melancolias de lutos antigos e restauração de ânimos de trabalhos.", "Reconstrói corpos esgotados por vícios crônicos, drena melancolias de lutos antigos e restaura o ânimo para o trabalho."],
  ["alcaloides jucaina de febres", "alcaloide jucaina"],
  ["limpam o corpo de fiascos de invejas", "limpam o corpo do peso das invejas"],
  ["passar sob pernas doloridas", "passar nas pernas doloridas"],
  ["integridade imparcial severa de leis", "integridade imparcial e severa"],
  ["mentes fatigadas dores", "mentes fatigadas"],
  ["pondo lascas na bacia de cabeceira de deitar do lar na noite", "pondo lascas na cabeceira"],
  ["Forte estimulador de suor espiritual, desobstruções do coroa, destravamento de olhos e visões clarividentes do invisível e ativação de vidas.", "Estimula o suor, desobstrui a coroa e abre olhos e visões clarividentes."],
  ["desentope frestas clarividentes", "abre a clarividência"],
  ["presses altas de olhos irritados", "pressão alta nos olhos"],
  ["visões calmas rudes", "visões calmas"],
  ["pondo folha sob a cabeceira de deitar na noite", "pondo folha sob a cabeceira"],
  ["contra tosses crônicas de idoses", "contra tosses crônicas"],
  ["plantar jaborandi impediam fofocas", "plantar jaborandi impedia fofocas"],
  ["intuição mentais", "intuição"],
  ["correntes do corpo coronário", "correntes da coroa"],
  ["dreno de preguiças rudes", "dreno de preguiça"],
  ["Atrai dinheiros ativos rápidos", "Atrai dinheiro rápido"],
  ["corpo adormecidos", "corpos adormecidos"],
  ["cacau d'ouro", "cacau"],
  ["barreira de frentes vigilantes", "barreira vigilante"],
  ["Atrai imprevistos acordos moedas d'ouro", "Atrai acordos inesperados de moedas"],
  ["mentes cansadas dores", "mentes cansadas"],
  ["pondo sementes sob a cabeceira de dormir na noite", "pondo sementes sob a cabeceira"],
  ["terrores de cabeceiras noturnas", "terrores noturnos"],
  ["preguiças and dores", "preguiça e dores"],
  ["canela and açúcar", "canela e açúcar"],
  ["insônias taquicardias severas", "insônia e taquicardia severa"],
  ["riscos de fones de palpitações e abortos", "risco de palpitações e aborto"],
  ["Forte estimulador de glândulas e corpo adormecidos da garganta, ativação tremenda de comunicações e dreno de fluidos frios bucais.", "Estimula glândulas e garganta, ativa a comunicação e drena fluidos frios da boca."],
  ["potência magnética de falas", "potência da fala"],
  ["medos intelectuais de provas", "medos de provas"],
  ["treme as línguas de crentes", "treme a língua"],
  ["Muito cozida e indicada em papinhas de bebês, evite flores cruas na boca infantis.", "Evitar flores cruas na boca de bebês."],
  ["flores elétricas que tremem deusas", "flores que tremem a língua"],
  ["dores de solas dos dentes", "dores nas gengivas"],
  ["seiva vermelha que resuda de cortes", "seiva vermelha que exsuda de cortes"],
  ["Forte estancador de dores morais profundas do peito e corpo esburacado por lutos", "Estanca dores profundas do peito e do corpo marcado por lutos"],
  ["resuda de seiva vermelha espessa", "seiva vermelha espessa"],
  ["maior coagulador de fendas", "maior fechador de fendas"],
  ["terrores de cabeceiras pondo caroço de uxi sob a fronha do leito na noite", "terrores noturnos pondo caroço sob a fronha"],
  ["Estritamente proibidas corporais de seivas puras na cabeça quente. Tomar do pescoço.", "Banho de seiva pura proibido na cabeça. Tomar do pescoço para baixo."],
  ["incenso de sangre-de-dragão", "incenso de sangue-de-dragão"],
  ["Forte reconstrutor de fígados e estômagos fatigados do invisível do corpo dos médiuns, destravamento de rins paralisados com força por medos de perdas e ativação de cura do corpo de lares.", "Reconstrói fígado e estômago dos médiuns, destrava rins paralisados pelo medo de perdas e ativa a cura."],
  ["chamam dinheiros e limpam poeiras de fiascos da caminhada", "chamam dinheiro e limpam a poeira da caminhada"],
  ["contra diarreias infantis de matas", "contra diarreias"],
  ["Muito cozida e indicada em papinhas de bebês, evite caroços duros na boca infantis.", "Evitar caroços duros na boca de bebês."],
  ["Forte reconstrutor de fígados e estômagos cansados de fiascos no invisível, destravamento de rins paralisados com força por medos de perdas e ativação de curas.", "Reconstrói fígado e estômago cansados, destrava rins paralisados pelo medo de perdas e ativa a cura."],
  ["Muito cozida e indicada em sucos de bebês, evite sementes duras na boca infantis.", "Evitar sementes duras na boca de crianças."],
  ["geleias d'ouro", "geleias"],
  ["bagas vermelhas pretas", "bagas vermelhas e pretas"],
  ["Forte liberador de rancores do baço-fígado, dreno de melancolias de lutos antigos e abertura fenomenal espiritual de moedas e trânsitos.", "Libera rancores, drena melancolias de lutos antigos e abre caminho para moedas e movimento."],
  ["atrai correntes ricas celestas puras com carinho", "atrai fartura com carinho"],
  ["armada de folhas", "conjunto de folhas"],
  ["move fetiches e poeiras de mentes", "move poeiras da mente"],
  ["Abre velocidade de ventos novos caminhos comerciais rústicos", "Abre novos caminhos comerciais"],
  ["Atrai farturas e dinheiros", "Atrai fartura e dinheiro"],
  ["terrores de cabeceiras pondo folhas sob a fronha do leito", "terrores noturnos pondo folhas sob a fronha"],
  ["contra diarreias infantis e estômagos dolosos dotes", "contra diarreias e dores de estômago"],
  ["possesses baga de sangue doce de Oyá divina", "possui baga de sangue doce"],
  ["tronco nodoso das quali brotam flores", "tronco nodoso dos quais brotam flores"],
  ["polpa banca doce", "polpa branca doce"],
  ["casca negra dos frutos oleosa e tronco contêm antocianinas de pigmento negro actives", "casca negra dos frutos e do tronco contêm antocianinas"],
  ["Forte clareador e limpador de mentes, dreno de melancolias e dores do baço-fígado e abertura de vitalidade.", "Clareia e limpa mentes, drena melancolias e abre vitalidade."],
  ["Seus banhos brilham o corpo contra calunias e dam proteções de feiras.", "Seus banhos fazem o corpo brilhar contra calúnias e dão proteção."],
  ["capacidade de geração de polpas ricas sobre a garganta", "capacidade de doçura sobre a garganta"],
  ["drupas sagrada de mães", "drupa sagrada das mães"],
  ["Forte clareador e limpador de mentes, harmonização fina de casais em fúrias e dreno de carga de melancolias.", "Clareia e limpa mentes, harmoniza casais em fúria e drena cargas de melancolias."],
  ["contra aftas doloridas bucais de noites cansadas sertanejas", "contra aftas doloridas"],
  ["transmuta calunias graves em doçura e conformidades", "transmuta calúnias graves em doçura"],
  ["reconciliação de corações rompidos e perdões de mentes cansadas conjugais", "reconciliação de corações rompidos e perdão no casal"],
  ["dores de estômagos de fiascos ruins", "dores de estômago"],
  ["terrores de cabeceiras pondo vagem sob a fronha de deitar na noite", "terrores noturnos pondo vagem sob a fronha"],
  ["folhas armed de espinhos", "folhas armadas de espinhos"],
  ["bromeína béquica expectorante ativa", "bromeína expectorante"],
  ["Forte estancador de dores e fendas, dreno de melancolias de lutos antigos e blindagem férrea espinhosa contra correntes de invejas de concorrências.", "Estanca dores e fendas, drena melancolias de lutos antigos e blinda contra invejas de concorrentes."],
  ["limpam o corpo do corpo de cargas ruins", "limpam o corpo de cargas ruins"],
  ["armada de folhas em punhais de ganchos", "folhas como punhais de ganchos"],
  ["O rei dos xaropes para combater tosses e peitos cansados", "Xarope forte contra tosses e peitos cansados"],
  ["terrores de cabeceiras pondo folha sob a fronha de dormir na noite", "terrores noturnos pondo folha sob a fronha"],
  ["Consumo por decocção de xaropes tomada morna, muito terapêutica.", "Xarope tomado morno, muito terapêutico."],
  ["arranhaduras inflamatórias graves clínicas infecciosas locais", "arranhões graves e infecção local"],
  ["frutos verdes cruas", "frutos verdes crus"],
  ["ricos dotes de cera vegetal", "ricos teores de cera vegetal"],
  ["Forte protetor e estruturador de corpo, repressão de carga e fluidos frios, blindagem de residências e abertura de caminhos de riquezas de caminhos.", "Protege e estrutura o corpo, reprime cargas e fluidos frios, blinda residências e abre caminhos de riqueza."],
  ["destravam rins de mentes assustadas dores", "destravam rins e mentes assustadas"],
  ["folhas ceras e maior limpando frestas de poeiras psíquicas", "folhas enceradas e limpa poeiras psíquicas"],
  ["pernas inchadas dores de frios", "pernas inchadas e dores do frio"],
  ["pondo folha sob a fronha de dormir na noite", "pondo folha sob a fronha"],
  ["expulsa carga de cemitérios", "expulsa cargas de cemitério"],
  ["zelo uterino", "prevenção"],
  ["alimentos and chips", "alimentos e chips"],
  ["ricos dotes de laurina e amidos actives", "ricos teores de laurina e amidos"],
  ["chamam abundâncias de moedas ricas", "chamam abundância de moedas"],
  ["beber contra dores de estômagos.", "Beber contra dores de estômago. Não ingerir sem orientação da casa."],
  ["dores inflamatórias dores de fiascos", "dores inflamatórias"],
  ["pondo folha sob a fronha de dormir na noite de minguante", "pondo folha sob a fronha em noite de minguante"],
  ["dote de mães protetoras espiritual", "dom das mães protetoras"],
  ["moedas fartas no mês calmo", "moedas no mês"],
  ["copa coroada por cinza palmados alongados", "copa coroada por folhas palmadas alongadas"],
  ["frutos arroxeados pretos cobrem espádices pendulares", "frutos arroxeados cobrem espádices pendulares"],
  ["desobstruem fígados espirituais de mediunidade travada", "desobstruem o fígado e a mediunidade travada"],
  ["cera de juçara", "juçara"],
  ["Forte estimulador de vitalidade física, dreno de fadigas psíquicas crônicas do corpo de médiunscansados e abertura fenomenal espiritual de corrente espiritual.", "O óleo da polpa é ligado à vitalidade e ao alívio do cansaço do médium."],
  ["Forte estimulador de vitalidade física, dreno de fadigas psíquicas crônicas do corpo de médiuns cansados e abertura fenomenal espiritual de corrente espiritual.", "A polpa escura é ligada à vitalidade e ao alívio do cansaço do médium."],
  ["Forte estimulador de vitalidade física, dreno de fadigas psíquicas crônicas do corpo de médiuns cansados e abertura fenomenal espiritual de corrente espiritual rústicas.", "As amêndoas e o mesocarpo são ligados à vitalidade e ao alívio do cansaço do médium."],
  ["força quente de atração e magnetismo pessoal, estimulando a coragem de agir e clareando o mental", "Força quente de atração e magnetismo pessoal, estimulando a coragem de agir e clareando a mente"],
  ["insights mediúnicos limpos", "intuições mediúnicas limpas"],
  ["firmeza no mente e percepção", "firmeza na mente e na percepção"],
  ["nos corpo e instinto do médium", "no corpo do médium"],
  ["restaurador de correntes do corpo desgastadas", "restauradora do corpo desgastado"],
  ["energia do Sol de prosperidade", "energia do Sol, prosperidade"],
  ["depurador e desobstruidor", "depuradora e desobstruidora"],
  ["corrente espiritual de histeria", "correntes de histeria"],
  ["fantasmas rasteiros doentes", "espíritos encostados"],
  ["elimina entupimentos etéricos nos corpo ginecológicos e urinários, harmonizando águas rítmicas", "elimina entupimentos ginecológicos e urinários e harmoniza as águas internas"],
  ["memórias doentias familiares de cativeiros", "memórias doentias da família"],
  ["ajuda concreta a quem precisa mansa e amparo protetor de mães", "ajuda mansa e amparo protetor de mães"],
  ["Dreno de carga de perdas físicas, feridas crônicas e traumas antigos de longas décadas sofridas, restaurando vigor estritamente enraizado", "Drena cargas de perdas, feridas crônicas e traumas de décadas de sofrimento, restaurando vigor enraizado"],
  ["sementes assopradas diante portas", "sementes sopradas diante de portas"],
  ["ceia de deitar", "hora de deitar"],
  ["dreno ácido-quente de cargas pesadas parasitárias agressivas", "dreno quente de cargas pesadas e agressivas"],
  ["invejas sexuais criminosas", "invejas pesadas"],
  ["higienizador de canais bronquiopulmonares etéricos", "limpa brônquios e pulmões"],
  ["ferramentas rituais metálicas curadoras", "ferramentas rituais metálicas"],
  ["corrente espiritual negras", "correntes negras"],
  ["defesas do corpo brilhando a contra perdas de sortilégios", "defesas do corpo contra perdas e sortilégios"],
  ["higienizador de carga de estagnações em pulmões etéricos", "limpa cargas estagnadas nos pulmões"],
  ["folhas em foices com carvão", "folhas com carvão"],
  ["trunfos contrários", "trabalhos contrários"],
  ["feituras sepulcrais", "feitiçarias de cemitério"],
  ["movimentador de correntes estagnadas por preguiça e conformismo doméstico insolúvel", "movimenta correntes estagnadas por preguiça e conformismo"],
  ["frescor do corpo de mansas intuições, desatando pequenos nós do corpo", "frescor ao corpo e intuições mansas, desatando pequenos nós"],
  ["folhas frescas cozidas ou murchas secas em brasas mansas perfuma imperturbável", "defumação das folhas secas em brasas perfuma e acalma"],
  ["dam férrea e imperturbável sustentação mediúnica calejada", "dão sustentação mediúnica firme"],
  ["flores ricas aromáticas", "flores aromáticas"],
  ["pacificador mental", "pacificadora mental"],
  ["flores maceladas", "flores maceradas"],
  ["travesseiros rituais de sementes", "travesseiros de sementes"],
  ["movimentador e dilatador de canais do corpo cansados por longas paralisias financeiras", "movimenta e abre canais do corpo cansados por paralisias financeiras"],
  ["Apaziguador potente de discussões e desfaz casamentos rompidos", "Apazigua discussões e refaz casamentos rompidos"],
  ["efervescências psíquicas perigosas que causam dores lombares de estresses", "agitação que causa dores lombares de estresse"],
  ["quartos de deitar", "quartos"],
  ["elevação transcendental, desfaz carga acumulados em cemitérios", "eleva, desfaz cargas acumuladas em cemitérios"],
  ["fantasmas doentes", "espíritos encostados"],
  ["angústias secas", "angústias"],
  ["colunas tensas", "coluna tensa"],
  ["amaciam o corpo machucada pelas invejas", "amaciam o corpo machucado pelas invejas"],
  ["banidor mecânico contra feitiços de amarração direcionados, quebra de pragas de sotaques de vizinhos", "bane feitiços de amarração e quebra pragas e falas de vizinhos"],
  ["Galas ou cascas de troncos secas", "Galhos ou cascas secas"],
  ["expelem carga de invejas", "expelem cargas de invejas"],
  ["pequenos carga estagnados de caminhos de estradas", "pequenas cargas estagnadas dos caminhos"],
  ["pós de apego ou rebatimento", "pós de proteção e rebatimento"],
  ["canais mentais exaustos", "mente exausta"],
  ["clareador intuitivo de caminhos", "clareia a intuição dos caminhos"],
  ["cansaços de pernas cansadas de longas andanças de matas rudes", "cansaço das pernas de longas andanças"],
  ["coroa cósmica da prosperidade honesta e fartura contínua de moedas e prestígios imperturbáveis", "coroa da prosperidade honesta, fartura contínua de moedas e prestígio"],
  ["sementes coroadas de drupas são mascadas", "sementes são mastigadas"],
  ["para ter riquezas", "para ter riqueza"],
  ["toxinas de dores cutâneas causadas por carga de ciúmes acumulados", "alivia dores e inflamações de pele causadas por ciúmes acumulados"],
  ["febres invisíveis espirituais de crianças doentias", "febres de crianças doentes"],
  ["depurador de poeiras sanguíneas etéricas crônicas", "depura o sangue e desfaz demandas de enfermidades"],
  ["dão uma paciência", "dão paciência"],
  ["banidor de dores articulares e lombociatalgias etéricas causadas por pragas doentes", "bane dores articulares e lombares causadas por pragas"],
  ["raizes tuberosas fatiadas finas secas em pós rituais sagram as tronqueiras protetoras rurais de chãos frios", "raízes fatiadas e secas, em pós rituais, firmam tronqueiras"],
  ["Apaziguador de corações infantis ansiosos, dissolve medos imaginários de escuros", "Apazigua corações infantis ansiosos e dissolve medos do escuro"],
  ["flores amparadas sob as rezas de mães garantem calmas noitadas", "flores com rezas de mães garantem noites calmas"],
  ["maiores correntes de defesa imunológica contra invasões microbiológicas de cargas pesadas", "uma das maiores defesas contra cargas pesadas"],
  ["brilhando a contra invejas", "brilhando contra invejas"],
  ["amortece com maestria cansaços decorrentes de estresses contínuos de lutos", "amortece cansaços de estresse e lutos"],
  ["pós assoprados", "pós soprados"],
  ["sono calmo no quarto dos desesperados", "sono calmo aos desesperados"],
  ["varredor de cargas pesadas parasitárias agressivas", "varre cargas pesadas e agressivas"],
  ["varrer mecanicamente e ritmadamente", "varrer"],
  ["força mansa de refrigeração do corpo leve", "Força mansa que refresca o corpo"],
  ["depurador do corpo, dissolve poeira escura de fofocas e desintoxica canais ginecológicos", "depura o corpo, dissolve a poeira das fofocas e desintoxica o ventre"],
  ["raizes cozidas em infusões de banhos dão couraça protetora contra pragas e de invejas", "raízes cozidas em banhos dão couraça contra pragas e invejas"],
  ["despertador e dilatador do boca do estômago", "desperta e abre a boca do estômago"],
  ["rizomas de raízes são ralados", "rizomas são ralados"],
  ["fôlego de vitórias de lides de lojas comerciais", "fôlego para vencer nas lojas"],
  ["pó assoprado no primeiro dia do mês diante da porta chamando dinheiros", "pó soprado no primeiro dia do mês diante da porta, chamando dinheiro"],
  ["rompedor de amarras parasitárias mentais severas colocadas no mental", "rompe amarras mentais severas colocadas na mente"],
  ["espíritos encostados parasitários de costas", "espíritos encostados das costas"],
  ["vigor de pernas cansadas e dores de juntas de médiuns exaustos de lodos", "vigor das pernas cansadas e alívio das dores nas juntas de médiuns exaustos"],
  ["direcionador forte de caminhos", "direciona e abre caminhos"],
  ["direcionador forte de parcerias mansas", "atraindo parcerias mansas"],
  ["depurador de pulmões etéricos, de imenso poder de romper amarras de cativeiros silenciosos de espíritos encostados", "depura pulmões e rompe amarras e cativeiros de espíritos encostados"],
  ["mente e a percepção e o estômago psíquico irritado por excessos de fofocas ou raivas de rua", "mente, percepção e estômago irritado por fofocas e raivas da rua"],
  ["amansando cansaços de rins", "amansando rins cansados"],
  ["demandas de solidões de deitar", "demandas de solidão"],
  ["pós de magnetismo de deitar", "pós de magnetismo"],
  ["higienizador renal etérico por excelência, dissolve a poeira escura de medos velhos", "limpa os rins e dissolve a poeira de medos velhos"],
  ["banhos ritos com folhas amparados por pensamentos de misericórdias limpam canais pélvicos cansados", "banhos rituais com folhas limpam a pelve cansada"],
  ["banidor de espíritos encostados parasitários de camas de deitar de médiuns em pânico", "bane espíritos encostados das camas de médiuns em pânico"],
  ["expulsa com violência calúnias e fiascos residenciais", "expulsa calúnias da casa"],
  ["expele carga agressivos de invejas profissionais acumulados", "expele cargas agressivas de invejas profissionais acumuladas"],
  ["banhos ritos com cascas dão dinamismo atrativo", "banhos rituais com cascas dão dinamismo"],
  ["desatador de nós crônicos espirituais (amarras de fofocas carnais e casamentos falidos por pragas)", "desata nós espirituais, amarras de fofocas e casamentos falidos por pragas"],
  ["banhos ritos da quaresma quebram demandas enterradas com terra rústica", "banhos rituais na quaresma quebram demandas enterradas"],
  ["vias urinárias etéricas", "vias urinárias"],
  ["amaciam as colas de cabeceiras de deitar de idosos", "banhos suaves que acalmam idosos na hora de deitar"],
  ["depurativo de poeiras de demandas escuros familiares de senzalas", "depura poeiras de demandas familiares antigas"],
  ["raizes cozidas sagram as correntes na quaresma", "raízes cozidas firmam as correntes na quaresma"],
  ["couraça de ferro armamentista mais potente contra feitiçarias enterradas brutais de caminhos", "couraça de ferro mais potente contra feitiçarias enterradas nos caminhos"],
  ["banidor de carga de ciúmes acumulados no invisível doméstico de vizinhanças", "bane cargas de ciúmes acumulados na vizinhança"],
  ["banhos externos com cascas e brasas e fumaças purificantes", "banhos externos e defumação purificante"],
  ["dreno drástico combativo contra carga de estragos de micoses e sarnas etéricas em pernas cambas", "drena cargas de micoses e sarnas nas pernas"],
  ["folhas maceradas rústicas em álcool", "folhas maceradas em álcool"],
  ["flores aromáticas rasteiras amparados sob as preces sagram a coroa", "flores aromáticas com preces firmam a coroa"],
  ["depurador de velhos cansaços bronquiais etéricos decorrentes de dores mentais de cativeiros", "depura velhos cansaços dos brônquios, vindos de dores e cativeiros"],
  ["macerado em água dão uma barreira", "macerado em água dá uma barreira"],
  ["clareza fluídica de paz", "clareza e paz"],
  ["sintonizam a coroa com corrente espiritual de mansa harmonia", "sintonizam a coroa em harmonia mansa"],
  ["exponencial absoluto de maior regência de doçura, harmonia e atração angelical pura na coroa", "maior força de doçura, harmonia e atração pura na coroa"],
  ["banhos de flores na lua cheia atraem autoestima e reconciliam casais", "banhos de flores na lua cheia atraem autoestima e reconciliam casais"],
  ["contra feitices", "contra feitiços"],
  ["ganchos terríveis (frutos cortantes) em pós rituais lacram", "ganchos em pós rituais firmam"],
  ["enraíza o mental disperso", "enraíza a mente dispersa"],
  ["sintonizando com deuses antigos do Tempo", "sintonizando com os antigos"],
  ["folhas imensas digitadas cozidas em banhos dão uma blindagem imperturbável de coroa", "folhas imensas cozidas em banhos dão blindagem firme à coroa"],
  ["amansador de espíritos encostados hostis fúteis e cortador de cargas e poeira de quebrantos infantis", "amansa espíritos encostados hostis e corta cargas e poeira de quebranto infantil"],
  ["discusses fúteis", "discussões fúteis"],
  ["dilatador do corpo, sintoniza a mente com farturas douradas", "abre o corpo e sintoniza a mente com fartura dourada"],
  ["rebate fiascos de concorrentes", "rebate ataques de concorrentes"],
  ["vaso imponente à esquerda do portão contendo terra preta úmida protetora", "vaso à esquerda do portão, com terra preta úmida"],
  ["dreno de carga de perdedores e invejas escolares diárias, quebrando demandas de fofocas contras", "drena cargas e invejas do dia a dia, quebrando demandas e fofocas contrárias"],
  ["higienizador de carga de estômagos esgotados por pragas, desobstruindo pequenos demandas", "limpa cargas de estômagos esgotados por pragas e desobstrui pequenas demandas"],
  ["apaziguador de tormentas psíquicas, dreno de fobias decorrentes de crises financeiras de deitar", "apazigua tormentas psíquicas e drena fobias de crises financeiras"],
  ["cascas cozidas de tronco secas", "cascas secas cozidas"],
  ["neutralizador de magias pesadas de amarração cruzadas", "neutraliza magias pesadas de amarração"],
  ["suco cáustico saponino", "suco cáustico"],
  ["rainha da quebra e desintegrador imediato de magias cruzadas pesadas", "rainha da quebra, desintegra magias cruzadas pesadas"],
  ["quebram os fiascos e redefinem caminhos", "quebram demandas e redefinem caminhos"],
  ["cristalizações mentais rígidas, dores de mágoas ancestrais não digeridas e culpas calcificadas rudes localizadas na corrente etérica", "rigidez mental, dores de mágoas antigas e culpas calcificadas"],
  ["banho de abafamento morno para refrigeração profunda do médium fustigado", "banho morno para refrescar o médium fustigado"],
  ["guardião absoluto dos sete portões do, de imenso poder", "guardião dos sete portões, de imenso poder"],
  ["folhas secas na carteira garantem moedas guardadas", "folhas secas na carteira garantem moedas guardadas"],
  ["condutora e transmutadora de corrente espiritual através de fumaças sagradas", "conduz e transmuta correntes pela fumaça sagrada"],
  ["folhas secas picadas em fardos de fumo de corda dão fumaças e sopros desintegrando parasitas de corpo", "folhas secas em fumo de corda dão fumaça e sopros que desintegram cargas do corpo"],
  ["movimentadora e cortadora de invejas assassinas e pragas de sotaques de vizinhos, com ventos quentes de proteção", "movimenta e corta invejas pesadas e pragas de falas de vizinhos, com ventos quentes de proteção"],
  ["fatiada longitudinalmente na água fria para banhos rituais rudes às quartas-feiras de tormentas", "fatiada na água fria para banhos rituais às quartas-feiras"],
  ["atendimentos calejantes", "atendimentos pesados"],
  ["banhos ritos", "banhos rituais"],
  ["cortando reza brava contra.", "cortando reza brava feita contra a pessoa."],
  ["ativadora de canais mentais, higieniza os pulmões etéricos de poeiras de fofocas de lutos", "ativa a mente e limpa os pulmões de poeiras de fofocas e lutos"],
  ["defumações de alta harmonia de lares tradicionais", "defumações de harmonia para o lar"],
  ["rompedor mecânico de invejas assassinas de vizinhos e dreno de males doentes de deitar de médiuns", "rompe invejas pesadas de vizinhos e drena males de médiuns"],
  ["galho atrás da orelha direita ou sapatos à noite afugenta corrente espiritual de quebrantos", "galho atrás da orelha ou no sapato à noite afugenta quebrantos"],
  ["rachaduras fluídicas no corpo espiritual", "rachaduras no corpo"],
  ["fluxos receptivos e doadores", "fluxos de receber e dar"],
  ["protege contra fluidos mentais corrosivos de frustração coletiva, blindando o corpo coronário e frontal contra corrente espiritual de escravidão de ideias", "protege contra frustração coletiva, blindando coroa e frente contra escravidão de ideias"],
  ["decocção das cascas frescas e lavagem rítmica da cabeça auxilia a pacificar", "decocção das cascas em lavagem da cabeça pacifica"],
  ["atratividade", "atração"],
  ["imanta os ambientes domésticos de fartura de negócios", "atrai fartura de negócios para a casa"],
  ["senso estético", "sentido estético"],
  ["soprar na fresta de caixas comerciais atrativas de moedas em moedas no invisível diário", "soprar nas caixas do comércio para atrair moedas"],
  ["magias invejosas de vizinhanças secas de afeto, transformando em fortaleza interior", "magias de inveja da vizinhança, transformando em fortaleza interior"],
  ["folhas secas ou ramos batem sacudimentos rústicos de descarrego pesado sob o sol da tarde nos terreiros sertanejos", "folhas secas ou ramos servem em sacudimentos de descarrego pesado nos terreiros"],
  ["força telúrica de purificação do sangue fluídico mental do médium", "força da terra que purifica sangue e mente do médium"],
  ["sustentação estrutural férrea", "sustentação firme"],
  ["refrigera as coroas mentais cansadas, desmanchando nós de ansiedade extrema crônica e sintonizando a glândula pineal", "refresca coroas cansadas, desmancha nós de ansiedade e sintoniza a intuição"],
  ["pesadelos recorrentes causados de assédios no lar", "pesadelos recorrentes causados por assédios no lar"],
  ["varredor mecânico e etérico de resíduos espirituais estagnados ao nível do chão, limpando as pegadas psíquicas ruins", "varre resíduos estagnados no chão e limpa pegadas ruins"],
  ["folha de refrigério e equilíbrio da coroa espiritual", "folha de refresco e equilíbrio da coroa"],
  ["banhos com folhas aquecidas em água silenciosamente trazem profunda estabilidade no adormecer", "banhos com folhas em água morna trazem estabilidade ao adormecer"],
  ["transmutação de corrente espiritual de inveja acumuladas de trabalho e comércio", "transmuta invejas acumuladas do trabalho e do comércio"],
  ["queima com cascas de alho na fumaça limpa o ar doméstico saturado por disputas", "queima com cascas de alho limpa o ar da casa saturado por disputas"],
  ["abertura de horizontes existenciais obscuros, trazendo a firmeza Solar de esperança médiuns vitimizados por deprimentes pensamentos repetitivos", "abre horizontes obscuros e traz firmeza e esperança a médiuns presos em pensamentos repetitivos"],
  ["água banhada na energia do Sol da manhã com suas folhas frescas de chuva-de-ouro imanta a pessoa de autoestima vigorosa", "água com folhas frescas ao sol da manhã levanta a autoestima"],
  ["irritações estomacais psíquicas acumuladas por raivas caladas em silêncios forçados de famílias coléricas", "irritações do estômago por raivas caladas"],
  ["banhos frescos de imersão de serralha amansam rebeldias viscerais destemperadas que de outra forma atrairiam espíritos encostados brigões", "banhos frescos amansam rebeldias que atrairiam espíritos brigões"],
  ["espíritos encostados mentais disfarçados de falsos mestres, restabelecendo a firmeza meditativa do médium na roça", "espíritos disfarçados de falsos mestres, restabelecendo a firmeza do médium"],
  ["banhos mornos do pescoco para baixo para acalmar reumatismos fluídicos que doem nas cruzes das costas", "banhos mornos do pescoço para baixo para acalmar reumatismos que doem nas costas"],
  ["auto-respeito amoroso", "autorrespeito no amor"],
  ["paz doméstica de raças", "paz doméstica"],
  ["espalhado fresco ao redor rituais e banhos atrai a doçura e afasta a deprimente frieza de pensamentos de pobreza", "espalhado fresco em rituais e banhos, atrai doçura e afasta a frieza dos pensamentos de pobreza"],
  ["regenerador e soldador de contusões fluídicas severas sofridas após sobressaltos, traumas corporais ou sustos graves de vidas cotidianas", "regenera contusões severas de sobressaltos, traumas e sustos"],
  ["macerada em álcool rústico por 21 dias rituais de consagração de fogueiras, serve para embalsamar o corpo do médium pós-trabalhos longos", "macerada em álcool por 21 dias, serve para passar no corpo depois de trabalhos longos"],
  ["banhos de abafamento das folhas frescas perfumadas refrescam e purificam a coroa mediúnica exausta", "banhos das folhas frescas refrescam e purificam a coroa exausta"],
  ["reconstrutor do corpo, regenerando cicatrizes fluídicas e reequilibrando a energia vital corporal", "reconstrói o corpo, regenera cicatrizes e reequilibra a força vital"],
  ["folhas frescas dispostas sob o travesseiro para pacificar e afastar pesadelos sob espírito encostado mental grave", "folhas frescas sob o travesseiro afastam pesadelos e espírito encostado"],
  ["filtro e drenador de impurezas espirituais ao nível do boca do estômago", "filtra e drena impurezas na boca do estômago"],
  ["decocção fria para banhos de descarrego das vias linfáticas corporais periféricas", "decocção fria para banhos de descarrego do corpo"],
  ["purificação violenta de canais estomacais psíquicos cansados de sugar e digerir amarguras ou traições alheias recorrentes", "purifica o estômago cansado de digerir amarguras e traições"],
  ["combatem purulências espirituais e espíritos encostados que orbitam o corpo por simbiose de vícios", "combatem espíritos encostados presos ao corpo pelos vícios"],
  ["reerguedor espiritual e tônico do pavilhão do corpo do buscador, eliminando a fraqueza mítica causada por desespero espiritual continuado", "reergue e tonifica o corpo de quem busca, eliminando a fraqueza de desespero continuado"],
  ["fumaça cinzenta rústica que desobstrui vias aéreas psíquicas travadas", "fumaça que desobstrui vias aéreas travadas"],
  ["letargia ou desânimo existencial profundo, restaurando a energia sexual (vital) primordial e acendendo a centelha do querer e de perseverança", "letargia e desânimo profundo, restaurando a energia vital e acendendo querer e perseverança"],
  ["infusão rústica fria serve para lavar as articulações contra friagens espirituais crônicas e revigoramento motor", "infusão fria para lavar articulações contra friagens e revigorar o corpo"],
  ["campo afetivo de atração, pacificando as tristezas crônicas de solidão deitadas nas profundezas psíquicas da alma humana", "atração afetiva, pacificando tristezas crônicas de solidão profunda"],
  ["aumentar o poder de encantamento e beleza no invisível", "aumentar encanto e beleza"],
  ["adaptógeno místico que reorganiza o corpo diante de esgotamento espiritual prolongado, restaurando a força telúrica do buscador", "reorganiza o corpo diante de esgotamento prolongado, restaurando a força de quem busca"],
  ["macerado de suas raízes vigorosas limpa e estabiliza vasos sagrados e de coroa cansada", "macerado das raízes limpa e estabiliza a coroa cansada"],
  ["calmante e refrigerador de corrente espiritual domésticas turbulentas", "calmante que refresca correntes domésticas turbulentas"],
  ["insônia espiritual e pesadelos repetitivos de assédio espiritual", "insônia e pesadelos repetitivos"],
  ["inspirador divinal de coragem, eliminando a timidez paralisante e o medo invisível que impede o médium de ajudar quem precisa com ato concreto", "inspira coragem, eliminando timidez e medo que impedem o médium de agir"],
  ["limpa as corrente espiritual de pânico doméstico e imanta corações abatidos de vigor solar", "limpa correntes de pânico doméstico e levanta corações abatidos"],
  ["inércia fria mental e incentivando a produtividade farta", "inércia mental, incentivando a produtividade"],
  ["boa ventura e atração comercial no invisível diário", "boa sorte e atração comercial"],
  ["imã restaurador de correntes vitais, banindo estagnações de cansaço acumuladas de contatos e restabelecendo o fluxo de renovação do corpo profunda", "restaura forças, banindo cansaço acumulado de contatos e restabelecendo a renovação do corpo"],
  ["absorvedora absoluta de negatividades e males infecciosos flutuantes nos ambientes de doentes", "absorve negatividades e males nos ambientes de doentes"],
  ["absorvem carga espirituais e devem ser descartadas ritualmente na calunga ou terra virgem pela manhã", "absorvem cargas e devem ser descartadas na terra pela manhã"],
  ["forte e firmeza expansor do corpo do buscador, dissolvendo pragas de deprimentes pensamentos frios e imantando o corpo com ondas de ouro puro solar", "expande o corpo de quem busca, dissolvendo pensamentos frios e imantando o corpo de ouro solar"],
  ["traçar símbolos rituais de atração nos terreiros rústicos", "traçar símbolos de atração nos terreiros"],
  ["combustível de descarrego drástica e proteção cortante", "descarrego drástico e proteção cortante"],
  ["dispostos ao redor rituais atuam como fuzil de fogo que rebate espíritos zombaria doentios", "dispostos ao redor do ritual, rebatem espíritos zombeteiros"],
  ["desperta de modo abrupto o corpo mentais entorpecidos por desespero espiritual continuado", "desperta corpo e mente entorpecidos por desespero continuado"],
  ["trazendo mansa reviravolta mística rápida", "trazendo reviravolta mansa e rápida"],
  ["merecimento sagrado de riquezas", "merecimento de riqueza"],
  ["magnetismo de afetividade e cura profunda no invisível", "magnetismo afetivo e cura profunda"],
  ["frieza meditativa do médium solitário", "frieza do médium solitário"],
  ["infusão das folhas secas serve de banhos revigorantes corporais nas segundas-feiras no invisível gaúcho ou sertanejo", "infusão das folhas secas serve em banhos revigorantes nas segundas-feiras"],
  ["corpo mental e emocional", "mente e emoção"],
  ["macerado in licores tradicionais de terreiros para saudações de Malandros no invisível", "macerado em licores tradicionais de terreiro para saudações de Malandros"],
  ["capacidade filtradora de resíduos fluídicos pesados que aderem nas costas (corpo Dorsal) causados por invejas veladas de concorrentes cotidianos", "filtra resíduos pesados que aderem às costas, causados por invejas veladas"],
  ["banhos de suas ramagens amassadas escoam e filtram demandas na terra úmida para a terra úmida", "banhos das ramagens amassadas escoam e filtram demandas para a terra úmida"],
  ["ação de exorcismo e corte agressivo de baixíssimas forças (esqueletos, cargas mentais e sanguessugas de energia). Rompe as cascas do corpo de simbiose espiritual patológica e vampirismo psíquico crônico.", "Corta forças baixas, cargas mentais e sanguessugas de energia; rompe simbiose espiritual e vampirismo crônico do corpo."],
  ["palha desidratada serve para desobstruções ricas de corrente espiritual de inveja violenta através da defumação de alta carga", "palha seca serve em defumação forte contra inveja violenta"],
  ["atua de modo espetacular na suavização das agitações mentais e psíquicas de médiuns fatigados, trazendo mansa pacificação e abertura para sonhos proféticos doces", "suaviza agitações de médiuns fatigados, trazendo pacificação e sonhos proféticos"],
  ["banho rústico imantador de doçura", "banho que atrai doçura"],
  ["força de corte e descarrego severa, que quebra de imediato amarras psíquicas inferiores", "força de corte e descarrego severo, que quebra amarras psíquicas"],
  ["blindagem do pavilhão etérico contra medos de abandono existencial ou desvios de trajetórias de vida na terra", "blindagem contra medos de abandono e desvios de caminho"],
  ["fumaça telúrica rústica de proteção que barra a aproximação de espíritos encostados perdidos de estradas escuras", "fumaça de proteção que barra espíritos encostados perdidos nas estradas"],
  ["ação depuradora que fuzila as amarras e cargas espirituais mais profundas associadas a heranças familiares ancestrais difíceis", "ação depuradora que corta amarras e cargas profundas de heranças familiares difíceis"],
  ["banho folclórico de suas hastes amassadas limpa dores corporais persistentes teoricamente causadas por demandas espirituais pesadas direcionadas", "banho das hastes amassadas limpa dores corporais causadas por demandas pesadas"],
  ["escudo do corpo impenetrável, rebatendo vampirização psíquica crônica de pessoas sugadoras e reerguendo a dignidade vital", "escudo impenetrável, rebatendo vampirismo crônico de pessoas sugadoras e reerguendo a dignidade"],
  ["banhos de abafamento da casca seca amarga blindam o boca do estômago contra ataques diários e estresses exaustivos de comércios turbulentos", "banhos da casca amarga blindam a boca do estômago contra ataques e estresse do comércio"],
  ["drena e queima instantaneamente carga grudados no corpo de médiuns e terreiros, paralisando investidas trevosas", "drena e queima cargas grudadas no corpo de médiuns e terreiros, paralisando investidas"],
  ["utilizado cruzes em sacudimentos de descarrego para desmanchar demandas de feto ou inveja crônica", "usada em cruz nos sacudimentos para desmanchar demandas e inveja crônica"],
  ["ramos batidos perto de fogueiras rituais nos terreiros para libertação imediata de feitiçarias", "ramos batidos perto das fogueiras para libertar de feitiçarias"],
  ["absorvedora de cargas e negatividades ambientais; folhas agem como esponjas magnéticas, sugando discórdias e resíduos de mágoas e as fixando no solo", "absorve cargas e negatividades do ambiente; folhas sugam discórdias e resíduos de mágoas e os fixam no solo"],
  ["amarradas na sola dos pés de médiuns exaustos para chupar a quentura de fadigas espirituais persistentes", "amarradas nas solas dos pés de médiuns exaustos para puxar a quentura da fadiga"],
  ["cicatrizador psíquico extraordinário de dores emocionais de humilhações do passado. Reorganiza e costura os buracos do corpo que sangram por palavras duras recebidas.", "Cicatriza dores emocionais de humilhações passadas e costura buracos do corpo abertos por palavras duras."],
  ["limpeza forte brutal de choque, estourando cascas de espíritos encostados pesadas cristalizadas por dezenas de anos e repelindo ataques vampíricos imediatos de tronqueiras adversas", "limpeza forte de choque, estourando cascas pesadas cristalizadas por dezenas de anos e repelindo ataques imediatos"],
  ["ramos colocados secos atrás do portal de entrada principal das casas ou no teto das tronqueiras para desintegrar em pleno ar as más intenções de visitas falsas", "ramos secos atrás da porta principal ou no teto das tronqueiras desintegram más intenções de visitas falsas"],
  ["fortalecimento do macho-fera", "fortalecimento e reconquista de força pessoal"],
  ["clarear o campo", "clarear o caminho"],
  ["limpar o campo", "limpar o caminho"],
  ["Chá de carqueja para o fígado.", "Chá de erva-de-bugre para o fígado. Não ingerir sem orientação da casa."],
  ["Chá de alecrim-de- para inflamações.", "Chá de alecrim-de-caboclo para inflamações. Não ingerir sem orientação da casa."],
  ["atrair bons.", "atrair bons encontros."],
  ["banhos de descarrego de forte apelo", "banhos de descarrego fortes"],
  ["Chá e banho de alfavaca-de- para proteçã.", "Chá e banho de alfavaca-de-caboclo para proteção."],
  ["Doce (Erva-Doce)", "Erva-Doce"],
  ["Vassoura-Preta-das-Guerra", "Vassoura-Preta-de-Guerra"],
  ["Picão-Branco-Vigar", "Picão-Branco"],
  ["Protium pepru", "Protium sp."],
  ["Erva mística ssp.", ""],
  ["Bignoniaceae sp.", ""],
  ["Petiveria alliacea subsp.", "Petiveria alliacea"],
  ["Petiveria alliacea subsp. caboclo", "Petiveria alliacea"],
  ["Erythrina ssp.", "Erythrina sp."],
  ["Struthanthus ssp.", "Struthanthus sp."],
  ["Pinus ssp.", "Pinus sp."],
  ["Quebra-feitço", "Quebra-feitiço"],
  ["Urtiga-braba", "Urtiga-brava"],
  ["Groseleira-no-brasil", "Groselheira"],
  ["Sangue-de-drago-rasteiro", "Sangue-de-dragão-rasteiro"],
  ["Pau-de-colica", "Pau-de-cólica"],
  ["Espoja-vegetal", "Esponja-vegetal"],
  ["Piraguaia-no-brasil", "Piraguaia"],
  ["Bugula-no-brasil", "Bugula"],
  ["Garra-de-âncora-no-brasil", "Garra-de-âncora"],
  ["Ambrosia-no-brasil", "Ambrosia"],
  ["Granada-no-brasil", "Granada"],
  [", \"Qu राजेंद्र\"", ""],
  ["raiz-de-bugre", "Raiz-de-bugre"],
  ["amor-dos-homens", "Amor-dos-homens"],
  ["abundatíssima", "abundantíssima"],
  ["plantações capiras", "plantações caipiras"],
  ["farmacopéia", "farmacopeia"],
  ["Cerrados and Amazônia", "Cerrado e Amazônia"],
  ["florestas úmidas marinhas", "florestas úmidas litorâneas"],
  ["caatingas e cerrados secos pastagens", "caatingas, cerrados secos e pastagens"],
  ["florestas ciliares e pioneira", "florestas ciliares"],
  ["solos em canteiros", "solos de canteiros"],
  ["Brasil úmido florestal", "Brasil de florestas úmidas"],
  ["semi-decíduas", "semidecíduas"],
  ["aclimatada de forma absoluta na liturgia brasileira de hortas e quintais urbanos", "aclimatada em hortas e quintais urbanos"],
  ["aclimatada de forma bela nas margens", "aclimatada nas margens"],
  ["aclimatada de forma absoluta na beira de valas", "aclimatada à beira de valas"],
  ["costa praiana", "costa"],
  ["0.2 a 0.4 metros", "0,2 a 0,4 metros"],
  ["subarbusto heretófilo", "subarbusto heterófilo"],
  ["monumental presença na floresta", "porte monumental na floresta"],
  ["folhas fênicas cinzentas", "folhas cinzentas"],
  ["odor fênico", "odor fenólico"],
  ["armamentista", "espinhoso"],
  ["Árvore colossa", "Árvore colossal"],
  ["estripe", "estipe"],
  ["folhas em leque costosas", "folhas em leque"],
  ["trepadeira trepadora", "trepadeira"],
  ["marcados por nervuras", "marcadas por nervuras"],
  ["flores tipo concha rosada", "flores em forma de concha rosada"],
  ["dotes pungentes", "propriedades pungentes"],
  ["margens amarelas de ouro rígidas lancéolas", "margens amarelas e folhas lanceoladas rígidas"],
  ["sem folhas de areias", "sem folhas"],
  ["Árvore e botões", "Árvore de botões"],
  ["porte médio-grande de cinza espinhoso", "porte médio-grande, tronco cinza espinhoso"],
  ["resina sacra", "resina sagrada"],
  ["visco-aromáticas", "aromáticas e viscosas"],
  ["ganchos terríveis", "ganchos"],
  ["ramificações avermelhadas carpelares", "ramificações avermelhadas"],
  ["ramos avermelhados carpelares", "ramos avermelhados"],
  ["Arido Cerrado", "Árido Cerrado"],
  ["Centro-Oeste de farmácias de manipulação", "Centro-Oeste"],
  ["Mesa de pastos e serras", "Pastos e serras"],
  ["florestas úmudas", "florestas úmidas"],
  ["Sudeste de serraduras", "Sudeste de serras"],
  ["litorâneo calçado", "litorâneo"],
  ["caatinga de pedregosos", "caatinga pedregosa"],
  ["vasos diante portões", "vasos diante de portões"],
  ["devido a imensa adaptabilidade", "devido à imensa adaptabilidade"],
  ["devido a incrível adaptabilidade", "devido à incrível adaptabilidade"],
  ["Brasil litorâneo e tradicional", "Brasil litorâneo"],
  ["galhos de mangueiras e laranjeiras caridosas", "galhos de mangueiras e laranjeiras"],
  ["comércios de especiarias finas de renomes", "comércios de especiarias"],
  ["pomares de laranjeiras de renomes", "pomares de laranjeiras"],
  ["praças públicas de renomes", "praças públicas"],
  ["beiras de caixas e valas unidas", "beiras de valas úmidas"],
  ["culinária e canteiros domésticos", "canteiros domésticos"],
  ["bienal/Perene", "Bienal/Perene"],
  ["impedindo gastos imprevistos de mentiras cambas de vendas", "impedindo gastos imprevistos e mentiras nas vendas"],
  ["Impressionante cortador de preguiças espirituais crônicas, repressão severa de cargas em corpo esplênicos e desmanche implacável de fetiches podres de intrigas de vizinhança.", "Corta preguiça e medos crônicos, reprime cargas no corpo e desmancha fetiches e intrigas."],
  ["As folhas secas de deitar coriáceas", "As folhas secas coriáceas"],
  ["primeiro dia do mês de deitar diante portas", "primeiro dia do mês diante da porta"],
  ["dão banhos rituais suaves que banhos suaves que acalmam idosos na hora de deitar", "dão banhos suaves que acalmam idosos na hora de deitar"],
  ["lua cheia de deitar atraem a autoestimas de casais", "lua cheia atraem autoestima e reconciliam casais"],
  ["na carteira de deitar garantem moedas salvas", "na carteira garantem moedas guardadas"],
  ["Banhos ritos das folhas", "Banhos rituais das folhas"],
  ["desobstruindo corpo e instinto obstruídos", "desobstruindo o corpo"],
  ["fortalecem a malha de corpo e instinto eliminando correntes de friagens de úteros cansados de noivas. Defesas de cofre.", "fortalecem o corpo e eliminam a frieza do útero cansado."],
  ["Banhos das flores aromáticas amparadas sob as rezas de mães garantem calmas noitadas domésticas", "Banhos das flores aromáticas com rezas de mães garantem noites calmas"],
  ["desconfianças cumentadas de casais", "desconfianças acumuladas do casal"],
  ["olhares mais cumentados e invejas", "olhares mais carregados e invejas"],
  ["reconstrutor da malha magnética de corpo esburacados", "reconstrutor do corpo esgotado"],
  ["Pôr no quarto alfazema no quarto garante", "Alfazema no quarto garante"],
  ["Pôr no quarto essência suave atrai", "Essência suave no quarto atrai"],
  ["Pôr no quarto infusão no quarto tranquiliza", "Infusão no quarto tranquiliza"],
  ["Pôr no quarto infusão fria no quarto garante", "Infusão fria no quarto garante"],
  ["Pôr no quarto infusão no quarto afasta temores de cabeceiras noturnas agudas", "Infusão no quarto afasta temores noturnos"],
  ["Fortalece e expande o campo magnético do médium de incorporações de frente rudes.", "Fortalece o médium nas incorporações de frente."],
  ["Fortalece e expande o campo magnético do médium de incorporações de feiras.", "Fortalece o médium nas incorporações."],
  ["dotes mecânicos", "propriedades mecânicas"],
  ["Tem dotes antissépticos tão notáveis que era o preservativo de múmias e dentes em tempos antigos.", "Tem propriedades antissépticas tão notáveis que era usado para preservar múmias e dentes em tempos antigos."],
  ["dotes fenólicos resinosos", "propriedades fenólicas e resinosas"],
  ["concentram dotes balsâmicos béquicos", "concentram propriedades balsâmicas contra a tosse"],
  ["através do dreno de seus dotes telúricos", "para a terra úmida"],
  ["Traz o axé de mansa calmaria de famílias em fúrias unificando corações com dotes.", "Traz calmaria a famílias em fúria e une corações."],
  ["Tradicionais mezinhas de fígados indica contra diarreias infantis e estômagos doloridos dotes.", "Mezinhas tradicionais contra diarreias e dores de estômago."],
  ["Tradicionais em feiras dotes e mezinhas indicadas contra", "Mezinhas tradicionais contra"],
  ["Tradicionais em feiras dotes e mezinhas de fígados indica contra", "Mezinhas tradicionais contra"],
  ["Tradicionais em feiras dotes e mezinhas contra", "Mezinhas tradicionais contra"],
  ["Tradicionais mezinhas de fígados e estômagos indica contra", "Mezinhas tradicionais contra"],
  ["Tradicionais mezinhas de fígados e vesículas indicadas contra", "Mezinhas tradicionais contra"],
  ["Tradicionais mezinhas com unha-de-gato contra", "Mezinhas tradicionais com unha-de-gato contra"],
  ["xaropes caseiros cozidos tomados morno muito terapêuticos", "xaropes caseiros cozidos, tomado morno, muito terapêutico"],
  ["tomados morno muito terapêuticos", "tomada morna, muito terapêutica"],
  ["tomados morno muito digestivos", "tomada morna, muito digestiva"],
  ["muito terapêuticos de matas", "muito terapêutica"],
  ["muito terapêuticos", "muito terapêutica"],
  ["muito digestivos", "muito digestiva"],
  [" de panelas quentes", ""],
  [" em panelas quentes", ""],
  ["contra gripes e mofos gástricos", "contra gripes e males gástricos"],
  ["Consumo morno delicioso de folhas", "Consumo morno de folhas"],
  ["Consumo morno gostoso de folhas", "Consumo morno de folhas"],
  ["Consumo doce gostoso de folhas", "Consumo doce de folhas"],
  ["Tomar do pescoço para baixo em terças de minguantes de tarde frias.", "Tomar do pescoço para baixo nas terças de minguante, à tarde."],
  ["Tomar do pescoço para baixo em segundas de minguantes de tarde frias.", "Tomar do pescoço para baixo nas segundas de minguante, à tarde."],
  ["Tomar do pescoço para baixo em terças ensolaradas de tarde frias.", "Tomar do pescoço para baixo nas terças ensolaradas, à tarde."],
  ["Tomar do pescoço para baixo em terças ensolaradas de manhã frias.", "Tomar do pescoço para baixo nas terças ensolaradas de manhã."],
  ["Tomar do pescoço para baixo em minguantes de terças ou sextas.", "Tomar do pescoço para baixo na minguante, terças ou sextas."],
  ["Tomar do pescoço para baixo em minguantes.", "Tomar do pescoço para baixo na minguante."],
  ["Estritamente proibido de modo absoluto sobre cabeça.", "Estritamente proibido na cabeça."],
  ["Permitido banho da cabeça inteira (coroa) em águas mornas filtradas limpas preparadas frescas.", "Permitido banho na cabeça inteira (coroa), em águas mornas filtradas."],
  ["Permitido banho da cabeça aos pés em águas mornas preparadas com cascas doces resinadas d'ouro.", "Permitido banho da cabeça aos pés, em águas mornas com cascas doces e resinosas."],
  ["perseguições espirituais pesadass", "perseguições espirituais pesadas"],
  ["ajuda concreta a quem precisa mansa, amparo protetor de mães", "ajuda mansa e amparo protetor de mães"],
  ["amaciam o corpo machucada de invejas", "amaciam o corpo machucado pelas invejas"],
  ["Incenso comercial de sangre-de-dragão purificadores de templos.", "Incenso comercial de sangue-de-dragão, purificador de templos."],
  ["Incenso comercial de uxiramarelo que purifica salas comerciais.", "Incenso comercial de uxi-amarelo que purifica salas comerciais."],
  ["menores de cinco anos de idade preventive", "menores de cinco anos de idade, por prevenção"],
  ["Trepadeira trepadora", "Trepadeira"],
  ["Forte reconstrutor de corpos esburacados por vícios crônicos de mentes voadoras", "Reconstrói corpos esgotados por vícios crônicos"],
  ["chamam correntes espirituais ricas celestas puristas", "chamam fartura"],
  ["chamam correntes espirituais ricas celestas puras", "chamam fartura"],
  ["atraem correntes espirituais ricas celestas puras com carinho", "atraem fartura com carinho"],
  ["afetos rompidos deitaires", "afetos rompidos"],
  ["gado caído de febriga no pasto", "gado caído de febre no pasto"],
  ["sob a fronha de camas na noite", "sob a fronha"],
  ["sob a fronha de minguante", "sob a fronha em noite de minguante"],
  ["Tradicionais mezinhas de fígados e estômagos indicadas contra ressacas e tosses de matas.", "Mezinhas tradicionais contra ressaca e tosses."],
  ["riscos graves de asfixias mecânicas de bicos", "risco grave de asfixia mecânica"],
  ["asfixia mecânica de bicos", "asfixia mecânica"],
  ["ramos verdes de erva-doce fresca de valas", "ramos verdes de erva-doce fresca"],
  ["Consumo excelente morno antes de deitar por infusão moderada das folhas picadas.", "Infusão moderada das folhas picadas, tomada morna antes de deitar."],
  ["sementes circulares pretas d'ouro", "sementes circulares pretas"],
  ["vinho de bacaba rústico do Pará moído para tomar bem frio d'ouro", "vinho de bacaba do Pará, para tomar bem frio"],
  ["imprevistos acordos legítimos de moedas d'ouro", "acordos inesperados de moedas"],
  ["goiaba sagrada de deuses da terra d'ouro", "goiaba sagrada da terra"],
  ["Mantenha bagas verdes esféricas em locais altos por riscos mecânicos de asfixia bocal.", "Mantenha bagas verdes em locais altos, por risco de asfixia."],
  ["Evitar contato de pedaços rígidos de cascas na boca infantil por perigos de asfixia bocal.", "Evitar contato de pedaços rígidos de cascas na boca infantil, por perigo de asfixia."],
];
const PADROES_ERVAS: [RegExp, string | ((match: string, ...grupos: string[]) => string)][] = [
  [/\bcabeça quente\b/g, "cabeça"],
  [/\bdesmana\b/g, "desmancha"],
  [/\bdiscusses\b/g, "discussões"],
  [/médiunscansados/g, "médiuns cansados"],
  [/\bfarturas honestas\b/g, "fartura honesta"],
  [/\bcalmas farturas\b/g, "fartura"],
  [/\bfarturas limpas\b/g, "fartura limpa"],
  [/\bfarturas douradas\b/g, "fartura dourada"],
  [/\bfarturas\b/g, "fartura"],
  [/\bmoedas fartas no mês calmo\b/g, "moedas no mês"],
  [/\bmoedas fartas\b/g, "moedas"],
  [/\bdinheiros honestos\b/g, "dinheiro honesto"],
  [/\bdinheiros rápidos\b/g, "dinheiro rápido"],
  [/\bdinheiros\b/g, "dinheiro"],
  [/\bbacia de cabeceira de deitar do lar na noite\b/g, "cabeceira"],
  [/\bbacia de deitar\b/g, "cabeceira"],
  [/\bfronha de (deitar|dormir)( na noite)?\b/g, "fronha"],
  [/\bcolchão de (deitar|dormir)\b/g, "colchão"],
  [/\btravesseiro de dormir\b/g, "travesseiro"],
  [/\bcabeceira de (deitar|dormir)( do lar)?( na noite)?\b/g, "cabeceira"],
  [/\bfronha do leito na noite\b/g, "fronha"],
  [/\bcamas de deitar\b/g, "camas"],
  [/\bterrores (noturnos )?de cabeceiras( noturnas)?\b/g, "terrores noturnos"],
  [/\bterrores de camas\b/g, "terrores noturnos"],
  [/\blenda popular deitada\b/g, "lenda popular"],
  [/\bo corpo esplênico do médium\b/g, "o médium"],
  [/\bo corpo esplênico de médiuns\b/g, "os médiuns"],
  [/\bcorpo esplênico\b/g, "corpo"],
  [/\bo corpo gastro do médium\b/g, "o estômago do médium"],
  [/\bcorpo gastro\b/g, "estômago"],
  [/\bcampo magnético etérico do corpo\b/g, "corpo"],
  [/\bcampo magnético do corpo\b/g, "corpo"],
  [/\bcampo etérico do médium\b/g, "corpo do médium"],
  [/\befeito iminente emenagogo uterotônico e abortivo\b/g, "efeito emenagogo, uterotônico e abortivo"],
  [/\befeito iminente emenagogo\b/g, "efeito emenagogo"],
  [/\befeito iminente uterotônico\b/g, "efeito uterotônico"],
  [/\btraz formidáveis (su[ao]s?)\b/g, "traz $1"],
  [/\bforte amparada\b/g, "forte"],
  [/\bo boca do estômago\b/g, "a boca do estômago"],
  [/\bdo boca do estômago\b/g, "da boca do estômago"],
  [/\binfusão morna fria\b/g, "infusão morna"],
  [/\bpara deitar cargas\b/g, "para tirar cargas"],
  [/\bcedro relvado\b/g, "cedro"],
  [/\bfolhas queimadas finas\b/g, "folhas secas queimadas"],
  [/\bcascas queimadas finas\b/g, "cascas secas queimadas"],
  [/\baclimatada de forma absoluta\b/g, "aclimatada"],
  [/\baclimatado de forma absoluta\b/g, "aclimatado"],
  [/\baclimatada de forma monumental\b/g, "aclimatada"],
  [/\baclimatada de forma colossal\b/g, "aclimatada"],
  [/\baclimatada de forma bela\b/g, "aclimatada"],
  [/\baclimatada de forma abundante\b/g, "aclimatada"],
  [/\bintroduzida de forma monumental\b/g, "introduzida"],
  [/\bnaturalizada de forma monumental e selvagem\b/g, "naturalizada"],
  [/\badaptada absolutamente\b/g, "bem adaptada"],
  [/\bespalhada de modo absoluto\b/g, "espalhada"],
  [/\bperfeitamente introduzida e aclimatada\b/g, "introduzida e aclimatada"],
  [/\bplenamente adaptada\b/g, "bem adaptada"],
  [/\bexímia colonizadora\b/g, "colonizadora"],
  [/\bNativa exímia do Cerrado\b/g, "Nativa do Cerrado"],
  [/\bexcelsa monumental\b/g, "monumental"],
  [/\bmonumental excelsa\b/g, "monumental"],
  [/\bárvore excelsa\b/g, "árvore"],
  [/\bpalmeira excelsa\b/g, "palmeira"],
  [/\bdotes de\b/g, "teores de"],
  [/\bactives\b/g, "ativos"],
  [/\bressumam\b/g, "exsudam"],
  [/\bressudante\b/g, "exsudante"],
  [/\bresudante\b/g, "exsudante"],
  [/\b(resuda|ressuma)\b/g, "exsuda"],
  [/\s+etéric[oa]s?\b/g, ""],
  [/\s+fluídic[oa]s?\b/g, ""],
  [/\s+kiumbandas?\b/g, ""],
  [/\bfiascos direcionados\b/g, "demandas direcionadas"],
  [/\bfiascos\b/g, "demandas"],
  [/\bmédiuns de feiras\b/g, "médiuns"],
  [/\bno invisível do lar tradicional\b/g, "no lar"],
  [/\bsalas de atendimentos infantis\b/g, "salas de atendimento"],
  [/\bsalas comerciais de vendas\b/g, "salas comerciais"],
  [/\bsalas terapêuticas cinzas\b/g, "salas terapêuticas"],
  [/\bsalas de atendimentos tensas\b/g, "salas de atendimento"],
  [/\bcontendo eflúvios de\b/g, "de"],
  [/\bque purificam salas\b/g, "que purifica salas"],
  [/\bcumarinas\b/g, "cumarina"],
  [/\bintegridade imparcial severa de leis\b/g, "integridade imparcial e severa"],
  [/\bintegridade imparcial de leis\b/g, "integridade imparcial"],
  [/\btribunais cíveis de leis\b/g, "tribunais cíveis"],
  [/\bsem submissões covardes de leis\b/g, "sem submissões covardes"],
  [/\bcontendas judiciais graves de leis\b/g, "contendas judiciais graves"],
  [/\btosses rebeldes de matas\b/g, "tosses rebeldes"],
  [/\bidosos de matas\b/g, "idosos"],
  [/\bassoprad/g, "soprad"],
  [/\bbanhos ritos\b/g, "banhos rituais"],
  [/\bno mental\b/g, "na mente"],
  [/\bacalma o mental\b/g, "acalma a mente"],
  [/\bestabiliza o mental\b/g, "estabiliza a mente"],
  [/\bincorporações de frentes\b/g, "incorporações de frente"],
  [/\binvejas de olhos caídos\b/g, "inveja de olho-gordo"],
  [/\bpernas cambas\b/g, "pernas fracas"],
  [/\bmachucaduras\b/g, "feridas"],
  [/\benfartamentos\b/g, "má digestão"],
  [/\bestômagos dolosos\b/g, "estômagos doloridos"],
  [/\bde idoses\b/g, "de idosos"],
  [/\bpresses arteriais\b/g, "pressão arterial"],
  [/\bpresses altas\b/g, "pressão alta"],
  [/\bavósábios\b/g, "avós sábios"],
  [/\bimpreganda\b/g, "impregnada"],
  [/\bmassajado\b/g, "massageado"],
  [/\bdesifetante\b/g, "desinfetante"],
  [/\bpreguicas\b/g, "preguiças"],
  [/\bcalunias\b/g, "calúnias"],
  [/\braizes\b/g, "raízes"],
  [/\bpescoco\b/g, "pescoço"],
  [/\bfeitices\b/g, "feitiços"],
  [/\bin banhos\b/g, "em banhos"],
  [/\bin tormentos\b/g, "em tormentos"],
  [/\bin licores\b/g, "em licores"],
  [/\berecto\b/g, "ereto"],
  [/\bseringar\b/g, "pôr no quarto"],
  [/\bSeringar\b/g, "Pôr no quarto"],
  // concordância/sem sentido: variantes dos nomeados na reauditoria + amostra
  [/\bForte (movimenta|bane|clareia|limpa|abre|eleva)\b/g, (_m: string, v: string) => `${v.charAt(0).toUpperCase()}${v.slice(1)} com força`],
  [/espíritos encostados mentais zombeteiras\b/g, "espíritos encostados zombeteiros"],
  [/\blançolad([oa]s?)\b/g, "lanceolad$1"],
  [/\bcontinuo\b/g, "contínuo"],
  [/\bmorte letal\b/g, "morte"],
  [/evitado preventivamente por prevenção\b/g, "evitado"],
  [/na gestação de zelo\b/g, "na gestação"],
  [/às vistas do sol\b/g, "ao sol da manhã"],
  [/feitiçaria fria demanda\b/g, "feitiçaria e demanda"],
  [/lenda sertaneja do sul\b/g, "lenda popular"],
  [/\bO Guiné\b/g, "A guiné"],
  [/^O drena\b/g, "Drena"],
  [/firmeza Solar de esperança médiuns\b/g, "firmeza solar e esperança a médiuns"],
  [/\bcorpo cansados\b/g, "corpo cansado"],
  [/\bcorpo tensos\b/g, "corpo tenso"],
  [/terras secas rochas\b/g, "terras secas e pedregosas"],
  [/caminhos de riquezas de caminhos\b/g, "caminhos de riqueza"],
  [/polpa amilácea branca cercas\b/g, "polpa amilácea branca"],
  [/\bpara Beber\b/g, "para beber"],
  [/(folhas[^.]*?)verde-escuros\b/g, "$1verde-escuras"],
  [/\bverdes escuras\b/g, "verde-escuras"],
  [/\bverdes claras\b/g, "verde-claras"],
  [/perfeitamente (aclimatad[oa])\b/g, "$1"],
  [/\bespantoso lugar\b/g, "lugar"],
  [/folhas cinzas verdes\b/g, "folhas cinzentas esverdeadas"],
  [/folhas cinzas\b/g, "folhas cinzentas"],
  [/invejas de concorrências\b/g, "inveja da concorrência"],
  [/acalmando nervosas de fígados\b/g, "acalmando o corpo"],
  [/\bno mente\b/g, "na mente"],
  [/,? que caem no brejo\b/g, ""],
  [/irrita a pele fina\b/g, "irrita a pele"],
  [/corrente espiritual baixas\b/g, "correntes espirituais baixas"],
  [/\bdas quali\b/g, "das quais"],
];

function aplicarCorrecoesErvas(texto: string): string {
  let out = texto;
  for (const [antes, depois] of CORRECOES_ERVAS) {
    if (out.includes(antes)) out = out.split(antes).join(depois);
  }
  for (const [padrao, depois] of PADROES_ERVAS)
    out = typeof depois === "string" ? out.replace(padrao, depois) : out.replace(padrao, depois);
  return out;
}

// Frases de magia/uso copiadas iguais em ervas diferentes: molde, não registro
// da erva. Saem da ficha (campo vira ausência escondida pela tela), exceto
// instrução de segurança/banho, que fica. Lista conferida por scan servido.
const FRASES_MOLDE = new Set<string>([
  "abre de forma acelerada novos canais comerciais de lucros honestos de lojas.",
  "abre de forma equilibrada novos caminhos profissionais estimulando inteligência de lojas.",
  "abre de forma forçada caminhos comerciais de lucros de lojas rurais de terras.",
  "abre de forma forçada caminhos comerciais de lucros honestos de lojas rurais.",
  "abre de forma mansa novos caminhos de terra de empregos de lavouras.",
  "afasta pesadelos e espíritos encostados pondo caroço sob a fronha garantindo sono calmo e reparador na noite.",
  "afasta pesadelos e espíritos encostados pondo caroço sob a fronha garantindo sono calmo na noite.",
  "afasta pesadelos e espíritos encostados pondo três sementes na cabeceira garantindo sono calmo e reparador na noite.",
  "afasta terrores noturnos pondo caroço de uxi sob a fronha.",
  "afasta terrores noturnos pondo pedaço de casca na cabeceira.",
  "afasta terrores noturnos pondo ramo novo seco na cabeceira.",
  "age limpando fígados de maus fluidos no invisível.",
  "age limpando fígados de poeiras psíquicas no invisível rústico.",
  "aperfeiçoa a intuição telepática e acalma transes de possessões brutas desordenadas rudes.",
  "aterra fortemente o médium impedindo possessões falsas ruins.",
  "aterra fortemente o médium impedindo possessões falsas.",
  "atrai com constância fartura na carteira através do comércio alegre feito.",
  "atrai com constância fartura na carteira através do comércio alegre honesto de lojas.",
  "atrai com constância fartura na carteira através do ânimo feliz de novos trabalhos.",
  "banhos de folhas para limpeza emocional.",
  "banhos de folhas para proteção.",
  "banhos rituais de cascas limpam o corpo do peso das invejas.",
  "banhos rituais de cascas restauram os ossos e corpo esburacados de médiuns.",
  "conecta com antepassados da roça rural rústicos que sabiam rezar ervas de curas.",
  "conecta com antepassados pioneiros livres de terras que lavou fogueiras sob sóis frios.",
  "conecta com pajés e guerreiros antigos de florestas que portavam arcos rígidos guerreiros.",
  "conecta com velhos colonos campeiros pioneiros que abriam pastos na enxada sob climas secos.",
  "consumo amargo de caules por decocção prolongada tomada morna, muito digestiva.",
  "consumo doce de folhas por infusão contra asmas e refluxos.",
  "consumo moderado de cascas por decocção muito digestiva.",
  "consumo moderado de cascas por decocção prolongada muito terapêutica.",
  "consumo moderado de folhas por infusão simples muito digestiva.",
  "consumo moderado de folhas por infusão simples muito terapêutica.",
  "cura as depressões com dotes suaves.",
  "defumação de cascas secas com louro para expurgo de calúnias e demandas residenciais.",
  "defumação de cascas secas em carvão contra demandas rudes de vias rasteiras do lar tradicional.",
  "defumação de folhas secas com louro para expurgo de calúnias e demandas residenciais de lares.",
  "defumação de folhas secas com louro para expurgo de calúnias e demandas residenciais.",
  "defumação de folhas secas com louro para expurgo de lutos e lamentos residenciais do lar.",
  "defumação para clarear ambientes.",
  "defumação para limpar ambientes.",
  "ela transmuta fúrias podres em calmas conformidades físicas.",
  "ele transmuta fúrias podres em calmas conformidades físicas.",
  "esfregar raspas de cascas cozidas em panelas e passar em articulações sofridas de pernas fracas.",
  "excelente para transmutar estados de dores e abatimentos uterinos em tranquila conformidade.",
  "excelente para transmutar estados de dores e abatimentos uterinos em vigor moral de vidas.",
  "excelente para transmutar estados de dores e deprimidos em tranquila conformidade.",
  "excelente para transmutar estados de preguiças e prostrações em formidável vigor moral.",
  "excelente para transmutar estados melancólicos cansados em pujante vigor biliar.",
  "excelente para transmutar estados melancólicos cansados em pujante vigor respiratório.",
  "excelente regenerador de tecidos estomacais fatigados por refluxos e dores de pulmões frios.",
  "excelente tônico circulatório contra desânimos e cansaços crônicos de mentes fatigadas.",
  "excelente tônico pulmonar e analgésico de juntas cansadas de invernos frios.",
  "expulsão agressiva forçada imediata de espíritos encostados presos nas costas.",
  "expulsão graciosa imediata de espíritos encostados de mentes que atacavam baços.",
  "expulsão graciosa imediata de espíritos encostados de mentes que atacavam fígados.",
  "expulsão pacífica mansa de almas perdidas e melancólicas que geravam choros domésticos.",
  "expulsão violenta imediata de espíritos encostados de mentes que atacavam o cofre.",
  "fazer banhos mornos restaura as forças renais cansadas do corpo do médium.",
  "folha madura desidratada guardada no bolso esquerdo blindando o corpo físico no emprego.",
  "folha madura desidratada guardada no bolso interno esquerdo blindando contra intrigas no emprego.",
  "fortalece o médium nas incorporações de frente.",
  "garante barreira canforada que repele piolhos e insetos espirituais de quartos e armários.",
  "garante barreira esmeralda que desmancha as calúnias e fofocas no lar.",
  "garante barreira espinhosa que repele piolhos e insetos espirituais sugadores de leitos ruins.",
  "garante barreira áspera que repele piolhos e insetos espirituais sugadores de leitos ruins.",
  "garante manto de firmeza perfumada que desmancha as calúnias e fofocas no invisível do lar.",
  "inexistente de modo artesanal tradicional regional desta caatinga e cerrados secos rochosos.",
  "infusão fria no quarto garante noites calmas e projeções espirituais pacíficas limpas.",
  "lavar e amassar as grandes folhas moles para cozer em panelas e passar em articulações sofridas.",
  "mezinhas tradicionais com unha-de-gato contra cistos e inflamações renais de idosas tradicionais.",
  "mezinhas tradicionais contra diarreias.",
  "mezinhas tradicionais contra ressaca e má digestão.",
  "o banho de casca dura expulsa cargas de cemitério e fluidos de lutos profundos do médium.",
  "o banho de cascas expulsa cargas de cemitério e fluidos de lutos do corpo dos médiuns.",
  "o banho de folhas escorre os fluidos frios de espíritos encostados limpando profundamente o corpo.",
  "o banho de folhas murchas desobstrui a garganta (fala) limpando o corpo dos médiuns.",
  "o costume dita que benzer as solas dos joelhos com folhas de capeba estanca reumatismos.",
  "o rei das cascas de cerrados para combater pressão arterial agudas inflamadas de órgãos de febres.",
  "o rei das folhas largas para sanar fígados e rins inchados fatigados de males crônicos.",
  "o rei das raízes amargas para sanar fígados e estômagos fatigados de males crônicos.",
  "oferece calma profunda mental lúcida para argumentar depoimentos justificados perante juízes.",
  "oferece calma racional lúcida para argumentar depoimentos justificados perante tabeliães cíveis.",
  "oferece clareza de argumentos ponderados sinceros em tribunais cíveis.",
  "oferece muralha de leis para defender a verdade moral com integridade imparcial e severa.",
  "oferece muralha de leis para defender a verdade moral com integridade imparcial severa.",
  "oferece muralha de leis para defender a verdade moral com integridade imparcial.",
  "oferece vigor de argumentos em tribunais éticos sem submissões covardes.",
  "proibido consumo de decocções!",
  "pó das cascas moídas queimadas com cedro soprado em encruzilhadas protetoras rurais.",
  "pó das cascas queimadas com sândalo soprado ao leste chamando brisas limpas terrestres.",
  "pó das cascas secas queimadas com fumo seco soprado nas porteiras para quebra imediata de males.",
  "pó das cascas secas queimadas com sândalo soprado ao leste chamando acordos de ventos.",
  "pó das folhas queimadas com sândalo soprado ao leste chamando brisas limpas terrestres.",
  "pó das sementes queimadas com cedro soprado em encruzilhadas protetoras rústicas.",
  "pó das sementes queimadas com sândalo soprado ao leste chamando brisas limpas espiritual.",
  "sem indicações típicas rústicas devido ao caráter doce aromático suave semente calmo.",
  "sua madeira é considerada indestrutível, servindo para vigas duras de chalés florestais.",
  "traz firmeza e maturidade conjugal eliminando as intrigas e falsidades no ambiente doméstico.",
  "traz o axé de mansa fartura e vidas perenes.",
  "traz reconciliação mansa de desgastes severos no matrimônio.",
  "traz união pacífica profunda através da suavização de ciúmes pesados e reações coléricas.",
]);

// Molde variante: mesma frase com uma palavra trocada (folha/casca/raiz/caule,
// guardado/guardada, finalidade genérica) em 4+ fichas sem relação entre si.
// Não é registro da erva: a frase sai; se sobra registro próprio fora do
// molde, ele fica; se não sobra nada, o campo vira ausência honesta.
// Fora daqui, de propósito: ausência/segurança/banho pescoço-cabeça/registro
// (avisos da casa), descrição botânica e composição com detalhe próprio,
// chá popular com indicação específica e abertura comum com efeito próprio.
const PADROES_MOLDE_VARIANTE: RegExp[] = [
  /^(chás e )?banhos de folhas( frescas| e flores| e cascas)? para\b/i,
  /^banhos de flores para\b/i,
  /^banhos das flores (aromáticas|e folhas frescos)\b/i,
  /^chás? para (limpeza|depuração)\b/i,
  /carteira[^.]*garantindo (moedas|dinheiro|fartura)\b/i,
  /bolso (interno )?esquerdo( do casaco)? (blindando|garantindo)\b/i,
  /tronqueiras fecham (as )?portas\b/i,
  /^o banho de [^.]{0,40}expulsa (cargas|carga|toxinas)\b/i,
  /^forte clareador( e limpador)? de mentes\b/i,
  /destravamento de rins[^.]*medos de perdas/i,
  /^banhos (rituais )?(de [^.]*? )?limpam o corpo (de|do)\b/i,
  /^banhos rituais( de [^.]*?)? desobstruem fígados\b/i,
  /untado nas (velas|ferramentas) rituais\b/i,
  /untado em velas e ferramentas\b/i,
  /^óleo curado\b[^.]*\b(untar|ungir)\b/i,
  /^(óleo|azeite)\b[^.]*escritórios/i,
  /^curtir\b[^.]*cachaça[^.]*alambiques\b/i,
  /banhos de assento rituais\b/i,
  /^o banho perfumado\b/i,
  /limpando profundamente o corpo dos médiuns/i,
  /^erva de limpeza\b[^.]*usada para limpar\b/i,
  /dreno de melancolias fustigadas por\b/i,
];

function ehFraseMolde(frase: string): boolean {
  const f = frase.trim();
  return (
    FRASES_MOLDE.has(f.toLowerCase()) ||
    PADROES_MOLDE_VARIANTE.some((padrao) => padrao.test(f))
  );
}

/** Só aviso/registro, sem registro próprio: campo oco não fica servido. */
function ehSoAviso(texto: string): boolean {
  const frases = texto.split(/(?<=[.!?])\s+/).filter((f) => f.trim());
  return (
    frases.length > 0 &&
    frases.every((f) =>
      /^(não ingerir|não fazer|não usar em criança|manter fora|registro popular, não é receita|sem (uso|mito|lenda|registro|curiosidade|banho|defumação|amuleto|pó|óleo|incenso|garrafada|chá)\b)/i.test(
        f.trim()
      )
    )
  );
}

function removerFrasesMolde(texto: string): string {
  const frases = texto.split(/(?<=[.!?])\s+/).filter((f) => f.trim());
  const ficam = frases.filter((f) => !ehFraseMolde(f));
  return ficam.join(" ");
}

function cleanLiturgicalText(text: string): string {
  if (!text) return text;
  let s = text.trim();

  // português quebrado de busca-troca antiga
  s = s
    .replace(/\bd'esta\b/gi, "desta")
    .replace(/\babuses\b/gi, "abusos")
    .replace(/\bpraises\b/gi, "excessos")
    .replace(/\bdireccionados\b/gi, "direcionados")
    .replace(/\bgazes\b/gi, "gases")
    .replace(/\bpresses de olhos\b/gi, "pressão nos olhos")
    .replace(/\bfeitiço quentes\b/gi, "feitiços quentes")
    .replace(/\blavagens de contas de contas de contas\b/gi, "lavagem de guias")
    .replace(/\blavagens de contas\b/gi, "lavagem de guias")
    .replace(/\bcontas de contas de contas\b/gi, "guias")
    .replace(/\befeito eminente\b/gi, "efeito iminente")
    .replace(/\bdomínio afetivo-próprio\b/gi, "amor-próprio")
    .replace(/\bdomínio afetivo\b/gi, "amor")
    .replace(/\bsuo campo\b/gi, "seu corpo")
    .replace(/\bdasramas\b/gi, "das ramas")
    .replace(/\bdePero\b/g, "de Pero")
    .replace(/\bapachest\b/gi, "apaches")
    .replace(/\bfostão\b/gi, "tostão")
    .replace(/\bfebras\b/gi, "febres")
    .replace(/\bdirected\b/gi, "direcionados")
    .replace(/\bactivos\b/gi, "ativos")
    .replace(/\bactiva\b/gi, "ativa")
    .replace(/\bactivo\b/gi, "ativo")
    .replace(/\bgarantindo proteções de vias e\./gi, "garantindo proteção nas vias.")
    .replace(/\bgarantem guias de\./gi, "garantem guarda.")
    .replace(/\bvelas de e ferramentas\b/gi, "velas e ferramentas")
    .replace(/\bcontra de coluna\b/gi, "contra dores de coluna")
    .replace(/\bo coroa\b/gi, "a coroa")
    .replace(/\bdo garganta \(fala\)/gi, "da garganta (fala)")
    .replace(/\bo garganta \(fala\)/gi, "a garganta (fala)")
    .replace(/\bo mente e percepção\b/gi, "a mente e a percepção");

  // linguagem da casa no lugar do vocabulário de outra tradição
  s = s
    .replace(/\bcorpo (sutil|energético|vital)\b/gi, "corpo")
    .replace(/\bcampo (sutil|vital|energético|espiritual|áurico|aurico)\b/gi, "corpo")
    .replace(/\b(sua|da|na|à|a) aura\b/gi, (_m, p) =>
      ({ sua: "seu", da: "do", na: "no", "à": "ao", a: "o" })[p.toLowerCase()] + " corpo"
    )
    .replace(/\bauras?\b/gi, "corpo")
    .replace(/\báuric[oa]s?\b/gi, "do corpo")
    .replace(/\bauric[oa]s?\b/gi, "do corpo")
    .replace(/\bos miasmas\b/gi, "a sujeira de demanda")
    .replace(/\bmiasmas\b/gi, "sujeira de demanda")
    .replace(/\bmiasma\b/gi, "sujeira de demanda")
    .replace(/\blarvas (astrais|espirituais|parasitárias)\b/gi, "cargas pesadas")
    .replace(/\blarva (astral|espiritual|parasitária)\b/gi, "carga pesada")
    .replace(/\blarvas\b/gi, "cargas")
    .replace(/\blarva\b/gi, "carga")
    .replace(/\bparasitas astrais\b/gi, "espíritos encostados")
    .replace(/\bparasita astral\b/gi, "espírito encostado")
    .replace(/\bObsessores\b/g, "Espíritos encostados")
    .replace(/\bobsessores\b/gi, "espíritos encostados")
    .replace(/\bObsessor\b/g, "Espírito encostado")
    .replace(/\bobsessor\b/gi, "espírito encostado")
    .replace(/\ba obsessão\b/gi, "o espírito encostado")
    .replace(/\bobsessões\b/gi, "espíritos encostados")
    .replace(/\bobsessão\b/gi, "espírito encostado")
    .replace(/\bobsessiv[oa]s\b/gi, (m) => (m.toLowerCase().endsWith("as") ? "pesadas" : "pesados"))
    .replace(/\bobsessiv[oa]\b/gi, (m) => (m.toLowerCase().endsWith("a") ? "pesada" : "pesado"))
    .replace(/\bdesobsessão\b/gi, "descarrego")
    .replace(/\bdesobsessiv[oa]s?\b/gi, "de descarrego")
    .replace(/\bplexo solar\b/gi, "boca do estômago")
    .replace(/\bdo plexo\b/gi, "do corpo")
    .replace(/\bplexo\b/gi, "corpo")
    .replace(/\bo canal (intuitivo|telepático)\b/gi, "a intuição")
    .replace(/\bcanais (intuitivos|telepáticos)\b/gi, "intuição")
    .replace(/\bcanal (intuitivo|telepático)\b/gi, "intuição")
    .replace(/\bcentros de força\b/gi, "corpo")
    .replace(/\bcentro de força\b/gi, "corpo")
    .replace(/\bpontos de força\b/gi, "corpo")
    .replace(/\bponto de força\b/gi, "corpo")
    .replace(/\bformas-pensamento\b/gi, "pensamento pesado")
    .replace(/\bforma-pensamento\b/gi, "pensamento pesado")
    .replace(/\bkiumbanda\b/gi, "demanda")
    .replace(/\bkiumbas\b/gi, "espíritos encostados")
    .replace(/\bkiumba\b/gi, "espírito encostado")
    .replace(/\bkiumbístic[oa]s?\b/gi, (m) => (m.toLowerCase().includes("a") ? "pesada" : "pesado"))
    .replace(/\bassédios astrais\b/gi, "espírito encostado")
    .replace(/\bastra is\b/gi, "espirituais")
    .replace(/\bastrais\b/gi, "espirituais")
    .replace(/\bastral\b/gi, "espiritual")
    .replace(/\bvibrações\b/gi, "forças")
    .replace(/\bvibração\b/gi, "força")
    .replace(/\bvibratóri[oa]s?\b/gi, "forte")
    .replace(/\benergeticamente\b/gi, "com força")
    .replace(/\benergétic[oa]s\b/gi, "espirituais")
    .replace(/\benergétic[oa]\b/gi, "espiritual")
    .replace(/\bGrandios[oa]s?\b/g, "Forte")
    .replace(/\bgrandios[oa]s?\b/gi, "forte")
    .replace(/(?<![A-Za-zÀ-ÿ])áuric[oa]s?(?![A-Za-zÀ-ÿ])/gi, "do corpo")
    .replace(/(?<![A-Za-zÀ-ÿ])auric[oa]s?(?![A-Za-zÀ-ÿ])/gi, "do corpo")
    .replace(/\bdesobsessões\b/gi, "descarregos")
    .replace(/\bplexos\b/gi, "corpo")
    .replace(/\bcanais cardíaco e boca do estômago\b/gi, "peito e boca do estômago")
    .replace(/\bcanal cardíaco\b/gi, "peito")
    .replace(/\bcorpo físico e sutil\b/gi, "corpo")
    .replace(/\s+(sutil|sutis)\b/gi, "")
    .replace(/\bfarturas comerciais\b/gi, "movimento no comércio")
    .replace(/\bos carga\b/gi, "as cargas")
    .replace(/\bcarga pesados\b/gi, "cargas pesadas")
    .replace(/\bcarga densos\b/gi, "cargas densas")
    .replace(/\bcarga nervosos\b/gi, "cargas nervosas")
    .replace(/\bcarga poluídos\b/gi, "cargas poluídas")
    .replace(/\bcarga frios\b/gi, "cargas frias")
    .replace(/\bcarga mentais\b/gi, "cargas mentais")
    .replace(/\bcarga respiratórios\b/gi, "cargas respiratórias")
    .replace(/\bcarga voadores\b/gi, "cargas")
    .replace(/\bcarga e poeiras\b/gi, "cargas e poeira")
    .replace(/\bcorrente espiritual (comerciais|poluídas|rasteiras|harmoniosas|ricas|benévolas|perfumadas|agitadas|ancestrais|doloridas)\b/gi, "correntes espirituais $1")
    .replace(/\bcorpo exaustos\b/gi, "corpos exaustos")
    .replace(/\bespíritos encostados pesado\b/gi, "espíritos encostados pesados")
    .replace(/\bespíritos encostados tensas\b/gi, "espíritos encostados tensos")
    .replace(/\bde forma absoluta de forma rústica\b/gi, "de forma absoluta")
    .replace(/\bse sintoniza com a suas\b/gi, "sintoniza-se com suas")
    .replace(/\bse sintoniza com a seu\b/gi, "sintoniza-se com seu")
    .replace(/\bse destaca por sua sua\b/gi, "destaca-se por sua")
    .replace(/\bse destaca por sua seu\b/gi, "destaca-se por seu")
    .replace(/\bos corpo\b/gi, "o corpo")
    .replace(/\bkiumbísticas\b/gi, "pesadas")
    .replace(/\bkiumbísticos\b/gi, "pesados")
    // ajuda ao próximo vira ato concreto nomeado
    .replace(/\bpraticar sua caridade\b/gi, "ajudar quem precisa com ato concreto")
    .replace(/\bsentimentos de caridade mansa\b/gi, "vontade de ajudar quem precisa")
    .replace(/\bfalange da caridade pura\b/gi, "ajuda concreta a quem precisa")
    .replace(/\bcaridade sutil\b/gi, "ajuda concreta a quem precisa")
    .replace(/\bcaridades\b/gi, "ajuda concreta a quem precisa")
    .replace(/\bcaridade\b/gi, "ajuda concreta a quem precisa")
    .replace(/\bcaridos[oa]s?\b/gi, "que ajuda quem precisa");

  // outra tradição: neutraliza frase a frase, sem trocar nome
  if (OUTRA_TRADICAO.test(s)) {
    const frases = s
      .split(/(?<=[.!?])\s+/)
      .map((frase) => (OUTRA_TRADICAO.test(frase) ? neutralizarAtribuicao(frase) : frase))
      .filter((frase) => frase.replace(/[.!?]/g, "").trim().split(/\s+/).length >= 4);
    s = frases.join(" ");
  }

  // frases quebradas pela troca de termo: conserta a frase, não só a palavra
  s = s
    .replace(
      /Dreno de invejas acumulados em peito e corpo e laríngeo, incentivando caminhos livres e mancebos de rezas bravas/gi,
      "Drena a inveja acumulada no peito e na garganta, abrindo caminho e cortando reza brava contra"
    )
    .replace(/\bespíritos encostados parasitas costas\b/gi, "espíritos encostados presos nas costas")
    .replace(/\bde trunfos das costas\b/gi, "pegados nas costas")
    .replace(/\bEstritamente proibidas corporais!/gi, "Banho no corpo estritamente proibido!")
    .replace(/\bpeles de peles finas\b/gi, "peles finas")
    .replace(/\bexpansão material manceba\b/gi, "expansão material")
    .replace(/\bbalcões e caixas comerciais polídos\b/gi, "balcões e caixas comerciais empoeirados")
    .replace(/\s+manceb[oa]s?\b/gi, "")
    .replace(/\bcorpo laríngeos\b/gi, "garganta")
    .replace(/\bcorpo laríngeo\b/gi, "garganta")
    .replace(/\bcanais laríngeos\b/gi, "garganta")
    .replace(/\binvejas acumulados\b/gi, "invejas acumuladas")
    .replace(/\s+ou\s*\)/g, ")")
    .replace(/\(\s*\)/g, "")
    // lista com o mesmo item repetido depois da troca de termo
    .replace(
      /\b(espíritos encostados|espírito encostado|cargas pesadas|carga pesada), ([^,.]+) e \1\b/gi,
      "$1 e $2"
    )
    .replace(
      /\b(espíritos encostados|espírito encostado), ([^,.]+), ([^,.]+) e \1\b/gi,
      "$1, $2 e $3"
    )
    .replace(/\bespíritos encostados( parasitas)? e espíritos encostados\b/gi, "espíritos encostados")
    .replace(/\bespíritos encostados espíritos encostados\b/gi, "espíritos encostados")
    .replace(/\bo garganta\b/gi, "a garganta")
    .replace(/\bdo garganta\b/gi, "da garganta")
    .replace(/\brelaxam a garganta tensos\b/gi, "relaxam a garganta tensa");

  s = removerFrasesMolde(aplicarCorrecoesErvas(s));

  s = s
    .replace(/(?<![A-Za-zÀ-ÿ])([A-Za-zÀ-ÿ]+)\s+\1(?![A-Za-zÀ-ÿ])/gi, "$1")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/\s+(de|da|do|das|dos|e|para|com|em|a|o)\.\s*$/i, ".")
    .replace(/\s{2,}/g, " ")
    .trim();
  if (s && !/[.!?]$/.test(s) && s.length > 3) s += ".";
  return s;
}

/** Campo servido: template vira ausência; texto próprio passa pela limpeza. */
function campo(texto: string, ausencia: string): string {
  const t = (texto || "").trim();
  if (!t || TEMPLATES.has(t)) return ausencia;
  if (/^Inexistente comercialmente/i.test(t)) return ausencia;
  if (/^Nenhuma conhecida em dosagens/i.test(t)) return ausencia;
  if (/antepassadas parteiras bondosas/i.test(t)) return ausencia;
  if (/(farturas comerciais|movimento no comércio)/i.test(t) && /^(Atrai|Chama)/i.test(t))
    return ausencia;
  const limpo = cleanLiturgicalText(t);
  if (
    /^Sem (uso|mito|lenda|registro|curiosidade|banho|defumação|amuleto|pó|óleo|incenso|garrafada|chá)\b/i.test(
      limpo
    ) ||
    ehSoAviso(limpo)
  ) {
    return ausencia;
  }
  return limpo.length >= 4 ? limpo : ausencia;
}

function precaucao(texto: string, ausencia: string, tipo: string): string {
  const t = (texto || "").trim();
  if (!t || TEMPLATES.has(t)) return ausencia;
  if (/^Nenhuma conhecida/i.test(t)) return ausencia;
  // afirmação de segurança sem registro não fica servida
  if (
    tipo === "gestantes" &&
    /(perfeitamente segur|seguro perfeitamente|segura perfeitamente|consumo[^.]*segur|chá moderado seguro|uso[^.]*permitido[^.]*seguro|banhos permitidos de modo seguro)/i.test(t) &&
    !/(proibid|contraindicad)/i.test(t)
  ) {
    return ausencia;
  }
  if (
    tipo === "criancas" &&
    /(muito segur|segura|indicada)/i.test(t) &&
    !/(evitar|proibid|contraindicad|não)/i.test(t)
  ) {
    return ausencia;
  }
  if (tipo === "animais" && /^Segura\b/i.test(t)) {
    return ausencia;
  }
  if (
    tipo === "gestantes" &&
    /(segur|permitid|ideais)/i.test(t) &&
    !/(proibid|contraindicad|evitar|não)/i.test(t)
  ) {
    return ausencia;
  }
  let limpo = cleanLiturgicalText(t);
  limpo = limpo
    .replace(
      /Extremamente segur[oa][^.]*\./gi,
      "Toxicidade não registrada nesta ficha. Não ingerir, não passar na pele nem nos olhos sem orientação da casa."
    )
    .replace(
      /Extremamente seguro ordinariamente em defumações\./gi,
      "Toxicidade não registrada nesta ficha. Não ingerir sem orientação da casa."
    )
    .replace(
      /(Altíssimo|Excelente) nível de segurança[^.]*\./gi,
      "Toxicidade não registrada nesta ficha. Não ingerir, não passar na pele nem nos olhos sem orientação da casa."
    )
    .replace(/perfeitamente segur[oa]/gi, "sem segurança registrada")
    .replace(/seguro perfeitamente/gi, "sem segurança registrada")
    .replace(/segura perfeitamente/gi, "sem segurança registrada");
  return limpo.length >= 4 ? limpo : ausencia;
}

/** Preparo de ingestão sem proibição ganha proibição: registro não é receita. */
function preparo(texto: string, ausencia: string): string {
  const limpo = campo(texto, ausencia);
  if (
    limpo !== ausencia &&
    !/(não|proibid|sem .* registrado|evitar|contraindicad)/i.test(limpo)
  ) {
    return `${limpo} Não ingerir sem orientação da casa.`;
  }
  return limpo;
}

const FALANGE_INVALIDA =
  /Preto|Cosme|Ondina|Cabocl|Pomba Giras? do Sol|Guardiões das Matas|Exus da Saúde|Exus Atraentes|Almas Sábias|Oxalá|Oxum|Iemanjá|Iansã|Ogum|Xangô|Nanã|Obaluaê|Oxóssi|Umbanda|Candomblé/i;
const ENTIDADE_INVALIDA =
  /Preto Velho|Vovó|Pai Joaquim|Pai Tomás|Bonifácio|Cabocl|Orixá|Pomba Gira do Sol|Pomba Gira Das Dores|Exu Manco|Mestre Juremeiro|Oxalá|Oxum|Iemanjá|Iansã|Ogum|Xangô|Nanã|Obaluaê|Oxóssi|Umbanda|Candomblé/i;

/** Campo curto (família, origem, altura...): limpa sem virar frase. */
function campoCurto(texto: string): string {
  const t = (texto || "").trim();
  if (!t) return "";
  return aplicarCorrecoesErvas(neutralizarAtribuicao(t))
    .replace(/\s+(sutil|sutis)(?![A-Za-zÀ-ÿ])/gi, "")
    .replace(/\.+$/, "")
    .trim();
}

function sanitizeHerb(herb: Herb): Herb {
  const reinos = normalizeHerbReinos(herb.associacoes?.reinos);
  const planeta = planetaDaCasa(herb.planetaRegente);

  const falanges = (herb.associacoes?.falanges || [])
    .filter((f) => !FALANGE_INVALIDA.test(f))
    .map((f) => cleanLiturgicalText(f).replace(/\.+$/, ""))
    .filter(Boolean);
  const entidades = (herb.associacoes?.entidades || [])
    .filter((e) => !ENTIDADE_INVALIDA.test(e))
    .map((e) => cleanLiturgicalText(e).replace(/\.+$/, ""))
    .filter(Boolean);

  const rawExplicacao = herb.associacoes?.explicacao || "";
  const explicacao =
    !rawExplicacao ||
    OUTRA_TRADICAO.test(rawExplicacao) ||
    /sintoniza-se com as forças da natureza|Netuno|Urano|Plutão/i.test(rawExplicacao)
      ? explicacaoRegistrada(
          herb.nomePopular,
          reinos,
          herb.classificacaoEnergia,
          herb.elementos,
          planeta
        )
      : cleanLiturgicalText(rawExplicacao).length >= 4
        ? cleanLiturgicalText(rawExplicacao)
        : explicacaoRegistrada(
            herb.nomePopular,
            reinos,
            herb.classificacaoEnergia,
            herb.elementos,
            planeta
          );

  const descricao = campo(
    herb.descricaoBotanica,
    "Parte usada e descrição botânica ainda não registradas nesta ficha."
  );

  return {
    ...herb,
    nomePopular: aplicarCorrecoesErvas(herb.nomePopular).trim(),
    nomeCientifico: aplicarCorrecoesErvas(herb.nomeCientifico).trim(),
    regioes: (herb.regioes || []).map(campoCurto).filter(Boolean),
    id: herb.id
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/\s+/g, "-"),
    outrosNomes: (herb.outrosNomes || [])
      .filter((n) => !OUTRA_TRADICAO.test(n))
      .map(campoCurto)
      .filter(Boolean),
    familiaBotanica:
      herb.familiaBotanica === "Botânica Tradicional" ? "" : campoCurto(herb.familiaBotanica),
    origem:
      herb.origem === "Nativa ou Aclimatada no Brasil" ? "" : campoCurto(herb.origem),
    altura: herb.altura === "Porte variável" ? "" : campoCurto(herb.altura),
    tipoDePlanta:
      herb.tipoDePlanta === "Arbusto ou Erva" ? "" : campoCurto(herb.tipoDePlanta),
    cicloDeVida: campoCurto(herb.cicloDeVida),
    descricaoBotanica: /é uma espécie vegetal de marcada presença/.test(descricao)
      ? "Parte usada e descrição botânica ainda não registradas nesta ficha."
      : descricao,
    partes: {
      ...herb.partes,
      detalhePartes: /concentram sua força vegetal e princípios voláteis/.test(
        herb.partes.detalhePartes
      )
        ? "Parte usada e descrição botânica ainda não registradas nesta ficha."
        : campo(
            herb.partes.detalhePartes,
            "Parte usada e descrição botânica ainda não registradas nesta ficha."
          ),
    },
    usosEspirituais: campo(herb.usosEspirituais, "Sem uso espiritual registrado para esta erva na casa."),
    usosMagicos: campo(herb.usosMagicos, "Sem uso mágico registrado para esta erva na casa."),
    // 4 campos sem fonte especificada: vazios, a tela esconde.
    usosMedicinaisTridicionais: "",
    usosIndigenas: "",
    usosAfroBrasileiros: "",
    usosPopulares: (() => {
      const popular = campo(
        herb.usosPopulares,
        "Sem uso popular registrado para esta erva na casa."
      );
      return /(garrafada|pinga|cachaça|ingerir|inalação direta|lavagem nasal|lavar os olhos|olhos inflamados|chá|xarope|beber|tomar|mastigar|gargarejo|infusão|decocção)/i.test(
        popular
      ) && !/(não|proibid)/i.test(popular)
        ? `${popular} Registro popular, não é receita. Não fazer nem ingerir sem orientação da casa.`
        : popular;
    })(),
    planetaRegente: planeta,
    associacoes: { reinos, falanges, entidades, explicacao },
    magiaPositiva: {
      aberturaCaminhos: campo(herb.magiaPositiva.aberturaCaminhos, AUSENCIA.uso("abertura de caminhos")),
      protecao: campo(herb.magiaPositiva.protecao, AUSENCIA.uso("proteção")),
      prosperidade: campo(herb.magiaPositiva.prosperidade, AUSENCIA.uso("prosperidade")),
      amor: campo(herb.magiaPositiva.amor, AUSENCIA.uso("amor")),
      justica: campo(herb.magiaPositiva.justica, AUSENCIA.uso("justiça")),
      cura: campo(herb.magiaPositiva.cura, AUSENCIA.uso("cura")),
      mediunidade: campo(herb.magiaPositiva.mediunidade, AUSENCIA.uso("mediunidade")),
      ancestralidade: campo(herb.magiaPositiva.ancestralidade, AUSENCIA.uso("ancestralidade")),
      sonhos: campo(herb.magiaPositiva.sonhos, AUSENCIA.uso("sonhos")),
      transformacao: campo(herb.magiaPositiva.transformacao, AUSENCIA.uso("transformação")),
      purificacao: campo(herb.magiaPositiva.purificacao, AUSENCIA.uso("purificação")),
    },
    magiaNegativa: {
      banimento: campo(
        herb.magiaNegativa.banimento,
        "Sem uso de banimento registrado para esta erva na casa. Carga pesada, sujeira de demanda e espírito encostado no corpo se tratam com orientação da casa, não por receita de ficha."
      ),
      banhos: campo(herb.magiaNegativa.banhos, AUSENCIA.preparo("banho")),
      defumacoes: campo(herb.magiaNegativa.defumacoes, AUSENCIA.preparo("defumação")),
      amuletos: campo(herb.magiaNegativa.amuletos, AUSENCIA.preparo("amuleto")),
      pos: campo(herb.magiaNegativa.pos, AUSENCIA.preparo("pó")),
      oleos: campo(herb.magiaNegativa.oleos, AUSENCIA.preparo("óleo")),
      incensos: campo(herb.magiaNegativa.incensos, AUSENCIA.preparo("incenso")),
      garrafadas: preparo(herb.magiaNegativa.garrafadas, AUSENCIA.preparo("garrafada")),
      chas: preparo(herb.magiaNegativa.chas, AUSENCIA.preparo("chá")),
    },
    precaucoes: {
      toxicidade: precaucao(herb.precaucoes.toxicidade, AUSENCIA.toxicidade, "toxicidade"),
      contraindicacoes: precaucao(
        herb.precaucoes.contraindicacoes,
        AUSENCIA.contraindicacoes,
        "contraindicacoes"
      ),
      riscoParaAnimais: precaucao(herb.precaucoes.riscoParaAnimais, AUSENCIA.animais, "animais"),
      riscoParaCriancas: precaucao(
        herb.precaucoes.riscoParaCriancas,
        AUSENCIA.criancas,
        "criancas"
      ),
      riscoParaGestantes: precaucao(
        herb.precaucoes.riscoParaGestantes,
        AUSENCIA.gestantes,
        "gestantes"
      ),
    },
    simbolismo: {
      mitos: campo(herb.simbolismo.mitos, "Sem mito registrado no acervo da casa."),
      lendas: campo(herb.simbolismo.lendas, "Sem lenda registrada no acervo da casa."),
      folclore: campo(herb.simbolismo.folclore, "Sem registro de folclore no acervo da casa."),
      curiosidades: campo(
        herb.simbolismo.curiosidades,
        "Sem curiosidade registrada no acervo da casa."
      ),
      referenciasHistoricas: "",
    },
  };
}

// ---------------------------------------------------------------------------
// Duplicadas: mesma planta com id/nome variando funde numa ficha só.
// Chave é o nome popular sem acento (Cipó-Mil-Homens, Hortelã-Pimenta);
// Embaúba-da-Mata é a mesma Cecropia pachystachya da Embaúba e funde nela.
// Ficha mais completa é a base; ficha direta das partes 13-15 vence nos usos.
// Planta diferente com id repetido (Hortelã-Rasteira) não funde: fica própria.
// ---------------------------------------------------------------------------

function chaveNome(nome: string): string {
  const chave = nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return chave === "embauba-da-mata" ? "embauba" : chave;
}

function ehAusencia(texto: string): boolean {
  if (!texto) return true;
  const t = texto.trim();
  if (
    /^Sem (uso|mito|lenda|registro|curiosidade|banho|defumação|amuleto|pó|óleo|incenso|garrafada|chá)/i.test(
      t
    ) ||
    /não registrad[oa] nesta ficha|ainda não registradas/i.test(t) ||
    TEMPLATES.has(t) ||
    ehSoAviso(t)
  ) {
    return true;
  }
  // Campo só de molde (exato ou variante) é ausência: registro próprio de
  // ficha duplicada vence; sem ele, o campo servido vira ausência honesta.
  const resto = removerFrasesMolde(t).trim();
  return !resto || ehSoAviso(resto);
}

function completude(herb: Herb): number {
  const textos = [
    herb.descricaoBotanica,
    herb.partes.detalhePartes,
    herb.usosEspirituais,
    herb.usosMagicos,
    herb.usosPopulares,
    ...Object.values(herb.magiaPositiva),
    ...Object.values(herb.magiaNegativa),
    ...Object.values(herb.precaucoes),
    herb.simbolismo.mitos,
    herb.simbolismo.lendas,
    herb.simbolismo.folclore,
    herb.simbolismo.curiosidades,
  ];
  return (
    textos.filter((t) => !ehAusencia(t)).length * 10 +
    (herb.associacoes.falanges.length + herb.associacoes.entidades.length) +
    (herb.altura ? 2 : 0)
  );
}

function escolher(a: string, b: string): string {
  if (ehAusencia(a)) return b;
  if (ehAusencia(b)) return a;
  return removerFrasesMolde(a).length >= removerFrasesMolde(b).length ? a : b;
}

function escolherPrecaucao(a: string, b: string): string {
  if (ehAusencia(a)) return b;
  if (ehAusencia(b)) return a;
  const aviso = (t: string) =>
    /(proibid|tóxic|não ingerir|não usar|contraindicad|abortiv|queima|cega|morte|risco)/i.test(t)
      ? 100
      : 0;
  return aviso(a) + a.length >= aviso(b) + b.length ? a : b;
}

function fundir(
  atual: { herb: Herb; part: number },
  nova: { herb: Herb; part: number }
): { herb: Herb; part: number } {
  const base = completude(atual.herb) >= completude(nova.herb) ? atual : nova;
  const outra = base === atual ? nova : atual;
  const direta = nova.part >= 13 ? nova : atual.part >= 13 ? atual : null;

  const secao = <T extends Record<string, string>>(
    a: T,
    b: T,
    pick: (x: string, y: string) => string
  ): T => {
    const out = { ...a };
    for (const k of Object.keys(a) as (keyof T)[]) {
      out[k] = pick(a[k] as string, b[k] as string) as T[keyof T];
    }
    return out;
  };

  const herb: Herb = {
    ...base.herb,
    id: chaveNome(base.herb.nomePopular),
    letra: base.herb.nomePopular.charAt(0).toUpperCase(),
    outrosNomes: Array.from(
      new Set([...base.herb.outrosNomes, ...outra.herb.outrosNomes])
    ).filter((n) => chaveNome(n) !== chaveNome(base.herb.nomePopular)),
    familiaBotanica: escolher(base.herb.familiaBotanica, outra.herb.familiaBotanica),
    origem: escolher(base.herb.origem, outra.herb.origem),
    regioes: base.herb.regioes.length >= outra.herb.regioes.length
      ? base.herb.regioes
      : outra.herb.regioes,
    altura: escolher(base.herb.altura, outra.herb.altura),
    tipoDePlanta: escolher(base.herb.tipoDePlanta, outra.herb.tipoDePlanta),
    cicloDeVida: escolher(base.herb.cicloDeVida, outra.herb.cicloDeVida),
    descricaoBotanica: escolher(base.herb.descricaoBotanica, outra.herb.descricaoBotanica),
    partes: {
      folhas: base.herb.partes.folhas || outra.herb.partes.folhas,
      flores: base.herb.partes.flores || outra.herb.partes.flores,
      raizes: base.herb.partes.raizes || outra.herb.partes.raizes,
      sementes: base.herb.partes.sementes || outra.herb.partes.sementes,
      frutos: base.herb.partes.frutos || outra.herb.partes.frutos,
      caule: base.herb.partes.caule || outra.herb.partes.caule,
      cascas: base.herb.partes.cascas || outra.herb.partes.cascas,
      resina: base.herb.partes.resina || outra.herb.partes.resina,
      seiva: base.herb.partes.seiva || outra.herb.partes.seiva,
      detalhePartes: escolher(base.herb.partes.detalhePartes, outra.herb.partes.detalhePartes),
    },
    // uso direto das partes 13-15 vence; sem ela, fica o da ficha completa
    usosEspirituais: direta && !ehAusencia(direta.herb.usosEspirituais)
      ? direta.herb.usosEspirituais
      : escolher(base.herb.usosEspirituais, outra.herb.usosEspirituais),
    usosMagicos: direta && !ehAusencia(direta.herb.usosMagicos)
      ? direta.herb.usosMagicos
      : escolher(base.herb.usosMagicos, outra.herb.usosMagicos),
    usosPopulares: direta && !ehAusencia(direta.herb.usosPopulares)
      ? direta.herb.usosPopulares
      : escolher(base.herb.usosPopulares, outra.herb.usosPopulares),
    classificacaoEnergia: direta
      ? direta.herb.classificacaoEnergia
      : base.herb.classificacaoEnergia,
    elementos: direta && direta.herb.elementos.length > 0
      ? direta.herb.elementos
      : base.herb.elementos,
    planetaRegente: direta ? direta.herb.planetaRegente : base.herb.planetaRegente,
    associacoes: {
      reinos: Array.from(
        new Set([
          ...normalizeHerbReinos(base.herb.associacoes.reinos),
          ...normalizeHerbReinos(outra.herb.associacoes.reinos),
        ])
      ),
      falanges: Array.from(
        new Set([...base.herb.associacoes.falanges, ...outra.herb.associacoes.falanges])
      ),
      entidades: Array.from(
        new Set([...base.herb.associacoes.entidades, ...outra.herb.associacoes.entidades])
      ),
      explicacao: (() => {
        const padrao = /: planta (quente|morna|fria),/;
        const a = base.herb.associacoes.explicacao;
        const b = outra.herb.associacoes.explicacao;
        if (padrao.test(a) && !padrao.test(b)) return b;
        if (padrao.test(b) && !padrao.test(a)) return a;
        return a;
      })(),
    },
    magiaPositiva: secao(base.herb.magiaPositiva, outra.herb.magiaPositiva, escolher),
    magiaNegativa: secao(base.herb.magiaNegativa, outra.herb.magiaNegativa, escolher),
    precaucoes: secao(base.herb.precaucoes, outra.herb.precaucoes, escolherPrecaucao),
    simbolismo: secao(base.herb.simbolismo, outra.herb.simbolismo, escolher),
  };
  return { herb, part: Math.max(atual.part, nova.part) };
}

const porNome = new Map<string, { herb: Herb; part: number }>();
const porIdCientifico = new Map<string, string>();
const ordem: string[] = [];
for (const item of mergedWithSource) {
  const chaveNomePopular = chaveNome(item.herb.nomePopular);
  const idCientifico = `${chaveNome(item.herb.id)}|${item.herb.nomeCientifico.toLowerCase()}`;
  // mesma planta com nome variando (mesmo id e mesmo nome científico) funde;
  // espécie diferente com id repetido (Hortelã-Rasteira) fica ficha própria
  const chave = porNome.has(chaveNomePopular)
    ? chaveNomePopular
    : porIdCientifico.get(idCientifico) || chaveNomePopular;
  const existente = porNome.get(chave);
  if (!existente) {
    porNome.set(chave, item);
    porIdCientifico.set(idCientifico, chave);
    ordem.push(chave);
  } else {
    porNome.set(chave, fundir(existente, item));
  }
}

export const herbsData: Herb[] = ordem.map((chave) =>
  sanitizeHerb(porNome.get(chave)!.herb)
);
