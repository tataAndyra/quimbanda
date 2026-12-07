import { AncestralEntity } from "../types";

export const entities: AncestralEntity[] = [
  // ==========================================
  // REINO DA LIRA (Domingo | Sol | Ouro | Nº 5)
  // Rulers: Exu Lúcifer / Rei da Lira & Maria Padilha Rainha da Lira
  // ==========================================
  {
    id: 'lucifer', name: 'Exu Lúcifer / Rei da Lira', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano Supremo do Reino da Lira',
    beverage: 'Vinho Tinto Licoroso, Conhaque', smoke: 'Charutos espessos',
    offerings: 'Ouro, Moedas de alto valor, Bife mal passado com mel, Farofa de milho, Mel puro', herbs: ['Sândalo', 'Alecrim', 'Gengibre'],
    description: 'Governa o Reino da Lira. Personifica o triunfo da vontade e do intelecto sobre a matéria, o poder aquisitivo e a soberana elevação de consciência. Concede clareza estratégica, magnetismo real, sabedoria em grandes negócios e abertura de caminhos financeiros.',
    personalityArchetype: 'Intelecto solar, postura altiva, autonomia de pensamento, ambição lúcida e recusa absoluta à servidão moral ou mediocridade.',
    ancestralRootRole: 'Na 7ª Caída, coroa filhos chamados a romper ciclos de submissão e pobreza familiar através do conhecimento, da liderança e do domínio da palavra.',
    oracleVoice: 'Ilumine a própria cabeça antes de pedir coroa: quem domina a razão e o próprio valor governa a praça.'
  },
  {
    id: 'padilha-lira', name: 'Maria Padilha Rainha da Lira', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rainha e Soberana do Reino da Lira',
    beverage: 'Champagne, Vinho fino, Licor de cereja', smoke: 'Cigarrilhas finas',
    offerings: 'Rosas vermelhas aveludadas, Frutas cristalizadas, Joias, Maçãs vermelhas com mel', herbs: ['Rosa Vermelha', 'Canela', 'Manjericão'],
    description: 'Soberana do Reino da Lira. Rege a inteligência rápida, o poder magnético de atração, a altivez, a eloquência diplomática e o equilíbrio inabalável da autoestima e do comando afetivo.',
    personalityArchetype: 'Presença magnética, olhar que lê intenções em segundos, elegância natural, independência afetiva e palavra que encanta ou corta sem perder a classe.',
    ancestralRootRole: 'Resgata a dignidade feminina e o amor-próprio na linhagem, curando gerações de mulheres ou homens humilhados em relações desiguais.',
    oracleVoice: 'Nunca sente em mesa onde seu valor é negociado por baixo: quem sabe quem é jamais mendiga afeto ou lugar.'
  },
  {
    id: 'rei-inferno', name: 'Exu Rei dos Sete Infernos', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião do Inferno (Lira)',
    beverage: 'Cachaça forte, Conhaque', smoke: 'Charuto forte de fumo de rolo',
    offerings: 'Dendê quente, Bife mal passado, Pimentas vermelhas, Farofa com enxofre ritual', herbs: ['Pimenta Dedo-de-Moça', 'Enxofre', 'Arruda'],
    description: 'Chefe da Legião do Inferno. Atua nas profundezas incandescentes da psique humana para libertar o ser de comportamentos autodestrutivos, compulsões e hipocrisias, ensinando que o fogo da crise lapida o espírito.',
    personalityArchetype: 'Intensidade vulcânica, franqueza visceral, aversão a falsos moralismos e força bruta para atravessar o próprio caos e sair temperado como aço.',
    ancestralRootRole: 'Queima maldições familiares pesadas, vícios autodestrutivos e pactos de sofrimento que corriam ocultos no sangue.',
    oracleVoice: 'Não fuja do seu próprio fogo: enfrente a verdade nua do que você deseja e queime o que te aprisiona.'
  },
  {
    id: 'rainha-inferno', name: 'Pombagira Rainha dos Sete Infernos', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião do Inferno (Lira)',
    beverage: 'Vinho tinto seco, Conhaque', smoke: 'Cigarrilha de fumo escuro',
    offerings: 'Rosas vermelhas, Padê com pimenta e dendê, Velas pretas e vermelhas', herbs: ['Losna', 'Pimenta', 'Samambaia'],
    description: 'Guia implacável na escuridão passional do ser. Acolhe e orienta almas sob intensa perturbação sentimental, transmutando obsessões, traições e dores profundas em soberania e direção firme.',
    personalityArchetype: 'Temperamento passional, profundo, destemido diante de tabus e dotado de um radar infalível contra mentiras e traições.',
    ancestralRootRole: 'Corta correntes de paixões obsessivas, tragédias passionais e dores de traição que se repetiam na árvore genealógica.',
    oracleVoice: 'Transforme a brasa que te feriu em coroa de poder: nenhuma dor tem licença para destruir quem caminha comigo.'
  },
  {
    id: 'rei-cabare', name: 'Exu Rei dos Cabarés', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / Legião do Cabaré (Lira)',
    beverage: 'Whisky de malte, Conhaque, Vinhos finos', smoke: 'Charutos de alta qualidade',
    offerings: 'Moedas de alto valor, Padê frio com mel, Carnes assadas na brasa', herbs: ['Hortelã', 'Alecrim', 'Gengibre'],
    description: 'Reúne a ancestralidade de diplomáticas e influentes figuras de negócios, política e estratégia noturna. Mestre na negociação e na feitiçaria de bastidor, resolve pelejas financeiras, trabalhistas, judiciais e emocionais.',
    personalityArchetype: 'Diplomata nato, estrategista de salão, observador frio dos desejos alheios e mestre em fechar acordos onde todos acham que ganharam.',
    ancestralRootRole: 'Concede tino político e proteção nos bastidores do poder, ensinando o descendente a negociar com reis e plebeus sem perder o controle.',
    oracleVoice: 'Conheça o desejo e o preço de quem senta à sua frente e você terá a chave de qualquer porta.'
  },
  {
    id: 'rainha-cabare', name: 'Rainha dos Cabarés', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / Legião do Cabaré (Lira)',
    beverage: 'Champagne rosé, Licores refinados', smoke: 'Cigarrilhas perfumadas',
    offerings: 'Joias, Frutas cristalizadas, Perfumes marcantes, Cigarrilhas', herbs: ['Rosas Vermelhas', 'Canela', 'Manjericão'],
    description: 'Soberana da noite, do fascínio e do charme estratégico. Concede vitalidade, alegria de viver, magnetismo irresistível e discernimento afiado para contornar entraves afetivos e comerciais.',
    personalityArchetype: 'Sedução inteligente, alegria contagiante, domínio da própria imagem e habilidade de virar o jogo a seu favor com um sorriso.',
    ancestralRootRole: 'Transmite o dom do encanto magnético e da independência financeira, impedindo que o filho seja usado ou descartado.',
    oracleVoice: 'Encante a praça com o seu brilho, mas guarde o segredo do seu coração e do seu cofre a sete chaves.'
  },
  {
    id: 'sete-encruzilhadas-lira', name: 'Exu das Sete Encruzilhadas', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Exu das Sete Encruzilhadas do Reino da Lira',
    beverage: 'Vinho Tinto Licoroso, Conhaque', smoke: 'Charutos espessos',
    offerings: 'Ouro, Moedas de alto valor, Bife mal passado com mel, Farofa de milho, Mel puro', herbs: ['Sândalo', 'Alecrim', 'Gengibre'],
    description: 'Exu das Sete Encruzilhadas pertencente somente ao Reino da Lira. Rege os cruzamentos de caminhos no campo da palavra, do comércio e da conquista, abrindo as sete saídas em que a Lira multiplica ouro, negociação e prosperidade.',
    personalityArchetype: 'Astúcia elegante, palavra que abre porta, leitura rápida de intenções e escolha firme de um caminho só.',
    ancestralRootRole: 'Coroa filhos que rompem divisões e meias-bocas na linhagem, abrindo frente de prosperidade e respeito na própria casa.',
    oracleVoice: 'Sete encruzilhadas se abrem sob a minha coroa: escolha uma, sustente a escolha e o ouro vem atrás.'
  },
  {
    id: 'ze-pelintra', name: 'Zé Pelintra', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'almas'],
    meaning: 'Chefe do Povo / Legião dos Malandros (Lira)',
    beverage: 'Cerveja branca gelada, Cachaça pura, Batida de coentro/gengibre', smoke: 'Cigarros de filtro branco, Charutos suaves',
    offerings: 'Padê com carne de gado, Fitas vermelhas e brancas, Velas bicolores, Cravo', herbs: ['Alevante', 'Manjericão', 'Guiné'],
    description: 'Mestre boêmio da malandragem sagrada e patrono das ruas. Transita com diplomacia e sabedoria do morro ao asfalto, apaziguando conflitos com lábia e sagacidade, abrindo caminhos, protegendo os trabalhadores na noite e trazendo cura.',
    personalityArchetype: 'Jogo de cintura imbatível, lealdade aos humildes, inteligência de rua, humor afiado e capacidade de sair ileso de qualquer emboscada.',
    ancestralRootRole: 'Representa a sobrevivência urbana afro-indígena-brasileira (do Catimbó à Lapa): protege a família contra a injustiça, a miséria e a covardia.',
    oracleVoice: 'Comigo ninguém pisa em quem trabalha direito: tenha jogo de cintura, respeite os pequenos e deixe que a navalha do destino corta o covarde.'
  },
  {
    id: 'maria-navalha', name: 'Maria Navalha', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião dos Malandros (Lira)',
    beverage: 'Cerveja gelada, Sidra, Vinhos secos', smoke: 'Cigarros longos',
    offerings: 'Padê com pimenta, Navalha simbólica, Moedas correntes, Rosas vermelhas', herbs: ['Pimenta Preta', 'Alevante', 'Arruda'],
    description: 'Estrategista afiada das ruas e da boemia. Conhecedora das fraquezas e fortalezas da alma humana, corta abusos, soluciona contendas judiciais e afetivas com agilidade e proteção contundente.',
    personalityArchetype: 'Mulher/homem de fibra, língua direta, coragem física e moral, que não leva desaforo para casa e defende os seus na ponta do aço.',
    ancestralRootRole: 'Corta na raiz históricos familiares de abuso, violência doméstica, exploração e traição, levantando a guarda da dignidade.',
    oracleVoice: 'Palavra macia para quem merece respeito, fio de navalha para quem tentar pisar na sua honra.'
  },
  {
    id: 'pagao', name: 'Exu Pagão', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['almas', 'matas'],
    meaning: 'Chefe do Povo / Legião do Oriente (Lira)',
    beverage: 'Vinho encorpado, Conhaque com especiarias', smoke: 'Charutos aromatizados',
    offerings: 'Cristais, Tecidos vermelhos e dourados, Moedas antigas, Pós de encanto, Incenso de olíbano', herbs: ['Sândalo', 'Olíbano', 'Mirra'],
    description: 'Mestre detentor das ciências antigas, do conhecimento oculto, dos elixires e das rezas livres de dogmas coloniais. Facilita o sucesso de negociantes, artistas, livres-pensadores e praticantes de alta magia.',
    personalityArchetype: 'Espírito livre de dogmas, estudioso de mistérios antigos, reservado em sua fé e dotado de intuição comercial e mágica refinada.',
    ancestralRootRole: 'Reconecta o consulente à sabedoria pré-colonial e aos pactos livres dos antepassados, dissolvendo culpas religiosas herdadas.',
    oracleVoice: 'Liberte sua mente dos pecados inventados pelos homens e beba direto na fonte da sabedoria antiga.'
  },
  {
    id: 'oriente-pomba', name: 'Pombagira do Oriente', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['almas', 'praia'],
    meaning: 'Chefe do Povo / Legião do Oriente (Lira)',
    beverage: 'Vinhos doces, Licores de anis e especiarias', smoke: 'Cigarrilhas com cravo',
    offerings: 'Perfumes orientais, Tapeçarias, Frutas exóticas, Joias, Flores', herbs: ['Mirra', 'Sândalo', 'Canela'],
    description: 'Conhecedora das medicinas ancestrais, dos perfumes alquímicos e dos encantos do Oriente. Promove a fertilidade, a restauração da vitalidade física e espiritual e a atração de riquezas.',
    personalityArchetype: 'Sensibilidade estética apurada, intuição oracular, mistério envolvente e mão de cura através de aromas, ervas e palavras.',
    ancestralRootRole: 'Traz a herança de antigas curandeiras, perfumistas e adivinhas, despertando os dons de vidência e prosperidade na coroa.',
    oracleVoice: 'O segredo do encanto está no detalhe invisível: perfume o seu caminho com sabedoria e a riqueza virá até a sua tenda.'
  },
  {
    id: 'chama-dinheiro', name: 'Exu Chama Dinheiro', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'matas'],
    meaning: 'Chefe do Povo / Legião do Ouro (Lira)',
    beverage: 'Conhaque, Whisky', smoke: 'Charutos espessos',
    offerings: 'Moedas de alto valor, Padê amarelo com mel, Milho torrado, Fitas douradas', herbs: ['Canela', 'Girassol', 'Louro'],
    description: 'Mestre da Legião do Ouro. Ensina que a verdadeira riqueza nasce da visão estratégica aplicada à disciplina. Impulsiona a escavação de oportunidades e o giro constante da abundância material.',
    personalityArchetype: 'Faro implacável para negócios, mente ambiciosa e organizada, aversão ao desperdício e habilidade de enxergar lucro onde ninguém vê.',
    ancestralRootRole: 'Quebra votos e maldições de miséria familiar, instaurando uma nova linhagem de fartura, patrimônio e inteligência financeira.',
    oracleVoice: 'O ouro respeita quem sabe chamá-lo pelo trabalho e guardá-lo com inteligência: abra a porta da sua casa para a fartura.'
  },
  {
    id: 'pombogira-chama-dinheiro', name: 'Pombagira Chama Dinheiro', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'praia'],
    meaning: 'Chefe do Povo / Legião do Ouro (Lira)',
    beverage: 'Champagne dourado, Licor de menta', smoke: 'Cigarrilhas finas',
    offerings: 'Joias douradas, Moedas, Frutas cristalizadas, Mel puro', herbs: ['Canela', 'Alecrim', 'Sândalo'],
    description: 'Atrai fartura, refinamento, clientela fiel e estabilidade financeira, aguçando a intuição comercial para identificar oportunidades valiosas e multiplicar ganhos.',
    personalityArchetype: 'Magnetismo de abundância, bom gosto, tino comercial afiado e postura de quem nasceu para a fartura e jamais aceita a escassez.',
    ancestralRootRole: 'Cura o bloqueio ancestral de medo de enriquecer, abrindo o fluxo de recebimento e valorização profissional na família.',
    oracleVoice: 'Valorize o seu passe e o seu ofício: o dinheiro corre para as mãos de quem se porta como rainha.'
  },
  {
    id: 'veludo-lira', name: 'Exu Veludo da Lira', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['cruzeiro', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião das Praças (Lira)',
    beverage: 'Whisky de qualidade, Conhaque', smoke: 'Charutos',
    offerings: 'Padê, Tecidos aveludados vermelhos, Moedas douradas', herbs: ['Alecrim', 'Manjericão', 'Hortelã'],
    description: 'Entidade de refinada elegância, tato político e oratória contundente. Atua nos espaços públicos, tribunais e centros comerciais conectando correntes prósperas para selar alianças vitoriosas.',
    personalityArchetype: 'Punho de ferro em luva de veludo: extrema educação, porte nobre, persuasão silenciosa e implacável precisão estratégica.',
    ancestralRootRole: 'Eleva o patamar social e diplomático da linhagem, abrindo portas em ambientes de alta decisão que antes estavam fechados à família.',
    oracleVoice: 'Não grite quando um sussurro firme resolve: vença pela classe, pela aliança certa e pelo golpe sem alarde.'
  },
  {
    id: 'sete-saias-praca', name: 'Pombagira Sete Saias', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Praças (Lira)',
    beverage: 'Champagne, Cidra de maçã', smoke: 'Cigarrilhas',
    offerings: 'Sete almôndegas cruas com mel, 7 espigas de milho, 7 ovos cozidos, 7 búzios, rosas', herbs: ['Rosas coloridas', 'Canela', 'Alfazema'],
    description: 'Harmoniza correntes energéticas complexas nas cidades e praças. Traz magnetismo vibrante, saúde, autoestima e aceleração imediata nas vendas e nos relacionamentos.',
    personalityArchetype: 'Versatilidade vibrante, alegria magnética, capacidade de lidar com sete situações ao mesmo tempo e forte presença popular.',
    ancestralRootRole: 'Desata nós de tristeza e estagnação familiar, trazendo movimento, fertilidade e alegria de viver para a coroa.',
    oracleVoice: 'Gire a saia do destino e sacuda a poeira da tristeza: a praça é de quem tem coragem de dançar no meio da roda.'
  },
  {
    id: 'cigano', name: 'Exu Cigano', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['praia', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião do Comércio (Lira)',
    beverage: 'Vinho encorpado, Conhaque', smoke: 'Cigarros de boa marca, Charutos',
    offerings: 'Moedas de várias nações, Frutas secas, Pão com mel, Padê de milho', herbs: ['Louro', 'Alecrim', 'Sândalo'],
    description: 'Mestre do comércio livre, das rotas mercantis e da circulação monetária. Impulsiona a constante troca de bens, informações e energias, garantindo dinamismo e lucro aos empreendimentos.',
    personalityArchetype: 'Negociador nato, espírito livre, olho clínico para oportunidades em trânsito e habilidade de fazer dinheiro em qualquer praça.',
    ancestralRootRole: 'Honra o sangue nômade e mercador da família, garantindo que nunca falte moeda no bolso nem estrada aberta aos pés.',
    oracleVoice: 'Moeda parada enferruja: faça o seu talento circular pelo mundo e o lucro dobrará na sua mão.'
  },
  {
    id: 'cigana-sete-saias', name: 'Pombagira Cigana das Sete Saias', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['praia', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião do Comércio (Lira)',
    beverage: 'Vinho tinto doce, Licor de cereja', smoke: 'Cigarrilhas perfumadas',
    offerings: 'Baralhos, Cristais, Frutas doces, Pós de prosperidade, Fitas coloridas', herbs: ['Canela', 'Rosas', 'Gengibre'],
    description: 'Guia do encanto, da vidência, da diplomacia comercial e das parcerias prósperas. Confere capacidade de persuasão, intuição certeira para negócios e atração de abundância.',
    personalityArchetype: 'Intuição certeira, lábia encantadora, liberdade de espírito e talento para ler a sorte e fechar bons tratos.',
    ancestralRootRole: 'Desperta a vidência oracular e a proteção cigana de sangue, unindo liberdade pessoal com prosperidade material.',
    oracleVoice: 'Leia os sinais antes de abrir o jogo: quem confia na própria intuição nunca assina contrato cego.'
  },

  // ==========================================
  // REINO DAS ALMAS (Segunda-Feira | Lua | Prata | Nº 2)
  // Rulers: Exu Rei das Almas & Pombagira Rainha das Almas
  // ==========================================
  {
    id: 'rei-almas', name: 'Exu Rei das Almas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Rei e Soberano Supremo do Reino das Almas',
    beverage: 'Vinho tinto encorpado, Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê e mel, Pipocas estouradas, Velas brancas e pretas, Moedas', herbs: ['Losna', 'Artemísia', 'Aroeira'],
    description: 'Governa o Reino das Almas e as correntes ancestrais que conectam os mortos aos vivos. Rege a memória profunda, a intuição aguçada, a justiça transgeracional e o alinhamento com o sangue espiritual.',
    personalityArchetype: 'Serenidade austera, olhar profundo que enxerga a história inteira de uma pessoa, sabedoria de ancião e autoridade silenciosa.',
    ancestralRootRole: 'Soberano supremo da memória familiar na 7ª Caída: ordena a fila dos Bakulu, pacifica espíritos familiares inquietos e firma o destino do herdeiro.',
    oracleVoice: 'Quem esquece de onde veio perde o chão onde pisa: honre a sua raiz, mas caminhe com os seus próprios pés.'
  },
  {
    id: 'rainha-almas', name: 'Pombagira Rainha das Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Rainha e Soberana do Reino das Almas',
    beverage: 'Vinho doce, Licor de amoras', smoke: 'Cigarrilhas',
    offerings: 'Rosas brancas, Pipoca, Perfumes suaves, Velas prateadas e brancas', herbs: ['Artemísia', 'Rosa Branca', 'Losna'],
    description: 'Soberana da memória ancestral e da força matriarcal profunda. Estimula a vidência, o acolhimento lúcido, a intuição certeira e o discernimento emocional perante dilemas graves.',
    personalityArchetype: 'Postura de matriarca sábia, sensibilidade psíquica altíssima, voz que acalma tempestades e firmeza inabalável para proteger os seus.',
    ancestralRootRole: 'Conecta o consulente às grandes matriarcas e rezadeiras da sua linhagem, curando feridas maternas e dores femininas antigas.',
    oracleVoice: 'Seque a lágrima que não te pertence mais: a dor das antigas vira sabedoria e coroa na sua cabeça.'
  },
  {
    id: 'sete-lombas', name: 'Exu Sete Lombas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião da Lomba (Almas)',
    beverage: 'Cachaça pura', smoke: 'Charuto',
    offerings: 'Padê de dendê servido em aclives e ladeiras, Farofa quente com pimenta', herbs: ['Pinhão Roxo', 'Aroeira', 'Guiné'],
    description: 'Atua sobre as elevações de terra, ladeiras íngremes e morros que guardam os campos santos. Fortalece o fôlego e a vontade para superar subidas árduas e ascender na jornada da vida.',
    personalityArchetype: 'Resistência incansável nas subidas da vida, visão panorâmica do alto do morro e recusa absoluta a desistir no meio da ladeira.',
    ancestralRootRole: 'Representa os antepassados que subiram ladeiras de provação carregando a família nas costas e venceram pelo esforço bruto.',
    oracleVoice: 'A subida é pesada porque o topo é alto: firme o passo na ladeira que eu seguro o seu fardo.'
  },
  {
    id: 'maria-mulambo-lombas', name: 'Maria Mulambo das Sete Lombas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião da Lomba (Almas)',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilhas',
    offerings: 'Padê com mel e pimenta, Rosas vermelhas sem espinhos, Pipoca', herbs: ['Figueira', 'Arruda', 'Losna'],
    description: 'Senhora da alquimia da humildade em realeza. Auxilia na libertação de fardos emocionais, na transmutação da dor em dignidade e na superação do desespero nas subidas mais duras da existência.',
    personalityArchetype: 'Empatia profunda pelos que sofrem, ausência de arrogância, força fênix para se reerguer do pó e nobreza que não depende de luxo.',
    ancestralRootRole: 'Transforma o histórico de humilhação, pobreza e rejeição da família em dignidade soberana e proteção espiritual.',
    oracleVoice: 'Do trapo que jogaram na sua estrada eu teço o seu manto de rainha: levante a cabeça e suba a lomba.'
  },
  {
    id: 'maraba', name: 'Exu Marabá', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião dos Velórios (Almas)',
    beverage: 'Cachaça, Vinho encorpado', smoke: 'Charuto',
    offerings: 'Padê branco, Pipoca, Velas brancas, Moedas', herbs: ['Cipreste', 'Arruda', 'Losna'],
    description: 'Guardião solene do limiar entre a vida e a morte. Conduz os recém-desencarnados e corta os cordões de dor do luto, desligando os vivos de apegos mórbidos e obsessões.',
    personalityArchetype: 'Calma profunda diante de despedidas, mente filosófica, facilidade para encerrar apegos e serenidade no olho do furacão.',
    ancestralRootRole: 'Encaminha espíritos familiares que ficaram presos ao plano terreno por mortes súbitas ou lutos inconsoláveis.',
    oracleVoice: 'Cada partida tem sua hora e seu caminho: solte quem precisa ir para que a sua própria alma volte a respirar.'
  },
  {
    id: 'pombogira-almas', name: 'Pombagira das Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Velórios (Almas)',
    beverage: 'Vinho doce suave', smoke: 'Cigarrilha',
    offerings: 'Rosas brancas, Velas brancas, Pipocas, Perfumes', herbs: ['Rosa Branca', 'Alfazema', 'Losna'],
    description: 'Desvincula os espíritos e o coração humano das amarras de saudade doentia, culpa e crenças limitantes, devolvendo a paz interior e o discernimento afetivo.',
    personalityArchetype: 'Sensibilidade acolhedora, intuição fina, capacidade de ouvir o que ninguém diz e firmeza suave para desatar mágoas.',
    ancestralRootRole: 'Cura o coração da linhagem de lutos amorosos, viuvez sofrida e juras de dor feitas em momentos de desespero.',
    oracleVoice: 'O amor verdadeiro liberta, nunca aprisiona na dor: lave a sua memória e abra o peito para o presente.'
  },
  {
    id: 'curador', name: 'Exu Curador', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['matas', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião dos Hospitais e Templos (Almas)',
    beverage: 'Água mineral consagrada, Cachaça com mel e ervas', smoke: 'Charuto suave',
    offerings: 'Padê branco, Ervas curativas, Velas lilás e brancas', herbs: ['Hortelã', 'Alecrim', 'Manjericão'],
    description: 'Detentor da medicina astral e cirurgião invisível dos hospitais e templos. Trata moléstias físicas, psicossomáticas e espirituais, extraindo miasmas e restaurando o tônus vital.',
    personalityArchetype: 'Olhar clínico, vocação nata para o cuidado e a cura, paciência metódica e presença que regenera quem está ao redor.',
    ancestralRootRole: 'Herança direta de médicos, curandeiros, benzedores e cuidadores da família; protege contra doenças hereditárias e feitiços de enfermidade.',
    oracleVoice: 'Antes de curar a carne, retire o veneno da mente: a saúde nasce quando o espírito está em ordem.'
  },
  {
    id: 'maria-quiteria', name: 'Pombagira Maria Quitéria', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro', 'cemiterio'],
    meaning: 'Chefe do Povo / Legião dos Hospitais e Templos (Almas)',
    beverage: 'Vinho seco', smoke: 'Cigarrilhas',
    offerings: 'Moelas e corações de galinha com dendê e alho, 3 bifes, 3 punhais, pipocas', herbs: ['Manjericão', 'Salsa', 'Losna'],
    description: 'Guerreira implacável de resgates astrais e cirurgias espirituais de corte. Quebra obsessões severas, expulsa vampiros astrais, limpa o perispírito e restaura a imunidade e a honra.',
    personalityArchetype: 'Espírito de guerreira estrategista: disciplinada, impetuosa na defesa da justiça, leal e intolerante à covardia ou submissão.',
    ancestralRootRole: 'Ergue um escudo marcial na 7ª Caída, cortando demandas hereditárias de doença, submissão feminina e ataques espirituais.',
    oracleVoice: 'Na minha guarda não entra parasita nem covarde: empunhe a sua coragem que a sua guerra já tem comando.'
  },
  {
    id: 'exu-matas-almas', name: 'Exu das Matas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião das Almas da Mata',
    beverage: 'Cachaça de raiz', smoke: 'Charuto de fumo de rolo',
    offerings: 'Milho torrado, Frutas nativas, Padê de mel', herbs: ['Guiné', 'Samambaia', 'Aroeira'],
    description: 'Espírito antigo de pajés e feiticeiros que guardam as florestas e os cemitérios rurais. Conduz os desorientados às clareiras da vida e opera curas telúricas profundas.',
    personalityArchetype: 'Sabedoria silenciosa do mato antigo, observação aguçada, respeito aos ciclos da terra e conexão profunda com os ancestrais indígenas e caboclos.',
    ancestralRootRole: 'Reconecta o consulente à raiz indígena e cabocla do seu sangue (Ypykuéra), devolvendo o chão e a medicina das folhas.',
    oracleVoice: 'A árvore que conhece a própria raiz não teme o machado nem o vendaval.'
  },
  {
    id: 'pombogira-matas-almas', name: 'Pombagira das Matas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião das Almas da Mata',
    beverage: 'Vinho, Licores silvestres', smoke: 'Cigarrilhas',
    offerings: 'Flores silvestres, Frutas nativas, Padê de mel', herbs: ['Samambaia', 'Pitanga', 'Salsa'],
    description: 'Senhora das folhas antigas e das almas da floresta. Ensina o domínio dos instintos e o corte de raízes familiares tóxicas que drenam a vitalidade do indivíduo.',
    personalityArchetype: 'Intuição selvagem temperada por sabedoria antiga, reserva protetora e mão certeira para ervas e banhos.',
    ancestralRootRole: 'Desata cordões de sofrimento das mulheres antigas do mato e do campo, trazendo autonomia e cura.',
    oracleVoice: 'Arranque a erva daninha do seu quintal antes que ela sufoque a flor do seu destino.'
  },
  {
    id: 'tata-caveira', name: 'Exu Tatá Caveira', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião das Almas da Kalunga Pequena',
    beverage: 'Cachaça pura', smoke: 'Charuto forte',
    offerings: 'Padê de dendê com pimenta, Carne de gado mal passada, Limão em rodelas', herbs: ['Aroeira', 'Pimenta', 'Mamona'],
    description: 'Patriarca e juiz rigoroso das falanges de Caveiras e Almas da Kalunga. Destrói feitiçarias mortais, cobra juras e traições com precisão cirúrgica e protege ferozmente seus filhos.',
    personalityArchetype: 'Senso estrito de justiça, disciplina espartana, desconfiança prudente, lealdade absoluta e tolerância zero com traição.',
    ancestralRootRole: 'Guardião supremo da ossatura ancestral: sustenta a estrutura da família quando tudo parece ruir e barra qualquer demanda de morte.',
    oracleVoice: 'Diante do osso não existe mentira: ande reto na sua palavra que a minha falange garante a sua retaguarda.'
  },
  {
    id: 'rosa-caveira', name: 'Rosa Caveira', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião das Almas da Kalunga Pequena',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas com espinhos, Padê de mel, Pipoca, Velas bicolores', herbs: ['Rosa Vermelha', 'Arruda', 'Losna'],
    description: 'Senhora da alquimia entre a vida (a rosa) e a morte (a caveira). Atua no corte implacável de feitiços, na regeneração emocional após traições e na defesa justiceira dos seus protegidos.',
    personalityArchetype: 'Beleza firme com espinhos de defesa: intensa, leal, direta e capaz de florescer mesmo no terreno mais árido.',
    ancestralRootRole: 'Corta maldições sentimentais e feitiçarias de cemitério lançadas contra a família, fazendo brotar vida nova onde havia luto.',
    oracleVoice: 'Quem tenta enterrar quem é meu esquece que na minha terra até sobre o osso nasce rosa.'
  },
  {
    id: 'sete-almas', name: 'Exu Sete Almas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / Legião das Almas da Kalunga Grande',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Moedas, Búzios, Velas brancas', herbs: ['Arruda', 'Alfazema', 'Guiné'],
    description: 'Resgata almas perdidas nas travessias marinhas e nas tempestades emocionais. Mestre persuasivo que indica o momento exato da maré para agir nas finanças e na vida.',
    personalityArchetype: 'Profundidade emocional controlada, intuição aguçada para o tempo certo das coisas e capacidade de navegar crises sem naufragar.',
    ancestralRootRole: 'Honra os antepassados que cruzaram o mar ou rios e pacifica as dores de separação e saudade da linhagem.',
    oracleVoice: 'Espere a onda certa com a cabeça fria: quando a maré das Almas virar a seu favor, ninguém segura o seu barco.'
  },
  {
    id: 'pombogira-sete-almas', name: 'Pombagira Sete Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / Legião das Almas da Kalunga Grande',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilhas',
    offerings: 'Sete rosas brancas, Alfazema, Moedas correntes', herbs: ['Alfazema', 'Rosa Branca', 'Losna'],
    description: 'Provoca transformações comportamentais profundas, lavando angústias antigas nas águas salgadas e trazendo sorte, intuição e justiça em prol dos seus protegidos.',
    personalityArchetype: 'Sensibilidade profunda, compaixão lúcida, poder de renovação emocional e sexto sentido infalível.',
    ancestralRootRole: 'Lava as lágrimas represadas de gerações passadas, libertando o coração do consulente para amar e prosperar em paz.',
    oracleVoice: 'Entregue ao mar o choro antigo que não tem mais conserto e receba a paz de quem tem guarda.'
  },
  {
    id: 'sete-poeiras', name: 'Exu Sete Poeiras', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião das Almas do Oriente',
    beverage: 'Vinho encorpado', smoke: 'Charuto',
    offerings: 'Pós mágicos, Sigilos rituais, Cristais, Incensos de olíbano', herbs: ['Sândalo', 'Olíbano', 'Mirra'],
    description: 'Revelador dos segredos do oculto, pós de fundamento, sigilos e símbolos sagrados. Ensina as ciências ancestrais e a manipulação de energias sutis para proteção e abertura.',
    personalityArchetype: 'Mente investigativa, discreta, estudiosa dos fundamentos ocultos e habilidosa em mudar o clima de qualquer ambiente.',
    ancestralRootRole: 'Transmite a herança de antigos mestres de reza, alquimistas populares e manipuladores de pós e defumações.',
    oracleVoice: 'Onde o vento sopra a minha poeira, o olho do inimigo cega e o caminho do meu protegido se abre.'
  },
  {
    id: 'pombogira-sete-poeiras', name: 'Pombagira Sete Poeiras', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['lira', 'matas'],
    meaning: 'Chefe do Povo / Legião das Almas do Oriente',
    beverage: 'Vinho doce com especiarias', smoke: 'Cigarrilhas',
    offerings: 'Perfumes exóticos, Pós de cura, Joias, Frutas', herbs: ['Mirra', 'Sândalo', 'Canela'],
    description: 'Emprega medicinas sutis, resinas e pós consagrados para dissolver traumas psicológicos, feridas ancestrais e desequilíbrios do corpo astral.',
    personalityArchetype: 'Sutileza estratégica, intuição terapêutica, charme misterioso e capacidade de desmanchar tensões sem alarde.',
    ancestralRootRole: 'Purifica a memória psíquica da linhagem, dissipando nuvens de melancolia e confusão mental hereditária.',
    oracleVoice: 'Sopre para longe a cinza do que já passou e deixe o perfume da sabedoria guiar o seu passo.'
  },

  // ==========================================
  // REINO DOS CRUZEIROS (Terça-Feira | Marte | Ferro | Nº 3)
  // Rulers: Exu Rei dos Cruzeiros & Pombagira Rainha dos Cruzeiros
  // ==========================================
  {
    id: 'rei-cruzeiros', name: 'Exu Rei dos Cruzeiros', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano Supremo do Reino dos Cruzeiros',
    beverage: 'Cachaça, Conhaque', smoke: 'Charuto',
    offerings: 'Padê de dendê, Carne bovina assada, Velas bicolores, Moedas', herbs: ['Aroeira', 'Pinhão Roxo', 'Pimenta'],
    description: 'Governa o Reino dos Cruzeiros (portais de travessia e autoridade). Traz o poder de decisão irretratável, a união firme entre mente, corpo e espírito e a superação das maiores provações.',
    personalityArchetype: 'Postura de comandante de fronteira: palavra única, senso de honra inegociável, coragem fria e autoridade natural.',
    ancestralRootRole: 'Firma o bastão de comando na 7ª Caída, protegendo a família contra invasões e dando força para concluir travessias históricas.',
    oracleVoice: 'Diante do Cruzeiro não há passo em falso: peça licença com respeito, atravesse de cabeça erguida e feche a guarda.'
  },
  {
    id: 'rainha-cruzeiros', name: 'Pombagira Rainha dos Cruzeiros', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rainha e Soberana do Reino dos Cruzeiros',
    beverage: 'Vinho tinto, Licor', smoke: 'Cigarrilhas',
    offerings: 'Rosas vermelhas, Padê com mel, Velas pretas e vermelhas', herbs: ['Pinhão Roxo', 'Rosa Vermelha', 'Arruda'],
    description: 'Soberana dos cruzeiros e limiares. Concede lucidez estratégica nas transições de vida, poder de palavra e a transformação de impasses dolorosos em conquistas concretas.',
    personalityArchetype: 'Firmeza soberana, discernimento agudo em momentos de crise, lealdade seletiva e presença que impõe respeito imediato.',
    ancestralRootRole: 'Guardiã das grandes viradas de destino da linhagem, amparando os descendentes nas passagens mais críticas da vida.',
    oracleVoice: 'Nenhuma ponte é longa demais para quem caminha na minha guarda: atravesse a crise sem olhar para trás.'
  },
  {
    id: 'tranca-tudo', name: 'Exu Tranca Tudo', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Estrada/Rua',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Bife com pimenta, Moedas', herbs: ['Guiné', 'Aroeira', 'Pimenta'],
    description: 'Habita os cruzeiros de beira de estrada e vias urbanas. Tranca o caminho dos inimigos e destranca as portas de quem caminha com retidão, impulsionando a conquista de metas ambiciosas.',
    personalityArchetype: 'Protetor implacável, direto, prático e intolerante a invasões de espaço; fecha a guarda da casa e dos negócios.',
    ancestralRootRole: 'Levanta muralha de ferro em torno do patrimônio e do sangue familiar, barrando inveja e feitiçaria de rua.',
    oracleVoice: 'O que eu tranco ninguém abre, o que eu abro ninguém fecha: mantenha sua conduta reta que a chave está na minha mão.'
  },
  {
    id: 'pombogira-sete-cruzeiros', name: 'Pombagira dos Sete Cruzeiros', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Estrada/Rua',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilha',
    offerings: 'Sete rosas vermelhas, Padê com mel e pimenta', herbs: ['Rosa Vermelha', 'Pimenta', 'Arruda'],
    description: 'Guardiã dos pontos de travessia urbana e encruzilhadas marcadas. Concede segurança na caminhada material, proteção contra traições e força contundente para ultrapassar barreiras.',
    personalityArchetype: 'Determinação firme, visão de longo alcance, coragem para romper limites e proteção feroz aos seus afetos.',
    ancestralRootRole: 'Desbloqueia os caminhos de ascensão da linhagem que haviam sido travados por perseguições ou injustiças antigas.',
    oracleVoice: 'Sete portas tentaram te fechar, sete cruzeiros eu abro na sua frente: siga o seu rumo sem medo.'
  },
  {
    id: 'sete-cruzeiros-lira', name: 'Exu Sete Cruzeiros da Lira', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Lira',
    beverage: 'Conhaque, Whisky', smoke: 'Charuto',
    offerings: 'Padê de mel, Moedas correntes, Velas vermelhas e amarelas', herbs: ['Alecrim', 'Gengibre', 'Sândalo'],
    description: 'Atua em marcos próximos a centros culturais, mercados, teatros e locais de espetáculo. Transmite vitalidade, protege a reputação pública e desvincula a mente de vícios noturnos.',
    personalityArchetype: 'Carisma com autoridade: sabe brilhar no meio social sem jamais perder o controle ou a disciplina pessoal.',
    ancestralRootRole: 'Equilibra o talento artístico e comercial do sangue com o freio moral necessário para não se perder na boemia.',
    oracleVoice: 'Brilhe na praça com a firmeza do cruzeiro: o ouro verdadeiro não se perde na ilusão da noite.'
  },
  {
    id: 'pombogira-sete-cruzeiros-lira', name: 'Pombagira dos Sete Cruzeiros da Lira', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Lira',
    beverage: 'Champagne, Vinho fino', smoke: 'Cigarrilhas',
    offerings: 'Rosas, Joias, Frutas cristalizadas, Mel', herbs: ['Canela', 'Rosas', 'Manjericão'],
    description: 'Liberta de amarras emocionais, paixões tóxicas e traumas sufocantes que provocam abatimento, renovando o prazer de viver com dignidade e poder pessoal.',
    personalityArchetype: 'Elegância altiva, independência sentimental e capacidade de atravessar desilusões saindo ainda mais forte e admirada.',
    ancestralRootRole: 'Cura a linhagem de humilhações públicas e amores destrutivos, firmando o respeito próprio como lei.',
    oracleVoice: 'Atravesse a dor de salto alto e cabeça erguida: quem nasceu para reinar não chora aos pés de ninguém.'
  },
  {
    id: 'tranca-ruas-almas', name: 'Exu Tranca Ruas das Almas', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['almas', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros das Almas',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Bife de gado, Velas bicolores', herbs: ['Aroeira', 'Pinhão Roxo', 'Guiné'],
    description: 'Comandante supremo do Cruzeiro das Almas. Filtra e governa o trânsito entre os planos, barrando obsessores, quebrando demandas mortuárias e mantendo a segurança inabalável do terreiro e do lar.',
    personalityArchetype: 'Seriedade austera, lealdade de ferro, senso de dever inabalável e postura de guardião que nunca dorme em serviço.',
    ancestralRootRole: 'Um dos maiores guardiões de coroa na Quimbanda: fecha as portas contra maldições hereditárias e protege a família dia e noite.',
    oracleVoice: 'No Cruzeiro das Almas a lei é reta: quem caminha na verdade tem minha espada na frente e meu escudo nas costas.'
  },
  {
    id: 'maria-padilha-almas', name: 'Maria Padilha das Almas', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['almas', 'lira'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros das Almas',
    beverage: 'Vinho tinto seco, Champagne', smoke: 'Cigarrilhas',
    offerings: 'Rosas vermelhas e brancas, Padê com mel, Pipoca', herbs: ['Rosas', 'Artemísia', 'Losna'],
    description: 'Soberana de profunda sabedoria espiritual e poder de corte no Cruzeiro das Almas. Ajuda a suportar e vencer provações complexas com inteligência fria, realeza e firmeza.',
    personalityArchetype: 'Realeza sóbria, olhar que atravessa máscaras, intuição ancestral certeira e força emocional inquebrantável.',
    ancestralRootRole: 'Eleva a linhagem feminina e espiritual da família, transformando antigas dores de alma em autoridade sacerdotal.',
    oracleVoice: 'Eu conheço a dor que você cala no peito: entregue no meu cruzeiro e deixe que eu faço a justiça.'
  },
  {
    id: 'figueira', name: 'Exu Figueira', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros das Matas',
    beverage: 'Cachaça de raiz', smoke: 'Charuto',
    offerings: 'Padê, Frutas nativas, Folhas de figueira', herbs: ['Folhas de Figueira', 'Guiné', 'Aroeira'],
    description: 'Sentinela firmado nas raízes das grandes árvores-mestras. Ponte orientadora nas entradas de matas, sustentando estruturas familiares e quebrando feitiços enterrados.',
    personalityArchetype: 'Inabalável como tronco secular: paciente, protetor, enraizado e dotado de força descomunal quando provocado.',
    ancestralRootRole: 'Ancora a árvore genealógica do consulente, impedindo que tempestades financeiras ou familiares derrubem a casa.',
    oracleVoice: 'Firme sua raiz na rocha funda: vento nenhum derruba árvore que tem guarda de Figueira.'
  },
  {
    id: 'pombogira-figueira', name: 'Pombagira da Figueira', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros das Matas',
    beverage: 'Vinho doce', smoke: 'Cigarrilha',
    offerings: 'Frutas doces, Flores, Padê com mel', herbs: ['Figueira', 'Samambaia', 'Salsa'],
    description: 'Senhora da sombra protetora e da força vital das raízes. Soluciona dilemas emocionais complexos, desfaz nós de amarração e devolve a estabilidade ao coração.',
    personalityArchetype: 'Acolhimento firme, prudência silenciosa, senso prático de proteção e lealdade profunda às suas raízes.',
    ancestralRootRole: 'Protege o útero familiar e a estabilidade do lar, curando rupturas e desamparos herdados.',
    oracleVoice: 'Debaixo da minha copa não cresce traição: cultive o que é verdadeiro e eu guardo o seu chão.'
  },
  {
    id: 'exu-sete-cruzeiros', name: 'Exu dos Sete Cruzeiros', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Kalunga Pequena',
    beverage: 'Cachaça pura', smoke: 'Charuto',
    offerings: 'Padê de dendê, Velas cruzadas, Carnes', herbs: ['Guiné', 'Mamona', 'Aroeira'],
    description: 'Guardião austero do cruzeiro mestre e das alamedas internas do cemitério. Oferece respostas diretas, cortes fulminantes de demandas graves e proteção contra magias de morte.',
    personalityArchetype: 'Rigoroso, objetivo, destemido e avesso a meias-palavras; resolve crises graves com precisão cirúrgica.',
    ancestralRootRole: 'Guarda os portais funerários da linhagem, impedindo que miasmas de mortes antigas atravessem para os vivos.',
    oracleVoice: 'Nos sete cruzeiros da Kalunga toda mentira cai por terra: peça o que é justo e aguente a verdade.'
  },
  {
    id: 'mulambo-cruzeiro', name: 'Maria Mulambo do Cruzeiro', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['cemiterio', 'almas'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Kalunga Pequena',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilha',
    offerings: 'Padê de mel, Flores, Pipocas, Velas', herbs: ['Folha da Fortuna', 'Arruda', 'Losna'],
    description: 'Atua no cruzeiro do campo santo recolhendo humilhações, doenças e feitiços para transmutá-los em vitória, exigindo verdade e retidão de quem a procura.',
    personalityArchetype: 'Força de reconstrução inabalável, compaixão sem fraqueza e capacidade de erguer impérios a partir do nada.',
    ancestralRootRole: 'Resgata a honra dos antepassados que sofreram injustiças e miséria, convertendo a herança de dor em proteção.',
    oracleVoice: 'Deixe aos pés do meu cruzeiro o peso que tentaram jogar em você e siga limpa para a sua vitória.'
  },
  {
    id: 'kirombo', name: 'Exu Kirombó', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Praça',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Velas', herbs: ['Alecrim', 'Manjericão', 'Hortelã'],
    description: 'Ligado aos marcos e monumentos em praças públicas. Estrategista ágil e inspirador, estimula a astúcia, a articulação social e a vitória em causas difíceis perante o público.',
    personalityArchetype: 'Mente viva, comunicativa, corajosa no debate público e rápida para virar situações adversas.',
    ancestralRootRole: 'Traz a memória de resistência dos quilombos urbanos e feiras populares, garantindo voz e espaço na sociedade.',
    oracleVoice: 'A praça pertence a quem tem voz firme e olho aberto: não se encolha diante de ninguém.'
  },
  {
    id: 'pombogira-cruzeiro-praca', name: 'Pombagira do Cruzeiro da Praça', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Praça',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê de mel, Velas', herbs: ['Artemísia', 'Alecrim', 'Rosas'],
    description: 'Inspiradora nas causas públicas, processos judiciais, defesas de honra e negociações que exigem clareza de pensamento e presença firme.',
    personalityArchetype: 'Postura digna em público, eloquência defensiva, senso de justiça social e charme respeitado.',
    ancestralRootRole: 'Protege o bom nome da família contra calúnias, injustiças públicas e perseguições.',
    oracleVoice: 'Fale a sua verdade no centro da praça: quem tem razão e guarda não teme julgamento.'
  },
  {
    id: 'mare-cruzeiro', name: 'Exu Maré', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Praia',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Moedas, Conchas, Peixes', herbs: ['Alfazema', 'Arruda', 'Pinhão Roxo'],
    description: 'Sentinela dos cruzeiros à beira-mar e costões rochosos. Atua na destruição de padrões repetitivos, vícios e maldições familiares, lavando as passagens com a força das ondas.',
    personalityArchetype: 'Equilíbrio entre a firmeza da rocha costeira e a fluidez do mar; sabe quando resistir e quando avançar.',
    ancestralRootRole: 'Desmancha nas águas salgadas as quizilas hereditárias e abre travessias prósperas para a linhagem.',
    oracleVoice: 'A maré que leva a demanda é a mesma maré que traz a fartura: firme seu ponto na rocha.'
  },
  {
    id: 'pombogira-cruzeiro-praia', name: 'Pombagira do Cruzeiro da Praia', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Praia',
    beverage: 'Champagne, Vinho', smoke: 'Cigarrilhas',
    offerings: 'Rosas brancas e vermelhas, Perfumes, Conchas', herbs: ['Alfazema', 'Rosa Branca', 'Salsa'],
    description: 'Proporciona a quebra de maldições afetivas e a reorganização equilibrada das correntes emocionais e materiais na fronteira entre a terra e o mar.',
    personalityArchetype: 'Serenidade firme nas tempestades emocionais, intuição límpida e capacidade de renovar a própria vida.',
    ancestralRootRole: 'Pacifica memórias dolorosas de partidas e travessias familiares, trazendo equilíbrio entre raiz e liberdade.',
    oracleVoice: 'Deixe que o vento do mar limpe a sua fronteira: o que é seu por direito nenhuma onda carrega.'
  },

  // ==========================================
  // REINO DAS ENCRUZILHADAS (Quarta-Feira | Mercúrio | Mercúrio Mineral | Nº 4)
  // Rulers: Exu Rei das Sete Encruzilhadas & Rainha das Sete Encruzilhadas
  // ==========================================
  {
    id: 'rei-sete-encruzilhadas', name: 'Exu Rei das Sete Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Rei e Soberano Supremo do Reino das Encruzilhadas',
    beverage: 'Cachaça de alambique, Conhaque', smoke: 'Charutos espessos',
    offerings: 'Padê com carne, Frutas, Pimentas vermelhas, Moedas correntes', herbs: ['Pimenta Dedo-de-Moça', 'Aroeira', 'Guiné'],
    description: 'Governa o Reino das Encruzilhadas. Rege a inteligência estratégica, a diplomacia soberana, o dinamismo e a abertura ou fechamento imediato de caminhos nos quatro cantos do mundo.',
    personalityArchetype: 'Estrategista nato de comando: visão de 360 graus, nobreza de trato, mente rápida e autoridade serena para decidir.',
    ancestralRootRole: 'Coroa filhos destinados a liderar a própria família e abrir estradas inéditas de prosperidade e respeito espiritual.',
    oracleVoice: 'Sete caminhos se encontram aos meus pés: diga com firmeza para onde quer ir e eu abro a estrada real.'
  },
  {
    id: 'rainha-sete-encruzilhadas', name: 'Rainha das Sete Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Rainha e Soberana do Reino das Encruzilhadas',
    beverage: 'Champagne, Licores refinados', smoke: 'Cigarrilhas',
    offerings: 'Rosas vermelhas, Frutas, Espelhos, Padê com mel', herbs: ['Canela', 'Rosa Vermelha', 'Manjericão'],
    description: 'Soberana das Sete Encruzilhadas. Atua no domínio dos caminhos afetivos, materiais e espirituais, concedendo vitalidade, inteligência rápida e astúcia estrategista.',
    personalityArchetype: 'Soberania feminina/pessoal, olhar perspicaz que antecipa jogadas, poder de decisão e magnetismo de comando.',
    ancestralRootRole: 'Concede à linhagem o poder de nunca ficar sem saída, cortando a submissão e abrindo portas onde antes havia muro.',
    oracleVoice: 'Na minha encruzilhada ninguém caminha de cabeça baixa: escolha o seu trono e sustente o seu passo.'
  },
  {
    id: 'tranca-ruas-encruzilhadas', name: 'Exu Tranca Ruas das Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas das Ruas/Estradas',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Bife com pimenta, Moedas', herbs: ['Aroeira', 'Pimenta', 'Guiné'],
    description: 'General das vias urbanas e estradas. Atende casos urgentes que exigem resposta imediata, trancando a passagem de inimigos e abrindo frentes de trabalho e proteção.',
    personalityArchetype: 'Postura franca, protetora, impetuosa na defesa da verdade e intolerante a falsidades ou covardias.',
    ancestralRootRole: 'Escudo frontal da coroa e da porta de casa: garante que a família tenha rua livre para trabalhar e guarda fechada contra o mal.',
    oracleVoice: 'Minha capa cobre quem anda direito e minha espada tranca a rua de quem vem para te atrasar.'
  },
  {
    id: 'maria-padilha-encruzilhadas', name: 'Maria Padilha Das Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas das Ruas/Estradas',
    beverage: 'Vinho tinto, Champagne', smoke: 'Cigarrilhas',
    offerings: 'Rosas vermelhas, Maçãs, Padê com mel e pimenta', herbs: ['Rosa Vermelha', 'Canela', 'Pimenta'],
    description: 'Senhora dos mistérios urbanos e das escolhas do coração. Traz soluções rápidas no amor, abertura de negócios e proteção feroz nas cruzadas da vida.',
    personalityArchetype: 'Personalidade magnética, decidida, dona do próprio nariz, leal a quem ama e implacável com quem trai sua confiança.',
    ancestralRootRole: 'Firma a autonomia afetiva e material na coroa, encerrando ciclos familiares de dependência e indecisão.',
    oracleVoice: 'Caminho dividido não leva a trono nenhum: escolha quem soma com você e deixe o resto na esquina.'
  },
  {
    id: 'sete-encruzilhadas', name: 'Exu Sete Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Lira',
    beverage: 'Cachaça, Conhaque', smoke: 'Charuto',
    offerings: 'Padê de dendê, Carnes, Moedas', herbs: ['Pimenta', 'Alecrim', 'Sândalo'],
    description: 'Detém a chave das encruzilhadas comerciais e sociais. Desmascara intenções ocultas em contratos e demandas, promove a quebra de vícios e multiplica oportunidades.',
    personalityArchetype: 'Perspicácia comercial, comunicação afiada, leitura fria de bastidores e habilidade de negociar sob pressão.',
    ancestralRootRole: 'Abre os caminhos de comércio, palavra e prosperidade da linhagem, limpando golpes e traições passadas.',
    oracleVoice: 'Eu vejo o que está escondido nas sete esquinas: negocie com inteligência e não entregue seu ouro a falastrão.'
  },
  {
    id: 'pombogira-sete-encruzilhadas', name: 'Pombagira Sete Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Lira',
    beverage: 'Vinho doce, Champagne', smoke: 'Cigarrilhas',
    offerings: 'Sete rosas vermelhas, Frutas, Padê de mel', herbs: ['Arruda', 'Canela', 'Rosas'],
    description: 'Facilita negociações prósperas no comércio e nas artes, dissolvendo ilusões, traições e enganos afetivos com charme e lucidez.',
    personalityArchetype: 'Charme estratégico, mente rápida para perceber mentiras e facilidade para abrir portas sociais.',
    ancestralRootRole: 'Protege o coração e o bolso do consulente contra ilusões e aproveitadores que cruzaram a história da família.',
    oracleVoice: 'Encanto sem olhos abertos é armadilha: enxergue quem está à sua frente antes de entregar a chave.'
  },
  {
    id: 'exu-das-almas-encruzilhada', name: 'Exu das Almas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Lomba',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Velas pretas e brancas', herbs: ['Aroeira', 'Pinhão Roxo', 'Losna'],
    description: 'Guardião das encruzilhadas altas e caminhos de lomba. Orientador profundo diante de dilemas que trazem raízes do passado, concedendo sabedoria para escolher sem repetir erros antigos.',
    personalityArchetype: 'Mente reflexiva, prudente nas escolhas, que pesa a história antes de dar o próximo passo.',
    ancestralRootRole: 'Une a proteção dos Bakulu ao poder de escolha da Encruzilhada, cortando a repetição de destinos familiares dolorosos.',
    oracleVoice: 'Olhe o que ficou para trás apenas para não tropeçar na mesma pedra: a encruzilhada de hoje pede escolha nova.'
  },
  {
    id: 'pombogira-das-almas-encruzilhada', name: 'Pombagira das Almas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Lomba',
    beverage: 'Vinho tinto', smoke: 'Cigarrilha',
    offerings: 'Padê de mel, Rosas, Pipocas', herbs: ['Artemísia', 'Rosa Branca', 'Losna'],
    description: 'Senhora dos cruzamentos de lomba. Ajuda a contornar aclives espirituais e emocionais, limpando a mente de culpas antigas para que o consulente possa seguir seu caminho.',
    personalityArchetype: 'Intuição serena, maturidade emocional e força tranquila para superar subidas difíceis.',
    ancestralRootRole: 'Desata promessas e dores antigas da família nas encruzilhadas da vida, devolvendo a liberdade de escolha.',
    oracleVoice: 'Solte a mala do passado na encruzilhada da lomba e suba leve para o seu novo caminho.'
  },
  {
    id: 'marabo', name: 'Exu Marabô', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas dos Trilhos',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Carnes assadas, Moedas, Pedaço de trilho de ferro', herbs: ['Aroeira', 'Pimentas', 'Guiné'],
    description: 'Senhor dos trilhos de ferro e da velocidade implacável. Utiliza a força do aço e do fogo para romper obstáculos gigantescos e demandas pesadas, reativando com força motriz tudo o que estava estagnado.',
    personalityArchetype: 'Força de locomotiva: direto, veloz, elegante no trato mas avassalador quando entra em movimento rumo a uma meta.',
    ancestralRootRole: 'Na 7ª Caída, rompe barreiras seculares de estagnação familiar, colocando a vida do descendente nos trilhos do progresso rápido.',
    oracleVoice: 'Quando a minha locomotiva entra no trilho, ou o obstáculo sai da frente ou vira poeira de ferro.'
  },
  {
    id: 'maria-trilhos', name: 'Pombagira Maria dos Trilhos', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas dos Trilhos',
    beverage: 'Vinho tinto encorpado', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Padê, Velas bicolores', herbs: ['Pinhão Roxo', 'Rosa Vermelha', 'Salsa'],
    description: 'Atua com a força do ferro e do movimento contínuo para reacender projetos parados, cortar amarras que travavam a vida e abrir caminhos definitivos.',
    personalityArchetype: 'Mulher/homem de fibra de aço, direção reta e coragem para cortar qualquer corrente que tente atrasar sua viagem.',
    ancestralRootRole: 'Corta nos trilhos de ferro as maldições de atraso e paralisia que prendiam a família no mesmo lugar.',
    oracleVoice: 'Não pare em estação onde ninguém te espera: mantenha o trem da sua vida em movimento.'
  },
  {
    id: 'tiriri', name: 'Exu Tiriri', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas das Matas',
    beverage: 'Cachaça pura', smoke: 'Charuto',
    offerings: 'Padê de mel, Frutas, Milho torrado', herbs: ['Guiné', 'Samambaia', 'Aroeira'],
    description: 'Mestre estrategista das trilhas da floresta e das encruzilhadas urbanas. Rastreador infalível, direciona as forças da terra e da rua para abrir caminhos, curar o torpor mental e desarmar emboscadas.',
    personalityArchetype: 'Agilidade felina, olhar que vê no escuro, astúcia silenciosa e precisão cirúrgica para achar saída em mato fechado.',
    ancestralRootRole: 'Guardião clássico de coroa: une a malícia da rua com o segredo da mata, protegendo o filho contra traições e demandas ocultas.',
    oracleVoice: 'No mato ou no asfalto eu conheço cada pegada: siga o meu rastro que armadilha nenhuma te pega.'
  },
  {
    id: 'pombogira-encruzilhadas-matas', name: 'Pombagira das Encruzilhadas das Matas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas das Matas',
    beverage: 'Vinho, Cidra', smoke: 'Cigarrilha',
    offerings: 'Frutas da mata, Flores, Mel', herbs: ['Folhas de Pitanga', 'Samambaia', 'Alecrim'],
    description: 'Senhora das picadas e cruzamentos de trilha. Abre a mente para soluções criativas, protege a saúde com a força das folhas e destrava caminhos materiais.',
    personalityArchetype: 'Instinto aguçado, independência natural e capacidade de encontrar recursos onde outros só veem dificuldade.',
    ancestralRootRole: 'Preserva a autonomia e a força vital da linhagem através da aliança entre as estradas e a natureza.',
    oracleVoice: 'Quando a estrada principal fecha, quem conhece a trilha da mata chega primeiro ao destino.'
  },
  {
    id: 'sete-caveiras', name: 'Exu Sete Caveiras', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Kalunga Pequena',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê com pimenta, Carne crua, Velas pretas', herbs: ['Mamona', 'Pimenta', 'Aroeira'],
    description: 'Sentinela das encruzilhadas que ladeiam os cemitérios. Realiza o corte implacável de demandas mortuárias e recicla forças estagnadas para reabrir caminhos trancados.',
    personalityArchetype: 'Frieza estratégica, coragem absoluta diante do perigo e capacidade de encerrar no ato o que ameaça sua estabilidade.',
    ancestralRootRole: 'Barra nas sete encruzilhadas da Kalunga qualquer feitiço de destruição enviado contra a família.',
    oracleVoice: 'O que morreu fica na Kalunga; o caminho dos vivos eu destranco no fio da espada.'
  },
  {
    id: 'pombogira-sete-caveiras', name: 'Pombagira Sete Caveiras', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Kalunga Pequena',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilha',
    offerings: 'Sete rosas pretas e vermelhas, Padê, Pipoca', herbs: ['Comigo-Ninguém-Pode', 'Arruda', 'Losna'],
    description: 'Ação enérgica e implacável nas encruzilhadas do campo santo para defesa pessoal, corte de laços parasitários e destruição de demandas movidas por inveja e malícia.',
    personalityArchetype: 'Postura intransigente contra abusos, lealdade feroz e poder de cortar relações podres sem hesitar.',
    ancestralRootRole: 'Limpa a árvore familiar de parasitas, traições e feitiços de amarração ou ruína.',
    oracleVoice: 'Mentira e feitiço não cruzam a minha esquina: quem tentar te enterrar vai provar da própria terra.'
  },
  {
    id: 'meia-noite', name: 'Exu Meia Noite', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['praia', 'almas'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Kalunga Grande',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Búzios, Velas', herbs: ['Arruda', 'Alfazema', 'Guiné'],
    description: 'Senhor do ponto zero entre um dia e outro e das encruzilhadas litorâneas. Domina os segredos da magia oculta, dissipa a cegueira mental e vira a sorte no silêncio da meia-noite.',
    personalityArchetype: 'Reservado, profundo, estrategista noturno, observador silencioso que age no momento exato da virada.',
    ancestralRootRole: 'Guardião dos mistérios ocultos da coroa: protege nas horas mais escuras e concede visão espiritual além do véu.',
    oracleVoice: 'No ponteiro da meia-noite um ciclo morre e outro nasce: vigie em silêncio e domine a virada.'
  },
  {
    id: 'sete-gargalhadas', name: 'Pombagira Sete Gargalhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['praia', 'lira'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Kalunga Grande',
    beverage: 'Champagne, Licores doces', smoke: 'Cigarrilhas',
    offerings: 'Frutas cristalizadas, Rosas, Perfumes', herbs: ['Alfazema', 'Rosa Branca', 'Manjericão'],
    description: 'Orientadora vibrante que quebra miasmas pesados, desfaz a tristeza pelo poder sonoro da sua gargalhada e abre novos rumos prósperos e felizes.',
    personalityArchetype: 'Espírito solar, irreverente, que desarma a maldade alheia com alegria, coragem e presença luminosa.',
    ancestralRootRole: 'Quebra a couraça de tristeza, depressão e amargura herdada na família, devolvendo o riso e a sorte.',
    oracleVoice: 'Ria na cara de quem apostou na sua queda: a minha gargalhada desmancha a demanda e abre o seu caminho.'
  },

  // ==========================================
  // REINO DAS MATAS (Quinta-Feira | Júpiter | Estanho | Nº 6)
  // Rulers: Exu Pantera Negra & Pombagira Rainha das Matas
  // ==========================================
  {
    id: 'pantera-negra', name: 'Exu Pantera Negra', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano Supremo do Reino das Matas',
    beverage: 'Cachaça, Licores de ervas nativas', smoke: 'Charutos de fumo forte',
    offerings: 'Frutas nativas, Milho torrado, Padê de dendê e mel', herbs: ['Guiné', 'Samambaia', 'Aroeira'],
    description: 'Governa o Reino das Matas. Representa a soberania silenciosa, a justiça implacável da natureza, o instinto certeiro e a honra dentro do território selvagem, concedendo fartura, saúde e proteção contra emboscadas.',
    personalityArchetype: 'Espírito observador, letalmente preciso, paciente na tocaia, incorruptível em seus códigos de honra e avesso a multidões.',
    ancestralRootRole: 'Concede instinto de sobrevivência infalível à coroa, blindando o território familiar contra traições e escassez.',
    oracleVoice: 'Na mata fechada quem faz barulho vira caça: observe em silêncio e dê o bote apenas na hora exata.'
  },
  {
    id: 'rainha-matas', name: 'Pombagira Rainha das Matas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['praia'],
    meaning: 'Rainha e Soberana do Reino das Matas',
    beverage: 'Vinhos com mel, Cidra', smoke: 'Cigarrilhas',
    offerings: 'Flores silvestres, Maçãs, Padê de mel', herbs: ['Samambaia', 'Pitanga', 'Salsa'],
    description: 'Soberana das florestas e senhora das folhas sagradas. Traz o perfeito equilíbrio das emoções, força de fertilidade, cura profunda e intuição aguçada.',
    personalityArchetype: 'Natureza altiva, livre, profundamente conectada aos ciclos da terra, maternal com os seus e feroz contra invasores.',
    ancestralRootRole: 'Matriarca da vitalidade e da cura verde na linhagem: restaura o vigor físico, a fertilidade de projetos e o axé do lar.',
    oracleVoice: 'Nenhuma árvore cresce forte sem raiz funda na terra: alimente sua essência antes de buscar os frutos.'
  },
  {
    id: 'mangueira', name: 'Exu Mangueira', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['almas', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Árvores (Matas)',
    beverage: 'Cachaça, Garapa', smoke: 'Charuto',
    offerings: 'Milho verde, Fumo, Padê de mel', herbs: ['Folhas de Mangueira', 'Guiné', 'Aroeira'],
    description: 'Símbolo da sabedoria ancestral, da longevidade e da tradição enraizada. Mestre conhecedor dos mistérios da vida, da morte e do poder alquímico das folhas e raízes.',
    personalityArchetype: 'Guardião paciente, conselheiro firme, dotado de memória antiga, estabilidade emocional e domínio sobre segredos fitoterápicos.',
    ancestralRootRole: 'Sustenta a árvore genealógica como tronco inabalável: cura doenças hereditárias e preserva a sabedoria dos mais velhos.',
    oracleVoice: 'Respeite a sombra da árvore antiga: quem honra a raiz nunca fica desabrigado na tempestade.'
  },
  {
    id: 'pombogira-das-matas-arvores', name: 'Pombagira das Matas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Árvores (Matas)',
    beverage: 'Vinho tinto, Licores', smoke: 'Cigarrilha',
    offerings: 'Flores de árvores frutíferas, Mel, Frutas', herbs: ['Samambaia', 'Salsa', 'Pitanga'],
    description: 'Ramifica energias vitais para a sustentação de templos e lares, operando a cura de enfermidades da carne e do espírito através do sopro das folhas.',
    personalityArchetype: 'Sensibilidade telúrica, acolhimento firme, intuição curadora e aversão a ambientes falsos ou sufocantes.',
    ancestralRootRole: 'Purifica o sangue espiritual da família e renova o fôlego vital nos momentos de esgotamento físico.',
    oracleVoice: 'Deixe o vento das folhas varrer o seu cansaço: a cura começa quando você volta a respirar a própria verdade.'
  },
  {
    id: 'morcego', name: 'Exu Morcego', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['cemiterio', 'almas'],
    meaning: 'Chefe do Povo / Legião dos Parques (Matas)',
    beverage: 'Cachaça, Vinho', smoke: 'Charuto',
    offerings: 'Padê de dendê, Carnes', herbs: ['Mamona', 'Pimenta', 'Arruda'],
    description: 'Filtra energias densas em parques, reservas e zonas de transição urbana, sugando miasmas, larvas astrais e feitiços ocultos na calada da noite.',
    personalityArchetype: 'Percepção radar na escuridão, hábitos noturnos, mente perspicaz que enxerga o que todos tentam esconder.',
    ancestralRootRole: 'Sentinela de desobsessão profunda e drenagem astral: suga o veneno espiritual antes que atinja o corpo físico do descendente.',
    oracleVoice: 'Eu enxergo no escuro onde os outros tropeçam: limpe o parasitismo ao seu redor antes que ele sugue sua força.'
  },
  {
    id: 'maria-farrapo-praca', name: 'Maria Farrapo da Praça', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['encruzilhada', 'lira'],
    meaning: 'Chefe do Povo / Legião dos Parques (Matas)',
    beverage: 'Vinho, Cerveja', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê de mel, Velas', herbs: ['Alfazema', 'Rosa Vermelha', 'Losna'],
    description: 'Conecta a força selvagem do verde ao movimento das praças e cidades, amparando os marginalizados, desmascarando hipócritas e limpando miasmas urbanos.',
    personalityArchetype: 'Despojada de vaidades fúteis, direta, sarcástica contra falsos moralistas, leal aos verdadeiros de coração.',
    ancestralRootRole: 'Desfaz a vergonha, a humilhação e o abandono na linhagem, ensinando a levantar a cabeça em qualquer terreno.',
    oracleVoice: 'Debaixo do trapo mora uma rainha livre: nunca julgue o poder de alguém pela aparência.'
  },
  {
    id: 'kaminaloa', name: 'Exu Kaminaloá', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['praia', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião das Matas da Praia',
    beverage: 'Cachaça, Whisky, Rum', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Búzios, Peixe', herbs: ['Arruda', 'Alfazema', 'Guiné'],
    description: 'Guarda manguezais, restingas e brejos costeiros. Preserva os segredos de antigos navegadores, mercadores e feiticeiros das rotas oceânicas.',
    personalityArchetype: 'Estrategista de fronteira, negociador astuto, adaptável tanto à terra firme quanto às marés instáveis.',
    ancestralRootRole: 'Regente da riqueza comercial e da adaptação ancestral: abre rotas de comércio, importação e expansão financeira.',
    oracleVoice: 'No encontro da mata com o mar nasce a riqueza do mangue: saiba negociar entre dois mundos.'
  },
  {
    id: 'pombogira-matas-praia', name: 'Pombagira das Matas da Praia', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / Legião das Matas da Praia',
    beverage: 'Champagne, Vinho', smoke: 'Cigarrilha',
    offerings: 'Flores, Frutas, Perfumes', herbs: ['Alfazema', 'Samambaia', 'Pitanga'],
    description: 'Favorece negócios portuários e comerciais, harmonizando a firmeza da terra com o magnetismo das águas para lavar traumas do passado.',
    personalityArchetype: 'Equilíbrio entre firmeza prática e fluidez emocional; sedutora, serena e decidida.',
    ancestralRootRole: 'Cura memórias de perdas afetivas e financeiras da linhagem, trazendo estabilidade com leveza.',
    oracleVoice: 'Firme os pés na areia viva e deixe a brisa da mata renovar a sua sorte.'
  },
  {
    id: 'campina', name: 'Exu Campina', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Campinas (Matas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Milho, Padê de mel e dendê', herbs: ['Guiné', 'Alecrim', 'Aroeira'],
    description: 'Filtra energias em campos abertos, cerrados e pastagens. Estimula o crescimento amplo, a visão de longo alcance, a fartura e o fortalecimento da fé viva.',
    personalityArchetype: 'Espírito livre, franco, de visão ampla, que detesta confinamento e age com clareza sob o sol ou sob a lua.',
    ancestralRootRole: 'Desbloqueia horizontes estreitos na família, trazendo prosperidade rural, imobiliária e expansão de território.',
    oracleVoice: 'Em campo aberto ninguém se esconde: caminhe com verdade que o horizonte inteiro é seu.'
  },
  {
    id: 'pombogira-campinas', name: 'Pombagira das Campinas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['lira', 'praia'],
    meaning: 'Chefe do Povo / Legião das Campinas (Matas)',
    beverage: 'Vinho, Licores', smoke: 'Cigarrilha',
    offerings: 'Flores do campo, Frutas, Mel', herbs: ['Alecrim', 'Salsa', 'Rosas'],
    description: 'Proporciona a expansão dos horizontes materiais e espirituais, soprando ventos de liberdade e novas oportunidades de vida.',
    personalityArchetype: 'Espontânea, luminosa, intuitiva e ferozmente independente em suas escolhas.',
    ancestralRootRole: 'Rompe o aprisionamento doméstico e mental herdado das ancestrais, abrindo estradas de autonomia.',
    oracleVoice: 'Flor do campo não nasce para viver presa em vaso: expanda suas raízes para onde o vento chama.'
  },
  {
    id: 'serra-negra', name: 'Exu Serra Negra', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['cemiterio', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Serras (Matas)',
    beverage: 'Cachaça encorpada', smoke: 'Charuto',
    offerings: 'Padê com pedras e moedas, Carne', herbs: ['Aroeira', 'Pinhão Roxo', 'Guiné'],
    description: 'Senhor das escarpas e matas de altitude. Fortalece o espírito com têmpera de rocha para ultrapassar caminhos íngremes e perigosos na jornada da vida.',
    personalityArchetype: 'Austero, inabalável, resistente à dor e ao cansaço, protetor implacável que vigia do alto da serra.',
    ancestralRootRole: 'Concede resistência titânica à coroa nos momentos de subida árdua, impedindo quedas e traições.',
    oracleVoice: 'A subida da serra exige perna firme e peito aberto: quem não teme a altura governa o vale.'
  },
  {
    id: 'pombogira-serra-negra', name: 'Pombagira da Serra Negra', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião das Serras (Matas)',
    beverage: 'Vinho tinto', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê, Velas', herbs: ['Pinhão Roxo', 'Rosa Vermelha', 'Arruda'],
    description: 'Protege os praticantes em travessias árduas e solitárias, concedendo coragem fria e domínio emocional perante o perigo.',
    personalityArchetype: 'Mulher de fibra de pedra, reservada, estrategista e imune a chantagens emocionais.',
    ancestralRootRole: 'Escudo das mulheres da linhagem que precisaram sustentar tudo sozinhas na adversidade.',
    oracleVoice: 'Na escarpa da serra o medo não tem vez: firme o passo na rocha e siga em frente.'
  },
  {
    id: 'sete-pedreiras', name: 'Exu Sete Pedreiras', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['cruzeiro', 'cemiterio'],
    meaning: 'Chefe do Povo / Legião das Minas (Matas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Pedras, Cristais, Moedas', herbs: ['Aroeira', 'Pimenta', 'Guiné'],
    description: 'Senhor das minas, grutas e veios minerais. Explora o interior profundo da terra e da mente para extrair riquezas ocultas e quebrar durezas cristalizadas.',
    personalityArchetype: 'Persistente, metódico, profundo, capaz de quebrar qualquer obstáculo pela força contínua e silenciosa.',
    ancestralRootRole: 'Destrava riquezas soterradas, talentos ocultos da linhagem e patrimônios sólidos.',
    oracleVoice: 'O ouro mais puro dorme debaixo da pedra dura: tenha força para lapidar o próprio destino.'
  },
  {
    id: 'pombogira-sete-pedreiras', name: 'Pombagira das Sete Pedreiras', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Chefe do Povo / Legião das Minas (Matas)',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Cristais, Joias, Rosas, Padê de mel', herbs: ['Arruda', 'Salsa', 'Rosas'],
    description: 'Extrai preciosidades e virtudes da alma, promovendo o equilíbrio entre corpo, mente e espírito e atraindo prosperidade mineral.',
    personalityArchetype: 'Brilho lapidado sob pressão: elegante, firme, seletiva e detentora de magnetismo raro.',
    ancestralRootRole: 'Transforma as dores e pressões do passado familiar em joias de sabedoria, valor próprio e estabilidade material.',
    oracleVoice: 'Diamante não teme o peso da terra: use a pressão do mundo para revelar o seu brilho.'
  },
  {
    id: 'sete-montanhas', name: 'Exu Sete Montanhas', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['almas', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Montanhas (Matas)',
    beverage: 'Cachaça, Vinho encorpado', smoke: 'Charuto',
    offerings: 'Padê, Moedas de valor, Velas', herbs: ['Guiné', 'Aroeira', 'Pinhão Roxo'],
    description: 'Concentração máxima de poderes ancestrais telúricos. Auxilia no domínio sobre a ansiedade, a impulsividade e concede visão superior sobre qualquer conflito.',
    personalityArchetype: 'Sábio contemplativo, inamovível diante de crises, cuja presença impõe silêncio e respeito imediato.',
    ancestralRootRole: 'Pilar supremo de estabilidade psíquica e autoridade espiritual da coroa.',
    oracleVoice: 'Visto do topo da montanha, todo tumulto lá embaixo é pequeno: governe sua mente pela altitude.'
  },
  {
    id: 'pombogira-sete-montanhas', name: 'Pombagira das Sete Montanhas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / Legião das Montanhas (Matas)',
    beverage: 'Vinho doce, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas, Frutas doces, Padê', herbs: ['Rosa Branca', 'Alfazema', 'Alecrim'],
    description: 'Guia da elevação espiritual e da serenidade soberana. Acalma a agressividade desmedida e previne descontroles emocionais.',
    personalityArchetype: 'Serenidade majestosa, visão clarividente e domínio absoluto sobre tempestades internas.',
    ancestralRootRole: 'Eleva a frequência espiritual da linhagem, pacificando conflitos familiares antigos com sabedoria superior.',
    oracleVoice: 'A montanha não se curva ao vento: mantenha seu centro inabalável e o mundo ao redor se ajustará.'
  },

  // ==========================================
  // REINO DA KALUNGA GRANDE / PRAIA (Sexta-Feira | Vênus | Cobre | Nº 1)
  // Rulers: Exu Rei das Praias & Pombagira Rainha das Praias
  // ==========================================
  {
    id: 'rei-praias', name: 'Exu Rei das Praias', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano Supremo do Reino da Kalunga Grande (Praia)',
    beverage: 'Cachaça, Whisky, Rum', smoke: 'Charutos',
    offerings: 'Peixes assados, Padê, Moedas, Conchas marinhas', herbs: ['Alfazema', 'Alecrim', 'Arruda'],
    description: 'Governa o Reino da Kalunga Grande. Ponto de partida de novos ciclos, senhor das marés do destino, da riqueza oceânica e da renovação emocional profunda.',
    personalityArchetype: 'Soberano adaptável e profundo: calmo como maré baixa com quem respeita, avassalador como ressaca marítima contra traições.',
    ancestralRootRole: 'Rege a travessia oceânica da ancestralidade: limpa dores antigas na água salgada e traz fortuna em fluxo contínuo.',
    oracleVoice: 'O mar devolve à areia tudo o que não lhe pertence: deixe a maré lavar o passado e receba o novo ciclo.'
  },
  {
    id: 'rainha-praias', name: 'Pombagira Rainha das Praias', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['lira'],
    meaning: 'Rainha e Soberana do Reino da Kalunga Grande (Praia)',
    beverage: 'Champagne, Licores finos, Cidra', smoke: 'Cigarrilhas',
    offerings: 'Rosas brancas, Espelhos, Conchas, Perfumes', herbs: ['Alfazema', 'Rosa Branca', 'Salsa'],
    description: 'Rege o sagrado feminino das águas, o magnetismo irresistível, a beleza soberana, a autoestima e a fluidez nos sentimentos e nas finanças.',
    personalityArchetype: 'Hipnótica como o canto das águas, envolvente, intuitiva, vaidosa de sua realeza e dona dos mistérios do coração.',
    ancestralRootRole: 'Restaura o amor-próprio, a fertilidade afetiva e o brilho magnético das mulheres da linhagem.',
    oracleVoice: 'Quem conhece a própria profundidade não se afoga em sentimento raso: brilhe como a espuma da maré alta.'
  },
  {
    id: 'exu-rios', name: 'Exu dos Rios', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião dos Rios (Kalunga Grande)',
    beverage: 'Cachaça com mel', smoke: 'Charuto',
    offerings: 'Peixe assado, Moedas, Padê de milho', herbs: ['Folhas de riacho', 'Alfazema', 'Guiné'],
    description: 'Mestre da locomoção contínua e da arte de contornar obstáculos sem perder o rumo até o mar. Antigos canoeiros, pescadores e rastreadores das águas doces.',
    personalityArchetype: 'Persistente, flexível, estratégico: nunca bate de frente com a pedra quando pode contorná-la e seguir adiante.',
    ancestralRootRole: 'Ensina a coroa a fluir diante das crises, garantindo que o sustento e a vida nunca estagnem.',
    oracleVoice: 'Água que para apodrece: contorne a pedra em silêncio e continue correndo para o seu destino.'
  },
  {
    id: 'pombogira-rios', name: 'Pombagira dos Rios', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião dos Rios (Kalunga Grande)',
    beverage: 'Vinho suave, Cidra', smoke: 'Cigarrilha',
    offerings: 'Flores amarelas e brancas, Padê de mel', herbs: ['Alfazema', 'Rosa Branca', 'Salsa'],
    description: 'Traz movimento contínuo, doçura estratégica e fluxo constante para a superação de estagnações afetivas e financeiras.',
    personalityArchetype: 'Meiga na superfície, porém dotada de correnteza forte por baixo; intuitiva, fértil e diplomática.',
    ancestralRootRole: 'Desbloqueia o fluxo de prosperidade e afeto represado por mágoas familiares antigas.',
    oracleVoice: 'Seja doce como a água do rio, mas nunca esqueça a força da sua própria correnteza.'
  },
  {
    id: 'sete-cachoeiras', name: 'Exu das Sete Cachoeiras', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Cachoeiras (Kalunga Grande)',
    beverage: 'Cachaça, Água mineral', smoke: 'Charuto',
    offerings: 'Padê, Velas brancas e azuis, Moedas', herbs: ['Alfazema', 'Alecrim', 'Aroeira'],
    description: 'Atua na queda dâ€™água onde a força da gravidade limpa e renova toda energia, exercendo pressão implacável contra maldições, feitiços e demandas.',
    personalityArchetype: 'Intenso, purificador, vibrante, incapaz de conviver com mentiras ou estagnação.',
    ancestralRootRole: 'Lava a coroa de miasmas pesados e choques emocionais, restaurando a vitalidade imediata.',
    oracleVoice: 'Debaixo da queda dâ€™água nenhuma sujeira se segura: entregue o peso e renasça limpo.'
  },
  {
    id: 'pombogira-sete-cachoeiras', name: 'Pombagira das Sete Cachoeiras', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião das Cachoeiras (Kalunga Grande)',
    beverage: 'Vinho doce, Champagne', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê de mel, Velas azuis', herbs: ['Alfazema', 'Rosa Branca', 'Manjericão'],
    description: 'Proporciona pureza emocional, alívio para o coração opresso e lavagem profunda de impurezas espirituais.',
    personalityArchetype: 'Vibrante, cristalina, regeneradora e dona de uma alegria que espanta a melancolia.',
    ancestralRootRole: 'Purifica o coração da linhagem contra desgostos amorosos e traições do passado.',
    oracleVoice: 'Deixe suas lágrimas caírem na cachoeira: o que a água leva, o coração não precisa mais carregar.'
  },
  {
    id: 'pedra-lisa', name: 'Exu Pedra Lisa', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião das Pedras (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê com azeite, Conchas, Moedas', herbs: ['Pinhão Roxo', 'Arruda', 'Aroeira'],
    description: 'Rege os rochedos costeiros onde as ondas quebram. Guardião de segredos ocultos, faz escorregar os inimigos que tentam subir contra o seu protegido.',
    personalityArchetype: 'Astuto, escorregadio para os adversários e rocha firme para os aliados; mestre da defesa estratégica.',
    ancestralRootRole: 'Faz com que toda demanda ou inveja lançada contra a família escorregue e volte ao mar.',
    oracleVoice: 'Em pedra lisa pé de inimigo não firma: mantenha sua guarda polida e deixe que caiam sozinhos.'
  },
  {
    id: 'pombogira-pedra-preta', name: 'Pombagira da Pedra Preta', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['cemiterio', 'matas'],
    meaning: 'Chefe do Povo / Legião das Pedras (Kalunga Grande)',
    beverage: 'Vinho seco', smoke: 'Cigarrilha',
    offerings: 'Rosas, Pedras negras, Padê de dendê', herbs: ['Arruda', 'Losna', 'Pimenta'],
    description: 'Senhora dos rochedos escuros do litoral. Protege recursos ocultos, fortalece a resistência emocional e defende o praticante de agressões externas.',
    personalityArchetype: 'Sóbria, impenetrável, fiel aos seus segredos e implacável quando provocada.',
    ancestralRootRole: 'Ancora a estabilidade emocional da coroa para que nenhuma ressaca da vida quebre sua estrutura.',
    oracleVoice: 'A onda bate na pedra preta e vira espuma: seja mais firme que a tempestade.'
  },
  {
    id: 'marinheiro', name: 'Exu Marinheiro', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada', 'lira'],
    meaning: 'Chefe do Povo / Legião dos Marinheiros (Kalunga Grande)',
    beverage: 'Rum, Cachaça de boa qualidade, Vinho', smoke: 'Charuto',
    offerings: 'Peixes, Padê, Fitas azuis, Moedas de várias nações', herbs: ['Alfazema', 'Alecrim', 'Salsa'],
    description: 'Senhor das rotas marítimas, dos portos e da abundância multicultural. Conduz os corajosos por mares desconhecidos rumo à fartura e aos bons negócios.',
    personalityArchetype: 'Aventureiro, diplomático, carismático, destemido diante do desconhecido e mestre em virar o jogo na tempestade.',
    ancestralRootRole: 'Honra os antepassados que cruzaram oceanos e fronteiras: abre caminhos no exterior, comércio e mudanças de vida.',
    oracleVoice: 'Navio parado no porto não descobre ouro: ajuste as velas ao vento e confie na travessia.'
  },
  {
    id: 'maria-cais', name: 'Pombagira Maria do Cais', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Marinheiros (Kalunga Grande)',
    beverage: 'Champagne, Licores doces', smoke: 'Cigarrilhas',
    offerings: 'Rosas, Joias, Conchas, Perfumes', herbs: ['Rosa Branca', 'Alfazema', 'Canela'],
    description: 'Soberana dos portos, cais e zonas de comércio marítimo. Domina a sedução estratégica, a palavra envolvente e as despedidas que libertam.',
    personalityArchetype: 'Mulher vivida, independente, conhecedora da alma humana, que sabe receber quem chega e cortar quem parte.',
    ancestralRootRole: 'Cura a dor do abandono e da espera inútil na linhagem, ensinando desapego e autovalor.',
    oracleVoice: 'No meu cais só atraca quem traz respeito: quem não sabe navegar que fique à deriva.'
  },
  {
    id: 'exu-lodo', name: 'Exu do Lodo', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['cemiterio', 'matas'],
    meaning: 'Chefe do Povo / Legião do Lodo (Kalunga Grande)',
    beverage: 'Cachaça forte', smoke: 'Charuto',
    offerings: 'Padê de dendê, Moedas oxidadas, Alguidar com lodo ritual', herbs: ['Guiné', 'Mamona', 'Losna'],
    description: 'Alquimista supremo da decomposição marinha e dos mangues profundos. Engole feitiços, paralisa inimigos e refaz o indivíduo a partir do fundo do poço.',
    personalityArchetype: 'Silencioso, denso, profundo, paciente: atua na raiz oculta das doenças da alma e das demandas mais sujas.',
    ancestralRootRole: 'Transmuta os traumas mais obscuros e vergonhas ocultas da árvore familiar em solo fértil de renascimento.',
    oracleVoice: 'É do fundo do lodo que brota a vida nova: não tema o escuro da sua reconstrução.'
  },
  {
    id: 'pombogira-lodo', name: 'Pombagira do Lodo', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião do Lodo (Kalunga Grande)',
    beverage: 'Vinho encorpado', smoke: 'Cigarrilha',
    offerings: 'Padê com pimenta, Flores escuras', herbs: ['Losna', 'Arruda', 'Guiné'],
    description: 'Absorve males profundos, obsessões emocionais e podridões astrais, regenerando estruturas psíquicas e espirituais devastadas.',
    personalityArchetype: 'Profunda, cirúrgica nas emoções ocultas, leal até o fim e implacável contra vampirismos afetivos.',
    ancestralRootRole: 'Drena mágoas podres, abusos calados e dores psíquicas herdadas na linhagem feminina.',
    oracleVoice: 'Eu puxo para o fundo tudo o que tentou apodrecer a sua vida: lave a alma e levante inteira.'
  },
  {
    id: 'exu-mare-mar', name: 'Exu Maré (Povo do Mar)', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada', 'lira'],
    meaning: 'Chefe do Povo / Legião do Mar (Kalunga Grande)',
    beverage: 'Cachaça, Rum, Whisky', smoke: 'Charuto',
    offerings: 'Peixes, Padê de dendê, Moedas, Conchas', herbs: ['Alfazema', 'Aroeira', 'Guiné'],
    description: 'Força geradora e transformadora das grandes marés. Traz o movimento cíclico de expansão e recolhimento, orientando com firmeza para o triunfo.',
    personalityArchetype: 'Dinâmico, rítmico, intenso: sabe a hora exata de avançar com tudo e a hora de recuar para ganhar força.',
    ancestralRootRole: 'Regula os ciclos financeiros e emocionais da coroa, impedindo que fases baixas se tornem permanentes.',
    oracleVoice: 'Toda maré que baixa prepara a onda que vai subir: respeite o ritmo da sua força.'
  },
  {
    id: 'menina-praia', name: 'Pombagira Menina da Praia', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['lira', 'almas'],
    meaning: 'Chefe do Povo / Legião do Mar (Kalunga Grande)',
    beverage: 'Champagne, Cidra', smoke: 'Cigarrilha',
    offerings: 'Flores brancas, Perfumes, Doces finos, Conchas', herbs: ['Alfazema', 'Rosa Branca', 'Manjericão'],
    description: 'Traz o frescor do horizonte marinho, a renovação da esperança, o encanto magnético e a prosperidade para quem tem coragem de recomeçar.',
    personalityArchetype: 'Jovial, perspicaz, intuitiva, dona de uma sinceridade cristalina que desarma armadilhas.',
    ancestralRootRole: 'Devolve a leveza, o encantamento pela vida e a sorte afetiva à coroa.',
    oracleVoice: 'Não carregue baú velho em viagem nova: pise na espuma branca e recomece leve.'
  },
  {
    id: 'ventania', name: 'Exu Ventania', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['almas', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Ventos (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Velas', herbs: ['Alecrim', 'Alevante', 'Hortelã'],
    description: 'Senhor dos vendavais costeiros e das correntes de ar. Dispersa poluentes mentais, varre a estagnação e traz agilidade fulminante em causas urgentes.',
    personalityArchetype: 'Rápido no raciocínio, inquieto, livre, avesso à monotonia e implacável ao varrer o que não serve.',
    ancestralRootRole: 'Varre a confusão mental e os miasmas estagnados da família, trazendo mudanças rápidas de sorte.',
    oracleVoice: 'Quando a ventania passa, só fica de pé o que tem raiz verdadeira: deixe o vento levar o resto.'
  },
  {
    id: 'rosa-ventos', name: 'Pombagira Rosa dos Ventos', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada', 'almas'],
    meaning: 'Chefe do Povo / Legião dos Ventos (Kalunga Grande)',
    beverage: 'Vinho suave', smoke: 'Cigarrilha',
    offerings: 'Rosas de várias cores, Padê de mel', herbs: ['Rosa Vermelha', 'Rosa Branca', 'Alecrim'],
    description: 'Bússola viva nos momentos de tempestade emocional. Indica a direção exata nos cruzamentos do destino e sopra novas ideias e oportunidades.',
    personalityArchetype: 'Direcionada, clarividente, livre como a brisa e certeira como o vendaval.',
    ancestralRootRole: 'Guia os descendentes que se sentem perdidos ou sem rumo, alinhando a coroa ao seu verdadeiro norte.',
    oracleVoice: 'Para quem conhece a própria Rosa dos Ventos, nenhum vento é contrário.'
  },

  // ==========================================
  // REINO DA KALUNGA PEQUENA / CEMITÉRIO (Sábado | Saturno | Chumbo | Nº 7)
  // Rulers: Exu Rei / Omulu & Pombagira Rainha do Cemitério
  // ==========================================
  {
    id: 'omulu', name: 'Exu Rei / Omulu', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas'],
    meaning: 'Rei e Soberano Supremo da Kalunga Pequena (Cemitério)',
    beverage: 'Cachaça, Água mineral', smoke: 'Charuto',
    offerings: 'Pipoca, Padê com mel ou dendê, Bife de gado mal passado, Moedas, Limão', herbs: ['Mamona', 'Aroeira', 'Cipreste'],
    description: 'Governa o Reino da Kalunga Pequena. Senhor absoluto da vida e da morte, do tempo implacável, da cura das chagas e do silêncio onde toda ilusão humana termina.',
    personalityArchetype: 'Austero, silencioso, profundamente sábio, justo sem sentimentalismo e detentor do poder supremo de curar ou sentenciar.',
    ancestralRootRole: 'Juiz e Médico Supremo da árvore ancestral: encaminha a dor da linhagem e doenças, decreta o fim de ciclos vencidos e blinda a vida.',
    oracleVoice: 'Diante da terra fria toda vaidade se cala: respeite a lei do tempo e eu guardarei a sua vida.'
  },
  {
    id: 'rainha-cemiterio', name: 'Pombagira Rainha do Cemitério', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas', 'cruzeiro'],
    meaning: 'Rainha e Soberana da Kalunga Pequena (Cemitério)',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilhas de fumo escuro',
    offerings: 'Sete rosas vermelhas e pretas, Padê, Pipoca, Velas pretas', herbs: ['Rosa Escura', 'Arruda', 'Losna'],
    description: 'Soberana absoluta do campo santo. Rege as transformações definitivas, os cortes de laços falidos e o domínio sobre os portais da morte e do renascimento.',
    personalityArchetype: 'Majestosa, fria diante de dramas fúteis, implacável na proteção dos seus e senhora da verdade nua.',
    ancestralRootRole: 'Sepulta definitivamente os ciclos de dor, viuvez espiritual e traição na linhagem, fazendo o descendente renascer soberano.',
    oracleVoice: 'Não tente ressuscitar o que eu já enterrei: honre o luto, feche a cova e siga mais forte.'
  },
  {
    id: 'sete-porteiras', name: 'Exu Sete Porteiras', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião da Porteira (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Chaves, Moedas, Velas', herbs: ['Pinhão Roxo', 'Guiné', 'Aroeira'],
    description: 'Guarnece as entradas e saídas dos cemitérios, fiscalizando quem entra e quem sai. Destranca causas judiciais, patrimoniais e caminhos fechados por magia.',
    personalityArchetype: 'Vigilante rigoroso, metódico, detentor das chaves de passagem e intolerante com invasores.',
    ancestralRootRole: 'Guardião das fronteiras da família: tranca a porta contra a morte precoce e a miséria, abrindo as passagens de direito.',
    oracleVoice: 'Ninguém cruza as sete porteiras sem permissão: tenha a chave do respeito e seus caminhos estarão abertos.'
  },
  {
    id: 'pombogira-sete-porteiras', name: 'Pombagira Sete Porteiras', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / Legião da Porteira (Kalunga Pequena)',
    beverage: 'Vinho tinto', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê, Chaves simbólicas', herbs: ['Arruda', 'Pinhão Roxo', 'Losna'],
    description: 'Senhora dos limiares da Kalunga. Exige rigor nos pactos e saudações, abrindo caminhos que estavam trancados a sete chaves por demandas.',
    personalityArchetype: 'Firme, decidida, seletiva: sabe exatamente quem merece entrar na sua vida e quem deve ficar do lado de fora.',
    ancestralRootRole: 'Ensina a coroa a estabelecer limites intransponíveis contra pessoas tóxicas e sanguessugas.',
    oracleVoice: 'Porteira aberta sem vigia vira pasto de inimigo: saiba para quem você entrega a chave da sua casa.'
  },
  {
    id: 'sete-catacumbas', name: 'Exu Sete Catacumbas', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / Legião das Tumbas (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Velas pretas, Moedas', herbs: ['Mamona', 'Aroeira', 'Pimenta'],
    description: 'Acompanha o silêncio das tumbas e a alquimia da decomposição, convertendo cargas densas e feitiços mortais em muralhas de proteção e estabilidade.',
    personalityArchetype: 'Reservado ao extremo, profundo, guardião de segredos que jamais vêm à tona, leal na defesa oculta.',
    ancestralRootRole: 'Guarda os ossos e a honra dos antepassados sepultados, enterrando demandas lançadas contra o nome da família.',
    oracleVoice: 'O que é enterrado nas sete catacumbas jamais volta para assombrar: confie no silêncio da terra.'
  },
  {
    id: 'rainha-catacumbas', name: 'Rainha das Sete Catacumbas', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / Legião das Tumbas (Kalunga Pequena)',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilha',
    offerings: 'Rosas pretas/vermelhas, Padê, Pipoca', herbs: ['Losna', 'Arruda', 'Comigo-Ninguém-Pode'],
    description: 'Supervisiona as galerias subterrâneas da Kalunga e opera transformações radicais para sanar problemas crônicos e dores profundas.',
    personalityArchetype: 'Intensa, silenciosa, dotada de visão abissal sobre as intenções humanas.',
    ancestralRootRole: 'Resgata a força psíquica da coroa quando o indivíduo sente que foi sepultado vivo pelas circunstâncias.',
    oracleVoice: 'Até no fundo da catacumba a minha luz governa: nenhuma escuridão é maior que a sua coroa.'
  },
  {
    id: 'pinga-fogo', name: 'Exu Pinga Fogo', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['lira', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião do Forno (Kalunga Pequena)',
    beverage: 'Cachaça com pimenta', smoke: 'Charuto',
    offerings: 'Padê quente com mel/dendê, Pimentas, Raspas de gengibre', herbs: ['Pimenta', 'Enxofre', 'Gengibre'],
    description: 'Rege os fornos crematórios, o fogo fátuo e a rápida transmutação da matéria em cinzas. Queima miasmas, larvas astrais e demandas com velocidade fulminante.',
    personalityArchetype: 'Ígneo, direto, intolerante à falsidade, rápido no contra-ataque e purificador pelo fogo.',
    ancestralRootRole: 'Calcina maldições hereditárias e purifica instantaneamente o campo áurico da família.',
    oracleVoice: 'O que não serve para a vida vira cinza no meu fogo: purifique-se e siga sem peso.'
  },
  {
    id: 'rainha-forno', name: 'Pombagira Rainha do Forno', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião do Forno (Kalunga Pequena)',
    beverage: 'Vinho com especiarias quentes', smoke: 'Cigarrilhas',
    offerings: 'Rosas, Pimentas, Padê quente', herbs: ['Arruda', 'Pimenta', 'Gengibre'],
    description: 'Senhora da alquimia ígnea da Kalunga. Orienta espíritos revoltados e consome paixões doentias ou feitiços de amarração no calor da sua forja.',
    personalityArchetype: 'Temperamento vulcânico sob controle cirúrgico; apaixonada pela verdade e letal contra covardes.',
    ancestralRootRole: 'Queima os laços de submissão e sofrimento passional da linhagem, devolvendo o fogo próprio.',
    oracleVoice: 'Passe pelo fogo sem queimar a alma: só o ouro verdadeiro resiste à minha forja.'
  },
  {
    id: 'exu-caveira', name: 'Exu Caveira', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Caveiras (Kalunga Pequena)',
    beverage: 'Cachaça de boa qualidade', smoke: 'Charuto de fumo forte',
    offerings: 'Padê de dendê ou mel, Milho torrado, Bife de gado mal passado, Limão em rodelas, 7 pimentas', herbs: ['Aroeira', 'Cipreste', 'Mamona'],
    description: 'Senhor da ossada humana, mestre da estratégia de guerra e da igualdade suprema perante a morte. Ensina disciplina, ética, coragem e lealdade incondicional.',
    personalityArchetype: 'Direto, sem rodeios, implacável com traidores, leal como um irmão de armas e dotado de humor ácido e certeiro.',
    ancestralRootRole: 'Estrutura o esqueleto moral e espiritual da coroa: mantém o descendente de pé quando tudo ao redor desmorona.',
    oracleVoice: 'Por baixo da carne somos todos caveira: tire a máscara, honre sua palavra e não tema ninguém.'
  },
  {
    id: 'pombogira-caveira', name: 'Pombagira Caveira', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada', 'almas'],
    meaning: 'Chefe do Povo / Legião das Caveiras (Kalunga Pequena)',
    beverage: 'Vinho tinto', smoke: 'Cigarrilhas',
    offerings: 'Rosas vermelhas, Pipoca, Velas pretas', herbs: ['Rosa Vermelha', 'Arruda', 'Losna'],
    description: 'Guerreira implacável da Kalunga. Mergulha na raiz das angústias humanas para arrancar tumores espirituais, falsos amores e trazer cura física e moral.',
    personalityArchetype: 'Franca ao extremo, destemida, cirúrgica na fala e feroz na defesa de quem caminha com retidão.',
    ancestralRootRole: 'Corta na carne da ilusão familiar, fortalecendo a estrutura emocional e a saúde física da linhagem.',
    oracleVoice: 'Eu não passo a mão na cabeça da mentira: encare a verdade nua que eu garanto a sua vitória.'
  },
  {
    id: 'exu-pimenta', name: 'Exu Pimenta', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião da Kalunga da Mata',
    beverage: 'Cachaça com pimentas vermelhas', smoke: 'Charuto',
    offerings: 'Padê com muitas pimentas, Carnes', herbs: ['Pimenta Dedo-de-Moça', 'Guiné', 'Aroeira'],
    description: 'Governa a Kalunga da Mata e a decomposição orgânica nas florestas. Desorienta inimigos, queima línguas ferinas e liberta de vícios hereditários.',
    personalityArchetype: 'Ardente, reativo contra injustiças, protetor feroz que devolve o veneno a quem o lançou.',
    ancestralRootRole: 'Queima o parasitismo e os vícios autodestrutivos que tentam se repetir de geração em geração.',
    oracleVoice: 'Quem planta veneno no meu chão colhe pimenta nos olhos: vigie sua língua e guarde seu axé.'
  },
  {
    id: 'maria-pimenta', name: 'Pombagira Maria Pimenta', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['matas', 'lira'],
    meaning: 'Chefe do Povo / Legião da Kalunga da Mata',
    beverage: 'Vinho tinto com pimenta', smoke: 'Cigarrilha',
    offerings: 'Padê quente, Rosas, Pimentas', herbs: ['Pimenta', 'Samambaia', 'Arruda'],
    description: 'Destrói maldições familiares, invejas veladas e limitações espirituais agressivas com o calor cortante do seu axé.',
    personalityArchetype: 'Intensa, provocadora contra falsos santos, protetora incansável e cheia de vitalidade.',
    ancestralRootRole: 'Corta a apatia e o medo na linhagem, injetando sangue quente, coragem e defesa ativa.',
    oracleVoice: 'Sangue morno não vence guerra: aqueça sua vontade e bote para correr quem atrasa sua vida.'
  },
  {
    id: 'exu-corcunda', name: 'Exu Corcunda', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['cruzeiro', 'almas'],
    meaning: 'Chefe do Povo / Legião da Lomba (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Velas, Moedas', herbs: ['Guiné', 'Aroeira', 'Losna'],
    description: 'Senhor das lombas e ladeiras do cemitério. Carrega e descarrega os fardos pesados de demanda, mascara feitiços de proteção e tira o rumo de atacantes maliciosos.',
    personalityArchetype: 'Paciente, resistente ao peso, estrategista que finge fragilidade para desarmar a arrogância do inimigo.',
    ancestralRootRole: 'Alivia o fardo pesado dos antepassados que trabalharam até a exaustão, ensinando a dividir e soltar pesos alheios.',
    oracleVoice: 'Não carregue nas costas o defunto que não é seu: solte o fardo alheio para poder subir a ladeira.'
  },
  {
    id: 'pombogira-rainha-lomba-cemiterio', name: 'Pombagira Rainha da Lomba', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['cruzeiro', 'almas'],
    meaning: 'Chefe do Povo / Legião da Lomba (Kalunga Pequena)',
    beverage: 'Vinho tinto', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê de mel, Pipoca', herbs: ['Losna', 'Arruda', 'Rosa Vermelha'],
    description: 'Senhora do ponto alto da Kalunga. Cega a visão de inimigos espirituais e neutraliza tentativas de perturbação energética antes que cheguem ao lar.',
    personalityArchetype: 'Vigilante do alto, serena, estrategista e implacável na ocultação e proteção dos seus filhos.',
    ancestralRootRole: 'Coloca a coroa acima do alcance da inveja rasteira, garantindo visão clara nas subidas difíceis.',
    oracleVoice: 'Do alto da lomba eu vejo quem vem com flor e quem vem com pedra: caminhe tranquilo sob meu manto.'
  },
  {
    id: 'exu-male', name: 'Exu Malê', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião das Mirongas (Kalunga Pequena)',
    beverage: 'Vinho tinto, Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Ervas curativas, Pós, Cânticos', herbs: ['Ervas curativas variadas', 'Sândalo', 'Mirra'],
    description: 'Supremo mestre das mirongas, patuás, escritas mágicas e segredos de desencarne. Antigo sábio africano que desfaz feitiçarias complexas e restaura o equilíbrio.',
    personalityArchetype: 'Erudito do oculto, disciplinado, silencioso, estrategista de alta magia e avesso à ignorância ritual.',
    ancestralRootRole: 'Herança direta dos velhos mestres feiticeiros na linhagem: concede inteligência ritual, palavra de poder e quebra de maldições.',
    oracleVoice: 'Contra a ciência da antiga mironga nenhuma força bruta prevalece: estude o fundamento antes de mover a mão.'
  },
  {
    id: 'rainha-mironga', name: 'Pombagira Rainha da Mironga', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas', 'matas'],
    meaning: 'Chefe do Povo / Legião das Mirongas (Kalunga Pequena)',
    beverage: 'Vinho suave, Licores', smoke: 'Cigarrilhas',
    offerings: 'Flores, Perfumes, Pós mágicos, Padê de mel', herbs: ['Artemísia', 'Rosa Branca', 'Alfazema'],
    description: 'Sábia detentora de magias veladas, encantamentos de cura e segredos da noite. Traz apaziguamento de tormentas internas e reestruturação da paz interior.',
    personalityArchetype: 'Misteriosa, intuitiva ao extremo, conhecedora dos pós, perfumes e palavras que mudam destinos em silêncio.',
    ancestralRootRole: 'Preserva o dom intuitivo e os segredos de cura das antigas benzedeiras e feiticeiras da família.',
    oracleVoice: 'Mironga revelada perde a força: guarde o seu segredo no peito e deixe o feitiço trabalhar em silêncio.'
  }
];

export const ancestralEntities = entities;
