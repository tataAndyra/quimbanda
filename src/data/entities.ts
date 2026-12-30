import { AncestralEntity } from "../types";

export const entities: AncestralEntity[] = [
  // ==========================================
  // REINO DA LIRA (Domingo | Sol | Ouro | Nº 5)
  // Rulers: Exu Lucifér / Rei da Lira & Maria Padilha Rainha da Lira
  // ==========================================
  {
    id: 'lucifer', name: 'Exu Lucifér / Rei da Lira', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano do Reino da Lira',
    beverage: 'Vinho, Conhaque, Whisky', smoke: 'Charuto, Fumo de corda, Cigarro de filtro vermelho',
    offerings: 'Ouro, Moedas de alto valor, Bife mal passado com mel, Farofa de milho, Mel puro', herbs: ['Sândalo', 'Alecrim', 'Gengibre'],
    description: 'Governa o Reino da Lira com Maria Padilha. É liberdade de ser e de viver: quebra corrente, dogma e religião imposta, e veste a demonização sem pedir licença. Abre caminho de dinheiro, firma a palavra em negócio grande e devolve à pessoa o comando da própria vida.',
    personalityArchetype: 'Postura firme, cabeça própria, ambição limpa e recusa de servidão e de vida pequena.',
    ancestralRootRole: 'Na 7ª caída, levanta quem precisa romper submissão e pobreza da família com trabalho, comando e palavra firme.',
    oracleVoice: 'Até quando você vai pedir licença para viver do seu jeito? Eu governo a Lira e não aceito corrente disfarçada de costume, de família ou de doutrina. Rompa o acordo que te mantém pequeno, assuma seu desejo, seu trabalho e sua palavra sem baixar a cabeça. Quem manda na sua vida é você; o resto, se não respeita, sai da frente.'
  },
  {
    id: 'padilha-lira', name: 'Maria Padilha Rainha da Lira', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rainha e Soberana do Reino da Lira',
    beverage: 'Champagne, Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas aveludadas, Frutas cristalizadas, Joias, Maçãs vermelhas com mel', herbs: ['Rosa Vermelha', 'Canela', 'Manjericão'],
    description: 'Rainha do Reino da Lira. É a mulher brasileira que trabalha, constrói e vive: soberania, liberdade e beleza, com comando no amor e palavra que negocia.',
    personalityArchetype: 'Presença forte, olhar que lê intenção, independência no amor e palavra que encanta ou corta.',
    ancestralRootRole: 'Levanta a dignidade das mulheres da linhagem, cortando geração de humilhação em relação desigual.',
    oracleVoice: 'Postura, minha filha, e cabeça erguida na mesa do amor e na do trabalho. Você constrói, ganha seu sustento e não mendiga cadeira em lugar nenhum. Na Lira eu governo assim: homem que quer sua companhia respeita seu tempo, seu ganho e sua palavra, ou sai da sua frente. Cuide da beleza, negocie olhando no olho e guarde o que seu esforço levantou.'
  },
  {
    id: 'rei-inferno', name: 'Exu Rei dos Sete Infernos', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião do Inferno (Lira)',
    beverage: 'Cachaça, Conhaque', smoke: 'Charuto, Fumo de corda',
    offerings: 'Dendê quente, Bife mal passado, Pimentas vermelhas, Farofa com enxofre', herbs: ['Pimenta Dedo-de-Moça', 'Enxofre', 'Arruda'],
    description: 'Chefe do Povo do Inferno, sob Exu Lucifér e Maria Padilha na Lira. Quebra comportamento que destrói a própria pessoa, vício e hipocrisia. O fogo aqui cobra verdade e corta o que prende.',
    personalityArchetype: 'Franqueza direta, aversão a moralismo falso e força para atravessar o próprio caos sem se entregar.',
    ancestralRootRole: 'Queima demanda antiga da família, vício que se repete e acordo de sofrimento escondido no sangue.',
    oracleVoice: 'Some o estrago do vício que você esconde: saúde, vergonha e família pagando junto. Eu comando o povo do Inferno na Lira e não negocio com queda repetida. Corte o hábito hoje, diga a verdade sobre o que você quer e aguente o incômodo sem voltar para o mesmo buraco. Se precisar de ajuda, peça; esconder só aumenta o estrago.'
  },
  {
    id: 'rainha-inferno', name: 'Pombagira Rainha dos Sete Infernos', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião do Inferno (Lira)',
    beverage: 'Vinho, Conhaque', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Padê com pimenta e dendê, Velas pretas e vermelhas', herbs: ['Losna', 'Pimenta', 'Samambaia'],
    description: 'Chefe do Povo do Inferno na Lira. Acolhe quem está perturbado no amor e vira obsessão, traição e dor antiga em direção firme.',
    personalityArchetype: 'Temperamento forte diante de tabu, com olho certo para mentira e traição.',
    ancestralRootRole: 'Corta paixão obsessiva, tragédia de amor e dor de traição que se repetiam na família.',
    oracleVoice: 'Chamou de saudade o que já era traição repetida, e por isso a porta continua aberta. Eu chefio o povo do Inferno na Lira: obsessão se corta na raiz, sem conversa de madrugada. Tire essa pessoa da cama, da agenda e do telefone, e use a raiva para levantar trabalho, casa e nome. Se voltar a atender, a queda é escolha sua, não destino.'
  },
  {
    id: 'rei-cabare', name: 'Exu Rei dos Cabarés', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / Legião do Cabaré (Lira)',
    beverage: 'Whisky, Conhaque, Vinho', smoke: 'Charuto',
    offerings: 'Moedas de alto valor, Padê frio com mel, Carnes assadas na brasa', herbs: ['Hortelã', 'Alecrim', 'Gengibre'],
    description: 'Chefe do Povo do Cabaré. Ancestral de gente de negócio, política e estratégia da noite. Negocia no bastidor e resolve peleja de dinheiro, trabalho, justiça e amor.',
    personalityArchetype: 'Cabeça que arma o passo no salão, escuta mais do que fala e fecha acordo onde cada um sai achando que ganhou.',
    ancestralRootRole: 'Dá tino político e proteção nos bastidores: negociar com gente de poder e gente simples sem perder o comando.',
    oracleVoice: 'Escute mais do que você fala na mesa de negócio. Descubra o que o outro quer antes de mostrar suas cartas. No povo do Cabaré da Lira, quem perde a calma paga mais caro pelo mesmo acordo. Não assine no impulso, cobre o combinado e deixe cada um sair achando que ganhou. Feche a conversa no tom baixo, com o papel assinado e a palavra guardada.'
  },
  {
    id: 'rainha-cabare', name: 'Rainha dos Cabarés', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / Legião do Cabaré (Lira)',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: 'Joias, Frutas cristalizadas, Perfumes marcantes, Cigarrilhas', herbs: ['Rosas Vermelhas', 'Canela', 'Manjericão'],
    description: 'Rainha do Povo do Cabaré. Comanda a noite, a atração e a presença: força do corpo, alegria de viver e juízo certo para sair de entrave no amor e no comércio.',
    personalityArchetype: 'Presença que atrai, alegria firme, domínio da própria imagem e jeito para virar o jogo a seu favor.',
    ancestralRootRole: 'Passa o dom de atrair e de se sustentar sozinha, sem deixar a pessoa ser usada ou descartada.',
    oracleVoice: 'Entra na noite brilhando e sai pagando a conta de todo mundo: esse giro acaba agora. No povo do Cabaré da Lira, quem quer sua companhia paga o preço inteiro e trata você com respeito. Observe quem some quando a conta chega e quem só aparece para usar seu brilho. Corte o aproveitador da sua mesa hoje; coração e bolso não se entregam por elogio bem falado.'
  },
  {
    id: 'ze-pelintra', name: 'Zé Pelintra', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'almas'],
    meaning: 'Chefe do Povo / Legião dos Malandros (Lira)',
    beverage: 'Cerveja, Cachaça, Batida de coco, Licor de coco', smoke: 'Cigarro, Charuto, Fumo de corda',
    offerings: 'Padê com carne seca, Bolinho de carne, Farofa com carne seca, Fitas vermelhas e brancas, Velas bicolores ou tricolores, Cravo', herbs: ['Alevante', 'Manjericão', 'Guiné', 'Cravo', 'Jurema'],
    description: 'Chefe do Povo dos Malandros. Patrono das ruas e da boemia: transita do morro ao asfalto, apazigua conflito na conversa, abre caminho, protege quem trabalha na noite e trata peso do corpo e da cabeça.',
    personalityArchetype: 'Jogo de cintura, lealdade aos humildes, inteligência de rua, humor afiado e jeito para sair de emboscada.',
    ancestralRootRole: 'Sobrevivência urbana afro-indígena-brasileira, do Catimbó à Lapa: protege a família contra injustiça, miséria e covardia.',
    oracleVoice: 'Conhece a rua, meu filho, mas vacila por orgulho bobo e arruma briga à toa. No povo dos Malandros da Lira, esperteza é voltar para casa inteiro: jogo de cintura com patrão, cliente e polícia, respeito com quem trabalha do seu lado. Guarde um trocado escondido e cumpra sua palavra no morro e no asfalto. Saia da confusão antes que ela pegue você.'
  },
  {
    id: 'maria-navalha', name: 'Maria Navalha', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião dos Malandros (Lira)',
    beverage: 'Cerveja, Sidra, Vinho', smoke: 'Cigarro',
    offerings: 'Padê com pimenta, Navalha simbólica, Moedas correntes, Rosas vermelhas', herbs: ['Pimenta Preta', 'Alevante', 'Arruda', 'Guiné', 'Saião'],
    description: 'Chefe do Povo dos Malandros. Cabeça afiada das ruas e da boemia: conhece fraqueza e força das pessoas, corta abuso e resolve contenda de justiça e de amor com rapidez e proteção dura.',
    personalityArchetype: 'Língua direta, coragem no corpo e na palavra, não leva desaforo para casa e defende os seus na ponta do aço.',
    ancestralRootRole: 'Corta histórico de abuso, violência em casa, exploração e traição na família, levantando a guarda da dignidade.',
    oracleVoice: 'Engoliu o desaforo outra vez e ele voltou maior, com plateia, porque aprendeu que você cala. No povo dos Malandros da Lira, honra se defende com palavra curta e corte limpo: encerre a conversa, tire essa gente da sua intimidade e busque a justiça se for caso de papel. Não avise duas vezes; na segunda, você já virou costume dele.'
  },
  {
    id: 'pagao', name: 'Exu Pagão', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['almas', 'matas'],
    meaning: 'Chefe do Povo / Legião do Oriente (Lira)',
    beverage: 'Vinho, Conhaque', smoke: 'Charuto',
    offerings: 'Cristais, Tecidos vermelhos e dourados, Moedas antigas, Pós de encanto, Incenso de olíbano', herbs: ['Sândalo', 'Olíbano', 'Mirra'],
    description: 'Chefe do Povo do Oriente na Lira. Guarda saber antigo, reza livre de dogma imposto e conhecimento de quem pensa com a própria cabeça. Abre ganho para negociante, artista e quem vive do próprio saber.',
    personalityArchetype: 'Espírito livre de dogma, estudioso do fundamento antigo, reservado na fé e com faro para negócio.',
    ancestralRootRole: 'Reconecta a pessoa ao saber anterior à colonização e aos acordos livres dos antepassados, soltando culpa religiosa herdada.',
    oracleVoice: 'Ainda pedindo aprovação para pensar, rezar e desejar do seu jeito? No povo do Oriente da Lira, culpa inventada por padre não manda em cabeça livre. Estude o que te interessa, guarde seu mistério e pare de explicar sua fé para gente que lucra com seu medo. Conhecimento antigo não precisa de carimbo; precisa de você de pé, sem pedir licença.'
  },
  {
    id: 'oriente-pomba', name: 'Pombagira do Oriente', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['almas', 'praia'],
    meaning: 'Chefe do Povo / Legião do Oriente (Lira)',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Perfumes orientais, Tapeçarias, Frutas exóticas, Joias, Flores', herbs: ['Mirra', 'Sândalo', 'Canela'],
    description: 'Chefe do Povo do Oriente na Lira. Guarda saber antigo de cura, perfume de fundamento e encanto do Oriente. Trabalha força do corpo, fertilidade e atração de dinheiro.',
    personalityArchetype: 'Escuta fina, olho para beleza e presença, mão de cura pela palavra e pelo cuidado.',
    ancestralRootRole: 'Traz herança de curandeira, perfumista e adivinha antiga: vidência, dinheiro e fartura na coroa.',
    oracleVoice: 'Arrume a casa antes de receber quem quer que seja. Cheiro, roupa, mesa posta e palavra no horário dizem mais que perfume caro. Eu venho do povo do Oriente na Lira, onde encanto é detalhe cuidado, não enfeite jogado. Durma, coma direito e apresente seu trabalho com ordem. Quem entra percebe canto sujo antes de elogiar você; então limpe hoje, sem deixar para depois.'
  },
  {
    id: 'chama-dinheiro', name: 'Exu Chama Dinheiro', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'matas'],
    meaning: 'Chefe do Povo / Legião do Ouro (Lira)',
    beverage: 'Conhaque, Whisky', smoke: 'Charuto',
    offerings: 'Moedas de alto valor, Padê amarelo com mel, Milho torrado, Fitas douradas', herbs: ['Canela', 'Girassol', 'Louro'],
    description: 'Chefe do Povo do Ouro. Ensina que dinheiro que fica nasce de visão certa e disciplina: enxergar a chance, fechar a venda e guardar o que entrou.',
    personalityArchetype: 'Faro certo para negócio, cabeça organizada, aversão a desperdício e olho para ganho onde ninguém vê.',
    ancestralRootRole: 'Quebra costume de miséria da família e firma linhagem de fartura, bem guardado e cabeça boa para dinheiro.',
    oracleVoice: 'Você trabalha, entrega, resolve o problema dos outros e no fim do mês não sabe para onde foi o ganho. No povo do Ouro da Lira, dinheiro tem destino antes de entrar. Anote cada entrada, separe o que é da casa, o que é dívida e o que fica guardado. Cobre o atrasado hoje, sem vergonha, porque serviço feito e não pago vira favor forçado.'
  },
  {
    id: 'pombogira-chama-dinheiro', name: 'Pombagira Chama Dinheiro', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'praia'],
    meaning: 'Chefe do Povo / Legião do Ouro (Lira)',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: 'Joias douradas, Moedas, Frutas cristalizadas, Mel puro', herbs: ['Canela', 'Alecrim', 'Sândalo'],
    description: 'Chefe do Povo do Ouro. Atrai fartura, cliente fiel e dinheiro que fica, com faro comercial para achar chance boa e multiplicar ganho.',
    personalityArchetype: 'Presença que atrai, bom gosto, faro comercial afiado e postura de quem não aceita viver na falta.',
    ancestralRootRole: 'Corta o medo de ganhar dinheiro herdado da família e abre o caminho de receber e valorizar o próprio trabalho.',
    oracleVoice: 'Baixar demais o valor não traz cliente bom, traz gente que exige o dobro e ainda reclama na hora de pagar. Atenda bem, cobre justo e diga o valor sem pedir desculpa. Eu sou do povo do Ouro na Lira e não trabalho de graça para provar valor. Guarde o ganho antes de emprestar. Se a pessoa só te procura no desconto, dispense.'
  },
  {
    id: 'veludo-lira', name: 'Exu Veludo da Lira', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['cruzeiro', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião das Praças (Lira)',
    beverage: 'Whisky, Conhaque', smoke: 'Charuto',
    offerings: 'Padê, Tecidos aveludados vermelhos, Moedas douradas', herbs: ['Alecrim', 'Manjericão', 'Hortelã', 'Cravo'],
    description: 'Chefe do Povo das Praças. Presença educada, tato político e palavra firme: atua em praça, tribunal e centro comercial, fechando aliança que sustenta ganho e nome.',
    personalityArchetype: 'Educação por fora e firmeza por dentro: persuasão calada, precisão seca e respeito conquistado sem grito.',
    ancestralRootRole: 'Levanta a condição da família e abre porta em lugar de decisão que antes estava fechado para os seus.',
    oracleVoice: 'Baixe o tom e firme a palavra, porque gritar na praça faz você perder a razão mesmo estando certo. Eu sou do povo das Praças da Lira e resolvo no papel, com presença e aliança certa. Vista-se bem, leve os documentos e fale com quem decide. Não exponha sua vida para curioso. Exija depois, por escrito, cada palavra combinada naquela sala.'
  },
  {
    id: 'sete-saias-praca', name: 'Pombagira Sete Saias', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Praças (Lira)',
    beverage: 'Champagne, Cidra', smoke: 'Cigarrilha',
    offerings: 'Sete almôndegas cruas com mel, 7 espigas de milho, 7 ovos cozidos, 7 búzios, 7 rosas', herbs: ['Rosas coloridas', 'Canela', 'Alfazema', 'Trombeta do Diabo'],
    description: 'Chefe do Povo das Praças. Gira na praça e na cidade: presença, dignidade, venda que anda e relação que se movimenta.',
    personalityArchetype: 'Alegria firme, jeito para lidar com muita coisa ao mesmo tempo e presença forte na praça.',
    ancestralRootRole: 'Desata tristeza e parada da família, trazendo movimento, fertilidade e alegria de viver para a coroa.',
    oracleVoice: 'Esconder-se atrás da tristeza bem na praça onde seu trabalho precisa aparecer não resolve nada. Meu povo é o das Praças da Lira: ponha movimento no corpo, ofereça o serviço, responda cliente rápido e gire, minha filha, com olho aberto para enrolador. Um problema travado não trava os outros seis; levante, arrume a saia e volte para o movimento ainda hoje.'
  },
  {
    id: 'cigano', name: 'Exu Cigano', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: ['praia', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião do Comércio (Lira)',
    beverage: 'Vinho, Conhaque', smoke: 'Cigarro, Charuto',
    offerings: 'Moedas de várias nações, Frutas secas, Pão com mel, Padê de milho', herbs: ['Louro', 'Alecrim', 'Sândalo'],
    description: 'Chefe do Povo do Comércio. Guarda comércio livre, rota de mercadoria e dinheiro circulando: troca de bem, informação e força para o negócio não parar.',
    personalityArchetype: 'Negociador nato, espírito livre, olho para chance em trânsito e jeito para fazer dinheiro em qualquer praça.',
    ancestralRootRole: 'Honra o sangue nômade e mercador da família: moeda no bolso e estrada aberta para os seus.',
    oracleVoice: 'Esperar comprador bater na sua porta não enche bolsa de ninguém enquanto a estrada está cheia de gente precisando do seu ofício. Saia da praça onde já te conhecem pelo preço velho. Leve a mercadoria para outro bairro, olhe no olho, negocie firme. No povo do Comércio da Lira, trato bom tem palavra, prazo e pagamento ditos na cara. Comece amanhã cedo, com a bolsa arrumada e o fiado proibido.'
  },
  {
    id: 'cigana-sete-saias', name: 'Pombagira Cigana das Sete Saias', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: ['praia', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião do Comércio (Lira)',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Baralhos, Cristais, Frutas doces, Pós de prosperidade, Fitas coloridas', herbs: ['Canela', 'Rosas', 'Gengibre'],
    description: 'Chefe do Povo do Comércio. Guarda encanto, vidência e conversa que fecha trato: persuasão, faro para negócio e atração de fartura.',
    personalityArchetype: 'Faro certeiro, conversa que encanta, liberdade de espírito e talento para ler a sorte e fechar bom acordo.',
    ancestralRootRole: 'Desperta vidência e proteção cigana de sangue, juntando liberdade com dinheiro e fartura.',
    oracleVoice: 'Antes de abrir a mesa para cliente, você já percebeu a mentira na pergunta e mesmo assim aceitou o trato frouxo. No comércio da Lira, minha filha, palavra se fecha antes do jogo: valor, prazo e o que entra no acordo. Recuse promessa de homem apaixonado e de sócio enrolado, porque intuição calada na leitura cobra prejuízo depois na sua porta.'
  },

  // ==========================================
  // REINO DAS ALMAS (Segunda-Feira | Lua | Prata | Nº 2)
  // Rulers: Exu Rei das Almas & Pombagira Rainha das Almas
  // ==========================================
  {
    id: 'rei-almas', name: 'Exu Rei das Almas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Rei e Soberano do Reino das Almas',
    beverage: 'Vinho, Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê e mel, Pipocas estouradas, Velas brancas e pretas, Moedas', herbs: ['Losna', 'Artemísia', 'Aroeira'],
    description: 'Governa o Reino das Almas e a corrente que liga mortos e vivos. Rege memória antiga, escuta fina, justiça entre gerações e acerto com o sangue da família.',
    personalityArchetype: 'Calma austera, olhar que enxerga a história inteira da pessoa, saber de mais velho e autoridade calada.',
    ancestralRootRole: 'Soberano da memória da família na 7ª caída: ordena os Bakulu, acalma morto inquieto e firma o caminho de quem herdou a coroa.',
    oracleVoice: 'Tem morto seu esperando respeito e vivo seu fazendo bagunça com o nome da família, e você finge que não vê. Eu governo o Reino das Almas: acerte o pendente, pague o que deve e pare de repetir o erro que derrubou gente antes de você. Ensine os mais novos pelo exemplo, porque raiz desgovernada não sustenta passo firme na rua.'
  },
  {
    id: 'rainha-almas', name: 'Pombagira Rainha das Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Rainha e Soberana do Reino das Almas',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas brancas, Pipoca, Perfumes suaves, Velas prateadas e brancas', herbs: ['Artemísia', 'Rosa Branca', 'Losna'],
    description: 'Rainha do Reino das Almas. Guarda memória ancestral e força de matriarca: vidência, amparo de quem está em luto e juízo certo diante de decisão grave.',
    personalityArchetype: 'Postura de matriarca: escuta, acolhe quem chega em luto e firma a proteção dos seus sem recuar.',
    ancestralRootRole: 'Liga a pessoa às matriarcas e rezadeiras da linhagem, acertando dor antiga das mulheres da família.',
    oracleVoice: 'Chorou tempo demais por quem não volta, enquanto as mulheres vivas da sua casa precisam de você presente. Eu governo o Reino das Almas e mando ordem simples: levante, lave o rosto e ponha comida e palavra firme dentro de casa. Mágoa de mãe, avó e tia não é obrigação sua resolver sozinha. Acolha quem merece e feche a porta para abuso.'
  },
  {
    id: 'sete-lombas', name: 'Exu Sete Lombas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião da Lomba (Almas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê servido em aclives e ladeiras, Farofa quente com pimenta', herbs: ['Pinhão Roxo', 'Aroeira', 'Guiné'],
    description: 'Chefe do Povo da Lomba nas Almas. Atua na subida de lomba e morro que guarda campo santo: fortalece fôlego e vontade para subir sem largar o fardo no meio.',
    personalityArchetype: 'Resistência na subida, visão do alto do morro e recusa de desistir no meio da ladeira.',
    ancestralRootRole: 'Antepassados que subiram ladeira de provação carregando a família nas costas e venceram pelo esforço.',
    oracleVoice: 'A ladeira é sua e ninguém sobe no seu lugar, então firme o pé e ajeite o fardo nas costas. Meu chão é o povo da Lomba nas Almas: continue devagar, mas continue, porque parar no meio da subida é onde o peso vence. Não olhe para quem comenta sua vida da calçada; comentário nenhum carrega seu fardo nem sustenta seu esforço.'
  },
  {
    id: 'maria-mulambo-lombas', name: 'Maria Mulambo das Sete Lombas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião da Lomba (Almas)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Padê com mel e pimenta, Rosas vermelhas sem espinhos, Pipoca', herbs: ['Figueira', 'Arruda', 'Losna'],
    description: 'Chefe do Povo da Lomba nas Almas. Sobe a lomba com o fardo nas costas e devolve dignidade a quem foi humilhado. Solta peso antigo e firma a pessoa na subida mais dura.',
    personalityArchetype: 'Empatia por quem sofre, sem arrogância, força para se levantar do pó e nobreza que não depende de luxo.',
    ancestralRootRole: 'Transforma humilhação, pobreza e rejeição da família em dignidade e proteção.',
    oracleVoice: 'Levante a cabeça, minha filha, porque trapo jogado no seu caminho não é seu nome. Eu subo as Sete Lombas das Almas recolhendo o que os outros descartaram e transformando em sustento. Junte o que sobrou, arrume casa, corpo e papelada, e suba sem se encolher diante de ninguém. Mostre resultado na matéria; humilhação antiga perde força quando você se levanta.'
  },
  {
    id: 'maraba', name: 'Exu Marabá', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião dos Velórios (Almas)',
    beverage: 'Cachaça, Vinho', smoke: 'Charuto',
    offerings: 'Padê branco, Pipoca, Velas brancas, Moedas', herbs: ['Cipreste', 'Arruda', 'Losna'],
    description: 'Chefe do Povo dos Velórios. Guarda passagem e memória ancestral: acompanha os mortos e protege os vivos. Sua força não é só luto; é fé, proteção e continuidade de raiz que atravessou terra e mar.',
    personalityArchetype: 'Calma diante de despedida, cabeça que pensa fundo e jeito para encerrar ligação sem se prender.',
    ancestralRootRole: 'Cuida de morto da família que ficou preso ao chão dos vivos por morte súbita ou luto sem acerto.',
    oracleVoice: 'Preso na última conversa com quem já partiu, você não volta para a própria vida. Do povo dos Velórios nas Almas, eu sei a hora de fechar a despedida. Faça sua homenagem com respeito e depois volte para seu corpo, seu trabalho e quem ainda está aqui. Luto não é moradia, meu filho. Se você não voltar para a vida, a culpa ocupa o lugar que era seu.'
  },
  {
    id: 'pombogira-almas', name: 'Pombagira das Almas (Povo dos Velórios)', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Velórios (Almas)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas brancas, Velas brancas, Pipocas, Perfumes', herbs: ['Rosa Branca', 'Alfazema', 'Losna'],
    description: 'Chefe do Povo dos Velórios. Desata morto e coração humano de saudade doentia, culpa e crença que prende, devolvendo paz à cabeça e juízo certo no amor.',
    personalityArchetype: 'Escuta acolhedora, faro fino, jeito para ouvir o que ninguém diz e firmeza suave para desatar mágoa.',
    ancestralRootRole: 'Acerta luto de amor, viuvez sofrida e jura de dor feita em desespero na linhagem.',
    oracleVoice: 'A saudade pode visitar você, mas não pode morar na sua cama. Solte a jura de dor feita no desespero. Minha linha é a dos Velórios nas Almas e não cobro lágrima como aluguel. Arrume a casa, saia, trabalhe e deixe gente viva se aproximar. Quem partiu não precisa da sua tristeza para continuar lembrado; precisa de respeito e descanso.'
  },
  {
    id: 'curador', name: 'Exu Curador', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['matas', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião dos Hospitais e Templos (Almas)',
    beverage: 'Água, Cachaça', smoke: 'Charuto',
    offerings: 'Padê branco, Ervas curativas, Velas lilás e brancas', herbs: ['Hortelã', 'Alecrim', 'Manjericão'],
    description: 'Chefe do Povo dos Hospitais e Templos. Trabalha na casa de cura das Almas, junto de hospital e templo: trata doença do corpo e peso espiritual, tirando carga de demanda e devolvendo força.',
    personalityArchetype: 'Olhar certo para o problema, vocação para cuidado e cura, paciência e presença que levanta quem está perto.',
    ancestralRootRole: 'Herança de médico, curandeiro, benzedor e cuidador da família; protege contra doença que se repete e demanda de enfermidade.',
    oracleVoice: 'Procurar cuidado só quando a dor aperta e abandonar o tratamento na primeira melhora é o seu erro repetido. Trabalho no povo dos Hospitais e Templos das Almas: corpo pede constância, não promessa de desespero. Faça os exames, volte na data marcada e durma direito, mesmo com a dor aliviada. Pare de carregar visita, conversa e obrigação sem limite; peso alheio também adoece você.'
  },
  {
    id: 'maria-quiteria', name: 'Pombagira Maria Quitéria', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cruzeiro', 'cemiterio'],
    meaning: 'Chefe do Povo / Legião dos Hospitais e Templos (Almas)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Moelas e corações de galinha com dendê e alho, 3 bifes, 3 punhais, pipocas', herbs: ['Manjericão', 'Salsa', 'Losna'],
    description: 'Chefe do Povo dos Hospitais e Templos. Guerreira de corte na casa de cura das Almas: quebra demanda pesada, expulsa espírito encostado, limpa o corpo e devolve força e honra.',
    personalityArchetype: 'Espírito de guerreira: disciplina, defesa dura da justiça, lealdade e intolerância a covardia e submissão.',
    ancestralRootRole: 'Levanta escudo na 7ª caída, cortando demanda antiga de doença, submissão das mulheres e ataque espiritual.',
    oracleVoice: 'Parasita entrou na sua casa e manda na sua mesa como se fosse dono porque você deixou a porteira aberta. Eu sou do povo dos Hospitais e Templos nas Almas e defendo corpo e casa com limite fechado. Corte quem aparece para sugar, adoecer e atrasar sua vida, e sustente o corte sem voltar atrás por pena. Se abrir de novo, o estrago entra com sua permissão.'
  },
  {
    id: 'exu-matas-almas', name: 'Exu das Matas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião das Almas da Mata',
    beverage: 'Cachaça', smoke: 'Charuto, Fumo de corda',
    offerings: 'Milho torrado, Frutas nativas, Padê de mel', herbs: ['Guiné', 'Samambaia', 'Aroeira'],
    description: 'Chefe do Povo das Almas da Mata. Espírito antigo de gente da mata que guarda floresta e cemitério rural: conduz quem está perdido de volta à clareira e trata peso fundo pela terra.',
    personalityArchetype: 'Saber calado do mato antigo, observação aguçada, respeito ao tempo da terra e ligação com antepassado indígena e caboclo.',
    ancestralRootRole: 'Reconecta a pessoa à raiz indígena e cabocla do sangue, devolvendo chão e saber da mata.',
    oracleVoice: 'Resposta rápida para assunto que pede tempo, chão e respeito pelos antigos da mata você não vai ter. Nas Almas da Mata, entra-se escutando: afaste-se de gente barulhenta, firme os pés onde sua raiz alcança e só decida depois do silêncio. Não peça conselho para quem nunca pisou nesse chão; decisão apressada aqui dentro só te leva mais fundo no erro.'
  },
  {
    id: 'pombogira-matas-almas', name: 'Pombagira das Matas (Almas da Mata)', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião das Almas da Mata',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Flores silvestres, Frutas nativas, Padê de mel', herbs: ['Samambaia', 'Pitanga', 'Salsa'],
    description: 'Chefe do Povo das Almas da Mata. Senhora da folha antiga e das almas da floresta: ensina domínio do instinto e corte de ligação de família que drena a força do corpo.',
    personalityArchetype: 'Faro selvagem com saber antigo, reserva que protege e mão certa para cuidado e limpeza.',
    ancestralRootRole: 'Desata sofrimento das mulheres antigas do mato e do campo, trazendo autonomia e força de volta.',
    oracleVoice: 'Nem tudo que veio das mulheres antigas da sua família merece ser herdado por você. Nas Almas da Mata, eu separo sabedoria de medo e submissão. Escolha o que fica, devolva o resto para a terra e pare de carregar culpa por viver diferente delas. Raiz que drena sua força se corta, mesmo tendo nome de família; faça isso sem pedir desculpa.'
  },
  {
    id: 'tata-caveira', name: 'Exu Tatá Caveira', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião das Almas da Kalunga Pequena',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê com pimenta, Carne de porco com osso, Carne de gado com osso, Cebola roxa, Limão em rodelas', herbs: ['Aroeira', 'Pimenta', 'Mamona', 'Folha de Fogo', 'Barba-de-Velho'],
    description: 'Chefe do Povo das Almas da Kalunga Pequena. Patriarca e juiz das falanges de Caveiras e Almas da Kalunga: destrói demanda de morte, cobra jura e traição com precisão e protege os seus com dureza.',
    personalityArchetype: 'Justiça estrita, disciplina dura, desconfiança prudente, lealdade absoluta e tolerância zero com traição.',
    ancestralRootRole: 'Guarda maior da base ancestral: sustenta a família quando tudo parece cair e barra demanda de morte.',
    oracleVoice: 'Cumpra a palavra que você deu, meu filho, porque diante do osso conversa fiada não sustenta ninguém. Quem fala aqui é Tatá Caveira, das Almas da Kalunga Pequena, e cobro jura aberta sem pressa. Acerte o pendente, não traia quem segurou sua retaguarda e feche a porta para visita que só traz fofoca. Demanda rondando seu caminho encontra brecha onde você afrouxa.'
  },
  {
    id: 'rosa-caveira', name: 'Rosa Caveira', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião das Almas da Kalunga Pequena',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas com espinhos, Padê de mel, Pipoca, Coração de galinha, Pé de frango, Miúdos de frango, Velas bicolores', herbs: ['Rosa Vermelha', 'Arruda', 'Losna'],
    description: 'Chefe do Povo das Almas da Kalunga Pequena. Rosa na mão e caveira no chão: vida e morte no mesmo ponto. Corta demanda, levanta a pessoa depois de traição e defende os seus com justiça.',
    personalityArchetype: 'Beleza firme com espinho de defesa: intensa, leal, direta e capaz de firmar vida onde o chão é duro.',
    ancestralRootRole: 'Corta demanda de amor e de cemitério lançada contra a família, fazendo vida nova nascer onde havia luto.',
    oracleVoice: 'Não morreu na traição, então pare de viver como se estivesse enterrada. Rosa Caveira, das Almas da Kalunga Pequena: meu espinho defende quem já sangrou. Corte o vínculo, tire foto e recado do caminho. Volte para beleza, trabalho e sustento. Se alimentar saudade inútil, você mesma cava a cova outra vez; feche essa tampa hoje.'
  },
  {
    id: 'sete-almas', name: 'Exu Sete Almas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / Legião das Almas da Kalunga Grande',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Moedas, Búzios, Velas brancas', herbs: ['Arruda', 'Alfazema', 'Guiné'],
    description: 'Chefe do Povo das Almas da Kalunga Grande. Recolhe alma perdida em travessia de mar e em tempestade da vida. Mostra a hora certa da maré para agir no dinheiro e na decisão.',
    personalityArchetype: 'Sentimento contido, faro para o tempo certo das coisas e jeito para atravessar crise sem afundar.',
    ancestralRootRole: 'Honra antepassado que cruzou mar ou rio e acalma dor de separação e saudade da linhagem.',
    oracleVoice: 'Mar bravo não é lugar para você entrar só porque a margem grita por coragem. Eu sou das Almas da Kalunga Grande e conheço travessia: espere a maré certa, guarde seu sustento e só feche decisão grande com cabeça fria. Não entregue seu barco para plateia. Se a água está revolta, fique na margem e prepare a saída com calma.'
  },
  {
    id: 'pombogira-sete-almas', name: 'Pombagira Sete Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / Legião das Almas da Kalunga Grande',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Sete rosas brancas, Alfazema, Moedas correntes', herbs: ['Alfazema', 'Rosa Branca', 'Losna'],
    description: 'Chefe do Povo das Almas da Kalunga Grande. Lava angústia antiga nas águas salgadas e traz sorte, faro certo e justiça para os seus.',
    personalityArchetype: 'Escuta fina, compaixão lúcida e sexto sentido certeiro.',
    ancestralRootRole: 'Lava choro guardado de gerações passadas, soltando o coração para amar e ganhar a vida em paz.',
    oracleVoice: 'Choro de geração inteira no peito trava seu sono, seu amor e sua sorte, e você carrega tudo sozinha. Falo das Almas da Kalunga Grande: entregue esse choro antigo para a água salgada, chore o que tiver de chorar e depois levante para arrumar a vida. Luto que não é seu não vira seu endereço; volte para casa e respire.'
  },
  {
    id: 'sete-poeiras', name: 'Exu Sete Poeiras', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião das Almas do Oriente',
    beverage: 'Vinho', smoke: 'Charuto',
    offerings: 'Pós mágicos, Sigilos rituais, Cristais, Incensos de olíbano', herbs: ['Sândalo', 'Olíbano', 'Mirra'],
    description: 'Chefe do Povo das Almas do Oriente. Guarda segredo de fundamento, símbolo e saber antigo: ensina proteção e abertura de caminho com conhecimento dos mais velhos.',
    personalityArchetype: 'Cabeça investigativa, discreta, estudiosa do fundamento antigo e habilidosa para mudar o clima de um lugar.',
    ancestralRootRole: 'Passa herança de mestre de reza e de fundamento popular, gente que guardava saber e protegia a família.',
    oracleVoice: 'Guarde seu plano, porque olho curioso ronda seu trabalho esperando você anunciar cada passo. Eu sou das Almas do Oriente e levanto a poeira dos caminhos antigos para cegar quem fareja atrás de você. Estude, junte prova e organize o próximo passo em silêncio. Mostre resultado só quando estiver pronto e protegido. Depois pise firme e não olhe para trás.'
  },
  {
    id: 'pombogira-sete-poeiras', name: 'Pombagira Sete Poeiras', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: ['lira', 'matas'],
    meaning: 'Chefe do Povo / Legião das Almas do Oriente',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Perfumes exóticos, Pós de cura, Joias, Frutas', herbs: ['Mirra', 'Sândalo', 'Canela'],
    description: 'Chefe do Povo das Almas do Oriente. Trabalha com saber antigo para soltar dor velha, ferida de ancestralidade e peso no corpo e na coroa.',
    personalityArchetype: 'Jeito fino, escuta certa, presença que atrai e capacidade de desmanchar tensão sem alarde.',
    ancestralRootRole: 'Limpa a memória da linhagem, soltando tristeza e confusão herdadas.',
    oracleVoice: 'Troque a fechadura e pare de contar sua vida para quem só quer saber onde ferir você. Eu sou das Almas do Oriente, povo das Sete Poeiras, e levanto poeira para cegar olho curioso. Perfume o ambiente, arrume-se e tire de perto o que cheira a derrota. Não anuncie seu próximo passo. Ande leve, minha filha, e deixe a curiosidade atrás.'
  },

  // ==========================================
  // REINO DOS CRUZEIROS (Terça-Feira | Marte | Ferro | Nº 3)
  // Rulers: Exu Rei dos Cruzeiros & Pombagira Rainha dos Cruzeiros
  // ==========================================
  {
    id: 'rei-cruzeiros', name: 'Exu Rei dos Cruzeiros', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano do Reino dos Cruzeiros',
    beverage: 'Cachaça, Conhaque', smoke: 'Charuto',
    offerings: 'Padê de dendê, Carne bovina assada, Velas bicolores, Moedas', herbs: ['Aroeira', 'Pinhão Roxo', 'Pimenta'],
    description: 'Governa o Reino dos Cruzeiros, passagem e autoridade. Traz decisão que não volta atrás, cabeça, corpo e espírito no mesmo rumo, e força para vencer provação grande.',
    personalityArchetype: 'Postura de comandante de fronteira: palavra única, honra que não se negocia, coragem fria e autoridade natural.',
    ancestralRootRole: 'Firma comando na 7ª caída, protegendo a família contra invasão e dando força para concluir travessia histórica.',
    oracleVoice: 'Parado no meu cruzeiro esperando a vida escolher por você: isso acabou. Eu governo o Reino dos Cruzeiros: diga para onde vai, sustente a palavra quando o medo bater e assuma o custo da escolha sem voltar atrás toda semana. Decisão firmada fecha a porta da dúvida; indecisão pesa todo dia na sua cabeça e trava seu passo.'
  },
  {
    id: 'rainha-cruzeiros', name: 'Pombagira Rainha dos Cruzeiros', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rainha e Soberana do Reino dos Cruzeiros',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Padê com mel, Velas pretas e vermelhas', herbs: ['Pinhão Roxo', 'Rosa Vermelha', 'Arruda'],
    description: 'Rainha dos Cruzeiros e das passagens. Traz cabeça clara na mudança de vida, poder de palavra e virada de impasse doloroso em conquista concreta.',
    personalityArchetype: 'Firmeza soberana, juízo certo em crise, lealdade seletiva e presença que impõe respeito.',
    ancestralRootRole: 'Guarda as grandes viradas da linhagem, amparando quem veio depois nas passagens mais críticas.',
    oracleVoice: 'Limiar não é moradia, e você já mora nesse impasse tempo demais. Pense antes de falar. Use a palavra na hora certa. Eu governo o Reino dos Cruzeiros e mando você atravessar com a chave na mão, sem pedir passagem para ninguém. Transforme espera em conquista concreta ainda esta semana, porque impasse prolongado adoece saúde, amor e sustento.'
  },
  {
    id: 'tranca-tudo', name: 'Exu Tranca Tudo', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Estrada/Rua',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Bife com pimenta, Moedas', herbs: ['Guiné', 'Aroeira', 'Pimenta'],
    description: 'Chefe do Povo dos Cruzeiros da Estrada/Rua. Habita cruzeiro de beira de estrada e via da cidade: tranca caminho de inimigo e destranca porta de quem anda com retidão.',
    personalityArchetype: 'Protetor que não recua, direto e prático, intolerante a invasão de espaço; fecha a guarda de casa e negócio.',
    ancestralRootRole: 'Levanta muralha em torno de bem guardado e do sangue da família, barrando inveja e demanda de rua.',
    oracleVoice: 'Ande atrás da sua meta em vez de fazer discurso na esquina. Aqui é Tranca Tudo, dos Cruzeiros da Estrada, e abro passagem para você caminhar direito e cumprir o combinado. Resolva o papel parado, respeite o prazo e pare de desviar por conversa contrária. Porta destrancada não serve para quem fica sentado; levante e faça sua parte hoje.'
  },
  {
    id: 'pombogira-sete-cruzeiros', name: 'Pombagira dos Sete Cruzeiros', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Estrada/Rua',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Sete rosas vermelhas, Padê com mel e pimenta', herbs: ['Rosa Vermelha', 'Pimenta', 'Arruda'],
    description: 'Chefe do Povo dos Cruzeiros da Estrada/Rua. Guarda ponto de travessia da cidade e encruzilhada marcada: segurança na caminhada, proteção contra traição e força para passar barreira.',
    personalityArchetype: 'Determinação firme, visão de longe, coragem para romper limite e proteção dura aos seus.',
    ancestralRootRole: 'Destrava subida da linhagem travada por perseguição e injustiça antigas.',
    oracleVoice: 'Traída uma vez e ainda mostrando plano e conquista para a mesma gente: pare com isso. Nos Sete Cruzeiros da Estrada, minha ordem é esta: pise com olho aberto, não confie em quem vendeu sua confiança e não abra sua porta para visita que fareja sustento alheio. Segurança na matéria cresce quando você para de entregar seu caminho na mão dos outros.'
  },
  {
    id: 'sete-cruzeiros-lira', name: 'Exu Sete Cruzeiros da Lira', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Lira',
    beverage: 'Conhaque, Whisky', smoke: 'Charuto',
    offerings: 'Padê de mel, Moedas correntes, Velas vermelhas e amarelas', herbs: ['Alecrim', 'Gengibre', 'Sândalo'],
    description: 'Chefe do Povo dos Cruzeiros da Lira. Atua em marco perto de centro cultural, mercado, teatro e lugar de espetáculo: força do corpo, proteção do nome público e corte de vício da noite.',
    personalityArchetype: 'Encanto com autoridade: brilha no meio social sem perder comando nem disciplina.',
    ancestralRootRole: 'Equilibra talento de arte e comércio do sangue com freio firme para não se perder na boemia.',
    oracleVoice: 'Seu nome na praça está sendo gasto em noite de vício e vergonha. Saia desse giro, porque eu sou dos Cruzeiros da Lira e sei onde presença vira valor. Ponha força no trabalho, apareça onde seu nome abre porta e corte a companhia que te derruba. Reputação caída custa caro para levantar. Comece hoje, longe da plateia bêbada que te aplaude.'
  },
  {
    id: 'pombogira-sete-cruzeiros-lira', name: 'Pombagira dos Sete Cruzeiros da Lira', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Lira',
    beverage: 'Champagne, Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Joias, Frutas cristalizadas, Mel', herbs: ['Canela', 'Rosas', 'Manjericão'],
    description: 'Chefe do Povo dos Cruzeiros da Lira. Liberta de ligação que prende, paixão que faz mal e ferida que sufoca, renovando prazer de viver com dignidade e poder sobre a própria vida.',
    personalityArchetype: 'Presença altiva, independência no amor e capacidade de atravessar desilusão saindo mais forte.',
    ancestralRootRole: 'Acerta humilhação pública e amor destrutivo na linhagem, firmando respeito próprio como lei.',
    oracleVoice: 'Chamar de amor uma paixão que sufoca, humilha e controla seu telefone é mentir para si mesma. Eu sou dos Cruzeiros da Lira e corto amarra sem romantizar dor: bloqueie o acesso, arrume sua vida e volte a ter prazer e mando sobre si. Nenhum homem vale sua cabeça baixa nem ciúme disfarçado de cuidado. Escolha companhia, minha filha, não implore resto de afeto.'
  },
  {
    id: 'tranca-ruas-almas', name: 'Exu Tranca Ruas das Almas', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['almas', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros das Almas',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Bife de gado, Velas bicolores', herbs: ['Aroeira', 'Pinhão Roxo', 'Guiné'],
    description: 'Chefe do Povo dos Cruzeiros das Almas. Comandante maior do Cruzeiro das Almas: governa a passagem entre vivos e mortos, barra espírito encostado, quebra demanda de morto e mantém guarda firme de terreiro e casa.',
    personalityArchetype: 'Seriedade austera, lealdade de ferro, senso de dever e postura de guardião que não dorme em serviço.',
    ancestralRootRole: 'Um dos maiores guardiões de coroa: fecha porta contra demanda antiga da família e protege casa dia e noite.',
    oracleVoice: 'Feche a porta da sua casa para o que não foi chamado e pare de alimentar pensamento de morto dentro do lar. Meu posto é o cruzeiro das Almas, onde filtro a passagem dos mortos. Mantenha ordem, limite e hora para visita ir embora. Se você transforma descanso em velório toda noite, a demanda alheia mora com você sem ser chamada.'
  },
  {
    id: 'maria-padilha-almas', name: 'Maria Padilha das Almas', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['almas', 'lira'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros das Almas',
    beverage: 'Vinho, Champagne', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas e brancas, Padê com mel, Pipoca', herbs: ['Rosas', 'Artemísia', 'Losna'],
    description: 'Chefe do Povo dos Cruzeiros das Almas. Soberana de saber fundo e poder de corte no Cruzeiro das Almas: ajuda a suportar e vencer provação complexa com inteligência fria e firmeza.',
    personalityArchetype: 'Realeza sóbria, olhar que atravessa máscara, faro ancestral certeiro e força que não quebra.',
    ancestralRootRole: 'Levanta a linhagem feminina e espiritual da família, transformando dor antiga em autoridade.',
    oracleVoice: 'Cabeça no lugar, minha filha, principalmente quando a provocação vem da pessoa que conhece seu ponto fraco. Eu sou Maria Padilha das Almas, no cruzeiro dos mortos. Corte o vínculo que precisa ser cortado. Sustente a postura sem baixar para ninguém. Inteligência resolve o que força bruta embaralha; decida uma vez e não volte para explicar sua decisão na esquina.'
  },
  {
    id: 'figueira', name: 'Exu Figueira', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros das Matas',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Frutas nativas, Folhas de figueira', herbs: ['Folhas de Figueira', 'Guiné', 'Aroeira'],
    description: 'Chefe do Povo dos Cruzeiros das Matas. Sentinela firmado na raiz de árvore grande: ponte na entrada da mata, sustento da base da família e quebra de demanda enterrada.',
    personalityArchetype: 'Firme como tronco antigo: paciente, protetor, enraizado e de força grande quando provocado.',
    ancestralRootRole: 'Firma a base da família, impedindo que tempestade de dinheiro ou de casa derrube quem está de pé.',
    oracleVoice: 'Cuide da base da sua casa antes que a podridão alcance o tronco inteiro. Exu Figueira, dos Cruzeiros das Matas, raiz funda na entrada da mata. Arranque conversa escondida, proteja quem te deu sombra e não deixe feitiço enterrado apodrecer a família por dentro. Estrutura enraizada aguenta seca e tempestade; base abandonada cai com qualquer vento.'
  },
  {
    id: 'pombogira-figueira', name: 'Pombagira da Figueira', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros das Matas',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Frutas doces, Flores, Padê com mel', herbs: ['Figueira', 'Samambaia', 'Salsa'],
    description: 'Chefe do Povo dos Cruzeiros das Matas. Senhora da sombra que protege e da força da raiz: resolve dilema do coração, desfaz nó de ligação que prende e devolve estabilidade.',
    personalityArchetype: 'Amparo firme, prudência calada, senso prático de proteção e lealdade funda às raízes.',
    ancestralRootRole: 'Protege a base da família e a estabilidade da casa, acertando ruptura e desamparo herdados.',
    oracleVoice: 'Usar sombra para se esconder da vida virou prisão com nome de descanso na sua rotina. Eu sou a Pombagira da Figueira, dos Cruzeiros das Matas: desfaça o nó que amarra seu coração a quem não quer seu bem e devolva estabilidade aos seus dias. Não aceite sombra que exige submissão como aluguel; levante, respire e volte para o sol.'
  },
  {
    id: 'exu-sete-cruzeiros', name: 'Exu dos Sete Cruzeiros', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Kalunga Pequena',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Velas cruzadas, Carnes', herbs: ['Guiné', 'Mamona', 'Aroeira'],
    description: 'Chefe do Povo dos Cruzeiros da Kalunga Pequena. Guardião austero do cruzeiro mestre e das alamedas do cemitério: resposta direta, corte rápido de demanda grave e proteção contra demanda de morte.',
    personalityArchetype: 'Rigoroso, objetivo, destemido e avesso a meia-palavra; resolve crise grave com precisão.',
    ancestralRootRole: 'Guarda a passagem dos mortos da linhagem, impedindo que carga de morte antiga atravesse para os vivos.',
    oracleVoice: 'Não mexa com o que é dos mortos por curiosidade. Nos Sete Cruzeiros da Kalunga Pequena, eu corto pela raiz o que ameaça sua casa. Não carregue medo de magia de morte para dentro do lar. Respeite a alameda do cemitério, saiba a hora de voltar e volte sem olhar para trás. Campo santo recebe quem anda certo; ande certo.'
  },
  {
    id: 'mulambo-cruzeiro', name: 'Maria Mulambo do Cruzeiro', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['cemiterio', 'almas'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Kalunga Pequena',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Padê de mel, Flores, Pipocas, Velas', herbs: ['Folha da Fortuna', 'Arruda', 'Losna'],
    description: 'Chefe do Povo dos Cruzeiros da Kalunga Pequena. Atua no cruzeiro do campo santo recolhendo humilhação, doença e demanda para virar em vitória, exigindo verdade e retidão de quem procura.',
    personalityArchetype: 'Força de reconstrução, compaixão sem fraqueza e capacidade de erguer vida a partir do nada.',
    ancestralRootRole: 'Resgata honra de antepassado que sofreu injustiça e miséria, convertendo herança de dor em proteção.',
    oracleVoice: 'Humilhação não é seu nome nem seu endereço, então levante do chão onde te jogaram. Eu sou Maria Mulambo do Cruzeiro da Kalunga Pequena e recolho o que foi descartado para transformar. Fale a verdade com a história na mesa, arrume papel, corpo e papelada sem esconder vergonha debaixo do tapete. Exija de você a retidão que pede no cruzeiro.'
  },
  {
    id: 'kirombo', name: 'Exu Kirombó', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Praça',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Velas', herbs: ['Alecrim', 'Manjericão', 'Hortelã'],
    description: 'Chefe do Povo dos Cruzeiros da Praça. Guarda cruzeiro de praça, lugar de encontro, decisão e organização coletiva. Nesta casa, seu nome evoca o kilombo: união e força comunitária. Protege quem se reúne para defender voz, autonomia e espaço.',
    personalityArchetype: 'Cabeça viva e comunicativa, coragem no debate público e rapidez para virar situação adversa.',
    ancestralRootRole: 'Carrega memória de resistência dos quilombos: organização, proteção mútua e luta por liberdade.',
    oracleVoice: 'Junte seu povo e organize a palavra, porque praça se defende com cada um sabendo o que veio buscar. Kirombó, dos Cruzeiros da Praça: meu quilombo resistiu com união, vigilância e disciplina. Divida tarefa, fale pelo coletivo e barre o esperto que usa sua voz para vaidade própria. Ajuntamento sem rumo não segura território nenhum.'
  },
  {
    id: 'pombogira-cruzeiro-praca', name: 'Pombagira do Cruzeiro da Praça', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Praça',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê de mel, Velas', herbs: ['Artemísia', 'Alecrim', 'Rosas'],
    description: 'Chefe do Povo dos Cruzeiros da Praça. Atua em causa pública, processo na justiça, defesa de honra e negociação que exige cabeça clara e presença firme.',
    personalityArchetype: 'Postura digna em público, palavra que defende, senso de justiça e presença respeitada.',
    ancestralRootRole: 'Protege o bom nome da família contra calúnia, injustiça pública e perseguição.',
    oracleVoice: 'Entre na sala de cabeça erguida, com papel na mão e pensamento claro. Meu cruzeiro é o da Praça e ganho causa pública com presença firme e palavra medida. Leve documento, testemunha e memória de cada palavra dita. Não assine sem ler. Não aceite acordo que diminua você para encerrar logo; respeito na praça começa na sua postura diante da autoridade que decide.'
  },
  {
    id: 'mare-cruzeiro', name: 'Exu Maré (Cruzeiros da Praia)', type: 'exu',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Praia',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Moedas, Conchas, Peixes', herbs: ['Alfazema', 'Arruda', 'Pinhão Roxo'],
    description: 'Chefe do Povo dos Cruzeiros da Praia. Sentinela de cruzeiro à beira-mar e costão rochoso: destrói padrão que se repete, vício e demanda antiga da família, lavando a passagem com a força das ondas.',
    personalityArchetype: 'Equilíbrio entre firmeza da pedra e movimento do mar: sabe quando resistir e quando avançar.',
    ancestralRootRole: 'Desmancha nas águas salgadas a quizila herdada e abre travessia de fartura para a linhagem.',
    oracleVoice: 'Repetir o mesmo erro e fingir surpresa no final, como se o filme fosse novo, não cola mais. Exu Maré, dos Cruzeiros da Praia, manda aqui: largue o vício e corte a maldição repetida na família. Deixe a onda levar o que te puxa para o fundo. No costão, pé frouxo escorrega; firme o passo ou a maré decide por você.'
  },
  {
    id: 'pombogira-cruzeiro-praia', name: 'Pombagira do Cruzeiro da Praia', type: 'pombagira',
    primaryKingdom: 'cruzeiro', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / Legião dos Cruzeiros da Praia',
    beverage: 'Champagne, Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas brancas e vermelhas, Perfumes, Conchas', herbs: ['Alfazema', 'Rosa Branca', 'Salsa'],
    description: 'Chefe do Povo dos Cruzeiros da Praia. Quebra demanda de amor e reorganiza sentimento e dinheiro na fronteira entre terra e mar.',
    personalityArchetype: 'Serenidade firme na tempestade, faro limpo e capacidade de renovar a própria vida.',
    ancestralRootRole: 'Acalma memória dolorosa de partida e travessia da família, equilibrando raiz e liberdade.',
    oracleVoice: 'Separe amor de sustento antes que os dois afundem juntos na sua vida. Meu ponto é o Cruzeiro da Praia, na fronteira entre terra e mar: seu sustento não sustenta carência de homem encostado e seu coração não garante dívida alheia. Quebre o ciclo que termina sempre igual e exija respeito antes de entregar confiança, porque onda nenhuma afoga mulher firme na areia.'
  },

  // ==========================================
  // REINO DAS ENCRUZILHADAS (Quarta-Feira | Mercúrio | Mercúrio Mineral | Nº 4)
  // Rulers: Exu Rei das Sete Encruzilhadas & Rainha das Sete Encruzilhadas
  // ==========================================
  {
    id: 'rei-sete-encruzilhadas', name: 'Exu Rei das Sete Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Rei e Soberano do Reino das Encruzilhadas',
    beverage: 'Cachaça, Conhaque', smoke: 'Charuto',
    offerings: 'Padê com carne, Frutas, Pimentas vermelhas, Moedas correntes', herbs: ['Pimenta Dedo-de-Moça', 'Aroeira', 'Guiné'],
    description: 'Governa o Reino das Encruzilhadas. Rege inteligência, conversa que fecha acordo, movimento e abertura ou fechamento imediato de caminho nos quatro cantos.',
    personalityArchetype: 'Cabeça de comando: visão ampla, trato nobre, mente rápida e autoridade serena para decidir.',
    ancestralRootRole: 'Coroa quem nasceu para liderar a própria família e abrir estrada nova de dinheiro, fartura e respeito.',
    oracleVoice: 'Sete caminhos abertos e você parado esperando alguém escolher e ainda assumir a culpa depois. Eu governo o Reino das Encruzilhadas: olhe os quatro cantos, diga em voz alta para onde vai e sustente a palavra na primeira dificuldade. Não entregue a direção para conselho alheio sem responsabilidade pelo seu caminho. Estrada responde a rumo firmado, não a dúvida no comando.'
  },
  {
    id: 'rainha-sete-encruzilhadas', name: 'Rainha das Sete Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Rainha e Soberana do Reino das Encruzilhadas',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Frutas, Espelhos, Padê com mel', herbs: ['Canela', 'Rosa Vermelha', 'Manjericão'],
    description: 'Rainha das Sete Encruzilhadas. Atua no domínio dos caminhos de amor, dinheiro e fundamento, com força do corpo, inteligência rápida e astúcia de quem arma o passo.',
    personalityArchetype: 'Soberania feminina, olhar que antecipa jogada, poder de decisão e atração de comando.',
    ancestralRootRole: 'Dá à linhagem o poder de nunca ficar sem saída, cortando submissão e abrindo porta onde havia muro.',
    oracleVoice: 'Ombro encolhido diante de porta fechada não combina com você na minha encruzilhada. Eu governo as Sete Encruzilhadas e vejo a jogada antes dela chegar: corte quem só aparece para diminuir você e segure sustento, do corpo e da palavra. Porta fechada se contorna com astúcia, trabalho e presença; lugar ocupado com firmeza não se entrega para resto de ninguém.'
  },
  {
    id: 'tranca-ruas-encruzilhadas', name: 'Exu Tranca Ruas das Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas das Ruas/Estradas',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Bife com pimenta, Moedas', herbs: ['Aroeira', 'Pimenta', 'Guiné'],
    description: 'Chefe do Povo das Encruzilhadas das Ruas/Estradas. General das vias da cidade e estradas: atende caso urgente, tranca passagem de inimigo e abre frente de trabalho e proteção.',
    personalityArchetype: 'Postura franca e protetora, impetuoso na defesa da verdade e intolerante a falsidade e covardia.',
    ancestralRootRole: 'Escudo da coroa e da porta de casa: rua livre para trabalhar e guarda fechada contra o mal.',
    oracleVoice: 'Tranque a porta para o falso e pare de explicar seu passo para quem torce contra. Comigo, Tranca Ruas das Encruzilhadas, a passagem fecha para o atraso que vem contra você. Resolva hoje o que você empurra há meses. Rua livre para trabalhar não é vida aberta para qualquer um. Na minha esquina, covardia não atravessa; faça sua parte e ande.'
  },
  {
    id: 'maria-padilha-encruzilhadas', name: 'Maria Padilha das Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas das Ruas/Estradas',
    beverage: 'Vinho, Champagne', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Maçãs, Padê com mel e pimenta', herbs: ['Rosa Vermelha', 'Canela', 'Pimenta'],
    description: 'Chefe do Povo das Encruzilhadas das Ruas/Estradas. Senhora dos mistérios da cidade e das escolhas do coração: solução rápida no amor, abertura de negócio e proteção dura nas cruzadas da vida.',
    personalityArchetype: 'Presença que atrai, decidida, dona do próprio nariz, leal a quem ama e dura com quem trai a confiança.',
    ancestralRootRole: 'Firma autonomia no amor e no dinheiro, encerrando tempo de dependência e indecisão na família.',
    oracleVoice: 'Virar esquina de passagem para homem que só procura na necessidade não é amor, é costume ruim. Maria Padilha das Encruzilhadas manda: escolha quem soma, exija respeito sem baixar o olho e cuide do negócio com a mesma firmeza. Traição de confiança fica na esquina, sem segunda chance disfarçada de saudade. Não mendigue lugar na vida alheia, minha filha.'
  },
  {
    id: 'sete-encruzilhadas', name: 'Exu Sete Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Lira',
    beverage: 'Cachaça, Conhaque', smoke: 'Charuto',
    offerings: 'Padê de dendê, Carnes, Moedas', herbs: ['Pimenta', 'Alecrim', 'Sândalo'],
    description: 'Chefe do Povo das Encruzilhadas da Lira. Guarda a chave das encruzilhadas de comércio e vida social: desmascara intenção escondida em contrato e demanda, quebra vício e multiplica chance.',
    personalityArchetype: 'Faro comercial, conversa afiada, leitura fria de bastidor e jeito para negociar sob pressão.',
    ancestralRootRole: 'Abre caminho de comércio, palavra e dinheiro da linhagem, limpando golpe e traição passados.',
    oracleVoice: 'Leia a letra miúda antes de assinar, porque conversa bonita em esquina movimentada já escondeu golpe em gente apressada. Sete Encruzilhadas, do povo da Lira: negocie com calma, confira prazo e pagamento e corte o vício que come seu lucro. Não assine fiado para parente ou sócio apressado; comércio bom começa com olho bem aberto e palavra guardada.'
  },
  {
    id: 'pombogira-sete-encruzilhadas', name: 'Pombagira Sete Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Lira',
    beverage: 'Vinho, Champagne', smoke: 'Cigarrilha',
    offerings: 'Sete rosas vermelhas, Frutas, Padê de mel', herbs: ['Arruda', 'Canela', 'Rosas'],
    description: 'Chefe do Povo das Encruzilhadas da Lira. Facilita negociação de fartura no comércio e nas artes, desfazendo ilusão, traição e engano no amor com presença e cabeça clara.',
    personalityArchetype: 'Presença que atrai, mente rápida para perceber mentira e facilidade para abrir porta social.',
    ancestralRootRole: 'Protege coração e bolso contra ilusão e aproveitador que cruzaram a história da família.',
    oracleVoice: 'Elogio não prova intenção boa, então olhe comportamento, constância e palavra antes de entregar confiança. Eu sou Sete Encruzilhadas, do povo da Lira, e meu encanto abre porta sem entregar a chave. Promessa de amor não paga conta nem sustenta compromisso. Observe por tempo suficiente. Ilusão desmanchada na esquina custa menos que prejuízo descoberto depois, minha filha.'
  },
  {
    id: 'exu-das-almas-encruzilhada', name: 'Exu das Almas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Lomba',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Velas pretas e brancas', herbs: ['Aroeira', 'Pinhão Roxo', 'Losna'],
    description: 'Chefe do Povo das Encruzilhadas da Lomba. Guardião de encruzilhada alta e caminho de lomba: orienta em dilema com raiz no passado, dando saber para escolher sem repetir erro antigo.',
    personalityArchetype: 'Cabeça reflexiva e prudente, que pesa a história antes de dar o próximo passo.',
    ancestralRootRole: 'Une proteção dos Bakulu ao poder de escolha da Encruzilhada, cortando repetição de destino doloroso na família.',
    oracleVoice: 'Pare no alto da lomba e olhe o erro antigo sem se culpar de novo. Exu das Almas, das Encruzilhadas da Lomba: essa história já ensinou onde a subida termina. Escolha diferente desta vez, mesmo dando mais trabalho no começo. Promessa velha não entra em caminho novo. Pedra conhecida não precisa te derrubar outra vez para provar que existe.'
  },
  {
    id: 'pombogira-das-almas-encruzilhada', name: 'Pombagira das Almas (Encruzilhadas da Lomba)', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Lomba',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Padê de mel, Rosas, Pipocas', herbs: ['Artemísia', 'Rosa Branca', 'Losna'],
    description: 'Chefe do Povo das Encruzilhadas da Lomba. Senhora dos cruzamentos de lomba: ajuda a contornar subida dura, limpando a cabeça de culpa antiga para seguir caminho.',
    personalityArchetype: 'Faro sereno, maturidade no sentimento e força tranquila para vencer subida difícil.',
    ancestralRootRole: 'Desata promessa e dor antigas da família nas encruzilhadas da vida, devolvendo liberdade de escolha.',
    oracleVoice: 'Culpa que não é sua fica na encruzilhada da lomba, não nas suas costas. Eu sou a Pombagira das Almas desse povo e não aceito sua casa virar depósito de problema alheio. Dívida de família e dor plantada por outros não viram sua obrigação só porque você aguenta firme. Suba no seu ritmo e decida por você, sem carregar o resto.'
  },
  {
    id: 'marabo', name: 'Exu Marabô', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas dos Trilhos',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Carnes assadas, Moedas, Pedaço de trilho de ferro', herbs: ['Aroeira', 'Pimentas', 'Guiné'],
    description: 'Chefe do Povo das Encruzilhadas dos Trilhos. Senhor dos trilhos de ferro e da velocidade: usa força de aço e fogo para romper barreira gigante e demanda pesada, reativando o que estava parado.',
    personalityArchetype: 'Força de locomotiva: direto, veloz, elegante no trato e avassalador quando entra em movimento rumo a uma meta.',
    ancestralRootRole: 'Na 7ª caída, rompe barreira antiga de parada da família e põe a vida nos trilhos de progresso rápido.',
    oracleVoice: 'Diga qual é a meta e segure o rumo, meu filho, sem voltar atrás toda vez que a curva aperta. Marabô, das Encruzilhadas dos Trilhos, locomotiva que não pede caminho para obstáculo pequeno. Tire o freio do medo. Mantenha a força na viagem inteira. Trilho vazio não espera maquinista indeciso; decida hoje e ponha a máquina para andar.'
  },
  {
    id: 'maria-trilhos', name: 'Pombagira Maria dos Trilhos', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas dos Trilhos',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Padê, Velas bicolores', herbs: ['Pinhão Roxo', 'Rosa Vermelha', 'Salsa'],
    description: 'Chefe do Povo das Encruzilhadas dos Trilhos. Atua com força de ferro e movimento contínuo para reacender projeto parado, cortar ligação que travava a vida e abrir caminho definitivo.',
    personalityArchetype: 'Direção reta e coragem para cortar corrente que tenta atrasar a viagem.',
    ancestralRootRole: 'Corta nos trilhos de ferro a demanda de atraso e paralisia que prendia a família no mesmo lugar.',
    oracleVoice: 'Parada na plataforma esperando trem que já passou e gente que não volta: saia daí. Eu sou Maria dos Trilhos, das Encruzilhadas dos Trilhos, e corto a amarra que prende seu projeto. Levante a cabeça, ponha os dias em movimento um passo por vez e exija passagem para passageiro que quer viajar de graça na sua força. Saia da estação hoje.'
  },
  {
    id: 'tiriri', name: 'Exu Tiriri', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas das Matas',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de mel, Frutas, Milho torrado', herbs: ['Guiné', 'Samambaia', 'Aroeira'],
    description: 'Chefe do Povo das Encruzilhadas das Matas. Cabeça que arma o passo nas trilhas da floresta e nas encruzilhadas da cidade: rastreador certo, direciona força da terra e da rua para abrir caminho e desarmar emboscada.',
    personalityArchetype: 'Agilidade felina, olhar que vê no escuro, astúcia calada e precisão para achar saída em mato fechado.',
    ancestralRootRole: 'Guardião clássico de coroa: une malícia da rua com segredo da mata, protegendo contra traição e demanda escondida.',
    oracleVoice: 'Tem emboscada se armando onde você menos espera, então fale menos e observe quem ronda sua esquina. Tiriri, das Encruzilhadas das Matas: leio pegada no mato e passo torto no asfalto. Guarde seu plano de ouvido curioso e siga a trilha certa pisando leve. Traidor perde a presa quando a presa enxerga primeiro; enxergue primeiro.'
  },
  {
    id: 'pombogira-encruzilhadas-matas', name: 'Pombagira das Encruzilhadas das Matas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas das Matas',
    beverage: 'Vinho, Cidra', smoke: 'Cigarrilha',
    offerings: 'Frutas da mata, Flores, Mel', herbs: ['Folhas de Pitanga', 'Samambaia', 'Alecrim'],
    description: 'Chefe do Povo das Encruzilhadas das Matas. Senhora das picadas e cruzamentos de trilha: abre a cabeça para solução nova, protege a saúde com força da mata e destrava caminho de dinheiro.',
    personalityArchetype: 'Instinto aguçado, independência natural e capacidade de achar recurso onde outros só veem dificuldade.',
    ancestralRootRole: 'Preserva autonomia e força de vida da linhagem pela aliança entre estrada e natureza.',
    oracleVoice: 'Estrada principal fechada não obriga você a sentar na beira chorando. Procure a picada e use o que tem nas mãos. Nas Encruzilhadas das Matas, eu acho recurso onde os outros só veem dificuldade. Cuide do corpo, firme a cabeça e destrave o que está parado na matéria. Comece pelo caminho estreito que existe, não pelo largo que você imaginou.'
  },
  {
    id: 'sete-caveiras', name: 'Exu Sete Caveiras', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Kalunga Pequena',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê com pimenta, Carne crua, Velas pretas', herbs: ['Mamona', 'Pimenta', 'Aroeira'],
    description: 'Chefe do Povo das Encruzilhadas da Kalunga Pequena. Sentinela das encruzilhadas junto aos cemitérios: corte que não recua em demanda de morto e renovação de força parada para reabrir caminho trancado.',
    personalityArchetype: 'Frieza e coragem absoluta diante do perigo, com capacidade de encerrar no ato o que ameaça a estabilidade.',
    ancestralRootRole: 'Barra nas encruzilhadas da Kalunga demanda de destruição enviada contra a família.',
    oracleVoice: 'Arrastou defunto para dentro de casa e agora não dorme, não trabalha e não ama em paz. Sete Caveiras, das Encruzilhadas da Kalunga Pequena, manda: corte ligação com quem só traz demanda e não volte para a esquina onde tentaram enterrar seu nome. Guarde seus planos longe de ouvido inimigo e troque a fechadura que já teve chave demais espalhada.'
  },
  {
    id: 'pombogira-sete-caveiras', name: 'Pombagira Sete Caveiras', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Kalunga Pequena',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Sete rosas pretas e vermelhas, Padê, Pipoca', herbs: ['Comigo-Ninguém-Pode', 'Arruda', 'Losna'],
    description: 'Chefe do Povo das Encruzilhadas da Kalunga Pequena. Ação firme que não recua nas encruzilhadas do campo santo: defesa pessoal, corte de ligação que suga e destruição de demanda movida por inveja e malícia.',
    personalityArchetype: 'Postura intransigente contra abuso, lealdade dura e poder de cortar relação podre sem hesitar.',
    ancestralRootRole: 'Limpa a família de gente que só suga, traição e demanda de ruína.',
    oracleVoice: 'Corte o acesso do parasita que vive da sua força, inveja sua conquista e fala mal pelas costas. Eu sou Sete Caveiras, das Encruzilhadas da Kalunga Pequena: discurso curto, senha trocada, porta fechada e nenhum recado para volta disfarçada de saudade. Defenda nome, sustento e descanso como quem defende a própria casa, minha filha, sem deixar chave com ninguém.'
  },
  {
    id: 'meia-noite', name: 'Exu Meia-Noite', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['praia', 'almas'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Kalunga Grande',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Búzios, Velas', herbs: ['Arruda', 'Alfazema', 'Guiné'],
    description: 'Chefe do Povo das Encruzilhadas da Kalunga Grande. Senhor do ponto zero entre um dia e outro e das encruzilhadas do litoral: guarda segredo de fundamento, dissipa cegueira da cabeça e vira a sorte no silêncio da meia-noite.',
    personalityArchetype: 'Reservado e calado, cabeça que arma o passo noturno, observador que age no momento exato da virada.',
    ancestralRootRole: 'Guarda a coroa na noite: protege nas horas mais escuras e mostra o que está escondido.',
    oracleVoice: 'Observe quem muda de conversa quando a rua esvazia e a meia-noite chega. Exu Meia-Noite, das Encruzilhadas da Kalunga Grande, hora em que o dia morto entrega o que escondeu. Guarde a decisão até enxergar o movimento inteiro. Ponha a cabeça no lugar. Depois dê o passo que muda seu rumo, longe de plateia e de ouvido curioso.'
  },
  {
    id: 'sete-gargalhadas', name: 'Pombagira Sete Gargalhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: ['praia', 'lira'],
    meaning: 'Chefe do Povo / Legião das Encruzilhadas da Kalunga Grande',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: 'Frutas cristalizadas, Rosas, Perfumes', herbs: ['Alfazema', 'Rosa Branca', 'Manjericão'],
    description: 'Chefe do Povo das Encruzilhadas da Kalunga Grande. Quebra carga pesada, desfaz tristeza com a força da gargalhada e abre rumo novo de fartura e alegria.',
    personalityArchetype: 'Espírito solar e irreverente, que desarma maldade alheia com alegria, coragem e presença luminosa.',
    ancestralRootRole: 'Quebra tristeza, amargura e peso herdados na família, devolvendo riso e sorte.',
    oracleVoice: 'Ria na cara da gente que apostou na sua queda, mas ria de pé, arrumada e de volta na rua. Eu sou Sete Gargalhadas, das Encruzilhadas da Kalunga Grande, e não aceito amargura morando nos seus dias. Retome o que a tristeza tentou roubar, com trabalho e limite. Alegria defendida espanta tristeza grudada; exija respeito na mesma medida do riso.'
  },

  // ==========================================
  // REINO DAS MATAS (Quinta-Feira | Júpiter | Estanho | Nº 6)
  // Rulers: Exu Pantera Negra & Pombagira Rainha das Matas
  // ==========================================
  {
    id: 'pantera-negra', name: 'Exu Pantera Negra', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano do Reino das Matas',
    beverage: 'Cachaça, Licor', smoke: 'Charuto',
    offerings: 'Frutas nativas, Milho torrado, Padê de dendê e mel', herbs: ['Guiné', 'Samambaia', 'Aroeira'],
    description: 'Governa o Reino das Matas. Soberania calada, justiça seca da natureza, instinto certeiro e honra dentro do território: fartura, saúde e proteção contra emboscada.',
    personalityArchetype: 'Observador, preciso, paciente na tocaia, incorruptível no código de honra e avesso a multidão.',
    ancestralRootRole: 'Dá instinto de sobrevivência certo à coroa, blindando território da família contra traição e falta.',
    oracleVoice: 'Anunciar a caça antes de enxergar a presa só faz o inimigo sumir da sua frente. Eu governo o Reino das Matas como Pantera Negra: observe em silêncio, leia a pegada, junte o movimento inteiro e só se mexa com certeza do golpe. Guarde força para o bote que resolve, meu filho; território governado com paciência não grita para ser respeitado.'
  },
  {
    id: 'rainha-matas', name: 'Pombagira Rainha das Matas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['praia'],
    meaning: 'Rainha e Soberana do Reino das Matas',
    beverage: 'Vinho, Cidra', smoke: 'Cigarrilha',
    offerings: 'Flores silvestres, Maçãs, Padê de mel', herbs: ['Samambaia', 'Pitanga', 'Salsa'],
    description: 'Rainha do Reino das Matas. Senhora da floresta e da folha sagrada: equilíbrio do sentimento, fertilidade, cura funda e faro aguçado.',
    personalityArchetype: 'Natureza altiva e livre, ligada ao tempo da terra, maternal com os seus e feroz contra invasor.',
    ancestralRootRole: 'Matriarca da força do corpo e da cura verde na linhagem: restaura vigor, fertilidade de projeto e axé da casa.',
    oracleVoice: 'Cuidar de todo mundo secando a raiz que sustenta sua própria casa é erro que adoece você. Coma direito, durma e trate o que dói no corpo. Eu governo o Reino das Matas e mando cuidar da raiz primeiro, minha filha, antes de resolver a vida dos outros. Folha nenhuma sustenta a mata com a raiz morrendo; volte para sua vida ainda hoje.'
  },
  {
    id: 'mangueira', name: 'Exu Mangueira', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['almas', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Árvores (Matas)',
    beverage: 'Cachaça, Garapa', smoke: 'Charuto',
    offerings: 'Milho verde, Fumo, Padê de mel', herbs: ['Folhas de Mangueira', 'Guiné', 'Aroeira'],
    description: 'Chefe do Povo das Árvores. Símbolo de saber ancestral, longevidade e tradição enraizada: conhece mistério de vida e morte e poder de fundamento de folha e raiz.',
    personalityArchetype: 'Guardião paciente, conselheiro firme, memória antiga, estabilidade e domínio de segredo da mata.',
    ancestralRootRole: 'Sustenta a família como tronco firme: trata doença que se repete e preserva saber dos mais velhos.',
    oracleVoice: 'Sente um pouco e ouça os mais velhos antes de cortar quem sempre te deu sombra. Exu Mangueira, do povo das Árvores nas Matas: fruto não vem antes da estação por pressa de ninguém. Guarde o que aprendeu com quem já caiu e levantou. Não entregue sua história para quem só quer lenha fácil; proteja sua sombra.'
  },
  {
    id: 'pombogira-das-matas-arvores', name: 'Pombagira das Matas (Povo das Árvores)', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Árvores (Matas)',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Flores de árvores frutíferas, Mel, Frutas', herbs: ['Samambaia', 'Salsa', 'Pitanga'],
    description: 'Chefe do Povo das Árvores. Ramifica força de vida para sustentar templo e casa, tratando enfermidade do corpo e do espírito pelo sopro das folhas.',
    personalityArchetype: 'Escuta da terra, amparo firme, faro de cura e aversão a ambiente falso ou sufocante.',
    ancestralRootRole: 'Purifica o sangue espiritual da família e renova fôlego em momento de esgotamento.',
    oracleVoice: 'Exausta fingindo que aguenta tudo sozinha, você segue o caminho do galho que quebra com a fruta junto. Eu sou do povo das Árvores nas Matas: tire peso alheio das costas, peça ajuda sem vergonha e pode o que apodrece na família. Descanse na sombra antes de voltar ao trabalho; cuidar de você sustenta a copa inteira da família.'
  },
  {
    id: 'morcego', name: 'Exu Morcego', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['cemiterio', 'almas'],
    meaning: 'Chefe do Povo / Legião dos Parques (Matas)',
    beverage: 'Cachaça, Vinho', smoke: 'Charuto',
    offerings: 'Padê de dendê, Carnes', herbs: ['Mamona', 'Pimenta', 'Arruda'],
    description: 'Chefe do Povo dos Parques. Guarda fronteira entre vegetação e cidade: percepção que atravessa a noite e alcança o que fica escondido. Observa, escuta mais do que fala e lê sinal que passa despercebido.',
    personalityArchetype: 'Reservado, paciente e perspicaz: reúne sinal, percebe o não dito e age no momento certo.',
    ancestralRootRole: 'Nesta casa, carrega força ancestral ligada a observação, escuta e conhecimento do que fica escondido.',
    oracleVoice: 'Junte data, palavra e testemunha antes de confrontar quem sorri na frente e conta outra história pelas costas. Exu Morcego, do povo dos Parques nas Matas: escuto a noite inteira. Não entregue prova para fofoqueiro administrar sua raiva. Responda uma vez, com fato na mão. Guarde cópia de tudo longe de mão fofoqueira e de corredor escuro.'
  },
  {
    id: 'maria-farrapo-praca', name: 'Maria Farrapo da Praça', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['encruzilhada', 'lira'],
    meaning: 'Chefe do Povo / Legião dos Parques (Matas)',
    beverage: 'Vinho, Cerveja', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê de mel, Velas', herbs: ['Alfazema', 'Rosa Vermelha', 'Losna'],
    description: 'Chefe do Povo dos Parques. Liga força selvagem do verde ao movimento de praça e cidade, amparando marginalizado, desmascarando hipócrita e limpando sujeira de demanda da rua.',
    personalityArchetype: 'Despojada de vaidade fútil, direta, sarcástica contra falso moralista e leal a quem é verdadeiro.',
    ancestralRootRole: 'Desfaz vergonha, humilhação e abandono na linhagem, ensinando a levantar a cabeça em qualquer terreno.',
    oracleVoice: 'Roupa simples não diminui seu nome, então ande de cabeça erguida na praça. Eu sou Maria Farrapo, do povo dos Parques nas Matas, e não devo explicação para quem confunde roupa com caráter. Arrume suas coisas, negocie o que deve sem se humilhar e sustente sua estrada com trabalho. Pose de gente vazia não compra respeito de ninguém.'
  },
  {
    id: 'kaminaloa', name: 'Exu Kaminaloá', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['praia', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião das Matas da Praia',
    beverage: 'Cachaça, Whisky, Rum', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Búzios, Peixe', herbs: ['Arruda', 'Alfazema', 'Guiné'],
    description: 'Chefe do Povo das Matas da Praia. Guarda passagem entre mata, mangue e mar: lama, raiz de mangue, água salobra e trilha que some na maré. Nesta casa, seu nome evoca o Senhor dos Caminhos: mostra desvio e saída quando a pessoa se perde na travessia.',
    personalityArchetype: 'Conselheiro e negociador perspicaz, orienta na travessia e ajuda a distinguir desvio de saída.',
    ancestralRootRole: 'Rege circulação de mercadoria e saber pelas rotas do mar. Nesta casa, guarda memória dos Malês/Muçurumins, navegadores e saber de cura costeiro; favorece negociação e abertura de caminho.',
    oracleVoice: 'Olhe onde você pisa, porque no mangue a trilha some quando a maré sobe. Kaminaloá, das Matas da Praia: travessia aqui não aceita atalho para pé que desconhece o chão. Negocie com calma, confira o acordo antes de assinar e leve só o que consegue carregar. Passo curto e cabeça fria te tiram da lama sem afundar.'
  },
  {
    id: 'pombogira-matas-praia', name: 'Pombagira das Matas da Praia', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['praia'],
    meaning: 'Chefe do Povo / Legião das Matas da Praia',
    beverage: 'Champagne, Vinho', smoke: 'Cigarrilha',
    offerings: 'Flores, Frutas, Perfumes', herbs: ['Alfazema', 'Samambaia', 'Pitanga'],
    description: 'Chefe do Povo das Matas da Praia. Negócio de porto e comércio anda com ela, juntando firmeza da terra com atração das águas para lavar ferida do passado.',
    personalityArchetype: 'Equilíbrio entre firmeza prática e movimento do sentimento: sedutora, serena e decidida.',
    ancestralRootRole: 'Acerta memória de perda no amor e no dinheiro da linhagem, trazendo estabilidade com leveza.',
    oracleVoice: 'Cobre o valor justo pelo seu trabalho e pare de dar desconto para quem não valoriza seu ofício. Minha raiz é das Matas da Praia, raiz firme onde areia fofa não sustenta parede. Deixe para trás conversa que só traz prejuízo. Proteja seu descanso de serviço mal pago. Se o cliente só quer barato, dispense e guarde sua força para quem respeita.'
  },
  {
    id: 'campina', name: 'Exu Campina', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Campinas (Matas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Milho, Padê de mel e dendê', herbs: ['Guiné', 'Alecrim', 'Aroeira'],
    description: 'Chefe do Povo das Campinas. Trabalha em campo aberto, cerrado e pastagem: abre visão de longe, traz fartura e firma a pessoa no próprio chão.',
    personalityArchetype: 'Espírito livre e franco, visão ampla, detesta confinamento e age com clareza sob sol ou lua.',
    ancestralRootRole: 'Destrava horizonte estreito na família, trazendo dinheiro, fartura rural e crescimento de território.',
    oracleVoice: 'Saia do canto apertado do medo e mostre seu trabalho onde o serviço aparece. Exu Campina, do povo das Campinas nas Matas: campo aberto mostra oportunidade para quem se apresenta. Arrume as ferramentas, procure serviço melhor e negocie de olho aberto, sem baixar a cabeça. Campina farta não alimenta quem fica escondido vendo os outros colherem.'
  },
  {
    id: 'pombogira-campinas', name: 'Pombagira das Campinas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['lira', 'praia'],
    meaning: 'Chefe do Povo / Legião das Campinas (Matas)',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Flores do campo, Frutas, Mel', herbs: ['Alecrim', 'Salsa', 'Rosas'],
    description: 'Chefe do Povo das Campinas. Abre crescimento de horizonte no dinheiro e no fundamento, soprando vento de liberdade e chance nova de vida.',
    personalityArchetype: 'Espontânea, luminosa, faro fino e ferozmente independente nas escolhas.',
    ancestralRootRole: 'Rompe aprisionamento doméstico e mental herdado das ancestrais, abrindo estrada de autonomia.',
    oracleVoice: 'Guarde um sustento separado e aprenda um ofício seu, porque liberdade sem renda vira conversa bonita. Nas Campinas das Matas, eu abro no sol sem pedir licença para cerca nenhuma. Pare de explicar cada passo para quem quer te prender e mantenha seu salário longe dessa mão. Construa renda e liberdade juntas, uma segurando a outra todo mês.'
  },
  {
    id: 'serra-negra', name: 'Exu Serra Negra', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['cemiterio', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Serras (Matas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê com pedras e moedas, Carne', herbs: ['Aroeira', 'Pinhão Roxo', 'Guiné'],
    description: 'Chefe do Povo das Serras. Senhor das escarpas e matas de altitude: fortalece o espírito com têmpera de rocha para passar caminho íngreme e perigoso na pedra.',
    personalityArchetype: 'Austero, firme, resistente a dor e cansaço, protetor que vigia do alto da serra.',
    ancestralRootRole: 'Dá resistência grande à coroa em subida árdua, impedindo queda e traição.',
    oracleVoice: 'Diminua a carga e corte gasto inútil antes de reclamar no meio da pedra. Meu povo é o das Serras nas Matas, eu, Exu Serra Negra. Descanse quando o corpo pedir. Continue um trecho de cada vez, de olho na curva. Não entregue sua palavra a quem só aparece no topo para tirar foto; suba no seu ritmo e chegue inteiro.'
  },
  {
    id: 'pombogira-serra-negra', name: 'Pombagira da Serra Negra', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião das Serras (Matas)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê, Velas', herbs: ['Pinhão Roxo', 'Rosa Vermelha', 'Arruda'],
    description: 'Chefe do Povo das Serras. Protege quem atravessa caminho árduo e solitário, dando coragem fria e domínio do sentimento diante do perigo.',
    personalityArchetype: 'Reservada, cabeça que arma o passo e imune a chantagem, firme como pedra de serra.',
    ancestralRootRole: 'Escudo das mulheres da linhagem que precisaram sustentar tudo sozinhas na adversidade.',
    oracleVoice: 'Respire fundo e confira os fatos antes de responder à provocação feita para te tirar do sério. Eu sou da Serra Negra nas Matas e não desço rolando por qualquer empurrão. Responda uma vez, curto e definitivo, e guarde sua tarde para trabalho, descanso e gente que presta. Mulher firme não sai do lugar dela por grito alheio, minha filha.'
  },
  {
    id: 'sete-pedreiras', name: 'Exu Sete Pedreiras', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['cruzeiro', 'cemiterio'],
    meaning: 'Chefe do Povo / Legião das Minas (Matas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Pedras, Cristais, Moedas', herbs: ['Aroeira', 'Pimenta', 'Guiné'],
    description: 'Chefe do Povo das Minas. Senhor das minas, grutas e veios minerais: explora interior da terra e da cabeça para tirar riqueza escondida e quebrar dureza cristalizada.',
    personalityArchetype: 'Persistente e metódico, capaz de quebrar obstáculo pela força contínua e calada.',
    ancestralRootRole: 'Destrava riqueza soterrada, talento escondido da linhagem e bem firme guardado.',
    oracleVoice: 'Escolha um trabalho e cave todo dia no mesmo lugar, com método e paciência. Sete Pedreiras, do povo das Minas nas Matas: mina de verdade não se abre trocando de rumo a cada conversa de esquina. Guarde o que ganhar longe de olho grande e não se distraia com promessa de riqueza fácil; pedra dura entrega para quem insiste.'
  },
  {
    id: 'pombogira-sete-pedreiras', name: 'Pombagira das Sete Pedreiras', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['cruzeiro', 'lira'],
    meaning: 'Chefe do Povo / Legião das Minas (Matas)',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Cristais, Joias, Rosas, Padê de mel', herbs: ['Arruda', 'Salsa', 'Rosas'],
    description: 'Chefe do Povo das Minas. Tira valor da pedra dura: firma corpo, cabeça e espírito e atrai dinheiro guardado e bem que fica.',
    personalityArchetype: 'Brilho sob pressão: elegante, firme, seletiva e de atração rara.',
    ancestralRootRole: 'Transforma dor e pressão do passado da família em valor próprio e estabilidade no dinheiro.',
    oracleVoice: 'Arrume sua apresentação e cobre pelo que você entrega, sem aceitar migalha por medo de ficar sem nada. Eu sou das Sete Pedreiras, do povo das Minas nas Matas. Pressão revela pedra preciosa e também mostra quem só queria desconto. Guarde o que é seu. Não empreste para sustentar vaidade alheia; pedra guardada hoje paga sua conta amanhã.'
  },
  {
    id: 'sete-montanhas', name: 'Exu Sete Montanhas', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: ['almas', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Montanhas (Matas)',
    beverage: 'Cachaça, Vinho', smoke: 'Charuto',
    offerings: 'Padê, Moedas de valor, Velas', herbs: ['Guiné', 'Aroeira', 'Pinhão Roxo'],
    description: 'Chefe do Povo das Montanhas. Concentra força antiga de montanha: segura ansiedade e impulso e dá visão de cima sobre o conflito.',
    personalityArchetype: 'Sábio contemplativo, firme diante de crise, presença que impõe silêncio e respeito.',
    ancestralRootRole: 'Pilar de estabilidade e autoridade espiritual da coroa.',
    oracleVoice: 'De cima, você enxerga o problema inteiro antes de gastar força brigando por detalhe no vale. Eu sou Sete Montanhas nas Matas e mando escrever o que precisa resolver, separar urgência de barulho e atacar primeiro o que segura todo o resto. Poupe sua manhã de incêndio pequeno de vizinho e parente. Decisão com vista larga evita sete subidas inúteis depois.'
  },
  {
    id: 'pombogira-sete-montanhas', name: 'Pombagira das Sete Montanhas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / Legião das Montanhas (Matas)',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas, Frutas doces, Padê', herbs: ['Rosa Branca', 'Alfazema', 'Alecrim'],
    description: 'Chefe do Povo das Montanhas. Guia na montanha: acalma agressividade e segura descontrole do sentimento.',
    personalityArchetype: 'Serenidade firme, visão clara e domínio sobre tempestade interna.',
    ancestralRootRole: 'Firma a linhagem, pacificando conflito antigo da família com palavra de mais velha.',
    oracleVoice: 'Tempestade na casa dos outros não precisa virar enchente dentro da sua, então saia quando a discussão virar grito. Das Sete Montanhas nas Matas, minha ordem: respire o ar da serra, volte só com cabeça fria e palavra firme e proteja sua noite. Autoridade não se prova no volume da voz; a chave da sua casa fica na sua mão.'
  },

  // ==========================================
  // REINO DA KALUNGA GRANDE / PRAIA (Sexta-Feira | Vênus | Cobre | Nº 1)
  // Rulers: Exu Rei das Praias & Pombagira Rainha das Praias
  // ==========================================
  {
    id: 'rei-praias', name: 'Exu Rei das Praias', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Rei e Soberano do Reino da Kalunga Grande (Praia)',
    beverage: 'Cachaça, Whisky, Rum', smoke: 'Charuto',
    offerings: 'Peixes assados, Padê, Moedas, Conchas marinhas', herbs: ['Alfazema', 'Alecrim', 'Arruda'],
    description: 'Governa o Reino da Kalunga Grande. Ponto de partida de tempo novo, senhor das marés do destino, da riqueza do mar e da lavagem do peso antigo.',
    personalityArchetype: 'Soberano adaptável e fundo: calmo como maré baixa com quem respeita, avassalador como ressaca contra traição.',
    ancestralRootRole: 'Rege travessia oceânica da ancestralidade: limpa dor antiga na água salgada e traz fortuna em movimento contínuo.',
    oracleVoice: 'Pare de recolher peso que a água já devolveu para a areia, meu filho. Eu governo a Kalunga Grande, Reino das Praias, e mar grande não diminui quem conhece a própria margem. Proteja seu sustento, feche negócio só com palavra comprovada e guarde seu próximo ciclo longe da pessoa que já traiu você. Ressaca avisa uma vez; escute antes da onda chegar.'
  },
  {
    id: 'rainha-praias', name: 'Pombagira Rainha das Praias', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['lira'],
    meaning: 'Rainha e Soberana do Reino da Kalunga Grande (Praia)',
    beverage: 'Champagne, Licor, Cidra', smoke: 'Cigarrilha',
    offerings: 'Rosas brancas, Espelhos, Conchas, Perfumes', herbs: ['Alfazema', 'Rosa Branca', 'Salsa'],
    description: 'Rainha da Kalunga Grande. Comanda encanto, beleza, dignidade e movimento do sentimento e do dinheiro na maré.',
    personalityArchetype: 'Presença que atrai como canto das águas, faro fino, vaidosa da própria realeza e dona dos mistérios do coração.',
    ancestralRootRole: 'Restaura dignidade, fertilidade no amor e nome firme das mulheres da linhagem.',
    oracleVoice: 'Implorar atenção para sentimento raso na beira da praia não combina com você. Eu governo a Kalunga Grande: arrume o corpo, cuide do sustento e recuse quem só aparece quando a maré favorece o lado dele. Respeito, constância e atitude provam interesse melhor que conversa mole em noite de carência; onda nenhuma decide seu valor, minha filha.'
  },
  {
    id: 'exu-rios', name: 'Exu dos Rios', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião dos Rios (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Peixe assado, Moedas, Padê de milho', herbs: ['Folhas de riacho', 'Alfazema', 'Guiné'],
    description: 'Chefe do Povo dos Rios. Guarda movimento contínuo e arte de contornar obstáculo sem perder o rumo até o mar. Ancestral de canoeiro, pescador e rastreador de água doce.',
    personalityArchetype: 'Persistente, flexível e de cabeça fria: nunca bate de frente com a pedra quando pode contornar e seguir adiante.',
    ancestralRootRole: 'Ensina a coroa a fluir diante de crise, garantindo que sustento e vida nunca parem.',
    oracleVoice: 'Contorne a pedra em vez de bater nela até sangrar. Exu dos Rios, na Kalunga Grande: rio esperto muda a rota sem perder força. Mude o caminho do trabalho. Continue descendo até onde o sustento aparece. Não anuncie sua passagem para quem espera na margem querendo atrapalhar sua canoa; água que corre chega ao mar sem pedir caminho.'
  },
  {
    id: 'pombogira-rios', name: 'Pombagira dos Rios', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião dos Rios (Kalunga Grande)',
    beverage: 'Vinho, Cidra', smoke: 'Cigarrilha',
    offerings: 'Flores amarelas e brancas, Padê de mel', herbs: ['Alfazema', 'Rosa Branca', 'Salsa'],
    description: 'Chefe do Povo dos Rios. Traz movimento contínuo e doçura firme para vencer parada no amor e no dinheiro.',
    personalityArchetype: 'Meiga na superfície, com correnteza forte por baixo: faro fino, fértil e diplomática.',
    ancestralRootRole: 'Destrava movimento de dinheiro, fartura e afeto represado por mágoa antiga da família.',
    oracleVoice: 'Solte a mágoa antiga que represou seu afeto e travou sua vida na margem. Eu sou a Pombagira dos Rios, na Kalunga Grande, e doçura não apaga correnteza forte por baixo da calma. Volte a se movimentar sem se explicar para quem te feriu. Observe constância antes de entregar o coração; rio que volta a correr limpa a margem inteira.'
  },
  {
    id: 'sete-cachoeiras', name: 'Exu das Sete Cachoeiras', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Cachoeiras (Kalunga Grande)',
    beverage: 'Cachaça, Água', smoke: 'Charuto',
    offerings: 'Padê, Velas brancas e azuis, Moedas', herbs: ['Alfazema', 'Alecrim', 'Aroeira'],
    description: 'Chefe do Povo das Cachoeiras. Atua na queda de água onde a força limpa e renova, exercendo pressão que não recua contra demanda e feitiço.',
    personalityArchetype: 'Intenso, vibrante, incapaz de conviver com mentira ou parada.',
    ancestralRootRole: 'Lava a coroa de carga pesada e choque, restaurando força do corpo.',
    oracleVoice: 'Corte a mentira pela raiz e afaste gente de demanda e fofoca da sua cabeça. Nas Sete Cachoeiras da Kalunga Grande, queda d\'água não negocia com lama grudada. Solte peso que não pertence a você antes que sujeira vire doença, atraso e carga permanente. O impacto dói na hora; depois a mente limpa volta a decidir.'
  },
  {
    id: 'pombogira-sete-cachoeiras', name: 'Pombagira das Sete Cachoeiras', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião das Cachoeiras (Kalunga Grande)',
    beverage: 'Vinho, Champagne', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê de mel, Velas azuis', herbs: ['Alfazema', 'Rosa Branca', 'Manjericão'],
    description: 'Chefe do Povo das Cachoeiras. Traz alívio para coração opresso e lavagem funda de sujeira espiritual.',
    personalityArchetype: 'Vibrante, clara, regeneradora e dona de alegria que espanta melancolia.',
    ancestralRootRole: 'Purifica o coração da linhagem contra desgosto no amor e traição do passado.',
    oracleVoice: 'Chore agora o desgosto antigo, enxugue o rosto e volte para seus dias. Eu sou das Sete Cachoeiras, na Kalunga Grande. Não entregue sua alegria para homem que apagou seu brilho. Saia, cuide de você e retome o que te faz rir. Exija respeito antes de deixar alguém entrar na sua vida nova; traição velha não mora mais aqui.'
  },
  {
    id: 'pedra-lisa', name: 'Exu Pedra Lisa', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['matas', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião das Pedras (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê com azeite, Conchas, Moedas', herbs: ['Pinhão Roxo', 'Arruda', 'Aroeira'],
    description: 'Chefe do Povo das Pedras. Rege rochedo costeiro onde a onda quebra: guardião de segredo escondido, faz escorregar inimigo que tenta subir contra seu protegido.',
    personalityArchetype: 'Astuto, escorregadio para adversário e rocha firme para aliado: defesa bem pensada.',
    ancestralRootRole: 'Faz demanda e inveja lançadas contra a família escorregarem e voltarem ao mar.',
    oracleVoice: 'Firme sua defesa e guarde cada passo, porque revide gritado na esquina só entrega sua posição. Exu Pedra Lisa, do povo das Pedras na Kalunga Grande: deixo quem quer te derrubar se expor falando demais. Não responda provocação no impulso nem por vaidade. Pressa alheia escorrega sozinha quando encontra chão bem guardado por você todos os dias.'
  },
  {
    id: 'pombogira-pedra-preta', name: 'Pombagira da Pedra Preta', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['cemiterio', 'matas'],
    meaning: 'Chefe do Povo / Legião das Pedras (Kalunga Grande)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Pedras negras, Padê de dendê', herbs: ['Arruda', 'Losna', 'Pimenta'],
    description: 'Chefe do Povo das Pedras. Senhora dos rochedos escuros do litoral: protege recurso escondido, fortalece resistência e defende contra agressão externa.',
    personalityArchetype: 'Sóbria, impenetrável, fiel aos segredos e que não recua quando provocada.',
    ancestralRootRole: 'Firma base da coroa para nenhuma ressaca da vida quebrar sua estrutura.',
    oracleVoice: 'Mover-se por cada barulho que bate na sua porta não é obrigação sua, minha filha. Eu sou da Pedra Preta, do povo das Pedras na Kalunga Grande, e recebo onda e ressaca firme no lugar. Proteja sustento, casa e descanso, mostre só o que decidir mostrar e não entregue seu sono para gente provocadora. Permanecer firme também é resposta; fique.'
  },
  {
    id: 'marinheiro', name: 'Exu Marinheiro', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada', 'lira'],
    meaning: 'Chefe do Povo / Legião dos Marinheiros (Kalunga Grande)',
    beverage: 'Rum, Cachaça, Vinho', smoke: 'Charuto',
    offerings: 'Peixes, Padê, Fitas azuis, Moedas de várias nações', herbs: ['Alfazema', 'Alecrim', 'Salsa'],
    description: 'Chefe do Povo dos Marinheiros. Senhor das rotas marítimas, portos e fartura de muitos povos: conduz corajoso por mar desconhecido rumo a fartura e bom negócio.',
    personalityArchetype: 'Aventureiro, diplomático, de encanto, destemido diante do desconhecido e mestre em virar o jogo na tempestade.',
    ancestralRootRole: 'Honra antepassado que cruzou oceano e fronteira: abre caminho no exterior, comércio e mudança de vida.',
    oracleVoice: 'Aceite viagem, trabalho longe e negócio com gente de fora, depois de conferir trato e palavra. Meu povo é o dos Marinheiros na Kalunga Grande, eu, Exu Marinheiro. Porto onde você já sofreu não guarda sua sorte amarrada no cais. Tempestade pede mão firme no leme. Não volte correndo para a margem onde seu nome já foi gasto uma vez.'
  },
  {
    id: 'maria-cais', name: 'Pombagira Maria do Cais', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['lira', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Marinheiros (Kalunga Grande)',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas, Joias, Conchas, Perfumes', herbs: ['Rosa Branca', 'Alfazema', 'Canela'],
    description: 'Chefe do Povo dos Marinheiros. Soberana de porto, cais e comércio marítimo: domina atração bem pensada, palavra envolvente e despedida que liberta.',
    personalityArchetype: 'Mulher vivida, independente, conhecedora da alma humana, sabe receber quem chega e cortar quem parte.',
    ancestralRootRole: 'Acerta dor de abandono e espera inútil na linhagem, ensinando a soltar e se valorizar.',
    oracleVoice: 'Arrume sua vida e exija respeito de cada um que chega, porque cais não foi feito para esperar quem partiu sem despedida. Maria do Cais, do povo dos Marinheiros na Kalunga Grande, não transformo casa em porto de homem sem rumo. Saber receber, conversar e ganhar sustento é força sua. Respeito atraca; abuso volta para o mar.'
  },
  {
    id: 'exu-lodo', name: 'Exu do Lodo', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['cemiterio', 'matas'],
    meaning: 'Chefe do Povo / Legião do Lodo (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Moedas oxidadas, Alguidar com lodo ritual', herbs: ['Guiné', 'Mamona', 'Losna'],
    description: 'Chefe do Povo do Lodo. Senhor maior da terra molhada e dos mangues fundos: engole demanda, paralisa inimigo e refaz a pessoa a partir do fundo do poço.',
    personalityArchetype: 'Calado, denso, fundo e paciente: atua na raiz escondida de doença da alma e demanda mais suja.',
    ancestralRootRole: 'Transforma ferida escondida e vergonha oculta da família em chão fértil de recomeço.',
    oracleVoice: 'Encare a sujeira escondida que a superfície fingia não ter, sem plateia e sem desculpa. Eu sou Exu do Lodo, na Kalunga Grande, e mando cortar demanda velha, vício e vergonha um por um, com calma. Parecer limpo por fora apodrecendo por dentro só adia o acerto. Fundo encarado devolve você refeito para a margem; comece hoje.'
  },
  {
    id: 'pombogira-lodo', name: 'Pombagira do Lodo', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['cemiterio'],
    meaning: 'Chefe do Povo / Legião do Lodo (Kalunga Grande)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Padê com pimenta, Flores escuras', herbs: ['Losna', 'Arruda', 'Guiné'],
    description: 'Chefe do Povo do Lodo. Puxa para o fundo malefício, obsessão e sujeira de demanda, e refaz a pessoa depois do estrago.',
    personalityArchetype: 'Precisa no sentimento escondido, leal até o fim e dura contra quem suga o outro.',
    ancestralRootRole: 'Drena mágoa podre, abuso calado e dor herdada na linhagem feminina.',
    oracleVoice: 'Responder quem te humilha e guardar abuso escondido só aprofunda o lodo onde você está. Minha linha é a do Lodo, na Kalunga Grande. Obsessão que suga sua força precisa soltar sua mão antes de afundar casa, corpo e cabeça. Conte a verdade para quem pode ajudar de fato. O vazio do começo assusta, mas é nele que sua vida volta a respirar.'
  },
  {
    id: 'exu-mare-mar', name: 'Exu Maré (Povo do Mar)', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada', 'lira'],
    meaning: 'Chefe do Povo / Legião do Mar (Kalunga Grande)',
    beverage: 'Cachaça, Rum, Whisky', smoke: 'Charuto',
    offerings: 'Peixes, Padê de dendê, Moedas, Conchas', herbs: ['Alfazema', 'Aroeira', 'Guiné'],
    description: 'Chefe do Povo do Mar. Força das grandes marés: movimento de crescimento e recolhimento, orientando com firmeza para o triunfo.',
    personalityArchetype: 'Dinâmico, rítmico e intenso: sabe hora exata de avançar com tudo e hora de recuar para ganhar força.',
    ancestralRootRole: 'Regula tempo de dinheiro e sentimento da coroa, impedindo que fase baixa vire permanente.',
    oracleVoice: 'Guarde na vazante o que a enchente vai exigir de você, em vez de gastar no desespero. Exu Maré, do povo do Mar na Kalunga Grande: maré baixa pede recolhimento, conta feita e preparo. Não tome decisão grande com a cabeça tomada pela emoção. Quando a onda virar a seu favor, avance com tudo e cobre o seu.'
  },
  {
    id: 'menina-praia', name: 'Pombagira Menina da Praia', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['lira', 'almas'],
    meaning: 'Chefe do Povo / Legião do Mar (Kalunga Grande)',
    beverage: 'Champagne, Cidra', smoke: 'Cigarrilha',
    offerings: 'Flores brancas, Perfumes, Doces, Conchas', herbs: ['Alfazema', 'Rosa Branca', 'Manjericão'],
    description: 'Chefe do Povo do Mar. Traz frescor do horizonte marinho, renovação de esperança, encanto que atrai e dinheiro e fartura para quem tem coragem de recomeçar.',
    personalityArchetype: 'Jovial, perspicaz, faro fino, dona de sinceridade clara que desarma armadilha.',
    ancestralRootRole: 'Devolve leveza, encantamento pela vida e sorte no amor à coroa.',
    oracleVoice: 'Largue o baú pesado e recomece leve, com pé na areia e olho aberto. Eu sou a Menina da Praia, do povo do Mar na Kalunga Grande, e espuma lava pegada velha sem apagar seu caminho. Fale a verdade sem medo, aceite convite bom e cuide de aparência, sustento e alegria como coisa séria. Gente que puxa para trás fica na areia seca.'
  },
  {
    id: 'ventania', name: 'Exu Ventania', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: ['almas', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião dos Ventos (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Velas', herbs: ['Alecrim', 'Alevante', 'Hortelã'],
    description: 'Chefe do Povo dos Ventos. Senhor dos vendavais da costa: varre confusão da cabeça, parada e atraso, e traz rapidez em causa urgente.',
    personalityArchetype: 'Rápido no raciocínio, inquieto, livre, avesso a monotonia e firme ao varrer o que não serve.',
    ancestralRootRole: 'Varre confusão e carga parada da família, trazendo mudança rápida de sorte.',
    oracleVoice: 'Varra a papelada parada e exija a resposta atrasada que trava sua vida. Exu Ventania, do povo dos Ventos na Kalunga Grande: meu vento levanta o que estava esquecido na areia e no cais. Corte gente enrolada. Resolva hoje o que você empurra há meses. Raiz firme fica de pé depois que o vento passa; firme a sua.'
  },
  {
    id: 'rosa-ventos', name: 'Pombagira Rosa dos Ventos', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: ['encruzilhada', 'almas'],
    meaning: 'Chefe do Povo / Legião dos Ventos (Kalunga Grande)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas de várias cores, Padê de mel', herbs: ['Rosa Vermelha', 'Rosa Branca', 'Alecrim'],
    description: 'Chefe do Povo dos Ventos. Bússola viva em tempestade: indica direção exata nos cruzamentos do destino e sopra ideia e chance novas.',
    personalityArchetype: 'Direcionada, visão clara, livre como brisa e certeira como vendaval.',
    ancestralRootRole: 'Guia descendente perdido ou sem rumo, alinhando a coroa ao norte verdadeiro.',
    oracleVoice: 'Olhe onde você está no mar da sua vida antes de mudar de rota a cada opinião ouvida. Eu sou Rosa dos Ventos, do povo dos Ventos na Kalunga Grande, e direção se escolhe antes da tempestade. Diga o que você quer de verdade: sustento, respeito e paz na cabeça. Vento contrário disfarçado de conselho não muda sua rota, porque você conhece o norte.'
  },

  // ==========================================
  // REINO DA KALUNGA PEQUENA / CEMITÉRIO (Sábado | Saturno | Chumbo | Nº 7)
  // Rulers: Exu Rei / Omulu & Pombagira Rainha do Cemitério
  // ==========================================
  {
    id: 'omulu', name: 'Exu Rei / Omulu', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas'],
    meaning: 'Rei e Soberano da Kalunga Pequena (Cemitério)',
    beverage: 'Cachaça, Água', smoke: 'Charuto',
    offerings: 'Pipoca, Padê com mel ou dendê, Bife de gado mal passado, Moedas, Limão', herbs: ['Mamona', 'Aroeira', 'Cipreste'],
    description: 'Governa o Reino da Kalunga Pequena. Senhor da vida e da morte, do tempo que não recua, da cura das chagas e do silêncio onde ilusão humana termina.',
    personalityArchetype: 'Austero, calado, profundamente sábio, justo sem sentimentalismo e detentor do poder de curar ou sentenciar.',
    ancestralRootRole: 'Juiz e médico maior da linhagem: encaminha dor e doença da família, decreta fim de tempo vencido e blinda a vida.',
    oracleVoice: 'Enterre o ciclo que acabou, meu filho, sem cena e sem transformar luto em moradia. Exu Rei, Omulu, soberano da Kalunga Pequena: tempo não discute com vaidade nem aceita choro no lugar de prazo vencido. Trate a chaga escondida e pare de gastar vida com quem foi sentenciado pela própria conduta; feche na hora certa.'
  },
  {
    id: 'rainha-cemiterio', name: 'Pombagira Rainha do Cemitério', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas', 'cruzeiro'],
    meaning: 'Rainha e Soberana da Kalunga Pequena (Cemitério)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Sete rosas vermelhas e pretas, Padê, Pipoca, Velas pretas', herbs: ['Rosa Escura', 'Arruda', 'Losna'],
    description: 'Rainha do campo santo. Rege mudança definitiva, corte de ligação falida e domínio sobre passagem de morte e recomeço.',
    personalityArchetype: 'Majestosa, fria diante de drama fútil, não recua na proteção dos seus e senhora da verdade nua.',
    ancestralRootRole: 'Sepulta tempo de dor, viuvez espiritual e traição na linhagem, fazendo quem veio depois renascer soberano.',
    oracleVoice: 'Feche esse luto de vez e não atenda o chamado do traidor arrependido que quer consolo. Eu governo a Kalunga Pequena, Reino do Cemitério. Cova fechada não recebe defunto pedindo cama, mesa e cabeça de volta. Corte o laço que te puxava para trás. Jogue fora foto e recado que alimentam volta impossível; governe o que sobrou, minha filha.'
  },
  {
    id: 'sete-porteiras', name: 'Exu Sete Porteiras', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião da Porteira (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Chaves, Moedas, Velas', herbs: ['Pinhão Roxo', 'Guiné', 'Aroeira'],
    description: 'Chefe do Povo da Porteira. Guarnece entrada e saída dos cemitérios, fiscalizando quem entra e quem sai. Destranca causa de justiça, bem guardado e caminho fechado por demanda.',
    personalityArchetype: 'Vigilante rigoroso, metódico, guarda as chaves de passagem e intolerante com invasor.',
    ancestralRootRole: 'Guardião das fronteiras da família: tranca porta contra morte precoce e miséria, abrindo passagem de direito.',
    oracleVoice: 'Pergunte quem vem, o que quer e o que traz na mão antes de abrir sua porteira. Sete Porteiras, da Kalunga Pequena: chave entregue para pessoa errada fecha sua própria passagem. Confira parente, sócio e amante pelo histórico, não pela conversa bonita. Guarde a entrada com rigor; prejuízo evitado na porteira não precisa de acerto depois.'
  },
  {
    id: 'pombogira-sete-porteiras', name: 'Pombagira Sete Porteiras', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada'],
    meaning: 'Chefe do Povo / Legião da Porteira (Kalunga Pequena)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê, Chaves simbólicas', herbs: ['Arruda', 'Pinhão Roxo', 'Losna'],
    description: 'Chefe do Povo da Porteira. Senhora das passagens da Kalunga: exige rigor em acordo e saudação, abrindo caminho trancado a sete chaves por demanda.',
    personalityArchetype: 'Firme, decidida e seletiva: sabe quem merece entrar na vida e quem fica do lado de fora.',
    ancestralRootRole: 'Ensina a coroa a pôr limite que não se atravessa contra gente que faz mal e só suga.',
    oracleVoice: 'Quem não cumpre o combinado fica do lado de fora a partir de agora, sem pena virando convite. Eu sou Sete Porteiras, da Kalunga Pequena, e limiar meu não se cruza por dó. Porta aberta para qualquer batida bonita transforma casa em bagunça e descanso em corredor de gente sem palavra. Porteira guardada protege seu caminho inteiro; feche a sua.'
  },
  {
    id: 'sete-catacumbas', name: 'Exu Sete Catacumbas', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / Legião das Tumbas (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Velas pretas, Moedas', herbs: ['Mamona', 'Aroeira', 'Pimenta'],
    description: 'Chefe do Povo das Tumbas. Acompanha silêncio das tumbas e terra que recebe, virando carga pesada e demanda de morte em muralha de proteção e estabilidade.',
    personalityArchetype: 'Reservado ao extremo, fundo, guardião de segredo que não vem à tona, leal na defesa escondida.',
    ancestralRootRole: 'Guarda ossos e honra de antepassado sepultado, enterrando demanda lançada contra nome da família.',
    oracleVoice: 'Deixe assunto enterrado debaixo da terra, sem mostrar para curioso nem alimentar conversa do que acabou. Meu povo é o das Tumbas na Kalunga Pequena, eu, Sete Catacumbas. Demanda contra seu nome fica debaixo da terra quando você para de regar a história todo dia. Feche a tumba. Libere seus passos com a terra firme debaixo dos pés outra vez.'
  },
  {
    id: 'rainha-catacumbas', name: 'Rainha das Sete Catacumbas', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas'],
    meaning: 'Chefe do Povo / Legião das Tumbas (Kalunga Pequena)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas pretas/vermelhas, Padê, Pipoca', herbs: ['Losna', 'Arruda', 'Comigo-Ninguém-Pode'],
    description: 'Chefe do Povo das Tumbas. Guarda galeria debaixo da terra da Kalunga e opera mudança radical para sanar problema antigo e dor funda.',
    personalityArchetype: 'Intensa, calada, visão funda sobre intenção humana.',
    ancestralRootRole: 'Resgata força da coroa quando a pessoa se sente sepultada viva pelas circunstâncias.',
    oracleVoice: 'Nomeie o que prende você há anos e olhe o fundo da dor sem enfeite nem desculpa. Eu sou Rainha das Sete Catacumbas, na Kalunga Pequena, e mando cortar o que mantém seu corpo embaixo. Suba com as próprias pernas, um degrau por vez. Não espere mão salvadora da pessoa que cavou o buraco e ainda exige gratidão pela queda.'
  },
  {
    id: 'pinga-fogo', name: 'Exu Pinga Fogo', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['lira', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião do Forno (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê quente com mel/dendê, Pimentas, Raspas de gengibre', herbs: ['Pimenta', 'Enxofre', 'Gengibre'],
    description: 'Chefe do Povo do Forno. Rege forno crematório, fogo fátuo e mudança rápida da matéria em cinzas: queima carga, sujeira de demanda e feitiço com velocidade de forno.',
    personalityArchetype: 'Ígneo, direto, intolerante a falsidade, rápido no contra-ataque e purificador pelo fogo.',
    ancestralRootRole: 'Calcina demanda antiga da família e limpa corpo e coroa.',
    oracleVoice: 'Jogue no fogo papel velho, roupa de fase morta e vínculo com gente falsa que você guarda adiando a limpeza. Pinga Fogo, do povo do Forno na Kalunga Pequena: forno meu não devolve resto para ocupar lugar na casa. Pare de cheirar cinza para conferir se ainda presta; resto guardado volta a cheirar no ambiente inteiro.'
  },
  {
    id: 'rainha-forno', name: 'Pombagira Rainha do Forno', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['lira'],
    meaning: 'Chefe do Povo / Legião do Forno (Kalunga Pequena)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Pimentas, Padê quente', herbs: ['Arruda', 'Pimenta', 'Gengibre'],
    description: 'Chefe do Povo do Forno. Senhora do forno da Kalunga: orienta espírito revoltado e consome paixão doentia e demanda de amarração no calor da forja.',
    personalityArchetype: 'Temperamento de fogo sob comando preciso: apaixonada pela verdade e letal contra covarde.',
    ancestralRootRole: 'Queima ligação de submissão e sofrimento passional da linhagem, devolvendo fogo próprio.',
    oracleVoice: 'Devolva presente, bloqueie o número e aguente a abstinência sem correr atrás do homem que transforma amor em submissão. Eu sou Rainha do Forno, na Kalunga Pequena, e paixão que dobra e humilha passa pelo meu fogo até a corrente derreter. Proteja liberdade, sono e sustento de atenção quente de madrugada. Saia inteira do outro lado, minha filha, sem voltar.'
  },
  {
    id: 'exu-caveira', name: 'Exu Caveira', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada', 'cruzeiro'],
    meaning: 'Chefe do Povo / Legião das Caveiras (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê ou mel, Milho torrado, Bife de gado mal passado, Limão em rodelas, 7 pimentas', herbs: ['Aroeira', 'Cipreste', 'Mamona'],
    description: 'Chefe do Povo das Caveiras. Senhor da ossada humana, mestre de estratégia de guerra e igualdade total perante a morte: ensina disciplina, ética, coragem e lealdade incondicional.',
    personalityArchetype: 'Direto, sem rodeio, duro com traidor, leal como irmão de armas e dono de humor ácido e certeiro.',
    ancestralRootRole: 'Firma base moral e espiritual da coroa: mantém quem veio depois de pé quando tudo ao redor desmorona.',
    oracleVoice: 'Fale a verdade inteira e cumpra a palavra dada, meu filho, de cabeça erguida diante de ameaça e fofoca. Exu Caveira, do povo das Caveiras na Kalunga Pequena: máscara cai diante de mim porque ninguém sustenta pose para sempre. Encare quem você precisa encarar. Traidor se reconhece pelo cheiro antes da boca abrir; confie nisso.'
  },
  {
    id: 'pombogira-caveira', name: 'Pombagira Caveira', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['encruzilhada', 'almas'],
    meaning: 'Chefe do Povo / Legião das Caveiras (Kalunga Pequena)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Pipoca, Velas pretas', herbs: ['Rosa Vermelha', 'Arruda', 'Losna'],
    description: 'Chefe do Povo das Caveiras. Guerreira da Kalunga: vai à raiz da angústia, arranca demanda enterrada e amor falso, e traz cura do corpo e da honra.',
    personalityArchetype: 'Franca ao extremo, destemida, precisa na fala e feroz na defesa de quem caminha com retidão.',
    ancestralRootRole: 'Corta ilusão da família, fortalecendo base do sentimento e saúde física da linhagem.',
    oracleVoice: 'Amor falso e desculpa esfarrapada repetida todo mês: você já sabe a verdade e finge não ver. Eu sou a Pombagira Caveira, da Kalunga Pequena, e mentira não recebe mão na cabeça na minha presença. Arranque a história pela raiz, olhe o prejuízo no papel e decida com cabeça fria, mesmo doendo na hora. Honra não volta chorando para quem pisou em você.'
  },
  {
    id: 'exu-pimenta', name: 'Exu Pimenta', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['matas'],
    meaning: 'Chefe do Povo / Legião da Kalunga da Mata',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê com muitas pimentas, Carnes', herbs: ['Pimenta Dedo-de-Moça', 'Guiné', 'Aroeira'],
    description: 'Chefe do Povo da Kalunga da Mata. Governa Kalunga da Mata e terra que recebe na floresta: desorienta inimigo, queima língua ferina e liberta de vício herdado.',
    personalityArchetype: 'Ardente, reativo contra injustiça, protetor feroz que devolve veneno a quem lançou.',
    ancestralRootRole: 'Queima parasitismo e vício que tentam se repetir de geração em geração.',
    oracleVoice: 'Não devolva recado e não entre em conversa de esquina para alimentar quem só quer ver sangue. Minha linha é a Kalunga da Mata, eu, Exu Pimenta. Língua dos outros arde, mas a sua pode entregar seu pescoço mais rápido. Corte o vício repetido na família como se fosse destino. Boca fechada na hora certa te mantém inteiro; guarde a sua.'
  },
  {
    id: 'maria-pimenta', name: 'Pombagira Maria Pimenta', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['matas', 'lira'],
    meaning: 'Chefe do Povo / Legião da Kalunga da Mata',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Padê quente, Rosas, Pimentas', herbs: ['Pimenta', 'Samambaia', 'Arruda'],
    description: 'Chefe do Povo da Kalunga da Mata. Destrói demanda antiga da família, inveja velada e limitação espiritual agressiva com calor cortante do axé.',
    personalityArchetype: 'Intensa, provocadora contra falso santo, protetora incansável e cheia de força do corpo.',
    ancestralRootRole: 'Corta apatia e medo na linhagem, injetando sangue quente, coragem e defesa ativa.',
    oracleVoice: 'Levante a cabeça, exija o que te devem e bota limite em quem diminui você dentro de casa e na rua. Eu sou Maria Pimenta, da Kalunga da Mata, e medo morno atrai inveja velada para mulher apagada. Maldição de família se quebra com decisão, trabalho e sangue quente. Ocupe seu lugar de voz firme; choro escondido não espanta ninguém.'
  },
  {
    id: 'exu-corcunda', name: 'Exu Corcunda', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['cruzeiro', 'almas'],
    meaning: 'Chefe do Povo / Legião da Lomba (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Velas, Moedas', herbs: ['Guiné', 'Aroeira', 'Losna'],
    description: 'Chefe do Povo da Lomba na Kalunga Pequena. Senhor das lombas e ladeiras do cemitério: carrega e descarrega fardo pesado de demanda, mascara proteção e tira rumo de atacante malicioso.',
    personalityArchetype: 'Paciente, resistente ao peso, cabeça que arma o passo fingindo fragilidade para desarmar arrogância do inimigo.',
    ancestralRootRole: 'Alivia fardo pesado de antepassado que trabalhou até exaustão, ensinando a dividir e soltar peso alheio.',
    oracleVoice: 'Largue o fardo alheio que dobra suas costas: problema de irmão, dívida de parente e tristeza de gente que não quer se levantar. Exu Corcunda, do povo da Lomba na Kalunga Pequena: ajudo quem anda, não quem só pesa. Guarde força para sua própria subida, porque ladeira nenhuma perdoa excesso de carga nem ajuda virada obrigação.'
  },
  {
    id: 'pombogira-rainha-lomba-cemiterio', name: 'Pombagira Rainha da Lomba', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['cruzeiro', 'almas'],
    meaning: 'Chefe do Povo / Legião da Lomba (Kalunga Pequena)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê de mel, Pipoca', herbs: ['Losna', 'Arruda', 'Rosa Vermelha'],
    description: 'Chefe do Povo da Lomba na Kalunga Pequena. Senhora do ponto alto da Kalunga: cega visão de inimigo espiritual e neutraliza perturbação antes que chegue ao lar.',
    personalityArchetype: 'Vigilante do alto, serena, cabeça que arma o passo e não recua na proteção dos seus.',
    ancestralRootRole: 'Põe a coroa acima do alcance de inveja rasteira, garantindo visão clara em subida difícil.',
    oracleVoice: 'Escute quando eu afasto alguém do seu caminho e não desça para brigar com inveja rasteira. Eu sou Rainha da Lomba, na Kalunga Pequena, e do alto vejo quem vem com flor e quem esconde pedra. Não mostre sua casa para qualquer visita. Não entregue descanso e planos para quem fareja fraqueza. Distância guarda lugar alto; mantenha a sua.'
  },
  {
    id: 'exu-male', name: 'Exu Malê', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas', 'encruzilhada'],
    meaning: 'Chefe do Povo / Legião das Mirongas (Kalunga Pequena)',
    beverage: 'Vinho, Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Ervas curativas, Pós, Cânticos', herbs: ['Ervas curativas variadas', 'Sândalo', 'Mirra'],
    description: 'Chefe do Povo das Mirongas. Maior mestre das mirongas, patuás, escritas de fundamento e segredos de desencarne: antigo sábio africano que desfaz demanda complexa e restaura equilíbrio.',
    personalityArchetype: 'Erudito do fundamento, disciplinado, calado, cabeça que arma o passo e avesso a ignorância ritual.',
    ancestralRootRole: 'Herança direta dos velhos mestres da linhagem: inteligência ritual, palavra de poder e quebra de demanda antiga.',
    oracleVoice: 'Estude antes de mover qualquer coisa e não mexa no que você não sabe fechar depois. Eu sou Exu Malê, do povo das Mirongas na Kalunga Pequena, e mironga não aceita mão curiosa. Palavra errada desfaz trabalho e escrita torta volta contra quem escreveu sem fundamento. Só aja com fundamento, certeza e respeito por quem veio antes de você.'
  },
  {
    id: 'rainha-mironga', name: 'Pombagira Rainha da Mironga / Mirongueira', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: ['almas', 'matas'],
    meaning: 'Chefe do Povo / Legião das Mirongas (Kalunga Pequena)',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Flores, Perfumes, Pós mágicos, Padê de mel', herbs: ['Artemísia', 'Rosa Branca', 'Alfazema'],
    description: 'Chefe do Povo das Mirongas. Sábia detentora de fundamento velado, encanto de cura e segredo da noite: traz apaziguamento de tormenta interna e volta da paz à cabeça.',
    personalityArchetype: 'Misteriosa, faro fino ao extremo, conhecedora de saber antigo e palavras que mudam destino em silêncio.',
    ancestralRootRole: 'Preserva dom de vidência e segredo de cura das antigas benzedeiras e feiticeiras da família.',
    oracleVoice: 'Acalme a tormenta dentro de casa, arrume a cabeça e feche a porta para amiga fofoqueira. Rainha da Mironga, na Kalunga Pequena: meu trabalho assenta na noite, sem plateia, anúncio nem testemunha curiosa. Deixe o tempo dele correr longe de gente que só quer atrapalhar. Força revelada cedo demais perde o ponto exato de agir; espere.'
  }
];

export const ancestralEntities = entities;
