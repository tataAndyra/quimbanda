import { AncestralEntity } from "../types";

export const entities: AncestralEntity[] = [
  // ==========================================
  // REINO DA LIRA (Domingo | Sol | Ouro | NÂº 5)
  // Rulers: Exu LÃºcifer / Rei da Lira & Maria Padilha Rainha da Lira
  // ==========================================
  {
    id: 'lucifer', name: 'Exu LÃºcifer / Rei da Lira', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano Supremo do Reino da Lira',
    beverage: 'Vinho Tinto Licoroso, Conhaque', smoke: 'Charutos espessos',
    offerings: 'Ouro, Moedas de alto valor, Bife mal passado com mel, Farofa de milho, Mel puro', herbs: ['SÃ¢ndalo', 'Alecrim', 'Gengibre'],
    description: 'Governa o Reino da Lira. Personifica o triunfo da vontade e do intelecto sobre a matÃ©ria, o poder aquisitivo e a soberana elevaÃ§Ã£o de consciÃªncia. Concede clareza estratÃ©gica, magnetismo real, sabedoria em grandes negÃ³cios e abertura de caminhos financeiros.',
    personalityArchetype: 'Intelecto solar, postura altiva, autonomia de pensamento, ambiÃ§Ã£o lÃºcida e recusa absoluta Ã  servidÃ£o moral ou mediocridade.',
    ancestralRootRole: 'Na 7Âª CaÃ­da, coroa filhos chamados a romper ciclos de submissÃ£o e pobreza familiar atravÃ©s do conhecimento, da lideranÃ§a e do domÃ­nio da palavra.',
    oracleVoice: 'Ilumine a prÃ³pria cabeÃ§a antes de pedir coroa: quem domina a razÃ£o e o prÃ³prio valor governa a praÃ§a.'
  },
  {
    id: 'padilha-lira', name: 'Maria Padilha Rainha da Lira', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rainha e Soberana do Reino da Lira',
    beverage: 'Champagne, Vinho fino, Licor de cereja', smoke: 'Cigarrilhas finas',
    offerings: 'Rosas vermelhas aveludadas, Frutas cristalizadas, Joias, MaÃ§Ã£s vermelhas com mel', herbs: ['Rosa Vermelha', 'Canela', 'ManjericÃ£o'],
    description: 'Soberana do Reino da Lira. Rege a inteligÃªncia rÃ¡pida, o poder magnÃ©tico de atraÃ§Ã£o, a altivez, a eloquÃªncia diplomÃ¡tica e o equilÃ­brio inabalÃ¡vel da autoestima e do comando afetivo.',
    personalityArchetype: 'PresenÃ§a magnÃ©tica, olhar que lÃª intenÃ§Ãµes em segundos, elegÃ¢ncia natural, independÃªncia afetiva e palavra que encanta ou corta sem perder a classe.',
    ancestralRootRole: 'Resgata a dignidade feminina e o amor-prÃ³prio na linhagem, curando geraÃ§Ãµes de mulheres ou homens humilhados em relaÃ§Ãµes desiguais.',
    oracleVoice: 'Nunca sente em mesa onde seu valor Ã© negociado por baixo: quem sabe quem Ã© jamais mendiga afeto ou lugar.'
  },
  {
    id: 'rei-inferno', name: 'Exu Rei dos Sete Infernos', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o do Inferno (Lira)',
    beverage: 'CachaÃ§a forte, Conhaque', smoke: 'Charuto forte de fumo de rolo',
    offerings: 'DendÃª quente, Bife mal passado, Pimentas vermelhas, Farofa com enxofre ritual', herbs: ['Pimenta Dedo-de-MoÃ§a', 'Enxofre', 'Arruda'],
    description: 'Chefe da LegiÃ£o do Inferno. Atua nas profundezas incandescentes da psique humana para libertar o ser de comportamentos autodestrutivos, compulsÃµes e hipocrisias, ensinando que o fogo da crise lapida o espÃ­rito.',
    personalityArchetype: 'Intensidade vulcÃ¢nica, franqueza visceral, aversÃ£o a falsos moralismos e forÃ§a bruta para atravessar o prÃ³prio caos e sair temperado como aÃ§o.',
    ancestralRootRole: 'Queima maldiÃ§Ãµes familiares pesadas, vÃ­cios autodestrutivos e pactos de sofrimento que corriam ocultos no sangue.',
    oracleVoice: 'NÃ£o fuja do seu prÃ³prio fogo: enfrente a verdade nua do que vocÃª deseja e queime o que te aprisiona.'
  },
  {
    id: 'rainha-inferno', name: 'Pombagira Rainha dos Sete Infernos', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o do Inferno (Lira)',
    beverage: 'Vinho tinto seco, Conhaque', smoke: 'Cigarrilha de fumo escuro',
    offerings: 'Rosas vermelhas, PadÃª com pimenta e dendÃª, Velas pretas e vermelhas', herbs: ['Losna', 'Pimenta', 'Samambaia'],
    description: 'Guia implacÃ¡vel na escuridÃ£o passional do ser. Acolhe e orienta almas sob intensa perturbaÃ§Ã£o sentimental, transmutando obsessÃµes, traiÃ§Ãµes e dores profundas em soberania e direÃ§Ã£o firme.',
    personalityArchetype: 'Temperamento passional, profundo, destemido diante de tabus e dotado de um radar infalÃ­vel contra mentiras e traiÃ§Ãµes.',
    ancestralRootRole: 'Corta correntes de paixÃµes obsessivas, tragÃ©dias passionais e dores de traiÃ§Ã£o que se repetiam na Ã¡rvore genealÃ³gica.',
    oracleVoice: 'Transforme a brasa que te feriu em coroa de poder: nenhuma dor tem licenÃ§a para destruir quem caminha comigo.'
  },
  {
    id: 'rei-cabare', name: 'Exu Rei dos CabarÃ©s', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o do CabarÃ© (Lira)',
    beverage: 'Whisky de malte, Conhaque, Vinhos finos', smoke: 'Charutos de alta qualidade',
    offerings: 'Moedas de alto valor, PadÃª frio com mel, Carnes assadas na brasa', herbs: ['HortelÃ£', 'Alecrim', 'Gengibre'],
    description: 'ReÃºne a ancestralidade de diplomÃ¡ticas e influentes figuras de negÃ³cios, polÃ­tica e estratÃ©gia noturna. Mestre na negociaÃ§Ã£o e na feitiÃ§aria de bastidor, resolve pelejas financeiras, trabalhistas, judiciais e emocionais.',
    personalityArchetype: 'Diplomata nato, estrategista de salÃ£o, observador frio dos desejos alheios e mestre em fechar acordos onde todos acham que ganharam.',
    ancestralRootRole: 'Concede tino polÃ­tico e proteÃ§Ã£o nos bastidores do poder, ensinando o descendente a negociar com reis e plebeus sem perder o controle.',
    oracleVoice: 'ConheÃ§a o desejo e o preÃ§o de quem senta Ã  sua frente e vocÃª terÃ¡ a chave de qualquer porta.'
  },
  {
    id: 'rainha-cabare', name: 'Rainha dos CabarÃ©s', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o do CabarÃ© (Lira)',
    beverage: 'Champagne rosÃ©, Licores refinados', smoke: 'Cigarrilhas perfumadas',
    offerings: 'Joias, Frutas cristalizadas, Perfumes marcantes, Cigarrilhas', herbs: ['Rosas Vermelhas', 'Canela', 'ManjericÃ£o'],
    description: 'Soberana da noite, do fascÃ­nio e do charme estratÃ©gico. Concede vitalidade, alegria de viver, magnetismo irresistÃ­vel e discernimento afiado para contornar entraves afetivos e comerciais.',
    personalityArchetype: 'SeduÃ§Ã£o inteligente, alegria contagiante, domÃ­nio da prÃ³pria imagem e habilidade de virar o jogo a seu favor com um sorriso.',
    ancestralRootRole: 'Transmite o dom do encanto magnÃ©tico e da independÃªncia financeira, impedindo que o filho seja usado ou descartado.',
    oracleVoice: 'Encante a praÃ§a com o seu brilho, mas guarde o segredo do seu coraÃ§Ã£o e do seu cofre a sete chaves.'
  },
  {
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Exu das Sete Encruzilhadas do Reino da Lira',
    beverage: 'Vinho Tinto Licoroso, Conhaque', smoke: 'Charutos espessos',
    offerings: 'Ouro, Moedas de alto valor, Bife mal passado com mel, Farofa de milho, Mel puro', herbs: ['SÃ¢ndalo', 'Alecrim', 'Gengibre'],
    description: 'Exu das Sete Encruzilhadas pertencente somente ao Reino da Lira. Rege os cruzamentos de caminhos no campo da palavra, do comÃ©rcio e da conquista, abrindo as sete saÃ­das em que a Lira multiplica ouro, negociaÃ§Ã£o e prosperidade.',
    personalityArchetype: 'AstÃºcia elegante, palavra que abre porta, leitura rÃ¡pida de intenÃ§Ãµes e escolha firme de um caminho sÃ³.',
    ancestralRootRole: 'Coroa filhos que rompem divisÃµes e meias-bocas na linhagem, abrindo frente de prosperidade e respeito na prÃ³pria casa.',
    oracleVoice: 'Sete encruzilhadas se abrem sob a minha coroa: escolha uma, sustente a escolha e o ouro vem atrÃ¡s.'
  },
  {
    id: 'ze-pelintra', name: 'ZÃ© Pelintra', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'almas'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Malandros (Lira)',
    beverage: 'Cerveja branca gelada, CachaÃ§a pura, Batida de coentro/gengibre', smoke: 'Cigarros de filtro branco, Charutos suaves',
    offerings: 'PadÃª com carne de gado, Fitas vermelhas e brancas, Velas bicolores, Cravo', herbs: ['Alevante', 'ManjericÃ£o', 'GuinÃ©'],
    description: 'Mestre boÃªmio da malandragem sagrada e patrono das ruas. Transita com diplomacia e sabedoria do morro ao asfalto, apaziguando conflitos com lÃ¡bia e sagacidade, abrindo caminhos, protegendo os trabalhadores na noite e trazendo cura.',
    personalityArchetype: 'Jogo de cintura imbatÃ­vel, lealdade aos humildes, inteligÃªncia de rua, humor afiado e capacidade de sair ileso de qualquer emboscada.',
    ancestralRootRole: 'Representa a sobrevivÃªncia urbana afro-indÃ­gena-brasileira (do CatimbÃ³ Ã  Lapa): protege a famÃ­lia contra a injustiÃ§a, a misÃ©ria e a covardia.',
    oracleVoice: 'Comigo ninguÃ©m pisa em quem trabalha direito: tenha jogo de cintura, respeite os pequenos e deixe que a navalha do destino corta o covarde.'
  },
  {
    id: 'maria-navalha', name: 'Maria Navalha', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Malandros (Lira)',
    beverage: 'Cerveja gelada, Sidra, Vinhos secos', smoke: 'Cigarros longos',
    offerings: 'PadÃª com pimenta, Navalha simbÃ³lica, Moedas correntes, Rosas vermelhas', herbs: ['Pimenta Preta', 'Alevante', 'Arruda'],
    description: 'Estrategista afiada das ruas e da boemia. Conhecedora das fraquezas e fortalezas da alma humana, corta abusos, soluciona contendas judiciais e afetivas com agilidade e proteÃ§Ã£o contundente.',
    personalityArchetype: 'Mulher/homem de fibra, lÃ­ngua direta, coragem fÃ­sica e moral, que nÃ£o leva desaforo para casa e defende os seus na ponta do aÃ§o.',
    ancestralRootRole: 'Corta na raiz histÃ³ricos familiares de abuso, violÃªncia domÃ©stica, exploraÃ§Ã£o e traiÃ§Ã£o, levantando a guarda da dignidade.',
    oracleVoice: 'Palavra macia para quem merece respeito, fio de navalha para quem tentar pisar na sua honra.'
  },
  {
    id: 'pagao', name: 'Exu PagÃ£o', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['almas', 'matas'],
    meaning: 'Chefe do Povo / LegiÃ£o do Oriente (Lira)',
    beverage: 'Vinho encorpado, Conhaque com especiarias', smoke: 'Charutos aromatizados',
    offerings: 'Cristais, Tecidos vermelhos e dourados, Moedas antigas, PÃ³s de encanto, Incenso de olÃ­bano', herbs: ['SÃ¢ndalo', 'OlÃ­bano', 'Mirra'],
    description: 'Mestre detentor das ciÃªncias antigas, do conhecimento oculto, dos elixires e das rezas livres de dogmas coloniais. Facilita o sucesso de negociantes, artistas, livres-pensadores e praticantes de alta magia.',
    personalityArchetype: 'EspÃ­rito livre de dogmas, estudioso de mistÃ©rios antigos, reservado em sua fÃ© e dotado de intuiÃ§Ã£o comercial e mÃ¡gica refinada.',
    ancestralRootRole: 'Reconecta o consulente Ã  sabedoria prÃ©-colonial e aos pactos livres dos antepassados, dissolvendo culpas religiosas herdadas.',
    oracleVoice: 'Liberte sua mente dos pecados inventados pelos homens e beba direto na fonte da sabedoria antiga.'
  },
  {
    id: 'oriente-pomba', name: 'Pombagira do Oriente', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['almas', 'praia'],
    meaning: 'Chefe do Povo / LegiÃ£o do Oriente (Lira)',
    beverage: 'Vinhos doces, Licores de anis e especiarias', smoke: 'Cigarrilhas com cravo',
    offerings: 'Perfumes orientais, TapeÃ§arias, Frutas exÃ³ticas, Joias, Flores', herbs: ['Mirra', 'SÃ¢ndalo', 'Canela'],
    description: 'Conhecedora das medicinas ancestrais, dos perfumes alquÃ­micos e dos encantos do Oriente. Promove a fertilidade, a restauraÃ§Ã£o da vitalidade fÃ­sica e espiritual e a atraÃ§Ã£o de riquezas.',
    personalityArchetype: 'Sensibilidade estÃ©tica apurada, intuiÃ§Ã£o oracular, mistÃ©rio envolvente e mÃ£o de cura atravÃ©s de aromas, ervas e palavras.',
    ancestralRootRole: 'Traz a heranÃ§a de antigas curandeiras, perfumistas e adivinhas, despertando os dons de vidÃªncia e prosperidade na coroa.',
    oracleVoice: 'O segredo do encanto estÃ¡ no detalhe invisÃ­vel: perfume o seu caminho com sabedoria e a riqueza virÃ¡ atÃ© a sua tenda.'
  },
  {
    id: 'chama-dinheiro', name: 'Exu Chama Dinheiro', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'matas'],
    meaning: 'Chefe do Povo / LegiÃ£o do Ouro (Lira)',
    beverage: 'Conhaque, Whisky', smoke: 'Charutos espessos',
    offerings: 'Moedas de alto valor, PadÃª amarelo com mel, Milho torrado, Fitas douradas', herbs: ['Canela', 'Girassol', 'Louro'],
    description: 'Mestre da LegiÃ£o do Ouro. Ensina que a verdadeira riqueza nasce da visÃ£o estratÃ©gica aplicada Ã  disciplina. Impulsiona a escavaÃ§Ã£o de oportunidades e o giro constante da abundÃ¢ncia material.',
    personalityArchetype: 'Faro implacÃ¡vel para negÃ³cios, mente ambiciosa e organizada, aversÃ£o ao desperdÃ­cio e habilidade de enxergar lucro onde ninguÃ©m vÃª.',
    ancestralRootRole: 'Quebra votos e maldiÃ§Ãµes de misÃ©ria familiar, instaurando uma nova linhagem de fartura, patrimÃ´nio e inteligÃªncia financeira.',
    oracleVoice: 'O ouro respeita quem sabe chamÃ¡-lo pelo trabalho e guardÃ¡-lo com inteligÃªncia: abra a porta da sua casa para a fartura.'
  },
  {
    id: 'pombogira-chama-dinheiro', name: 'Pombagira Chama Dinheiro', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'praia'],
    meaning: 'Chefe do Povo / LegiÃ£o do Ouro (Lira)',
    beverage: 'Champagne dourado, Licor de menta', smoke: 'Cigarrilhas finas',
    offerings: 'Joias douradas, Moedas, Frutas cristalizadas, Mel puro', herbs: ['Canela', 'Alecrim', 'SÃ¢ndalo'],
    description: 'Atrai fartura, refinamento, clientela fiel e estabilidade financeira, aguÃ§ando a intuiÃ§Ã£o comercial para identificar oportunidades valiosas e multiplicar ganhos.',
    personalityArchetype: 'Magnetismo de abundÃ¢ncia, bom gosto, tino comercial afiado e postura de quem nasceu para a fartura e jamais aceita a escassez.',
    ancestralRootRole: 'Cura o bloqueio ancestral de medo de enriquecer, abrindo o fluxo de recebimento e valorizaÃ§Ã£o profissional na famÃ­lia.',
    oracleVoice: 'Valorize o seu passe e o seu ofÃ­cio: o dinheiro corre para as mÃ£os de quem se porta como rainha.'
  },
  {
    id: 'veludo-lira', name: 'Exu Veludo da Lira', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['cruzeiro', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o das PraÃ§as (Lira)',
    beverage: 'Whisky de qualidade, Conhaque', smoke: 'Charutos',
    offerings: 'PadÃª, Tecidos aveludados vermelhos, Moedas douradas', herbs: ['Alecrim', 'ManjericÃ£o', 'HortelÃ£'],
    description: 'Entidade de refinada elegÃ¢ncia, tato polÃ­tico e oratÃ³ria contundente. Atua nos espaÃ§os pÃºblicos, tribunais e centros comerciais conectando correntes prÃ³speras para selar alianÃ§as vitoriosas.',
    personalityArchetype: 'Punho de ferro em luva de veludo: extrema educaÃ§Ã£o, porte nobre, persuasÃ£o silenciosa e implacÃ¡vel precisÃ£o estratÃ©gica.',
    ancestralRootRole: 'Eleva o patamar social e diplomÃ¡tico da linhagem, abrindo portas em ambientes de alta decisÃ£o que antes estavam fechados Ã  famÃ­lia.',
    oracleVoice: 'NÃ£o grite quando um sussurro firme resolve: venÃ§a pela classe, pela alianÃ§a certa e pelo golpe sem alarde.'
  },
  {
    id: 'sete-saias-praca', name: 'Pombagira Sete Saias', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o das PraÃ§as (Lira)',
    beverage: 'Champagne, Cidra de maÃ§Ã£', smoke: 'Cigarrilhas',
    offerings: 'Sete almÃ´ndegas cruas com mel, 7 espigas de milho, 7 ovos cozidos, 7 bÃºzios, rosas', herbs: ['Rosas coloridas', 'Canela', 'Alfazema'],
    description: 'Harmoniza correntes energÃ©ticas complexas nas cidades e praÃ§as. Traz magnetismo vibrante, saÃºde, autoestima e aceleraÃ§Ã£o imediata nas vendas e nos relacionamentos.',
    personalityArchetype: 'Versatilidade vibrante, alegria magnÃ©tica, capacidade de lidar com sete situaÃ§Ãµes ao mesmo tempo e forte presenÃ§a popular.',
    ancestralRootRole: 'Desata nÃ³s de tristeza e estagnaÃ§Ã£o familiar, trazendo movimento, fertilidade e alegria de viver para a coroa.',
    oracleVoice: 'Gire a saia do destino e sacuda a poeira da tristeza: a praÃ§a Ã© de quem tem coragem de danÃ§ar no meio da roda.'
  },
  {
    id: 'cigano', name: 'Exu Cigano', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['praia', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o do ComÃ©rcio (Lira)',
    beverage: 'Vinho encorpado, Conhaque', smoke: 'Cigarros de boa marca, Charutos',
    offerings: 'Moedas de vÃ¡rias naÃ§Ãµes, Frutas secas, PÃ£o com mel, PadÃª de milho', herbs: ['Louro', 'Alecrim', 'SÃ¢ndalo'],
    description: 'Mestre do comÃ©rcio livre, das rotas mercantis e da circulaÃ§Ã£o monetÃ¡ria. Impulsiona a constante troca de bens, informaÃ§Ãµes e energias, garantindo dinamismo e lucro aos empreendimentos.',
    personalityArchetype: 'Negociador nato, espÃ­rito livre, olho clÃ­nico para oportunidades em trÃ¢nsito e habilidade de fazer dinheiro em qualquer praÃ§a.',
    ancestralRootRole: 'Honra o sangue nÃ´made e mercador da famÃ­lia, garantindo que nunca falte moeda no bolso nem estrada aberta aos pÃ©s.',
    oracleVoice: 'Moeda parada enferruja: faÃ§a o seu talento circular pelo mundo e o lucro dobrarÃ¡ na sua mÃ£o.'
  },
  {
    id: 'cigana-sete-saias', name: 'Pombagira Cigana das Sete Saias', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['praia', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o do ComÃ©rcio (Lira)',
    beverage: 'Vinho tinto doce, Licor de cereja', smoke: 'Cigarrilhas perfumadas',
    offerings: 'Baralhos, Cristais, Frutas doces, PÃ³s de prosperidade, Fitas coloridas', herbs: ['Canela', 'Rosas', 'Gengibre'],
    description: 'Guia do encanto, da vidÃªncia, da diplomacia comercial e das parcerias prÃ³speras. Confere capacidade de persuasÃ£o, intuiÃ§Ã£o certeira para negÃ³cios e atraÃ§Ã£o de abundÃ¢ncia.',
    personalityArchetype: 'IntuiÃ§Ã£o certeira, lÃ¡bia encantadora, liberdade de espÃ­rito e talento para ler a sorte e fechar bons tratos.',
    ancestralRootRole: 'Desperta a vidÃªncia oracular e a proteÃ§Ã£o cigana de sangue, unindo liberdade pessoal com prosperidade material.',
    oracleVoice: 'Leia os sinais antes de abrir o jogo: quem confia na prÃ³pria intuiÃ§Ã£o nunca assina contrato cego.'
  },

  // ==========================================
  // REINO DAS ALMAS (Segunda-Feira | Lua | Prata | NÂº 2)
  // Rulers: Exu Rei das Almas & Pombagira Rainha das Almas
  // ==========================================
  {
    id: 'rei-almas', name: 'Exu Rei das Almas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Rei e Soberano Supremo do Reino das Almas',
    beverage: 'Vinho tinto encorpado, CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª e mel, Pipocas estouradas, Velas brancas e pretas, Moedas', herbs: ['Losna', 'ArtemÃ­sia', 'Aroeira'],
    description: 'Governa o Reino das Almas e as correntes ancestrais que conectam os mortos aos vivos. Rege a memÃ³ria profunda, a intuiÃ§Ã£o aguÃ§ada, a justiÃ§a transgeracional e o alinhamento com o sangue espiritual.',
    personalityArchetype: 'Serenidade austera, olhar profundo que enxerga a histÃ³ria inteira de uma pessoa, sabedoria de anciÃ£o e autoridade silenciosa.',
    ancestralRootRole: 'Soberano supremo da memÃ³ria familiar na 7Âª CaÃ­da: ordena a fila dos Bakulu, pacifica espÃ­ritos familiares inquietos e firma o destino do herdeiro.',
    oracleVoice: 'Quem esquece de onde veio perde o chÃ£o onde pisa: honre a sua raiz, mas caminhe com os seus prÃ³prios pÃ©s.'
  },
  {
    id: 'rainha-almas', name: 'Pombagira Rainha das Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Rainha e Soberana do Reino das Almas',
    beverage: 'Vinho doce, Licor de amoras', smoke: 'Cigarrilhas',
    offerings: 'Rosas brancas, Pipoca, Perfumes suaves, Velas prateadas e brancas', herbs: ['ArtemÃ­sia', 'Rosa Branca', 'Losna'],
    description: 'Soberana da memÃ³ria ancestral e da forÃ§a matriarcal profunda. Estimula a vidÃªncia, o acolhimento lÃºcido, a intuiÃ§Ã£o certeira e o discernimento emocional perante dilemas graves.',
    personalityArchetype: 'Postura de matriarca sÃ¡bia, sensibilidade psÃ­quica altÃ­ssima, voz que acalma tempestades e firmeza inabalÃ¡vel para proteger os seus.',
    ancestralRootRole: 'Conecta o consulente Ã s grandes matriarcas e rezadeiras da sua linhagem, curando feridas maternas e dores femininas antigas.',
    oracleVoice: 'Seque a lÃ¡grima que nÃ£o te pertence mais: a dor das antigas vira sabedoria e coroa na sua cabeÃ§a.'
  },
  {
    id: 'sete-lombas', name: 'Exu Sete Lombas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o da Lomba (Almas)',
    beverage: 'CachaÃ§a pura', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª servido em aclives e ladeiras, Farofa quente com pimenta', herbs: ['PinhÃ£o Roxo', 'Aroeira', 'GuinÃ©'],
    description: 'Atua sobre as elevaÃ§Ãµes de terra, ladeiras Ã­ngremes e morros que guardam os campos santos. Fortalece o fÃ´lego e a vontade para superar subidas Ã¡rduas e ascender na jornada da vida.',
    personalityArchetype: 'ResistÃªncia incansÃ¡vel nas subidas da vida, visÃ£o panorÃ¢mica do alto do morro e recusa absoluta a desistir no meio da ladeira.',
    ancestralRootRole: 'Representa os antepassados que subiram ladeiras de provaÃ§Ã£o carregando a famÃ­lia nas costas e venceram pelo esforÃ§o bruto.',
    oracleVoice: 'A subida Ã© pesada porque o topo Ã© alto: firme o passo na ladeira que eu seguro o seu fardo.'
  },
  {
    id: 'maria-mulambo-lombas', name: 'Maria Mulambo das Sete Lombas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o da Lomba (Almas)',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilhas',
    offerings: 'PadÃª com mel e pimenta, Rosas vermelhas sem espinhos, Pipoca', herbs: ['Figueira', 'Arruda', 'Losna'],
    description: 'Senhora da alquimia da humildade em realeza. Auxilia na libertaÃ§Ã£o de fardos emocionais, na transmutaÃ§Ã£o da dor em dignidade e na superaÃ§Ã£o do desespero nas subidas mais duras da existÃªncia.',
    personalityArchetype: 'Empatia profunda pelos que sofrem, ausÃªncia de arrogÃ¢ncia, forÃ§a fÃªnix para se reerguer do pÃ³ e nobreza que nÃ£o depende de luxo.',
    ancestralRootRole: 'Transforma o histÃ³rico de humilhaÃ§Ã£o, pobreza e rejeiÃ§Ã£o da famÃ­lia em dignidade soberana e proteÃ§Ã£o espiritual.',
    oracleVoice: 'Do trapo que jogaram na sua estrada eu teÃ§o o seu manto de rainha: levante a cabeÃ§a e suba a lomba.'
  },
  {
    id: 'maraba', name: 'Exu MarabÃ¡', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o dos VelÃ³rios (Almas)',
    beverage: 'CachaÃ§a, Vinho encorpado', smoke: 'Charuto',
    offerings: 'PadÃª branco, Pipoca, Velas brancas, Moedas', herbs: ['Cipreste', 'Arruda', 'Losna'],
    description: 'GuardiÃ£o solene do limiar entre a vida e a morte. Conduz os recÃ©m-desencarnados e corta os cordÃµes de dor do luto, desligando os vivos de apegos mÃ³rbidos e obsessÃµes.',
    personalityArchetype: 'Calma profunda diante de despedidas, mente filosÃ³fica, facilidade para encerrar apegos e serenidade no olho do furacÃ£o.',
    ancestralRootRole: 'Encaminha espÃ­ritos familiares que ficaram presos ao plano terreno por mortes sÃºbitas ou lutos inconsolÃ¡veis.',
    oracleVoice: 'Cada partida tem sua hora e seu caminho: solte quem precisa ir para que a sua prÃ³pria alma volte a respirar.'
  },
  {
    id: 'pombogira-almas', name: 'Pombagira das Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o dos VelÃ³rios (Almas)',
    beverage: 'Vinho doce suave', smoke: 'Cigarrilha',
    offerings: 'Rosas brancas, Velas brancas, Pipocas, Perfumes', herbs: ['Rosa Branca', 'Alfazema', 'Losna'],
    description: 'Desvincula os espÃ­ritos e o coraÃ§Ã£o humano das amarras de saudade doentia, culpa e crenÃ§as limitantes, devolvendo a paz interior e o discernimento afetivo.',
    personalityArchetype: 'Sensibilidade acolhedora, intuiÃ§Ã£o fina, capacidade de ouvir o que ninguÃ©m diz e firmeza suave para desatar mÃ¡goas.',
    ancestralRootRole: 'Cura o coraÃ§Ã£o da linhagem de lutos amorosos, viuvez sofrida e juras de dor feitas em momentos de desespero.',
    oracleVoice: 'O amor verdadeiro liberta, nunca aprisiona na dor: lave a sua memÃ³ria e abra o peito para o presente.'
  },
  {
    id: 'curador', name: 'Exu Curador', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['matas', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Hospitais e Templos (Almas)',
    beverage: 'Ãgua mineral consagrada, CachaÃ§a com mel e ervas', smoke: 'Charuto suave',
    offerings: 'PadÃª branco, Ervas curativas, Velas lilÃ¡s e brancas', herbs: ['HortelÃ£', 'Alecrim', 'ManjericÃ£o'],
    description: 'Detentor da medicina astral e cirurgiÃ£o invisÃ­vel dos hospitais e templos. Trata molÃ©stias fÃ­sicas, psicossomÃ¡ticas e espirituais, extraindo miasmas e restaurando o tÃ´nus vital.',
    personalityArchetype: 'Olhar clÃ­nico, vocaÃ§Ã£o nata para o cuidado e a cura, paciÃªncia metÃ³dica e presenÃ§a que regenera quem estÃ¡ ao redor.',
    ancestralRootRole: 'HeranÃ§a direta de mÃ©dicos, curandeiros, benzedores e cuidadores da famÃ­lia; protege contra doenÃ§as hereditÃ¡rias e feitiÃ§os de enfermidade.',
    oracleVoice: 'Antes de curar a carne, retire o veneno da mente: a saÃºde nasce quando o espÃ­rito estÃ¡ em ordem.'
  },
  {
    id: 'maria-quiteria', name: 'Pombagira Maria QuitÃ©ria', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro', 'cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Hospitais e Templos (Almas)',
    beverage: 'Vinho seco', smoke: 'Cigarrilhas',
    offerings: 'Moelas e coraÃ§Ãµes de galinha com dendÃª e alho, 3 bifes, 3 punhais, pipocas', herbs: ['ManjericÃ£o', 'Salsa', 'Losna'],
    description: 'Guerreira implacÃ¡vel de resgates astrais e cirurgias espirituais de corte. Quebra obsessÃµes severas, expulsa vampiros astrais, limpa o perispÃ­rito e restaura a imunidade e a honra.',
    personalityArchetype: 'EspÃ­rito de guerreira estrategista: disciplinada, impetuosa na defesa da justiÃ§a, leal e intolerante Ã  covardia ou submissÃ£o.',
    ancestralRootRole: 'Ergue um escudo marcial na 7Âª CaÃ­da, cortando demandas hereditÃ¡rias de doenÃ§a, submissÃ£o feminina e ataques espirituais.',
    oracleVoice: 'Na minha guarda nÃ£o entra parasita nem covarde: empunhe a sua coragem que a sua guerra jÃ¡ tem comando.'
  },
  {
    id: 'exu-matas-almas', name: 'Exu das Matas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Almas da Mata',
    beverage: 'CachaÃ§a de raiz', smoke: 'Charuto de fumo de rolo',
    offerings: 'Milho torrado, Frutas nativas, PadÃª de mel', herbs: ['GuinÃ©', 'Samambaia', 'Aroeira'],
    description: 'EspÃ­rito antigo de pajÃ©s e feiticeiros que guardam as florestas e os cemitÃ©rios rurais. Conduz os desorientados Ã s clareiras da vida e opera curas telÃºricas profundas.',
    personalityArchetype: 'Sabedoria silenciosa do mato antigo, observaÃ§Ã£o aguÃ§ada, respeito aos ciclos da terra e conexÃ£o profunda com os ancestrais indÃ­genas e caboclos.',
    ancestralRootRole: 'Reconecta o consulente Ã  raiz indÃ­gena e cabocla do seu sangue (YpykuÃ©ra), devolvendo o chÃ£o e a medicina das folhas.',
    oracleVoice: 'A Ã¡rvore que conhece a prÃ³pria raiz nÃ£o teme o machado nem o vendaval.'
  },
  {
    id: 'pombogira-matas-almas', name: 'Pombagira das Matas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Almas da Mata',
    beverage: 'Vinho, Licores silvestres', smoke: 'Cigarrilhas',
    offerings: 'Flores silvestres, Frutas nativas, PadÃª de mel', herbs: ['Samambaia', 'Pitanga', 'Salsa'],
    description: 'Senhora das folhas antigas e das almas da floresta. Ensina o domÃ­nio dos instintos e o corte de raÃ­zes familiares tÃ³xicas que drenam a vitalidade do indivÃ­duo.',
    personalityArchetype: 'IntuiÃ§Ã£o selvagem temperada por sabedoria antiga, reserva protetora e mÃ£o certeira para ervas e banhos.',
    ancestralRootRole: 'Desata cordÃµes de sofrimento das mulheres antigas do mato e do campo, trazendo autonomia e cura.',
    oracleVoice: 'Arranque a erva daninha do seu quintal antes que ela sufoque a flor do seu destino.'
  },
  {
    id: 'tata-caveira', name: 'Exu TatÃ¡ Caveira', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o das Almas da Kalunga Pequena',
    beverage: 'CachaÃ§a pura', smoke: 'Charuto forte',
    offerings: 'PadÃª de dendÃª com pimenta, Carne de gado mal passada, LimÃ£o em rodelas', herbs: ['Aroeira', 'Pimenta', 'Mamona'],
    description: 'Patriarca e juiz rigoroso das falanges de Caveiras e Almas da Kalunga. DestrÃ³i feitiÃ§arias mortais, cobra juras e traiÃ§Ãµes com precisÃ£o cirÃºrgica e protege ferozmente seus filhos.',
    personalityArchetype: 'Senso estrito de justiÃ§a, disciplina espartana, desconfianÃ§a prudente, lealdade absoluta e tolerÃ¢ncia zero com traiÃ§Ã£o.',
    ancestralRootRole: 'GuardiÃ£o supremo da ossatura ancestral: sustenta a estrutura da famÃ­lia quando tudo parece ruir e barra qualquer demanda de morte.',
    oracleVoice: 'Diante do osso nÃ£o existe mentira: ande reto na sua palavra que a minha falange garante a sua retaguarda.'
  },
  {
    id: 'rosa-caveira', name: 'Rosa Caveira', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o das Almas da Kalunga Pequena',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas com espinhos, PadÃª de mel, Pipoca, Velas bicolores', herbs: ['Rosa Vermelha', 'Arruda', 'Losna'],
    description: 'Senhora da alquimia entre a vida (a rosa) e a morte (a caveira). Atua no corte implacÃ¡vel de feitiÃ§os, na regeneraÃ§Ã£o emocional apÃ³s traiÃ§Ãµes e na defesa justiceira dos seus protegidos.',
    personalityArchetype: 'Beleza firme com espinhos de defesa: intensa, leal, direta e capaz de florescer mesmo no terreno mais Ã¡rido.',
    ancestralRootRole: 'Corta maldiÃ§Ãµes sentimentais e feitiÃ§arias de cemitÃ©rio lanÃ§adas contra a famÃ­lia, fazendo brotar vida nova onde havia luto.',
    oracleVoice: 'Quem tenta enterrar quem Ã© meu esquece que na minha terra atÃ© sobre o osso nasce rosa.'
  },
  {
    id: 'sete-almas', name: 'Exu Sete Almas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / LegiÃ£o das Almas da Kalunga Grande',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Moedas, BÃºzios, Velas brancas', herbs: ['Arruda', 'Alfazema', 'GuinÃ©'],
    description: 'Resgata almas perdidas nas travessias marinhas e nas tempestades emocionais. Mestre persuasivo que indica o momento exato da marÃ© para agir nas finanÃ§as e na vida.',
    personalityArchetype: 'Profundidade emocional controlada, intuiÃ§Ã£o aguÃ§ada para o tempo certo das coisas e capacidade de navegar crises sem naufragar.',
    ancestralRootRole: 'Honra os antepassados que cruzaram o mar ou rios e pacifica as dores de separaÃ§Ã£o e saudade da linhagem.',
    oracleVoice: 'Espere a onda certa com a cabeÃ§a fria: quando a marÃ© das Almas virar a seu favor, ninguÃ©m segura o seu barco.'
  },
  {
    id: 'pombogira-sete-almas', name: 'Pombagira Sete Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / LegiÃ£o das Almas da Kalunga Grande',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilhas',
    offerings: 'Sete rosas brancas, Alfazema, Moedas correntes', herbs: ['Alfazema', 'Rosa Branca', 'Losna'],
    description: 'Provoca transformaÃ§Ãµes comportamentais profundas, lavando angÃºstias antigas nas Ã¡guas salgadas e trazendo sorte, intuiÃ§Ã£o e justiÃ§a em prol dos seus protegidos.',
    personalityArchetype: 'Sensibilidade profunda, compaixÃ£o lÃºcida, poder de renovaÃ§Ã£o emocional e sexto sentido infalÃ­vel.',
    ancestralRootRole: 'Lava as lÃ¡grimas represadas de geraÃ§Ãµes passadas, libertando o coraÃ§Ã£o do consulente para amar e prosperar em paz.',
    oracleVoice: 'Entregue ao mar o choro antigo que nÃ£o tem mais conserto e receba a paz de quem tem guarda.'
  },
  {
    id: 'sete-poeiras', name: 'Exu Sete Poeiras', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o das Almas do Oriente',
    beverage: 'Vinho encorpado', smoke: 'Charuto',
    offerings: 'PÃ³s mÃ¡gicos, Sigilos rituais, Cristais, Incensos de olÃ­bano', herbs: ['SÃ¢ndalo', 'OlÃ­bano', 'Mirra'],
    description: 'Revelador dos segredos do oculto, pÃ³s de fundamento, sigilos e sÃ­mbolos sagrados. Ensina as ciÃªncias ancestrais e a manipulaÃ§Ã£o de energias sutis para proteÃ§Ã£o e abertura.',
    personalityArchetype: 'Mente investigativa, discreta, estudiosa dos fundamentos ocultos e habilidosa em mudar o clima de qualquer ambiente.',
    ancestralRootRole: 'Transmite a heranÃ§a de antigos mestres de reza, alquimistas populares e manipuladores de pÃ³s e defumaÃ§Ãµes.',
    oracleVoice: 'Onde o vento sopra a minha poeira, o olho do inimigo cega e o caminho do meu protegido se abre.'
  },
  {
    id: 'pombogira-sete-poeiras', name: 'Pombagira Sete Poeiras', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['lira', 'matas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Almas do Oriente',
    beverage: 'Vinho doce com especiarias', smoke: 'Cigarrilhas',
    offerings: 'Perfumes exÃ³ticos, PÃ³s de cura, Joias, Frutas', herbs: ['Mirra', 'SÃ¢ndalo', 'Canela'],
    description: 'Emprega medicinas sutis, resinas e pÃ³s consagrados para dissolver traumas psicolÃ³gicos, feridas ancestrais e desequilÃ­brios do corpo astral.',
    personalityArchetype: 'Sutileza estratÃ©gica, intuiÃ§Ã£o terapÃªutica, charme misterioso e capacidade de desmanchar tensÃµes sem alarde.',
    ancestralRootRole: 'Purifica a memÃ³ria psÃ­quica da linhagem, dissipando nuvens de melancolia e confusÃ£o mental hereditÃ¡ria.',
    oracleVoice: 'Sopre para longe a cinza do que jÃ¡ passou e deixe o perfume da sabedoria guiar o seu passo.'
  },

  // ==========================================
  // REINO DOS CRUZEIROS (TerÃ§a-Feira | Marte | Ferro | NÂº 3)
  // Rulers: Exu Rei dos Cruzeiros & Pombagira Rainha dos Cruzeiros
  // ==========================================
  {
    id: 'rei-cruzeiros', name: 'Exu Rei dos Cruzeiros', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano Supremo do Reino dos Cruzeiros',
    beverage: 'CachaÃ§a, Conhaque', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Carne bovina assada, Velas bicolores, Moedas', herbs: ['Aroeira', 'PinhÃ£o Roxo', 'Pimenta'],
    description: 'Governa o Reino dos Cruzeiros (portais de travessia e autoridade). Traz o poder de decisÃ£o irretratÃ¡vel, a uniÃ£o firme entre mente, corpo e espÃ­rito e a superaÃ§Ã£o das maiores provaÃ§Ãµes.',
    personalityArchetype: 'Postura de comandante de fronteira: palavra Ãºnica, senso de honra inegociÃ¡vel, coragem fria e autoridade natural.',
    ancestralRootRole: 'Firma o bastÃ£o de comando na 7Âª CaÃ­da, protegendo a famÃ­lia contra invasÃµes e dando forÃ§a para concluir travessias histÃ³ricas.',
    oracleVoice: 'Diante do Cruzeiro nÃ£o hÃ¡ passo em falso: peÃ§a licenÃ§a com respeito, atravesse de cabeÃ§a erguida e feche a guarda.'
  },
  {
    id: 'rainha-cruzeiros', name: 'Pombagira Rainha dos Cruzeiros', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rainha e Soberana do Reino dos Cruzeiros',
    beverage: 'Vinho tinto, Licor', smoke: 'Cigarrilhas',
    offerings: 'Rosas vermelhas, PadÃª com mel, Velas pretas e vermelhas', herbs: ['PinhÃ£o Roxo', 'Rosa Vermelha', 'Arruda'],
    description: 'Soberana dos cruzeiros e limiares. Concede lucidez estratÃ©gica nas transiÃ§Ãµes de vida, poder de palavra e a transformaÃ§Ã£o de impasses dolorosos em conquistas concretas.',
    personalityArchetype: 'Firmeza soberana, discernimento agudo em momentos de crise, lealdade seletiva e presenÃ§a que impÃµe respeito imediato.',
    ancestralRootRole: 'GuardiÃ£ das grandes viradas de destino da linhagem, amparando os descendentes nas passagens mais crÃ­ticas da vida.',
    oracleVoice: 'Nenhuma ponte Ã© longa demais para quem caminha na minha guarda: atravesse a crise sem olhar para trÃ¡s.'
  },
  {
    id: 'tranca-tudo', name: 'Exu Tranca Tudo', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros da Estrada/Rua',
    beverage: 'CachaÃ§a, Whisky', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Bife com pimenta, Moedas', herbs: ['GuinÃ©', 'Aroeira', 'Pimenta'],
    description: 'Habita os cruzeiros de beira de estrada e vias urbanas. Tranca o caminho dos inimigos e destranca as portas de quem caminha com retidÃ£o, impulsionando a conquista de metas ambiciosas.',
    personalityArchetype: 'Protetor implacÃ¡vel, direto, prÃ¡tico e intolerante a invasÃµes de espaÃ§o; fecha a guarda da casa e dos negÃ³cios.',
    ancestralRootRole: 'Levanta muralha de ferro em torno do patrimÃ´nio e do sangue familiar, barrando inveja e feitiÃ§aria de rua.',
    oracleVoice: 'O que eu tranco ninguÃ©m abre, o que eu abro ninguÃ©m fecha: mantenha sua conduta reta que a chave estÃ¡ na minha mÃ£o.'
  },
  {
    id: 'pombogira-sete-cruzeiros', name: 'Pombagira dos Sete Cruzeiros', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros da Estrada/Rua',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilha',
    offerings: 'Sete rosas vermelhas, PadÃª com mel e pimenta', herbs: ['Rosa Vermelha', 'Pimenta', 'Arruda'],
    description: 'GuardiÃ£ dos pontos de travessia urbana e encruzilhadas marcadas. Concede seguranÃ§a na caminhada material, proteÃ§Ã£o contra traiÃ§Ãµes e forÃ§a contundente para ultrapassar barreiras.',
    personalityArchetype: 'DeterminaÃ§Ã£o firme, visÃ£o de longo alcance, coragem para romper limites e proteÃ§Ã£o feroz aos seus afetos.',
    ancestralRootRole: 'Desbloqueia os caminhos de ascensÃ£o da linhagem que haviam sido travados por perseguiÃ§Ãµes ou injustiÃ§as antigas.',
    oracleVoice: 'Sete portas tentaram te fechar, sete cruzeiros eu abro na sua frente: siga o seu rumo sem medo.'
  },
  {
    id: 'sete-cruzeiros-lira', name: 'Exu Sete Cruzeiros da Lira', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros da Lira',
    beverage: 'Conhaque, Whisky', smoke: 'Charuto',
    offerings: 'PadÃª de mel, Moedas correntes, Velas vermelhas e amarelas', herbs: ['Alecrim', 'Gengibre', 'SÃ¢ndalo'],
    description: 'Atua em marcos prÃ³ximos a centros culturais, mercados, teatros e locais de espetÃ¡culo. Transmite vitalidade, protege a reputaÃ§Ã£o pÃºblica e desvincula a mente de vÃ­cios noturnos.',
    personalityArchetype: 'Carisma com autoridade: sabe brilhar no meio social sem jamais perder o controle ou a disciplina pessoal.',
    ancestralRootRole: 'Equilibra o talento artÃ­stico e comercial do sangue com o freio moral necessÃ¡rio para nÃ£o se perder na boemia.',
    oracleVoice: 'Brilhe na praÃ§a com a firmeza do cruzeiro: o ouro verdadeiro nÃ£o se perde na ilusÃ£o da noite.'
  },
  {
    id: 'pombogira-sete-cruzeiros-lira', name: 'Pombagira dos Sete Cruzeiros da Lira', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros da Lira',
    beverage: 'Champagne, Vinho fino', smoke: 'Cigarrilhas',
    offerings: 'Rosas, Joias, Frutas cristalizadas, Mel', herbs: ['Canela', 'Rosas', 'ManjericÃ£o'],
    description: 'Liberta de amarras emocionais, paixÃµes tÃ³xicas e traumas sufocantes que provocam abatimento, renovando o prazer de viver com dignidade e poder pessoal.',
    personalityArchetype: 'ElegÃ¢ncia altiva, independÃªncia sentimental e capacidade de atravessar desilusÃµes saindo ainda mais forte e admirada.',
    ancestralRootRole: 'Cura a linhagem de humilhaÃ§Ãµes pÃºblicas e amores destrutivos, firmando o respeito prÃ³prio como lei.',
    oracleVoice: 'Atravesse a dor de salto alto e cabeÃ§a erguida: quem nasceu para reinar nÃ£o chora aos pÃ©s de ninguÃ©m.'
  },
  {
    id: 'tranca-ruas-almas', name: 'Exu Tranca Ruas das Almas', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['almas', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros das Almas',
    beverage: 'CachaÃ§a, Whisky', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Bife de gado, Velas bicolores', herbs: ['Aroeira', 'PinhÃ£o Roxo', 'GuinÃ©'],
    description: 'Comandante supremo do Cruzeiro das Almas. Filtra e governa o trÃ¢nsito entre os planos, barrando obsessores, quebrando demandas mortuÃ¡rias e mantendo a seguranÃ§a inabalÃ¡vel do terreiro e do lar.',
    personalityArchetype: 'Seriedade austera, lealdade de ferro, senso de dever inabalÃ¡vel e postura de guardiÃ£o que nunca dorme em serviÃ§o.',
    ancestralRootRole: 'Um dos maiores guardiÃµes de coroa na Quimbanda: fecha as portas contra maldiÃ§Ãµes hereditÃ¡rias e protege a famÃ­lia dia e noite.',
    oracleVoice: 'No Cruzeiro das Almas a lei Ã© reta: quem caminha na verdade tem minha espada na frente e meu escudo nas costas.'
  },
  {
    id: 'maria-padilha-almas', name: 'Maria Padilha das Almas', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['almas', 'lira'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros das Almas',
    beverage: 'Vinho tinto seco, Champagne', smoke: 'Cigarrilhas',
    offerings: 'Rosas vermelhas e brancas, PadÃª com mel, Pipoca', herbs: ['Rosas', 'ArtemÃ­sia', 'Losna'],
    description: 'Soberana de profunda sabedoria espiritual e poder de corte no Cruzeiro das Almas. Ajuda a suportar e vencer provaÃ§Ãµes complexas com inteligÃªncia fria, realeza e firmeza.',
    personalityArchetype: 'Realeza sÃ³bria, olhar que atravessa mÃ¡scaras, intuiÃ§Ã£o ancestral certeira e forÃ§a emocional inquebrantÃ¡vel.',
    ancestralRootRole: 'Eleva a linhagem feminina e espiritual da famÃ­lia, transformando antigas dores de alma em autoridade sacerdotal.',
    oracleVoice: 'Eu conheÃ§o a dor que vocÃª cala no peito: entregue no meu cruzeiro e deixe que eu faÃ§o a justiÃ§a.'
  },
  {
    id: 'figueira', name: 'Exu Figueira', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros das Matas',
    beverage: 'CachaÃ§a de raiz', smoke: 'Charuto',
    offerings: 'PadÃª, Frutas nativas, Folhas de figueira', herbs: ['Folhas de Figueira', 'GuinÃ©', 'Aroeira'],
    description: 'Sentinela firmado nas raÃ­zes das grandes Ã¡rvores-mestras. Ponte orientadora nas entradas de matas, sustentando estruturas familiares e quebrando feitiÃ§os enterrados.',
    personalityArchetype: 'InabalÃ¡vel como tronco secular: paciente, protetor, enraizado e dotado de forÃ§a descomunal quando provocado.',
    ancestralRootRole: 'Ancora a Ã¡rvore genealÃ³gica do consulente, impedindo que tempestades financeiras ou familiares derrubem a casa.',
    oracleVoice: 'Firme sua raiz na rocha funda: vento nenhum derruba Ã¡rvore que tem guarda de Figueira.'
  },
  {
    id: 'pombogira-figueira', name: 'Pombagira da Figueira', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros das Matas',
    beverage: 'Vinho doce', smoke: 'Cigarrilha',
    offerings: 'Frutas doces, Flores, PadÃª com mel', herbs: ['Figueira', 'Samambaia', 'Salsa'],
    description: 'Senhora da sombra protetora e da forÃ§a vital das raÃ­zes. Soluciona dilemas emocionais complexos, desfaz nÃ³s de amarraÃ§Ã£o e devolve a estabilidade ao coraÃ§Ã£o.',
    personalityArchetype: 'Acolhimento firme, prudÃªncia silenciosa, senso prÃ¡tico de proteÃ§Ã£o e lealdade profunda Ã s suas raÃ­zes.',
    ancestralRootRole: 'Protege o Ãºtero familiar e a estabilidade do lar, curando rupturas e desamparos herdados.',
    oracleVoice: 'Debaixo da minha copa nÃ£o cresce traiÃ§Ã£o: cultive o que Ã© verdadeiro e eu guardo o seu chÃ£o.'
  },
  {
    id: 'exu-sete-cruzeiros', name: 'Exu dos Sete Cruzeiros', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros da Kalunga Pequena',
    beverage: 'CachaÃ§a pura', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Velas cruzadas, Carnes', herbs: ['GuinÃ©', 'Mamona', 'Aroeira'],
    description: 'GuardiÃ£o austero do cruzeiro mestre e das alamedas internas do cemitÃ©rio. Oferece respostas diretas, cortes fulminantes de demandas graves e proteÃ§Ã£o contra magias de morte.',
    personalityArchetype: 'Rigoroso, objetivo, destemido e avesso a meias-palavras; resolve crises graves com precisÃ£o cirÃºrgica.',
    ancestralRootRole: 'Guarda os portais funerÃ¡rios da linhagem, impedindo que miasmas de mortes antigas atravessem para os vivos.',
    oracleVoice: 'Nos sete cruzeiros da Kalunga toda mentira cai por terra: peÃ§a o que Ã© justo e aguente a verdade.'
  },
  {
    id: 'mulambo-cruzeiro', name: 'Maria Mulambo do Cruzeiro', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['cemiterio', 'almas'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros da Kalunga Pequena',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilha',
    offerings: 'PadÃª de mel, Flores, Pipocas, Velas', herbs: ['Folha da Fortuna', 'Arruda', 'Losna'],
    description: 'Atua no cruzeiro do campo santo recolhendo humilhaÃ§Ãµes, doenÃ§as e feitiÃ§os para transmutÃ¡-los em vitÃ³ria, exigindo verdade e retidÃ£o de quem a procura.',
    personalityArchetype: 'ForÃ§a de reconstruÃ§Ã£o inabalÃ¡vel, compaixÃ£o sem fraqueza e capacidade de erguer impÃ©rios a partir do nada.',
    ancestralRootRole: 'Resgata a honra dos antepassados que sofreram injustiÃ§as e misÃ©ria, convertendo a heranÃ§a de dor em proteÃ§Ã£o.',
    oracleVoice: 'Deixe aos pÃ©s do meu cruzeiro o peso que tentaram jogar em vocÃª e siga limpa para a sua vitÃ³ria.'
  },
  {
    id: 'kirombo', name: 'Exu KirombÃ³', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros da PraÃ§a',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª, Moedas, Velas', herbs: ['Alecrim', 'ManjericÃ£o', 'HortelÃ£'],
    description: 'Ligado aos marcos e monumentos em praÃ§as pÃºblicas. Estrategista Ã¡gil e inspirador, estimula a astÃºcia, a articulaÃ§Ã£o social e a vitÃ³ria em causas difÃ­ceis perante o pÃºblico.',
    personalityArchetype: 'Mente viva, comunicativa, corajosa no debate pÃºblico e rÃ¡pida para virar situaÃ§Ãµes adversas.',
    ancestralRootRole: 'Traz a memÃ³ria de resistÃªncia dos quilombos urbanos e feiras populares, garantindo voz e espaÃ§o na sociedade.',
    oracleVoice: 'A praÃ§a pertence a quem tem voz firme e olho aberto: nÃ£o se encolha diante de ninguÃ©m.'
  },
  {
    id: 'pombogira-cruzeiro-praca', name: 'Pombagira do Cruzeiro da PraÃ§a', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros da PraÃ§a',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas, PadÃª de mel, Velas', herbs: ['ArtemÃ­sia', 'Alecrim', 'Rosas'],
    description: 'Inspiradora nas causas pÃºblicas, processos judiciais, defesas de honra e negociaÃ§Ãµes que exigem clareza de pensamento e presenÃ§a firme.',
    personalityArchetype: 'Postura digna em pÃºblico, eloquÃªncia defensiva, senso de justiÃ§a social e charme respeitado.',
    ancestralRootRole: 'Protege o bom nome da famÃ­lia contra calÃºnias, injustiÃ§as pÃºblicas e perseguiÃ§Ãµes.',
    oracleVoice: 'Fale a sua verdade no centro da praÃ§a: quem tem razÃ£o e guarda nÃ£o teme julgamento.'
  },
  {
    id: 'mare-cruzeiro', name: 'Exu MarÃ©', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros da Praia',
    beverage: 'CachaÃ§a, Whisky', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Moedas, Conchas, Peixes', herbs: ['Alfazema', 'Arruda', 'PinhÃ£o Roxo'],
    description: 'Sentinela dos cruzeiros Ã  beira-mar e costÃµes rochosos. Atua na destruiÃ§Ã£o de padrÃµes repetitivos, vÃ­cios e maldiÃ§Ãµes familiares, lavando as passagens com a forÃ§a das ondas.',
    personalityArchetype: 'EquilÃ­brio entre a firmeza da rocha costeira e a fluidez do mar; sabe quando resistir e quando avanÃ§ar.',
    ancestralRootRole: 'Desmancha nas Ã¡guas salgadas as quizilas hereditÃ¡rias e abre travessias prÃ³speras para a linhagem.',
    oracleVoice: 'A marÃ© que leva a demanda Ã© a mesma marÃ© que traz a fartura: firme seu ponto na rocha.'
  },
  {
    id: 'pombogira-cruzeiro-praia', name: 'Pombagira do Cruzeiro da Praia', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Cruzeiros da Praia',
    beverage: 'Champagne, Vinho', smoke: 'Cigarrilhas',
    offerings: 'Rosas brancas e vermelhas, Perfumes, Conchas', herbs: ['Alfazema', 'Rosa Branca', 'Salsa'],
    description: 'Proporciona a quebra de maldiÃ§Ãµes afetivas e a reorganizaÃ§Ã£o equilibrada das correntes emocionais e materiais na fronteira entre a terra e o mar.',
    personalityArchetype: 'Serenidade firme nas tempestades emocionais, intuiÃ§Ã£o lÃ­mpida e capacidade de renovar a prÃ³pria vida.',
    ancestralRootRole: 'Pacifica memÃ³rias dolorosas de partidas e travessias familiares, trazendo equilÃ­brio entre raiz e liberdade.',
    oracleVoice: 'Deixe que o vento do mar limpe a sua fronteira: o que Ã© seu por direito nenhuma onda carrega.'
  },

  // ==========================================
  // REINO DAS ENCRUZILHADAS (Quarta-Feira | MercÃºrio | MercÃºrio Mineral | NÂº 4)
  // Rulers: Exu Rei das Sete Encruzilhadas & Rainha das Sete Encruzilhadas
  // ==========================================
  {
    id: 'rei-sete-encruzilhadas', name: 'Exu Rei das Sete Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Rei e Soberano Supremo do Reino das Encruzilhadas',
    beverage: 'CachaÃ§a de alambique, Conhaque', smoke: 'Charutos espessos',
    offerings: 'PadÃª com carne, Frutas, Pimentas vermelhas, Moedas correntes', herbs: ['Pimenta Dedo-de-MoÃ§a', 'Aroeira', 'GuinÃ©'],
    description: 'Governa o Reino das Encruzilhadas. Rege a inteligÃªncia estratÃ©gica, a diplomacia soberana, o dinamismo e a abertura ou fechamento imediato de caminhos nos quatro cantos do mundo.',
    personalityArchetype: 'Estrategista nato de comando: visÃ£o de 360 graus, nobreza de trato, mente rÃ¡pida e autoridade serena para decidir.',
    ancestralRootRole: 'Coroa filhos destinados a liderar a prÃ³pria famÃ­lia e abrir estradas inÃ©ditas de prosperidade e respeito espiritual.',
    oracleVoice: 'Sete caminhos se encontram aos meus pÃ©s: diga com firmeza para onde quer ir e eu abro a estrada real.'
  },
  {
    id: 'rainha-sete-encruzilhadas', name: 'Rainha das Sete Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Rainha e Soberana do Reino das Encruzilhadas',
    beverage: 'Champagne, Licores refinados', smoke: 'Cigarrilhas',
    offerings: 'Rosas vermelhas, Frutas, Espelhos, PadÃª com mel', herbs: ['Canela', 'Rosa Vermelha', 'ManjericÃ£o'],
    description: 'Soberana das Sete Encruzilhadas. Atua no domÃ­nio dos caminhos afetivos, materiais e espirituais, concedendo vitalidade, inteligÃªncia rÃ¡pida e astÃºcia estrategista.',
    personalityArchetype: 'Soberania feminina/pessoal, olhar perspicaz que antecipa jogadas, poder de decisÃ£o e magnetismo de comando.',
    ancestralRootRole: 'Concede Ã  linhagem o poder de nunca ficar sem saÃ­da, cortando a submissÃ£o e abrindo portas onde antes havia muro.',
    oracleVoice: 'Na minha encruzilhada ninguÃ©m caminha de cabeÃ§a baixa: escolha o seu trono e sustente o seu passo.'
  },
  {
    id: 'tranca-ruas-encruzilhadas', name: 'Exu Tranca Ruas das Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas das Ruas/Estradas',
    beverage: 'CachaÃ§a, Whisky', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Bife com pimenta, Moedas', herbs: ['Aroeira', 'Pimenta', 'GuinÃ©'],
    description: 'General das vias urbanas e estradas. Atende casos urgentes que exigem resposta imediata, trancando a passagem de inimigos e abrindo frentes de trabalho e proteÃ§Ã£o.',
    personalityArchetype: 'Postura franca, protetora, impetuosa na defesa da verdade e intolerante a falsidades ou covardias.',
    ancestralRootRole: 'Escudo frontal da coroa e da porta de casa: garante que a famÃ­lia tenha rua livre para trabalhar e guarda fechada contra o mal.',
    oracleVoice: 'Minha capa cobre quem anda direito e minha espada tranca a rua de quem vem para te atrasar.'
  },
  {
    id: 'maria-padilha-encruzilhadas', name: 'Maria Padilha Das Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas das Ruas/Estradas',
    beverage: 'Vinho tinto, Champagne', smoke: 'Cigarrilhas',
    offerings: 'Rosas vermelhas, MaÃ§Ã£s, PadÃª com mel e pimenta', herbs: ['Rosa Vermelha', 'Canela', 'Pimenta'],
    description: 'Senhora dos mistÃ©rios urbanos e das escolhas do coraÃ§Ã£o. Traz soluÃ§Ãµes rÃ¡pidas no amor, abertura de negÃ³cios e proteÃ§Ã£o feroz nas cruzadas da vida.',
    personalityArchetype: 'Personalidade magnÃ©tica, decidida, dona do prÃ³prio nariz, leal a quem ama e implacÃ¡vel com quem trai sua confianÃ§a.',
    ancestralRootRole: 'Firma a autonomia afetiva e material na coroa, encerrando ciclos familiares de dependÃªncia e indecisÃ£o.',
    oracleVoice: 'Caminho dividido nÃ£o leva a trono nenhum: escolha quem soma com vocÃª e deixe o resto na esquina.'
  },
  {
    id: 'sete-encruzilhadas', name: 'Exu Sete Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas da Lira',
    beverage: 'CachaÃ§a, Conhaque', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Carnes, Moedas', herbs: ['Pimenta', 'Alecrim', 'SÃ¢ndalo'],
    description: 'DetÃ©m a chave das encruzilhadas comerciais e sociais. Desmascara intenÃ§Ãµes ocultas em contratos e demandas, promove a quebra de vÃ­cios e multiplica oportunidades.',
    personalityArchetype: 'PerspicÃ¡cia comercial, comunicaÃ§Ã£o afiada, leitura fria de bastidores e habilidade de negociar sob pressÃ£o.',
    ancestralRootRole: 'Abre os caminhos de comÃ©rcio, palavra e prosperidade da linhagem, limpando golpes e traiÃ§Ãµes passadas.',
    oracleVoice: 'Eu vejo o que estÃ¡ escondido nas sete esquinas: negocie com inteligÃªncia e nÃ£o entregue seu ouro a falastrÃ£o.'
  },
  {
    id: 'pombogira-sete-encruzilhadas', name: 'Pombagira Sete Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas da Lira',
    beverage: 'Vinho doce, Champagne', smoke: 'Cigarrilhas',
    offerings: 'Sete rosas vermelhas, Frutas, PadÃª de mel', herbs: ['Arruda', 'Canela', 'Rosas'],
    description: 'Facilita negociaÃ§Ãµes prÃ³speras no comÃ©rcio e nas artes, dissolvendo ilusÃµes, traiÃ§Ãµes e enganos afetivos com charme e lucidez.',
    personalityArchetype: 'Charme estratÃ©gico, mente rÃ¡pida para perceber mentiras e facilidade para abrir portas sociais.',
    ancestralRootRole: 'Protege o coraÃ§Ã£o e o bolso do consulente contra ilusÃµes e aproveitadores que cruzaram a histÃ³ria da famÃ­lia.',
    oracleVoice: 'Encanto sem olhos abertos Ã© armadilha: enxergue quem estÃ¡ Ã  sua frente antes de entregar a chave.'
  },
  {
    id: 'exu-das-almas-encruzilhada', name: 'Exu das Almas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas da Lomba',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Velas pretas e brancas', herbs: ['Aroeira', 'PinhÃ£o Roxo', 'Losna'],
    description: 'GuardiÃ£o das encruzilhadas altas e caminhos de lomba. Orientador profundo diante de dilemas que trazem raÃ­zes do passado, concedendo sabedoria para escolher sem repetir erros antigos.',
    personalityArchetype: 'Mente reflexiva, prudente nas escolhas, que pesa a histÃ³ria antes de dar o prÃ³ximo passo.',
    ancestralRootRole: 'Une a proteÃ§Ã£o dos Bakulu ao poder de escolha da Encruzilhada, cortando a repetiÃ§Ã£o de destinos familiares dolorosos.',
    oracleVoice: 'Olhe o que ficou para trÃ¡s apenas para nÃ£o tropeÃ§ar na mesma pedra: a encruzilhada de hoje pede escolha nova.'
  },
  {
    id: 'pombogira-das-almas-encruzilhada', name: 'Pombagira das Almas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas da Lomba',
    beverage: 'Vinho tinto', smoke: 'Cigarrilha',
    offerings: 'PadÃª de mel, Rosas, Pipocas', herbs: ['ArtemÃ­sia', 'Rosa Branca', 'Losna'],
    description: 'Senhora dos cruzamentos de lomba. Ajuda a contornar aclives espirituais e emocionais, limpando a mente de culpas antigas para que o consulente possa seguir seu caminho.',
    personalityArchetype: 'IntuiÃ§Ã£o serena, maturidade emocional e forÃ§a tranquila para superar subidas difÃ­ceis.',
    ancestralRootRole: 'Desata promessas e dores antigas da famÃ­lia nas encruzilhadas da vida, devolvendo a liberdade de escolha.',
    oracleVoice: 'Solte a mala do passado na encruzilhada da lomba e suba leve para o seu novo caminho.'
  },
  {
    id: 'marabo', name: 'Exu MarabÃ´', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas dos Trilhos',
    beverage: 'CachaÃ§a, Whisky', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Carnes assadas, Moedas, PedaÃ§o de trilho de ferro', herbs: ['Aroeira', 'Pimentas', 'GuinÃ©'],
    description: 'Senhor dos trilhos de ferro e da velocidade implacÃ¡vel. Utiliza a forÃ§a do aÃ§o e do fogo para romper obstÃ¡culos gigantescos e demandas pesadas, reativando com forÃ§a motriz tudo o que estava estagnado.',
    personalityArchetype: 'ForÃ§a de locomotiva: direto, veloz, elegante no trato mas avassalador quando entra em movimento rumo a uma meta.',
    ancestralRootRole: 'Na 7Âª CaÃ­da, rompe barreiras seculares de estagnaÃ§Ã£o familiar, colocando a vida do descendente nos trilhos do progresso rÃ¡pido.',
    oracleVoice: 'Quando a minha locomotiva entra no trilho, ou o obstÃ¡culo sai da frente ou vira poeira de ferro.'
  },
  {
    id: 'maria-trilhos', name: 'Pombagira Maria dos Trilhos', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas dos Trilhos',
    beverage: 'Vinho tinto encorpado', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, PadÃª, Velas bicolores', herbs: ['PinhÃ£o Roxo', 'Rosa Vermelha', 'Salsa'],
    description: 'Atua com a forÃ§a do ferro e do movimento contÃ­nuo para reacender projetos parados, cortar amarras que travavam a vida e abrir caminhos definitivos.',
    personalityArchetype: 'Mulher/homem de fibra de aÃ§o, direÃ§Ã£o reta e coragem para cortar qualquer corrente que tente atrasar sua viagem.',
    ancestralRootRole: 'Corta nos trilhos de ferro as maldiÃ§Ãµes de atraso e paralisia que prendiam a famÃ­lia no mesmo lugar.',
    oracleVoice: 'NÃ£o pare em estaÃ§Ã£o onde ninguÃ©m te espera: mantenha o trem da sua vida em movimento.'
  },
  {
    id: 'tiriri', name: 'Exu Tiriri', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas das Matas',
    beverage: 'CachaÃ§a pura', smoke: 'Charuto',
    offerings: 'PadÃª de mel, Frutas, Milho torrado', herbs: ['GuinÃ©', 'Samambaia', 'Aroeira'],
    description: 'Mestre estrategista das trilhas da floresta e das encruzilhadas urbanas. Rastreador infalÃ­vel, direciona as forÃ§as da terra e da rua para abrir caminhos, curar o torpor mental e desarmar emboscadas.',
    personalityArchetype: 'Agilidade felina, olhar que vÃª no escuro, astÃºcia silenciosa e precisÃ£o cirÃºrgica para achar saÃ­da em mato fechado.',
    ancestralRootRole: 'GuardiÃ£o clÃ¡ssico de coroa: une a malÃ­cia da rua com o segredo da mata, protegendo o filho contra traiÃ§Ãµes e demandas ocultas.',
    oracleVoice: 'No mato ou no asfalto eu conheÃ§o cada pegada: siga o meu rastro que armadilha nenhuma te pega.'
  },
  {
    id: 'pombogira-encruzilhadas-matas', name: 'Pombagira das Encruzilhadas das Matas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas das Matas',
    beverage: 'Vinho, Cidra', smoke: 'Cigarrilha',
    offerings: 'Frutas da mata, Flores, Mel', herbs: ['Folhas de Pitanga', 'Samambaia', 'Alecrim'],
    description: 'Senhora das picadas e cruzamentos de trilha. Abre a mente para soluÃ§Ãµes criativas, protege a saÃºde com a forÃ§a das folhas e destrava caminhos materiais.',
    personalityArchetype: 'Instinto aguÃ§ado, independÃªncia natural e capacidade de encontrar recursos onde outros sÃ³ veem dificuldade.',
    ancestralRootRole: 'Preserva a autonomia e a forÃ§a vital da linhagem atravÃ©s da alianÃ§a entre as estradas e a natureza.',
    oracleVoice: 'Quando a estrada principal fecha, quem conhece a trilha da mata chega primeiro ao destino.'
  },
  {
    id: 'sete-caveiras', name: 'Exu Sete Caveiras', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas da Kalunga Pequena',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª com pimenta, Carne crua, Velas pretas', herbs: ['Mamona', 'Pimenta', 'Aroeira'],
    description: 'Sentinela das encruzilhadas que ladeiam os cemitÃ©rios. Realiza o corte implacÃ¡vel de demandas mortuÃ¡rias e recicla forÃ§as estagnadas para reabrir caminhos trancados.',
    personalityArchetype: 'Frieza estratÃ©gica, coragem absoluta diante do perigo e capacidade de encerrar no ato o que ameaÃ§a sua estabilidade.',
    ancestralRootRole: 'Barra nas sete encruzilhadas da Kalunga qualquer feitiÃ§o de destruiÃ§Ã£o enviado contra a famÃ­lia.',
    oracleVoice: 'O que morreu fica na Kalunga; o caminho dos vivos eu destranco no fio da espada.'
  },
  {
    id: 'pombogira-sete-caveiras', name: 'Pombagira Sete Caveiras', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas da Kalunga Pequena',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilha',
    offerings: 'Sete rosas pretas e vermelhas, PadÃª, Pipoca', herbs: ['Comigo-NinguÃ©m-Pode', 'Arruda', 'Losna'],
    description: 'AÃ§Ã£o enÃ©rgica e implacÃ¡vel nas encruzilhadas do campo santo para defesa pessoal, corte de laÃ§os parasitÃ¡rios e destruiÃ§Ã£o de demandas movidas por inveja e malÃ­cia.',
    personalityArchetype: 'Postura intransigente contra abusos, lealdade feroz e poder de cortar relaÃ§Ãµes podres sem hesitar.',
    ancestralRootRole: 'Limpa a Ã¡rvore familiar de parasitas, traiÃ§Ãµes e feitiÃ§os de amarraÃ§Ã£o ou ruÃ­na.',
    oracleVoice: 'Mentira e feitiÃ§o nÃ£o cruzam a minha esquina: quem tentar te enterrar vai provar da prÃ³pria terra.'
  },
  {
    id: 'meia-noite', name: 'Exu Meia Noite', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['praia', 'almas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas da Kalunga Grande',
    beverage: 'CachaÃ§a, Whisky', smoke: 'Charuto',
    offerings: 'PadÃª, Moedas, BÃºzios, Velas', herbs: ['Arruda', 'Alfazema', 'GuinÃ©'],
    description: 'Senhor do ponto zero entre um dia e outro e das encruzilhadas litorÃ¢neas. Domina os segredos da magia oculta, dissipa a cegueira mental e vira a sorte no silÃªncio da meia-noite.',
    personalityArchetype: 'Reservado, profundo, estrategista noturno, observador silencioso que age no momento exato da virada.',
    ancestralRootRole: 'GuardiÃ£o dos mistÃ©rios ocultos da coroa: protege nas horas mais escuras e concede visÃ£o espiritual alÃ©m do vÃ©u.',
    oracleVoice: 'No ponteiro da meia-noite um ciclo morre e outro nasce: vigie em silÃªncio e domine a virada.'
  },
  {
    id: 'sete-gargalhadas', name: 'Pombagira Sete Gargalhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['praia', 'lira'],
    meaning: 'Chefe do Povo / LegiÃ£o das Encruzilhadas da Kalunga Grande',
    beverage: 'Champagne, Licores doces', smoke: 'Cigarrilhas',
    offerings: 'Frutas cristalizadas, Rosas, Perfumes', herbs: ['Alfazema', 'Rosa Branca', 'ManjericÃ£o'],
    description: 'Orientadora vibrante que quebra miasmas pesados, desfaz a tristeza pelo poder sonoro da sua gargalhada e abre novos rumos prÃ³speros e felizes.',
    personalityArchetype: 'EspÃ­rito solar, irreverente, que desarma a maldade alheia com alegria, coragem e presenÃ§a luminosa.',
    ancestralRootRole: 'Quebra a couraÃ§a de tristeza, depressÃ£o e amargura herdada na famÃ­lia, devolvendo o riso e a sorte.',
    oracleVoice: 'Ria na cara de quem apostou na sua queda: a minha gargalhada desmancha a demanda e abre o seu caminho.'
  },

  // ==========================================
  // REINO DAS MATAS (Quinta-Feira | JÃºpiter | Estanho | NÂº 6)
  // Rulers: Exu Pantera Negra & Pombagira Rainha das Matas
  // ==========================================
  {
    id: 'pantera-negra', name: 'Exu Pantera Negra', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano Supremo do Reino das Matas',
    beverage: 'CachaÃ§a, Licores de ervas nativas', smoke: 'Charutos de fumo forte',
    offerings: 'Frutas nativas, Milho torrado, PadÃª de dendÃª e mel', herbs: ['GuinÃ©', 'Samambaia', 'Aroeira'],
    description: 'Governa o Reino das Matas. Representa a soberania silenciosa, a justiÃ§a implacÃ¡vel da natureza, o instinto certeiro e a honra dentro do territÃ³rio selvagem, concedendo fartura, saÃºde e proteÃ§Ã£o contra emboscadas.',
    personalityArchetype: 'EspÃ­rito observador, letalmente preciso, paciente na tocaia, incorruptÃ­vel em seus cÃ³digos de honra e avesso a multidÃµes.',
    ancestralRootRole: 'Concede instinto de sobrevivÃªncia infalÃ­vel Ã  coroa, blindando o territÃ³rio familiar contra traiÃ§Ãµes e escassez.',
    oracleVoice: 'Na mata fechada quem faz barulho vira caÃ§a: observe em silÃªncio e dÃª o bote apenas na hora exata.'
  },
  {
    id: 'rainha-matas', name: 'Pombagira Rainha das Matas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['praia'],
    meaning: 'Rainha e Soberana do Reino das Matas',
    beverage: 'Vinhos com mel, Cidra', smoke: 'Cigarrilhas',
    offerings: 'Flores silvestres, MaÃ§Ã£s, PadÃª de mel', herbs: ['Samambaia', 'Pitanga', 'Salsa'],
    description: 'Soberana das florestas e senhora das folhas sagradas. Traz o perfeito equilÃ­brio das emoÃ§Ãµes, forÃ§a de fertilidade, cura profunda e intuiÃ§Ã£o aguÃ§ada.',
    personalityArchetype: 'Natureza altiva, livre, profundamente conectada aos ciclos da terra, maternal com os seus e feroz contra invasores.',
    ancestralRootRole: 'Matriarca da vitalidade e da cura verde na linhagem: restaura o vigor fÃ­sico, a fertilidade de projetos e o axÃ© do lar.',
    oracleVoice: 'Nenhuma Ã¡rvore cresce forte sem raiz funda na terra: alimente sua essÃªncia antes de buscar os frutos.'
  },
  {
    id: 'mangueira', name: 'Exu Mangueira', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['almas', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o das Ãrvores (Matas)',
    beverage: 'CachaÃ§a, Garapa', smoke: 'Charuto',
    offerings: 'Milho verde, Fumo, PadÃª de mel', herbs: ['Folhas de Mangueira', 'GuinÃ©', 'Aroeira'],
    description: 'SÃ­mbolo da sabedoria ancestral, da longevidade e da tradiÃ§Ã£o enraizada. Mestre conhecedor dos mistÃ©rios da vida, da morte e do poder alquÃ­mico das folhas e raÃ­zes.',
    personalityArchetype: 'GuardiÃ£o paciente, conselheiro firme, dotado de memÃ³ria antiga, estabilidade emocional e domÃ­nio sobre segredos fitoterÃ¡picos.',
    ancestralRootRole: 'Sustenta a Ã¡rvore genealÃ³gica como tronco inabalÃ¡vel: cura doenÃ§as hereditÃ¡rias e preserva a sabedoria dos mais velhos.',
    oracleVoice: 'Respeite a sombra da Ã¡rvore antiga: quem honra a raiz nunca fica desabrigado na tempestade.'
  },
  {
    id: 'pombogira-das-matas-arvores', name: 'Pombagira das Matas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o das Ãrvores (Matas)',
    beverage: 'Vinho tinto, Licores', smoke: 'Cigarrilha',
    offerings: 'Flores de Ã¡rvores frutÃ­feras, Mel, Frutas', herbs: ['Samambaia', 'Salsa', 'Pitanga'],
    description: 'Ramifica energias vitais para a sustentaÃ§Ã£o de templos e lares, operando a cura de enfermidades da carne e do espÃ­rito atravÃ©s do sopro das folhas.',
    personalityArchetype: 'Sensibilidade telÃºrica, acolhimento firme, intuiÃ§Ã£o curadora e aversÃ£o a ambientes falsos ou sufocantes.',
    ancestralRootRole: 'Purifica o sangue espiritual da famÃ­lia e renova o fÃ´lego vital nos momentos de esgotamento fÃ­sico.',
    oracleVoice: 'Deixe o vento das folhas varrer o seu cansaÃ§o: a cura comeÃ§a quando vocÃª volta a respirar a prÃ³pria verdade.'
  },
  {
    id: 'morcego', name: 'Exu Morcego', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['cemiterio', 'almas'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Parques (Matas)',
    beverage: 'CachaÃ§a, Vinho', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Carnes', herbs: ['Mamona', 'Pimenta', 'Arruda'],
    description: 'Filtra energias densas em parques, reservas e zonas de transiÃ§Ã£o urbana, sugando miasmas, larvas astrais e feitiÃ§os ocultos na calada da noite.',
    personalityArchetype: 'PercepÃ§Ã£o radar na escuridÃ£o, hÃ¡bitos noturnos, mente perspicaz que enxerga o que todos tentam esconder.',
    ancestralRootRole: 'Sentinela de desobsessÃ£o profunda e drenagem astral: suga o veneno espiritual antes que atinja o corpo fÃ­sico do descendente.',
    oracleVoice: 'Eu enxergo no escuro onde os outros tropeÃ§am: limpe o parasitismo ao seu redor antes que ele sugue sua forÃ§a.'
  },
  {
    id: 'maria-farrapo-praca', name: 'Maria Farrapo da PraÃ§a', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['encruzilhada', 'lira'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Parques (Matas)',
    beverage: 'Vinho, Cerveja', smoke: 'Cigarrilha',
    offerings: 'Rosas, PadÃª de mel, Velas', herbs: ['Alfazema', 'Rosa Vermelha', 'Losna'],
    description: 'Conecta a forÃ§a selvagem do verde ao movimento das praÃ§as e cidades, amparando os marginalizados, desmascarando hipÃ³critas e limpando miasmas urbanos.',
    personalityArchetype: 'Despojada de vaidades fÃºteis, direta, sarcÃ¡stica contra falsos moralistas, leal aos verdadeiros de coraÃ§Ã£o.',
    ancestralRootRole: 'Desfaz a vergonha, a humilhaÃ§Ã£o e o abandono na linhagem, ensinando a levantar a cabeÃ§a em qualquer terreno.',
    oracleVoice: 'Debaixo do trapo mora uma rainha livre: nunca julgue o poder de alguÃ©m pela aparÃªncia.'
  },
  {
    id: 'kaminaloa', name: 'Exu KaminaloÃ¡', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['praia', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o das Matas da Praia',
    beverage: 'CachaÃ§a, Whisky, Rum', smoke: 'Charuto',
    offerings: 'PadÃª, Moedas, BÃºzios, Peixe', herbs: ['Arruda', 'Alfazema', 'GuinÃ©'],
    description: 'Guarda manguezais, restingas e brejos costeiros. Preserva os segredos de antigos navegadores, mercadores e feiticeiros das rotas oceÃ¢nicas.',
    personalityArchetype: 'Estrategista de fronteira, negociador astuto, adaptÃ¡vel tanto Ã  terra firme quanto Ã s marÃ©s instÃ¡veis.',
    ancestralRootRole: 'Regente da riqueza comercial e da adaptaÃ§Ã£o ancestral: abre rotas de comÃ©rcio, importaÃ§Ã£o e expansÃ£o financeira.',
    oracleVoice: 'No encontro da mata com o mar nasce a riqueza do mangue: saiba negociar entre dois mundos.'
  },
  {
    id: 'pombogira-matas-praia', name: 'Pombagira das Matas da Praia', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / LegiÃ£o das Matas da Praia',
    beverage: 'Champagne, Vinho', smoke: 'Cigarrilha',
    offerings: 'Flores, Frutas, Perfumes', herbs: ['Alfazema', 'Samambaia', 'Pitanga'],
    description: 'Favorece negÃ³cios portuÃ¡rios e comerciais, harmonizando a firmeza da terra com o magnetismo das Ã¡guas para lavar traumas do passado.',
    personalityArchetype: 'EquilÃ­brio entre firmeza prÃ¡tica e fluidez emocional; sedutora, serena e decidida.',
    ancestralRootRole: 'Cura memÃ³rias de perdas afetivas e financeiras da linhagem, trazendo estabilidade com leveza.',
    oracleVoice: 'Firme os pÃ©s na areia viva e deixe a brisa da mata renovar a sua sorte.'
  },
  {
    id: 'campina', name: 'Exu Campina', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o das Campinas (Matas)',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'Milho, PadÃª de mel e dendÃª', herbs: ['GuinÃ©', 'Alecrim', 'Aroeira'],
    description: 'Filtra energias em campos abertos, cerrados e pastagens. Estimula o crescimento amplo, a visÃ£o de longo alcance, a fartura e o fortalecimento da fÃ© viva.',
    personalityArchetype: 'EspÃ­rito livre, franco, de visÃ£o ampla, que detesta confinamento e age com clareza sob o sol ou sob a lua.',
    ancestralRootRole: 'Desbloqueia horizontes estreitos na famÃ­lia, trazendo prosperidade rural, imobiliÃ¡ria e expansÃ£o de territÃ³rio.',
    oracleVoice: 'Em campo aberto ninguÃ©m se esconde: caminhe com verdade que o horizonte inteiro Ã© seu.'
  },
  {
    id: 'pombogira-campinas', name: 'Pombagira das Campinas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['lira', 'praia'],
    meaning: 'Chefe do Povo / LegiÃ£o das Campinas (Matas)',
    beverage: 'Vinho, Licores', smoke: 'Cigarrilha',
    offerings: 'Flores do campo, Frutas, Mel', herbs: ['Alecrim', 'Salsa', 'Rosas'],
    description: 'Proporciona a expansÃ£o dos horizontes materiais e espirituais, soprando ventos de liberdade e novas oportunidades de vida.',
    personalityArchetype: 'EspontÃ¢nea, luminosa, intuitiva e ferozmente independente em suas escolhas.',
    ancestralRootRole: 'Rompe o aprisionamento domÃ©stico e mental herdado das ancestrais, abrindo estradas de autonomia.',
    oracleVoice: 'Flor do campo nÃ£o nasce para viver presa em vaso: expanda suas raÃ­zes para onde o vento chama.'
  },
  {
    id: 'serra-negra', name: 'Exu Serra Negra', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['cemiterio', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o das Serras (Matas)',
    beverage: 'CachaÃ§a encorpada', smoke: 'Charuto',
    offerings: 'PadÃª com pedras e moedas, Carne', herbs: ['Aroeira', 'PinhÃ£o Roxo', 'GuinÃ©'],
    description: 'Senhor das escarpas e matas de altitude. Fortalece o espÃ­rito com tÃªmpera de rocha para ultrapassar caminhos Ã­ngremes e perigosos na jornada da vida.',
    personalityArchetype: 'Austero, inabalÃ¡vel, resistente Ã  dor e ao cansaÃ§o, protetor implacÃ¡vel que vigia do alto da serra.',
    ancestralRootRole: 'Concede resistÃªncia titÃ¢nica Ã  coroa nos momentos de subida Ã¡rdua, impedindo quedas e traiÃ§Ãµes.',
    oracleVoice: 'A subida da serra exige perna firme e peito aberto: quem nÃ£o teme a altura governa o vale.'
  },
  {
    id: 'pombogira-serra-negra', name: 'Pombagira da Serra Negra', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o das Serras (Matas)',
    beverage: 'Vinho tinto', smoke: 'Cigarrilha',
    offerings: 'Rosas, PadÃª, Velas', herbs: ['PinhÃ£o Roxo', 'Rosa Vermelha', 'Arruda'],
    description: 'Protege os praticantes em travessias Ã¡rduas e solitÃ¡rias, concedendo coragem fria e domÃ­nio emocional perante o perigo.',
    personalityArchetype: 'Mulher de fibra de pedra, reservada, estrategista e imune a chantagens emocionais.',
    ancestralRootRole: 'Escudo das mulheres da linhagem que precisaram sustentar tudo sozinhas na adversidade.',
    oracleVoice: 'Na escarpa da serra o medo nÃ£o tem vez: firme o passo na rocha e siga em frente.'
  },
  {
    id: 'sete-pedreiras', name: 'Exu Sete Pedreiras', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['cruzeiro', 'cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o das Minas (Matas)',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Pedras, Cristais, Moedas', herbs: ['Aroeira', 'Pimenta', 'GuinÃ©'],
    description: 'Senhor das minas, grutas e veios minerais. Explora o interior profundo da terra e da mente para extrair riquezas ocultas e quebrar durezas cristalizadas.',
    personalityArchetype: 'Persistente, metÃ³dico, profundo, capaz de quebrar qualquer obstÃ¡culo pela forÃ§a contÃ­nua e silenciosa.',
    ancestralRootRole: 'Destrava riquezas soterradas, talentos ocultos da linhagem e patrimÃ´nios sÃ³lidos.',
    oracleVoice: 'O ouro mais puro dorme debaixo da pedra dura: tenha forÃ§a para lapidar o prÃ³prio destino.'
  },
  {
    id: 'pombogira-sete-pedreiras', name: 'Pombagira das Sete Pedreiras', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Chefe do Povo / LegiÃ£o das Minas (Matas)',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Cristais, Joias, Rosas, PadÃª de mel', herbs: ['Arruda', 'Salsa', 'Rosas'],
    description: 'Extrai preciosidades e virtudes da alma, promovendo o equilÃ­brio entre corpo, mente e espÃ­rito e atraindo prosperidade mineral.',
    personalityArchetype: 'Brilho lapidado sob pressÃ£o: elegante, firme, seletiva e detentora de magnetismo raro.',
    ancestralRootRole: 'Transforma as dores e pressÃµes do passado familiar em joias de sabedoria, valor prÃ³prio e estabilidade material.',
    oracleVoice: 'Diamante nÃ£o teme o peso da terra: use a pressÃ£o do mundo para revelar o seu brilho.'
  },
  {
    id: 'sete-montanhas', name: 'Exu Sete Montanhas', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['almas', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o das Montanhas (Matas)',
    beverage: 'CachaÃ§a, Vinho encorpado', smoke: 'Charuto',
    offerings: 'PadÃª, Moedas de valor, Velas', herbs: ['GuinÃ©', 'Aroeira', 'PinhÃ£o Roxo'],
    description: 'ConcentraÃ§Ã£o mÃ¡xima de poderes ancestrais telÃºricos. Auxilia no domÃ­nio sobre a ansiedade, a impulsividade e concede visÃ£o superior sobre qualquer conflito.',
    personalityArchetype: 'SÃ¡bio contemplativo, inamovÃ­vel diante de crises, cuja presenÃ§a impÃµe silÃªncio e respeito imediato.',
    ancestralRootRole: 'Pilar supremo de estabilidade psÃ­quica e autoridade espiritual da coroa.',
    oracleVoice: 'Visto do topo da montanha, todo tumulto lÃ¡ embaixo Ã© pequeno: governe sua mente pela altitude.'
  },
  {
    id: 'pombogira-sete-montanhas', name: 'Pombagira das Sete Montanhas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Montanhas (Matas)',
    beverage: 'Vinho doce, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas, Frutas doces, PadÃª', herbs: ['Rosa Branca', 'Alfazema', 'Alecrim'],
    description: 'Guia da elevaÃ§Ã£o espiritual e da serenidade soberana. Acalma a agressividade desmedida e previne descontroles emocionais.',
    personalityArchetype: 'Serenidade majestosa, visÃ£o clarividente e domÃ­nio absoluto sobre tempestades internas.',
    ancestralRootRole: 'Eleva a frequÃªncia espiritual da linhagem, pacificando conflitos familiares antigos com sabedoria superior.',
    oracleVoice: 'A montanha nÃ£o se curva ao vento: mantenha seu centro inabalÃ¡vel e o mundo ao redor se ajustarÃ¡.'
  },

  // ==========================================
  // REINO DA KALUNGA GRANDE / PRAIA (Sexta-Feira | VÃªnus | Cobre | NÂº 1)
  // Rulers: Exu Rei das Praias & Pombagira Rainha das Praias
  // ==========================================
  {
    id: 'rei-praias', name: 'Exu Rei das Praias', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano Supremo do Reino da Kalunga Grande (Praia)',
    beverage: 'CachaÃ§a, Whisky, Rum', smoke: 'Charutos',
    offerings: 'Peixes assados, PadÃª, Moedas, Conchas marinhas', herbs: ['Alfazema', 'Alecrim', 'Arruda'],
    description: 'Governa o Reino da Kalunga Grande. Ponto de partida de novos ciclos, senhor das marÃ©s do destino, da riqueza oceÃ¢nica e da renovaÃ§Ã£o emocional profunda.',
    personalityArchetype: 'Soberano adaptÃ¡vel e profundo: calmo como marÃ© baixa com quem respeita, avassalador como ressaca marÃ­tima contra traiÃ§Ãµes.',
    ancestralRootRole: 'Rege a travessia oceÃ¢nica da ancestralidade: limpa dores antigas na Ã¡gua salgada e traz fortuna em fluxo contÃ­nuo.',
    oracleVoice: 'O mar devolve Ã  areia tudo o que nÃ£o lhe pertence: deixe a marÃ© lavar o passado e receba o novo ciclo.'
  },
  {
    id: 'rainha-praias', name: 'Pombagira Rainha das Praias', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['lira'],
    meaning: 'Rainha e Soberana do Reino da Kalunga Grande (Praia)',
    beverage: 'Champagne, Licores finos, Cidra', smoke: 'Cigarrilhas',
    offerings: 'Rosas brancas, Espelhos, Conchas, Perfumes', herbs: ['Alfazema', 'Rosa Branca', 'Salsa'],
    description: 'Rege o sagrado feminino das Ã¡guas, o magnetismo irresistÃ­vel, a beleza soberana, a autoestima e a fluidez nos sentimentos e nas finanÃ§as.',
    personalityArchetype: 'HipnÃ³tica como o canto das Ã¡guas, envolvente, intuitiva, vaidosa de sua realeza e dona dos mistÃ©rios do coraÃ§Ã£o.',
    ancestralRootRole: 'Restaura o amor-prÃ³prio, a fertilidade afetiva e o brilho magnÃ©tico das mulheres da linhagem.',
    oracleVoice: 'Quem conhece a prÃ³pria profundidade nÃ£o se afoga em sentimento raso: brilhe como a espuma da marÃ© alta.'
  },
  {
    id: 'exu-rios', name: 'Exu dos Rios', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Rios (Kalunga Grande)',
    beverage: 'CachaÃ§a com mel', smoke: 'Charuto',
    offerings: 'Peixe assado, Moedas, PadÃª de milho', herbs: ['Folhas de riacho', 'Alfazema', 'GuinÃ©'],
    description: 'Mestre da locomoÃ§Ã£o contÃ­nua e da arte de contornar obstÃ¡culos sem perder o rumo atÃ© o mar. Antigos canoeiros, pescadores e rastreadores das Ã¡guas doces.',
    personalityArchetype: 'Persistente, flexÃ­vel, estratÃ©gico: nunca bate de frente com a pedra quando pode contornÃ¡-la e seguir adiante.',
    ancestralRootRole: 'Ensina a coroa a fluir diante das crises, garantindo que o sustento e a vida nunca estagnem.',
    oracleVoice: 'Ãgua que para apodrece: contorne a pedra em silÃªncio e continue correndo para o seu destino.'
  },
  {
    id: 'pombogira-rios', name: 'Pombagira dos Rios', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Rios (Kalunga Grande)',
    beverage: 'Vinho suave, Cidra', smoke: 'Cigarrilha',
    offerings: 'Flores amarelas e brancas, PadÃª de mel', herbs: ['Alfazema', 'Rosa Branca', 'Salsa'],
    description: 'Traz movimento contÃ­nuo, doÃ§ura estratÃ©gica e fluxo constante para a superaÃ§Ã£o de estagnaÃ§Ãµes afetivas e financeiras.',
    personalityArchetype: 'Meiga na superfÃ­cie, porÃ©m dotada de correnteza forte por baixo; intuitiva, fÃ©rtil e diplomÃ¡tica.',
    ancestralRootRole: 'Desbloqueia o fluxo de prosperidade e afeto represado por mÃ¡goas familiares antigas.',
    oracleVoice: 'Seja doce como a Ã¡gua do rio, mas nunca esqueÃ§a a forÃ§a da sua prÃ³pria correnteza.'
  },
  {
    id: 'sete-cachoeiras', name: 'Exu das Sete Cachoeiras', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o das Cachoeiras (Kalunga Grande)',
    beverage: 'CachaÃ§a, Ãgua mineral', smoke: 'Charuto',
    offerings: 'PadÃª, Velas brancas e azuis, Moedas', herbs: ['Alfazema', 'Alecrim', 'Aroeira'],
    description: 'Atua na queda dâ€™Ã¡gua onde a forÃ§a da gravidade limpa e renova toda energia, exercendo pressÃ£o implacÃ¡vel contra maldiÃ§Ãµes, feitiÃ§os e demandas.',
    personalityArchetype: 'Intenso, purificador, vibrante, incapaz de conviver com mentiras ou estagnaÃ§Ã£o.',
    ancestralRootRole: 'Lava a coroa de miasmas pesados e choques emocionais, restaurando a vitalidade imediata.',
    oracleVoice: 'Debaixo da queda dâ€™Ã¡gua nenhuma sujeira se segura: entregue o peso e renasÃ§a limpo.'
  },
  {
    id: 'pombogira-sete-cachoeiras', name: 'Pombagira das Sete Cachoeiras', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Cachoeiras (Kalunga Grande)',
    beverage: 'Vinho doce, Champagne', smoke: 'Cigarrilha',
    offerings: 'Rosas, PadÃª de mel, Velas azuis', herbs: ['Alfazema', 'Rosa Branca', 'ManjericÃ£o'],
    description: 'Proporciona pureza emocional, alÃ­vio para o coraÃ§Ã£o opresso e lavagem profunda de impurezas espirituais.',
    personalityArchetype: 'Vibrante, cristalina, regeneradora e dona de uma alegria que espanta a melancolia.',
    ancestralRootRole: 'Purifica o coraÃ§Ã£o da linhagem contra desgostos amorosos e traiÃ§Ãµes do passado.',
    oracleVoice: 'Deixe suas lÃ¡grimas caÃ­rem na cachoeira: o que a Ã¡gua leva, o coraÃ§Ã£o nÃ£o precisa mais carregar.'
  },
  {
    id: 'pedra-lisa', name: 'Exu Pedra Lisa', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o das Pedras (Kalunga Grande)',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª com azeite, Conchas, Moedas', herbs: ['PinhÃ£o Roxo', 'Arruda', 'Aroeira'],
    description: 'Rege os rochedos costeiros onde as ondas quebram. GuardiÃ£o de segredos ocultos, faz escorregar os inimigos que tentam subir contra o seu protegido.',
    personalityArchetype: 'Astuto, escorregadio para os adversÃ¡rios e rocha firme para os aliados; mestre da defesa estratÃ©gica.',
    ancestralRootRole: 'Faz com que toda demanda ou inveja lanÃ§ada contra a famÃ­lia escorregue e volte ao mar.',
    oracleVoice: 'Em pedra lisa pÃ© de inimigo nÃ£o firma: mantenha sua guarda polida e deixe que caiam sozinhos.'
  },
  {
    id: 'pombogira-pedra-preta', name: 'Pombagira da Pedra Preta', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['cemiterio', 'matas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Pedras (Kalunga Grande)',
    beverage: 'Vinho seco', smoke: 'Cigarrilha',
    offerings: 'Rosas, Pedras negras, PadÃª de dendÃª', herbs: ['Arruda', 'Losna', 'Pimenta'],
    description: 'Senhora dos rochedos escuros do litoral. Protege recursos ocultos, fortalece a resistÃªncia emocional e defende o praticante de agressÃµes externas.',
    personalityArchetype: 'SÃ³bria, impenetrÃ¡vel, fiel aos seus segredos e implacÃ¡vel quando provocada.',
    ancestralRootRole: 'Ancora a estabilidade emocional da coroa para que nenhuma ressaca da vida quebre sua estrutura.',
    oracleVoice: 'A onda bate na pedra preta e vira espuma: seja mais firme que a tempestade.'
  },
  {
    id: 'marinheiro', name: 'Exu Marinheiro', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada', 'lira'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Marinheiros (Kalunga Grande)',
    beverage: 'Rum, CachaÃ§a de boa qualidade, Vinho', smoke: 'Charuto',
    offerings: 'Peixes, PadÃª, Fitas azuis, Moedas de vÃ¡rias naÃ§Ãµes', herbs: ['Alfazema', 'Alecrim', 'Salsa'],
    description: 'Senhor das rotas marÃ­timas, dos portos e da abundÃ¢ncia multicultural. Conduz os corajosos por mares desconhecidos rumo Ã  fartura e aos bons negÃ³cios.',
    personalityArchetype: 'Aventureiro, diplomÃ¡tico, carismÃ¡tico, destemido diante do desconhecido e mestre em virar o jogo na tempestade.',
    ancestralRootRole: 'Honra os antepassados que cruzaram oceanos e fronteiras: abre caminhos no exterior, comÃ©rcio e mudanÃ§as de vida.',
    oracleVoice: 'Navio parado no porto nÃ£o descobre ouro: ajuste as velas ao vento e confie na travessia.'
  },
  {
    id: 'maria-cais', name: 'Pombagira Maria do Cais', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Marinheiros (Kalunga Grande)',
    beverage: 'Champagne, Licores doces', smoke: 'Cigarrilhas',
    offerings: 'Rosas, Joias, Conchas, Perfumes', herbs: ['Rosa Branca', 'Alfazema', 'Canela'],
    description: 'Soberana dos portos, cais e zonas de comÃ©rcio marÃ­timo. Domina a seduÃ§Ã£o estratÃ©gica, a palavra envolvente e as despedidas que libertam.',
    personalityArchetype: 'Mulher vivida, independente, conhecedora da alma humana, que sabe receber quem chega e cortar quem parte.',
    ancestralRootRole: 'Cura a dor do abandono e da espera inÃºtil na linhagem, ensinando desapego e autovalor.',
    oracleVoice: 'No meu cais sÃ³ atraca quem traz respeito: quem nÃ£o sabe navegar que fique Ã  deriva.'
  },
  {
    id: 'exu-lodo', name: 'Exu do Lodo', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['cemiterio', 'matas'],
    meaning: 'Chefe do Povo / LegiÃ£o do Lodo (Kalunga Grande)',
    beverage: 'CachaÃ§a forte', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Moedas oxidadas, Alguidar com lodo ritual', herbs: ['GuinÃ©', 'Mamona', 'Losna'],
    description: 'Alquimista supremo da decomposiÃ§Ã£o marinha e dos mangues profundos. Engole feitiÃ§os, paralisa inimigos e refaz o indivÃ­duo a partir do fundo do poÃ§o.',
    personalityArchetype: 'Silencioso, denso, profundo, paciente: atua na raiz oculta das doenÃ§as da alma e das demandas mais sujas.',
    ancestralRootRole: 'Transmuta os traumas mais obscuros e vergonhas ocultas da Ã¡rvore familiar em solo fÃ©rtil de renascimento.',
    oracleVoice: 'Ã‰ do fundo do lodo que brota a vida nova: nÃ£o tema o escuro da sua reconstruÃ§Ã£o.'
  },
  {
    id: 'pombogira-lodo', name: 'Pombagira do Lodo', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / LegiÃ£o do Lodo (Kalunga Grande)',
    beverage: 'Vinho encorpado', smoke: 'Cigarrilha',
    offerings: 'PadÃª com pimenta, Flores escuras', herbs: ['Losna', 'Arruda', 'GuinÃ©'],
    description: 'Absorve males profundos, obsessÃµes emocionais e podridÃµes astrais, regenerando estruturas psÃ­quicas e espirituais devastadas.',
    personalityArchetype: 'Profunda, cirÃºrgica nas emoÃ§Ãµes ocultas, leal atÃ© o fim e implacÃ¡vel contra vampirismos afetivos.',
    ancestralRootRole: 'Drena mÃ¡goas podres, abusos calados e dores psÃ­quicas herdadas na linhagem feminina.',
    oracleVoice: 'Eu puxo para o fundo tudo o que tentou apodrecer a sua vida: lave a alma e levante inteira.'
  },
  {
    id: 'exu-mare-mar', name: 'Exu MarÃ© (Povo do Mar)', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada', 'lira'],
    meaning: 'Chefe do Povo / LegiÃ£o do Mar (Kalunga Grande)',
    beverage: 'CachaÃ§a, Rum, Whisky', smoke: 'Charuto',
    offerings: 'Peixes, PadÃª de dendÃª, Moedas, Conchas', herbs: ['Alfazema', 'Aroeira', 'GuinÃ©'],
    description: 'ForÃ§a geradora e transformadora das grandes marÃ©s. Traz o movimento cÃ­clico de expansÃ£o e recolhimento, orientando com firmeza para o triunfo.',
    personalityArchetype: 'DinÃ¢mico, rÃ­tmico, intenso: sabe a hora exata de avanÃ§ar com tudo e a hora de recuar para ganhar forÃ§a.',
    ancestralRootRole: 'Regula os ciclos financeiros e emocionais da coroa, impedindo que fases baixas se tornem permanentes.',
    oracleVoice: 'Toda marÃ© que baixa prepara a onda que vai subir: respeite o ritmo da sua forÃ§a.'
  },
  {
    id: 'menina-praia', name: 'Pombagira Menina da Praia', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['lira', 'almas'],
    meaning: 'Chefe do Povo / LegiÃ£o do Mar (Kalunga Grande)',
    beverage: 'Champagne, Cidra', smoke: 'Cigarrilha',
    offerings: 'Flores brancas, Perfumes, Doces finos, Conchas', herbs: ['Alfazema', 'Rosa Branca', 'ManjericÃ£o'],
    description: 'Traz o frescor do horizonte marinho, a renovaÃ§Ã£o da esperanÃ§a, o encanto magnÃ©tico e a prosperidade para quem tem coragem de recomeÃ§ar.',
    personalityArchetype: 'Jovial, perspicaz, intuitiva, dona de uma sinceridade cristalina que desarma armadilhas.',
    ancestralRootRole: 'Devolve a leveza, o encantamento pela vida e a sorte afetiva Ã  coroa.',
    oracleVoice: 'NÃ£o carregue baÃº velho em viagem nova: pise na espuma branca e recomece leve.'
  },
  {
    id: 'ventania', name: 'Exu Ventania', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['almas', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Ventos (Kalunga Grande)',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª, Moedas, Velas', herbs: ['Alecrim', 'Alevante', 'HortelÃ£'],
    description: 'Senhor dos vendavais costeiros e das correntes de ar. Dispersa poluentes mentais, varre a estagnaÃ§Ã£o e traz agilidade fulminante em causas urgentes.',
    personalityArchetype: 'RÃ¡pido no raciocÃ­nio, inquieto, livre, avesso Ã  monotonia e implacÃ¡vel ao varrer o que nÃ£o serve.',
    ancestralRootRole: 'Varre a confusÃ£o mental e os miasmas estagnados da famÃ­lia, trazendo mudanÃ§as rÃ¡pidas de sorte.',
    oracleVoice: 'Quando a ventania passa, sÃ³ fica de pÃ© o que tem raiz verdadeira: deixe o vento levar o resto.'
  },
  {
    id: 'rosa-ventos', name: 'Pombagira Rosa dos Ventos', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada', 'almas'],
    meaning: 'Chefe do Povo / LegiÃ£o dos Ventos (Kalunga Grande)',
    beverage: 'Vinho suave', smoke: 'Cigarrilha',
    offerings: 'Rosas de vÃ¡rias cores, PadÃª de mel', herbs: ['Rosa Vermelha', 'Rosa Branca', 'Alecrim'],
    description: 'BÃºssola viva nos momentos de tempestade emocional. Indica a direÃ§Ã£o exata nos cruzamentos do destino e sopra novas ideias e oportunidades.',
    personalityArchetype: 'Direcionada, clarividente, livre como a brisa e certeira como o vendaval.',
    ancestralRootRole: 'Guia os descendentes que se sentem perdidos ou sem rumo, alinhando a coroa ao seu verdadeiro norte.',
    oracleVoice: 'Para quem conhece a prÃ³pria Rosa dos Ventos, nenhum vento Ã© contrÃ¡rio.'
  },

  // ==========================================
  // REINO DA KALUNGA PEQUENA / CEMITÃ‰RIO (SÃ¡bado | Saturno | Chumbo | NÂº 7)
  // Rulers: Exu Rei / Omulu & Pombagira Rainha do CemitÃ©rio
  // ==========================================
  {
    id: 'omulu', name: 'Exu Rei / Omulu', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas'],
    meaning: 'Rei e Soberano Supremo da Kalunga Pequena (CemitÃ©rio)',
    beverage: 'CachaÃ§a, Ãgua mineral', smoke: 'Charuto',
    offerings: 'Pipoca, PadÃª com mel ou dendÃª, Bife de gado mal passado, Moedas, LimÃ£o', herbs: ['Mamona', 'Aroeira', 'Cipreste'],
    description: 'Governa o Reino da Kalunga Pequena. Senhor absoluto da vida e da morte, do tempo implacÃ¡vel, da cura das chagas e do silÃªncio onde toda ilusÃ£o humana termina.',
    personalityArchetype: 'Austero, silencioso, profundamente sÃ¡bio, justo sem sentimentalismo e detentor do poder supremo de curar ou sentenciar.',
    ancestralRootRole: 'Juiz e MÃ©dico Supremo da Ã¡rvore ancestral: encaminha a dor da linhagem e doenÃ§as, decreta o fim de ciclos vencidos e blinda a vida.',
    oracleVoice: 'Diante da terra fria toda vaidade se cala: respeite a lei do tempo e eu guardarei a sua vida.'
  },
  {
    id: 'rainha-cemiterio', name: 'Pombagira Rainha do CemitÃ©rio', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas', 'cruzeiro'],
    meaning: 'Rainha e Soberana da Kalunga Pequena (CemitÃ©rio)',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilhas de fumo escuro',
    offerings: 'Sete rosas vermelhas e pretas, PadÃª, Pipoca, Velas pretas', herbs: ['Rosa Escura', 'Arruda', 'Losna'],
    description: 'Soberana absoluta do campo santo. Rege as transformaÃ§Ãµes definitivas, os cortes de laÃ§os falidos e o domÃ­nio sobre os portais da morte e do renascimento.',
    personalityArchetype: 'Majestosa, fria diante de dramas fÃºteis, implacÃ¡vel na proteÃ§Ã£o dos seus e senhora da verdade nua.',
    ancestralRootRole: 'Sepulta definitivamente os ciclos de dor, viuvez espiritual e traiÃ§Ã£o na linhagem, fazendo o descendente renascer soberano.',
    oracleVoice: 'NÃ£o tente ressuscitar o que eu jÃ¡ enterrei: honre o luto, feche a cova e siga mais forte.'
  },
  {
    id: 'sete-porteiras', name: 'Exu Sete Porteiras', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o da Porteira (Kalunga Pequena)',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª, Chaves, Moedas, Velas', herbs: ['PinhÃ£o Roxo', 'GuinÃ©', 'Aroeira'],
    description: 'Guarnece as entradas e saÃ­das dos cemitÃ©rios, fiscalizando quem entra e quem sai. Destranca causas judiciais, patrimoniais e caminhos fechados por magia.',
    personalityArchetype: 'Vigilante rigoroso, metÃ³dico, detentor das chaves de passagem e intolerante com invasores.',
    ancestralRootRole: 'GuardiÃ£o das fronteiras da famÃ­lia: tranca a porta contra a morte precoce e a misÃ©ria, abrindo as passagens de direito.',
    oracleVoice: 'NinguÃ©m cruza as sete porteiras sem permissÃ£o: tenha a chave do respeito e seus caminhos estarÃ£o abertos.'
  },
  {
    id: 'pombogira-sete-porteiras', name: 'Pombagira Sete Porteiras', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o da Porteira (Kalunga Pequena)',
    beverage: 'Vinho tinto', smoke: 'Cigarrilha',
    offerings: 'Rosas, PadÃª, Chaves simbÃ³licas', herbs: ['Arruda', 'PinhÃ£o Roxo', 'Losna'],
    description: 'Senhora dos limiares da Kalunga. Exige rigor nos pactos e saudaÃ§Ãµes, abrindo caminhos que estavam trancados a sete chaves por demandas.',
    personalityArchetype: 'Firme, decidida, seletiva: sabe exatamente quem merece entrar na sua vida e quem deve ficar do lado de fora.',
    ancestralRootRole: 'Ensina a coroa a estabelecer limites intransponÃ­veis contra pessoas tÃ³xicas e sanguessugas.',
    oracleVoice: 'Porteira aberta sem vigia vira pasto de inimigo: saiba para quem vocÃª entrega a chave da sua casa.'
  },
  {
    id: 'sete-catacumbas', name: 'Exu Sete Catacumbas', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Tumbas (Kalunga Pequena)',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª de dendÃª, Velas pretas, Moedas', herbs: ['Mamona', 'Aroeira', 'Pimenta'],
    description: 'Acompanha o silÃªncio das tumbas e a alquimia da decomposiÃ§Ã£o, convertendo cargas densas e feitiÃ§os mortais em muralhas de proteÃ§Ã£o e estabilidade.',
    personalityArchetype: 'Reservado ao extremo, profundo, guardiÃ£o de segredos que jamais vÃªm Ã  tona, leal na defesa oculta.',
    ancestralRootRole: 'Guarda os ossos e a honra dos antepassados sepultados, enterrando demandas lanÃ§adas contra o nome da famÃ­lia.',
    oracleVoice: 'O que Ã© enterrado nas sete catacumbas jamais volta para assombrar: confie no silÃªncio da terra.'
  },
  {
    id: 'rainha-catacumbas', name: 'Rainha das Sete Catacumbas', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Tumbas (Kalunga Pequena)',
    beverage: 'Vinho tinto seco', smoke: 'Cigarrilha',
    offerings: 'Rosas pretas/vermelhas, PadÃª, Pipoca', herbs: ['Losna', 'Arruda', 'Comigo-NinguÃ©m-Pode'],
    description: 'Supervisiona as galerias subterrÃ¢neas da Kalunga e opera transformaÃ§Ãµes radicais para sanar problemas crÃ´nicos e dores profundas.',
    personalityArchetype: 'Intensa, silenciosa, dotada de visÃ£o abissal sobre as intenÃ§Ãµes humanas.',
    ancestralRootRole: 'Resgata a forÃ§a psÃ­quica da coroa quando o indivÃ­duo sente que foi sepultado vivo pelas circunstÃ¢ncias.',
    oracleVoice: 'AtÃ© no fundo da catacumba a minha luz governa: nenhuma escuridÃ£o Ã© maior que a sua coroa.'
  },
  {
    id: 'pinga-fogo', name: 'Exu Pinga Fogo', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['lira', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o do Forno (Kalunga Pequena)',
    beverage: 'CachaÃ§a com pimenta', smoke: 'Charuto',
    offerings: 'PadÃª quente com mel/dendÃª, Pimentas, Raspas de gengibre', herbs: ['Pimenta', 'Enxofre', 'Gengibre'],
    description: 'Rege os fornos crematÃ³rios, o fogo fÃ¡tuo e a rÃ¡pida transmutaÃ§Ã£o da matÃ©ria em cinzas. Queima miasmas, larvas astrais e demandas com velocidade fulminante.',
    personalityArchetype: 'Ãgneo, direto, intolerante Ã  falsidade, rÃ¡pido no contra-ataque e purificador pelo fogo.',
    ancestralRootRole: 'Calcina maldiÃ§Ãµes hereditÃ¡rias e purifica instantaneamente o campo Ã¡urico da famÃ­lia.',
    oracleVoice: 'O que nÃ£o serve para a vida vira cinza no meu fogo: purifique-se e siga sem peso.'
  },
  {
    id: 'rainha-forno', name: 'Pombagira Rainha do Forno', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / LegiÃ£o do Forno (Kalunga Pequena)',
    beverage: 'Vinho com especiarias quentes', smoke: 'Cigarrilhas',
    offerings: 'Rosas, Pimentas, PadÃª quente', herbs: ['Arruda', 'Pimenta', 'Gengibre'],
    description: 'Senhora da alquimia Ã­gnea da Kalunga. Orienta espÃ­ritos revoltados e consome paixÃµes doentias ou feitiÃ§os de amarraÃ§Ã£o no calor da sua forja.',
    personalityArchetype: 'Temperamento vulcÃ¢nico sob controle cirÃºrgico; apaixonada pela verdade e letal contra covardes.',
    ancestralRootRole: 'Queima os laÃ§os de submissÃ£o e sofrimento passional da linhagem, devolvendo o fogo prÃ³prio.',
    oracleVoice: 'Passe pelo fogo sem queimar a alma: sÃ³ o ouro verdadeiro resiste Ã  minha forja.'
  },
  {
    id: 'exu-caveira', name: 'Exu Caveira', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / LegiÃ£o das Caveiras (Kalunga Pequena)',
    beverage: 'CachaÃ§a de boa qualidade', smoke: 'Charuto de fumo forte',
    offerings: 'PadÃª de dendÃª ou mel, Milho torrado, Bife de gado mal passado, LimÃ£o em rodelas, 7 pimentas', herbs: ['Aroeira', 'Cipreste', 'Mamona'],
    description: 'Senhor da ossada humana, mestre da estratÃ©gia de guerra e da igualdade suprema perante a morte. Ensina disciplina, Ã©tica, coragem e lealdade incondicional.',
    personalityArchetype: 'Direto, sem rodeios, implacÃ¡vel com traidores, leal como um irmÃ£o de armas e dotado de humor Ã¡cido e certeiro.',
    ancestralRootRole: 'Estrutura o esqueleto moral e espiritual da coroa: mantÃ©m o descendente de pÃ© quando tudo ao redor desmorona.',
    oracleVoice: 'Por baixo da carne somos todos caveira: tire a mÃ¡scara, honre sua palavra e nÃ£o tema ninguÃ©m.'
  },
  {
    id: 'pombogira-caveira', name: 'Pombagira Caveira', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada', 'almas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Caveiras (Kalunga Pequena)',
    beverage: 'Vinho tinto', smoke: 'Cigarrilhas',
    offerings: 'Rosas vermelhas, Pipoca, Velas pretas', herbs: ['Rosa Vermelha', 'Arruda', 'Losna'],
    description: 'Guerreira implacÃ¡vel da Kalunga. Mergulha na raiz das angÃºstias humanas para arrancar tumores espirituais, falsos amores e trazer cura fÃ­sica e moral.',
    personalityArchetype: 'Franca ao extremo, destemida, cirÃºrgica na fala e feroz na defesa de quem caminha com retidÃ£o.',
    ancestralRootRole: 'Corta na carne da ilusÃ£o familiar, fortalecendo a estrutura emocional e a saÃºde fÃ­sica da linhagem.',
    oracleVoice: 'Eu nÃ£o passo a mÃ£o na cabeÃ§a da mentira: encare a verdade nua que eu garanto a sua vitÃ³ria.'
  },
  {
    id: 'exu-pimenta', name: 'Exu Pimenta', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / LegiÃ£o da Kalunga da Mata',
    beverage: 'CachaÃ§a com pimentas vermelhas', smoke: 'Charuto',
    offerings: 'PadÃª com muitas pimentas, Carnes', herbs: ['Pimenta Dedo-de-MoÃ§a', 'GuinÃ©', 'Aroeira'],
    description: 'Governa a Kalunga da Mata e a decomposiÃ§Ã£o orgÃ¢nica nas florestas. Desorienta inimigos, queima lÃ­nguas ferinas e liberta de vÃ­cios hereditÃ¡rios.',
    personalityArchetype: 'Ardente, reativo contra injustiÃ§as, protetor feroz que devolve o veneno a quem o lanÃ§ou.',
    ancestralRootRole: 'Queima o parasitismo e os vÃ­cios autodestrutivos que tentam se repetir de geraÃ§Ã£o em geraÃ§Ã£o.',
    oracleVoice: 'Quem planta veneno no meu chÃ£o colhe pimenta nos olhos: vigie sua lÃ­ngua e guarde seu axÃ©.'
  },
  {
    id: 'maria-pimenta', name: 'Pombagira Maria Pimenta', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['matas', 'lira'],
    meaning: 'Chefe do Povo / LegiÃ£o da Kalunga da Mata',
    beverage: 'Vinho tinto com pimenta', smoke: 'Cigarrilha',
    offerings: 'PadÃª quente, Rosas, Pimentas', herbs: ['Pimenta', 'Samambaia', 'Arruda'],
    description: 'DestrÃ³i maldiÃ§Ãµes familiares, invejas veladas e limitaÃ§Ãµes espirituais agressivas com o calor cortante do seu axÃ©.',
    personalityArchetype: 'Intensa, provocadora contra falsos santos, protetora incansÃ¡vel e cheia de vitalidade.',
    ancestralRootRole: 'Corta a apatia e o medo na linhagem, injetando sangue quente, coragem e defesa ativa.',
    oracleVoice: 'Sangue morno nÃ£o vence guerra: aqueÃ§a sua vontade e bote para correr quem atrasa sua vida.'
  },
  {
    id: 'exu-corcunda', name: 'Exu Corcunda', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['cruzeiro', 'almas'],
    meaning: 'Chefe do Povo / LegiÃ£o da Lomba (Kalunga Pequena)',
    beverage: 'CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª, Velas, Moedas', herbs: ['GuinÃ©', 'Aroeira', 'Losna'],
    description: 'Senhor das lombas e ladeiras do cemitÃ©rio. Carrega e descarrega os fardos pesados de demanda, mascara feitiÃ§os de proteÃ§Ã£o e tira o rumo de atacantes maliciosos.',
    personalityArchetype: 'Paciente, resistente ao peso, estrategista que finge fragilidade para desarmar a arrogÃ¢ncia do inimigo.',
    ancestralRootRole: 'Alivia o fardo pesado dos antepassados que trabalharam atÃ© a exaustÃ£o, ensinando a dividir e soltar pesos alheios.',
    oracleVoice: 'NÃ£o carregue nas costas o defunto que nÃ£o Ã© seu: solte o fardo alheio para poder subir a ladeira.'
  },
  {
    id: 'pombogira-rainha-lomba-cemiterio', name: 'Pombagira Rainha da Lomba', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['cruzeiro', 'almas'],
    meaning: 'Chefe do Povo / LegiÃ£o da Lomba (Kalunga Pequena)',
    beverage: 'Vinho tinto', smoke: 'Cigarrilha',
    offerings: 'Rosas, PadÃª de mel, Pipoca', herbs: ['Losna', 'Arruda', 'Rosa Vermelha'],
    description: 'Senhora do ponto alto da Kalunga. Cega a visÃ£o de inimigos espirituais e neutraliza tentativas de perturbaÃ§Ã£o energÃ©tica antes que cheguem ao lar.',
    personalityArchetype: 'Vigilante do alto, serena, estrategista e implacÃ¡vel na ocultaÃ§Ã£o e proteÃ§Ã£o dos seus filhos.',
    ancestralRootRole: 'Coloca a coroa acima do alcance da inveja rasteira, garantindo visÃ£o clara nas subidas difÃ­ceis.',
    oracleVoice: 'Do alto da lomba eu vejo quem vem com flor e quem vem com pedra: caminhe tranquilo sob meu manto.'
  },
  {
    id: 'exu-male', name: 'Exu MalÃª', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas', 'encruzilhada'],
    meaning: 'Chefe do Povo / LegiÃ£o das Mirongas (Kalunga Pequena)',
    beverage: 'Vinho tinto, CachaÃ§a', smoke: 'Charuto',
    offerings: 'PadÃª, Ervas curativas, PÃ³s, CÃ¢nticos', herbs: ['Ervas curativas variadas', 'SÃ¢ndalo', 'Mirra'],
    description: 'Supremo mestre das mirongas, patuÃ¡s, escritas mÃ¡gicas e segredos de desencarne. Antigo sÃ¡bio africano que desfaz feitiÃ§arias complexas e restaura o equilÃ­brio.',
    personalityArchetype: 'Erudito do oculto, disciplinado, silencioso, estrategista de alta magia e avesso Ã  ignorÃ¢ncia ritual.',
    ancestralRootRole: 'HeranÃ§a direta dos velhos mestres feiticeiros na linhagem: concede inteligÃªncia ritual, palavra de poder e quebra de maldiÃ§Ãµes.',
    oracleVoice: 'Contra a ciÃªncia da antiga mironga nenhuma forÃ§a bruta prevalece: estude o fundamento antes de mover a mÃ£o.'
  },
  {
    id: 'rainha-mironga', name: 'Pombagira Rainha da Mironga', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas', 'matas'],
    meaning: 'Chefe do Povo / LegiÃ£o das Mirongas (Kalunga Pequena)',
    beverage: 'Vinho suave, Licores', smoke: 'Cigarrilhas',
    offerings: 'Flores, Perfumes, PÃ³s mÃ¡gicos, PadÃª de mel', herbs: ['ArtemÃ­sia', 'Rosa Branca', 'Alfazema'],
    description: 'SÃ¡bia detentora de magias veladas, encantamentos de cura e segredos da noite. Traz apaziguamento de tormentas internas e reestruturaÃ§Ã£o da paz interior.',
    personalityArchetype: 'Misteriosa, intuitiva ao extremo, conhecedora dos pÃ³s, perfumes e palavras que mudam destinos em silÃªncio.',
    ancestralRootRole: 'Preserva o dom intuitivo e os segredos de cura das antigas benzedeiras e feiticeiras da famÃ­lia.',
    oracleVoice: 'Mironga revelada perde a forÃ§a: guarde o seu segredo no peito e deixe o feitiÃ§o trabalhar em silÃªncio.'
  }
];

export const ancestralEntities = entities;
