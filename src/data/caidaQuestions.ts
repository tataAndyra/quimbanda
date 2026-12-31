// Perguntas clássicas das 7 caídas do Oráculo de Quimbanda.
// Cada caída responde o que o consulente pergunta de verdade naquele tema:
// respostaAberta = caminho aberto, tridente apontando para frente, Maioral a favor;
// respostaFechada = caminho fechado, tridente travado ou voltado contra, Maioral negando.
// moedaEspiritual / moedaMaterial dizem onde mora a questão e como a leitura muda por isso.

export interface CaidaQuestion {
  pergunta: string;
  respostaAberta: string;
  respostaFechada: string;
  moedaEspiritual: string;
  moedaMaterial: string;
}

export const caidaQuestions: Record<number, CaidaQuestion[]> = {
  // 1 — Personalidade, energia, como a pessoa está
  1: [
    {
      pergunta: 'Como eu estou de verdade neste momento?',
      respostaAberta:
        'Você está de pé, com a cabeça respondendo e a força voltando para o corpo. O peso que vinha nas costas começa a sair e você volta a decidir sem pedir licença. É hora de agir no seu nome, sem esperar aprovação de ninguém.',
      respostaFechada:
        'Você está cansado por dentro e segurando a pose por fora. A cabeça gira, o corpo cobra e qualquer cobrança pequena vira peso grande. Recolhe a força primeiro, depois encara o que está pedindo decisão.',
      moedaEspiritual:
        'Se a questão mora no espiritual, a firmeza vem da guarda acordada: a intuição acerta, o sonho avisa e o arrepio aponta antes de a boca falar. Fechado aqui é carga acumulada pedindo limpeza, não falta de capacidade sua.',
      moedaMaterial:
        'No material, força se prova no sono, no apetite, no dinheiro em ordem e na paciência com quem vive perto. Corpo descansado e conta em ordem sustentam a cabeça firme.',
    },
    {
      pergunta: 'Qual é a minha energia, o meu jeito que os outros sentem quando eu chego?',
      respostaAberta:
        'Você chega e o ambiente sente: presença de quem não passa despercebido e palavra que pesa. Quem é de verdade se aproxima, quem vive de mentira se incomoda sem saber dizer por quê. Sua energia abre porta quando você fala direto, sem rodeio.',
      respostaFechada:
        'Sua energia está espalhada e os outros sentem a dúvida antes de sentir a força. Você entra pedindo espaço em vez de ocupar o seu, e gente fraca monta em cima disso. Fecha a boca sobre seus planos e deixa o resultado falar.',
      moedaEspiritual:
        'No espiritual, é a polaridade que manda: Exu à frente dá presença de rua, corte e decisão; Pombagira à frente dá magnetismo, desejo e leitura fina das pessoas. Um dos dois está chamando mais alto agora, e é esse lado que os outros estão sentindo.',
      moedaMaterial:
        'No material, sua energia aparece no jeito de vestir, de andar e de sustentar a palavra dada. Prometeu e cumpriu, o respeito fica; prometeu e falhou, nem reza devolve a imagem.',
    },
    {
      pergunta: 'Estou forte ou enfraquecido? Minha cabeça está firme?',
      respostaAberta:
        'Sua cabeça está firme e o pensamento não está sendo levado por qualquer vento. Você aguenta pressão, escuta o que não quer ouvir e mesmo assim decide. A força está voltando porque você parou de gastar energia com quem não merece.',
      respostaFechada:
        'Você está enfraquecido e a cabeça está mole para influência dos outros. Hoje qualquer opinião atravessa, qualquer medo vira verdade e você muda de ideia conforme quem falou por último. Não decide nada grande nesse estado.',
      moedaEspiritual:
        'No espiritual, guarda acordada firma o pensamento: sonho avisa, intuição acerta e decisão não gira com qualquer vento; guarda dormindo embaralha a cabeça, some com o sonho e cala a intuição.',
      moedaMaterial:
        'No material, cabeça firme se faz com sono, comida e conta paga; corpo sem descanso, comida sem hora e problema empurrado com a barriga derrubam o pensamento.',
    },
    {
      pergunta: 'O que está me travando por dentro?',
      respostaAberta:
        'O que te travava está nomeado e perdendo força: você já sabe qual é o medo e de onde ele veio. Daqui para frente a trava vira lição, não corrente. O tridente aponta para fora, é sair do lugar onde você ficou preso repetindo a mesma cena.',
      respostaFechada:
        'Você está travado numa mágoa antiga que finge que já passou. É ela que decide por você: você diz não quando quer dizer sim e foge justamente do que pode te levantar. Enquanto não encarar essa ferida, caminho novo nenhum se sustenta.',
      moedaEspiritual:
        'No espiritual, trava antiga se corta acertando promessa, fundamento e morto da família que cobra atenção; cobrança acertada para de decidir por você.',
      moedaMaterial:
        'No material, a trava tem nome e endereço: dívida, emprego que humilha, relação que suga ou casa onde você não manda em nada. Resolve o fato concreto que a cabeça destrava junto.',
    },
    {
      pergunta: 'Minha natureza é de abrir caminho ou de bater de frente?',
      respostaAberta:
        'Você é de abrir caminho: onde os outros veem parede, você acha a fresta e passa. Sua força é movimento, conversa e acordo fechado na hora certa. Quando usa a cabeça antes da boca, ninguém te segura.',
      respostaFechada:
        'Você é de bater de frente e está pagando caro por isso. Nem toda porta se abre no chute; tem porta que só abre com palavra certa e paciência de esperar a hora. Teimosia sem estratégia vira só desgaste e inimigo de graça.',
      moedaEspiritual:
        'No espiritual, quem nasce de Encruzilhada abre caminho negociando; quem carrega Cruzeiro e Kalunga forte corta e encerra. Seu reino de origem no jogo diz qual dessas forças manda em você.',
      moedaMaterial:
        'No material, abrir caminho é contato, proposta e nome limpo na rua; bater de frente é briga no trabalho, processo e porta fechada por orgulho. O bolso sente a diferença rápido.',
    },
    {
      pergunta: 'O que eu preciso mudar em mim agora?',
      respostaAberta:
        'Você já começou a mudar e o jogo confirma: é sustentar o novo jeito sem voltar atrás na primeira dificuldade. Corte o costume que te derrubava e mantenha a palavra que você deu a si mesmo. Quem te conhecia antigo vai estranhar, e isso é bom sinal.',
      respostaFechada:
        'Você precisa parar de se sabotar na hora de colher. Trabalha, luta, chega perto, e aí arruma uma briga, um gasto ou uma desistência para voltar ao zero. Sem cortar esse costume, nenhum trabalho espiritual segura o resultado.',
      moedaEspiritual:
        'No espiritual, a mudança pedida é de conduta com a sua guarda: menos promessa no desespero, mais firmeza no dia comum. Ancestral respeita quem sustenta, não quem só lembra quando aperta.',
      moedaMaterial:
        'No material, muda o hábito que come seu dinheiro e seu tempo: gasto para aparecer, favor para quem não retribui, noite virada sem necessidade. Mudança de verdade aparece no dinheiro guardado e no dia organizado.',
    },
    {
      pergunta: 'Como os outros me enxergam? Qual é a minha imagem na rua?',
      respostaAberta:
        'Na rua seu nome está limpo e sua palavra tem peso. Gente que você nem conhece já ouviu falar bem de você, e é isso que abre porta antes de você chegar. Cuida dessa imagem, ela vale mais que anúncio.',
      respostaFechada:
        'Tem gente falando de você pelas costas e sua imagem está sendo arranhada por fofoca e por erro seu também. Você deu munição: falou demais, confiou em quem não devia ou deixou promessa sem cumprir. Silêncio e resultado recompõem o nome.',
      moedaEspiritual:
        'No espiritual, nome na rua é Lira: palavra que gira, desejo e respeito ou desprezo circulando sem você ver. Guarda firme protege o nome; guarda largada deixa qualquer boca te derrubar.',
      moedaMaterial:
        'No material, imagem é o que você entrega: serviço feito, conta paga, compromisso cumprido. É isso que o povo comenta quando você vira as costas.',
    },
  ],

  // 2 — Amor, sentimental, emocional
  2: [
    {
      pergunta: 'Ele vai voltar? Ela vai voltar para mim?',
      respostaAberta:
        'Volta. A pessoa saiu, mas não fechou a porta por dentro: pensa, compara e sente falta do que tinha com você. A volta vem por contato dela, mensagem ou pretexto bobo para puxar conversa. Não corre atrás agora, deixa a saudade trabalhar e recebe de cabeça erguida.',
      respostaFechada:
        'Não volta do jeito que você quer. Pode até aparecer por carência, sexo ou costume, mas para ficar e construir, não. Essa porta fechou e insistir só vai te humilhar e atrasar quem realmente vem para você.',
      moedaEspiritual:
        'No espiritual, volta se mostra em sonho repetido, nome surgindo do nada e caminho de amor respondendo; ligação cortada na raiz não se sustenta com amarração nenhuma.',
      moedaMaterial:
        'No material, volta se prova no fato: a pessoa procura, desbloqueia e arruma pretexto para contato; saudade sem fato nenhum não traz ninguém de volta.',
    },
    {
      pergunta: 'Ele me ama? Ela me ama de verdade?',
      respostaAberta:
        'Ama, e ama do jeito dele: não é de falar bonito, mas está presente, protege e escolhe você quando precisa escolher. O sentimento é firme e não é só desejo de momento. Cobra atitude quando faltar, mas não duvida do que o jogo está mostrando.',
      respostaFechada:
        'Não ama como você merece ser amado. Tem desejo, costume ou conveniência, mas amor que sustenta, não. Você está dando sentimento inteiro para quem devolve metade, e isso vai te secar.',
      moedaEspiritual:
        'No espiritual, amor verdadeiro vem com Pombagira ou Exu de amor firmando os dois: atração, respeito e proteção andando juntos. Só desejo sem guarda vira paixão que queima e apaga rápido.',
      moedaMaterial:
        'No material, amor se prova em tempo, presença, dinheiro dividido e plano feito junto. Quem ama aparece na dificuldade, não só na cama e na festa.',
    },
    {
      pergunta: 'Ele pensa em mim? Ela pensa em mim?',
      respostaAberta:
        'Pensa, e pensa mais do que admite. Seu nome volta na cabeça dele no silêncio, na música, no lugar onde vocês iam. Ele segura o contato por orgulho, mas o pensamento está preso em você.',
      respostaFechada:
        'Não pensa como você imagina. A cabeça dele já está em outra vida, outra rotina, outra pessoa, e você virou lembrança distante. Ficar alimentando essa esperança é o que está te prendendo.',
      moedaEspiritual:
        'No espiritual, pensamento forte aparece em sonho seu com a pessoa, arrepio do nada e nome dela cruzando seu dia sem explicação. É ligação ainda acesa dos dois lados.',
      moedaMaterial:
        'No material, pensamento se prova em fato: olhar seu perfil, perguntar de você para conhecidos e arrumar desculpa para contato; sem fato nenhum, não alimente esperança.',
    },
    {
      pergunta: 'Tem traição? Tem mentira nessa relação?',
      respostaAberta:
        'Não tem traição consumada. Tem conversa escondida, ciúme, medo e coisa mal explicada que está virando veneno entre vocês. O jogo abre para a verdade aparecer em conversa franca, antes que a desconfiança destrua o que ainda é limpo.',
      respostaFechada:
        'Tem mentira e tem outra pessoa na história. Não é impressão sua nem ciúme bobo: o jogo mostra esconderijo, palavra que não bate e desejo dividido. Você já sentiu, só estava esperando confirmação para acreditar.',
      moedaEspiritual:
        'No espiritual, mentira se mostra em caminho de amor cortado e presença de outra pessoa atravessada na cama do casal; verdade falada de frente limpa o que ainda é limpo.',
      moedaMaterial:
        'No material, mentira deixa rastro: celular virado, horário que não fecha, dinheiro que some, história que muda cada vez que conta. Junta os fatos e você não precisa de prova maior.',
    },
    {
      pergunta: 'Meu caminho no amor está aberto ou fechado?',
      respostaAberta:
        'Está aberto. Gente nova pode chegar e relação que existe pode firmar, porque seu caminho no amor voltou a andar. Sai de casa, aceita convite, mostra quem você é sem vergonha. O amor te acha em movimento, não trancado esperando.',
      respostaFechada:
        'Está fechado, e não é azar: é mágoa antiga, ex ainda ocupando a cabeça ou demanda em cima do seu sentimento. Nesse estado você atrai sempre o mesmo tipo que te machuca. Limpa o caminho antes de procurar pessoa nova.',
      moedaEspiritual:
        'No espiritual, caminho aberto se sustenta com guarda de Pombagira ou Exu de amor firmada, conforme sua polaridade. Encontro de verdade vem com sinal claro: sonho, recado e pessoa que chega sem forçar.',
      moedaMaterial:
        'No material, caminho aberto também se faz: cuidar do corpo, da roupa, do lugar onde você frequenta e de quem você deixa se aproximar. Ninguém encontra amor novo repetindo a mesma rotina de sempre.',
    },
    {
      pergunta: 'Ele está solteiro ou casado? Ela tem alguém?',
      respostaAberta:
        'Está livre. Não tem compromisso firme segurando essa pessoa, no máximo um rolo fraco que não manda no coração dela. Se você quer, o caminho para se aproximar está limpo, sem atravessar relação de ninguém.',
      respostaFechada:
        'Tem alguém, e tem compromisso. Pode dizer que está separado, que não ama mais, que é só costume, mas a ligação existe e você entraria como terceiro na história. O jogo não abençoa começar amor em cima da relação dos outros.',
      moedaEspiritual:
        'No espiritual, laço escondido se mostra em caminho amarrado a outra pessoa, mesmo quando a boca diz que está solteira; caminho livre se mostra sem esse laço atravessado.',
      moedaMaterial:
        'No material, confere a vida real: mora com alguém, tem rotina de casal, some no fim de semana. Fato assim vale mais que promessa de quem quer te pegar escondido.',
    },
    {
      pergunta: 'Essa relação tem futuro? Vamos ficar juntos?',
      respostaAberta:
        'Tem futuro e vocês ficam juntos, mas não do jeito bagunçado de agora. Vem uma conversa que acerta o rumo, define o que cada um quer e firma o compromisso. Quem sustentar a palavra nessa conversa ganha a relação.',
      respostaFechada:
        'Não tem futuro do jeito que está, e o jogo não mostra virada. É relação de desgaste, idas e vindas, promessa que nunca vira fato. Ficar é adiar a dor e perder anos que não voltam.',
      moedaEspiritual:
        'No espiritual, relação com futuro tem guarda dos dois se respeitando e caminho de amor aberto nos dois lados. Quando só um carrega o espiritual da relação, o peso quebra o casal.',
      moedaMaterial:
        'No material, futuro se constrói com casa, conta, plano e respeito no dia a dia. Amor sem estrutura vira só saudade e briga por dinheiro.',
    },
  ],

  // 3 — Trabalho e dinheiro
  3: [
    {
      pergunta: 'Vou conseguir emprego? Vou manter meu trabalho?',
      respostaAberta:
        'Consegue, e a porta abre por indicação ou contato que já conhece seu serviço. Seu nome está circulando bem onde importa. Prepara a palavra, chega na hora e não recusa a primeira oportunidade achando que vem coisa maior logo em seguida.',
      respostaFechada:
        'Nesse lugar, não firma. Ou a vaga não é sua, ou o emprego atual está com os dias contados e você já percebeu os sinais. Não espera ser mandado embora para se mexer: procura outro chão enquanto ainda tem salário entrando.',
      moedaEspiritual:
        'No espiritual, emprego aberto vem com caminho de rua destravado e Exu de trabalho empurrando seu nome para a pessoa certa. Fechado no espiritual, é demanda travando porta atrás de porta, e limpeza vem antes de procurar vaga nova.',
      moedaMaterial:
        'No material, emprego se ganha com currículo na mão, contato acionado e disponibilidade de verdade. O jogo abre a porta, mas quem atravessa é você batendo nela.',
    },
    {
      pergunta: 'Vou ter aumento? Vou ser promovido ou reconhecido?',
      respostaAberta:
        'Vem aumento e vem reconhecimento, porque seu serviço já está sendo visto por quem decide. O momento de pedir é agora, com resultado na mão e palavra firme, sem chorar nem ameaçar. Quem pede certo nessa hora, recebe.',
      respostaFechada:
        'Não vem aumento nesse lugar. Você entrega mais do que recebe e quem manda já acostumou com seu esforço de graça. Ou você põe limite e preço no seu trabalho, ou continua sendo usado até adoecer.',
      moedaEspiritual:
        'No espiritual, aumento é Lira girando a seu favor: nome conhecido, palavra que convence e dinheiro circulando para sua mão. Com a moeda espiritual fechada, seu valor é visto mas não é pago, sinal de caminho de dinheiro travado.',
      moedaMaterial:
        'No material, aumento se prova com número: meta batida, cliente trazido, problema resolvido. Leva o fato na conversa, porque patrão não aumenta salário por pena.',
    },
    {
      pergunta: 'Tem falsidade no meu trabalho? Tem gente querendo me derrubar?',
      respostaAberta:
        'Tem inveja e conversa pelas costas, mas não tem força para te derrubar. Quem fala de você fala porque não alcança seu lugar. Mantém a guarda, não conta seus planos no serviço e deixa seu resultado responder.',
      respostaFechada:
        'Tem falsidade pesada e gente trabalhando para te tirar do caminho. É colega sorrindo na frente e armando atrás, levando seu nome para a chefia. Não confia segredo, guarda prova do seu serviço e não entra em briga que te exponha.',
      moedaEspiritual:
        'No espiritual, falsidade que vira demanda aparece como olho gordo e palavra lançada contra seu nome. Firmeza de guarda corta a língua de quem fala e devolve o peso para quem lançou.',
      moedaMaterial:
        'No material, falsidade se enfrenta com registro: mensagem guardada, tarefa entregue com data, conversa importante por escrito. Papel na mão desarma fofoqueiro.',
    },
    {
      pergunta: 'Estão falando mal de mim?',
      respostaAberta:
        'Falam, mas é fala fraca, de quem não tem o que fazer. Não está pegando no seu nome nem fechando suas portas. Quem trabalha e entrega não precisa se explicar para plateia de desocupado.',
      respostaFechada:
        'Estão falando, e a fala está pegando. Seu nome anda sendo sujado em roda que decide oportunidade, e isso já está te custando dinheiro e respeito. Corta a fonte: descobre quem espalha, fecha sua boca sobre sua vida e recompõe a imagem com resultado.',
      moedaEspiritual:
        'No espiritual, língua contra o nome gira na Lira para derrubar; firmeza de guarda corta essa língua e faz o nome circular limpo.',
      moedaMaterial:
        'No material, fofoca se alimenta do que você mesmo conta. Vida exposta demais vira munição; discrição e serviço bem feito calam a roda com o tempo.',
    },
    {
      pergunta: 'Vou conseguir pagar minha dívida? Saio do vermelho?',
      respostaAberta:
        'Sai, e sai pagando com dinheiro que entra de trabalho e de acerto que estava travado. A dívida tem fim, desde que você negocie, fixe parcela que cabe no bolso e pare de fazer conta nova para tapar a velha. O jogo mostra fôlego voltando.',
      respostaFechada:
        'Do jeito que está, não sai. Você paga juro, faz dívida nova e o buraco só muda de nome. Sem cortar gasto, renegociar tudo de uma vez e encarar o total sem medo, o vermelho vira morada.',
      moedaEspiritual:
        'No espiritual, caminho de dinheiro furado come o que chega e faz a dívida voltar; limpeza e firmeza fecham o ralo para o pagamento render.',
      moedaMaterial:
        'No material, dívida se paga com conta na ponta do lápis: quanto entra, quanto sai, o que corta hoje. Sem esse acerto frio, nenhum trabalho espiritual paga boleto por você.',
    },
    {
      pergunta: 'Meu negócio vai dar certo? Essa sociedade é boa para mim?',
      respostaAberta:
        'Dá certo, porque tem demanda real, seu nome vende e o sócio soma em vez de pesar. Fecha acordo por escrito, define quem manda no quê e não mistura amizade com caixa. Negócio com regra clara cresce sem virar briga.',
      respostaFechada:
        'Não entra nessa sociedade. O outro quer seu trabalho, seu nome ou seu dinheiro, e na hora do lucro a conversa muda. Negócio próprio até pode andar, mas com esse parceiro você perde dinheiro e amizade junto.',
      moedaEspiritual:
        'No espiritual, negócio bom tem caminho de Lira aberto e guarda dos dois lados se respeitando. Sociedade com demanda escondida aparece com dinheiro girando e sumindo sem explicação.',
      moedaMaterial:
        'No material, sociedade se prova em contrato, conta separada e prestação de contas todo mês. Quem foge de papel está preparando o golpe.',
    },
    {
      pergunta: 'O dinheiro vai entrar e ficar? Consigo guardar e prosperar?',
      respostaAberta:
        'Entra e fica. O tempo de dinheiro escorrendo pela mão está acabando, e você começa a guardar, investir no seu trabalho e ver sobra no fim do mês. Mantém a disciplina dos primeiros meses que a prosperidade firma.',
      respostaFechada:
        'Entra e sai na mesma velocidade. Você ganha, mas o dinheiro não cria raiz: gasto por impulso, favor para os outros e conta esquecida comem tudo. Sem mudar o jeito de lidar, ganhar mais só aumenta o tamanho do vazamento.',
      moedaEspiritual:
        'No espiritual, guarda de dinheiro sem firmeza deixa o ganho vazar na saída; firmeza de prosperidade faz o dinheiro criar raiz.',
      moedaMaterial:
        'No material, dinheiro fica com reserva separada, gasto anotado e não emprestar o que não pode perder. Prosperidade é hábito repetido, não sorte de um mês.',
    },
  ],

  // 4 — Saúde e espiritualidade
  4: [
    {
      pergunta: 'Minha saúde está firme ou tem algo escondido?',
      respostaAberta:
        'Sua saúde está firme e o corpo está respondendo bem. O que você sente é cansaço acumulado, não doença escondida se formando. Descanso de verdade e rotina posta em ordem devolvem o vigor que você acha que perdeu.',
      respostaFechada:
        'Tem algo pedindo atenção e você está empurrando com a barriga. O corpo já avisou mais de uma vez e o jogo confirma: não espera piorar. Faz o exame, procura o médico e encara o resultado de frente, que cedo tudo se trata melhor.',
      moedaEspiritual:
        'No espiritual, guarda firme fecha o corpo para carga do ambiente; guarda baixa deixa qualquer peso entrar e enfraquece a saúde.',
      moedaMaterial:
        'No material, saúde é exame em dia, comida, sono e não viver à base de remédio para dor. O jogo avisa, quem cuida do corpo é você.',
    },
    {
      pergunta: 'Esse cansaço e essa dor são do corpo ou é espiritual?',
      respostaAberta:
        'É do corpo pedindo descanso, não é demanda espiritual. Você vem forçando além do limite e a conta chegou em forma de dor e esgotamento. Dorme, come direito e diminui o ritmo por uns dias que o corpo se refaz.',
      respostaFechada:
        'Não é só corpo, não. Tem carga espiritual pesando: você acorda cansado, o peso mora nas costas e na cabeça, e exame nenhum explica o esgotamento. Precisa de limpeza para tirar o que está montado em você.',
      moedaEspiritual:
        'Na moeda espiritual, cansaço de demanda vem com sonho pesado, arrepio, ambiente carregado e vontade de sumir sem motivo. É peso que não nasceu no seu corpo, foi posto ou pegado no caminho.',
      moedaMaterial:
        'Na moeda material, cansaço de corpo melhora com sono e comida e piora com esforço; se descansar não resolve nada, o jogo manda olhar para o outro lado.',
    },
    {
      pergunta: 'Estou carregado? Tem demanda espiritual em cima de mim?',
      respostaAberta:
        'Você está limpo e sua guarda está segurando o que tentam lançar. Pode ter olho gordo e inveja ao redor, mas não pegou em você. Mantém sua firmeza em dia que a demanda bate e volta.',
      respostaFechada:
        'Está carregado, sim. Tem demanda pegada no seu caminho: trava no dinheiro, no amor e na cabeça ao mesmo tempo não é coincidência. Precisa de trabalho de limpeza para cortar o que foi feito e fechar seu corpo.',
      moedaEspiritual:
        'No espiritual, demanda pegada fecha caminho em várias áreas juntas e faz o Maioral negar onde antes abria; guarda firme mantém caminho aberto nas outras áreas.',
      moedaMaterial:
        'No material, demanda também se alimenta de ambiente bagunçado, gente negativa dentro de casa e vida sem ordem. Limpeza espiritual com casa e rotina em desordem dura pouco.',
    },
    {
      pergunta: 'Preciso de limpeza ou de trabalho espiritual agora?',
      respostaAberta:
        'Não é emergência nem trabalho novo: é manutenção da guarda e firmeza sustentada para manter o caminho aberto. Quem cuida da guarda no tempo bom não precisa correr no tempo ruim.',
      respostaFechada:
        'Precisa, e não é para depois. O jogo mostra caminho fechando e peso acumulando; esperar só aumenta o tamanho do trabalho. Limpeza primeiro, firmeza depois, e só então pedir abertura de caminho.',
      moedaEspiritual:
        'Na moeda espiritual, manutenção de guarda mantém caminho aberto no tempo bom; fechamento em várias áreas ao mesmo tempo cobra limpeza imediata.',
      moedaMaterial:
        'Na moeda material, manutenção é exame, sono e rotina em dia: corpo cuidado sustenta guarda firme.',
    },
    {
      pergunta: 'Minha espiritualidade está aberta ou fechada?',
      respostaAberta:
        'Está aberta. Você sente antes de acontecer, sonha e o sonho avisa, e sua intuição tem acertado mais do que você admite. Confia nesse canal e anota o que recebe, porque aviso ignorado repetido vira silêncio.',
      respostaFechada:
        'Está fechada. Você não sonha, não sente, não percebe sinal nenhum, e anda decidindo no escuro. Não é falta de dom, é caminho espiritual tampado por carga, mágoa ou fundamento largado.',
      moedaEspiritual:
        'No espiritual, a escuta se mostra em sonho que avisa, arrepio certo e intuição que acerta antes do fato; fechado é estática: sonho confuso, pressentimento que erra e sensação de estar sozinho mesmo acompanhado.',
      moedaMaterial:
        'No material, cabeça com silêncio escuta aviso; conta, briga e celular até de madrugada fecham a escuta.',
    },
    {
      pergunta: 'Vou melhorar? Esse tratamento vai dar resultado?',
      respostaAberta:
        'Vai melhorar e o tratamento acerta o alvo. O corpo responde, a dor recua e você volta a ter ânimo para a rotina. Não abandona no meio achando que já sarou, termina o que começou.',
      respostaFechada:
        'Desse jeito, não melhora. Ou o tratamento não é o certo para o seu caso, ou você não está fazendo sua parte direito. Volta ao médico, pede reavaliação e não aceita viver com dor como se fosse destino.',
      moedaEspiritual:
        'No espiritual, guarda firme sustenta a recuperação junto do tratamento; carga segurando o corpo trava a melhora mesmo com remédio certo.',
      moedaMaterial:
        'No material, tratamento dá resultado com horário certo, retorno marcado e exame de controle feito. Remédio tomado pela metade cura pela metade.',
    },
    {
      pergunta: 'Estou protegido espiritualmente? Minha guarda está firme?',
      respostaAberta:
        'Está protegido e sua guarda está de pé. Quem tenta te atingir encontra parede, e o que é lançado contra você volta para quem lançou. Continue cuidando de quem te guarda, que proteção também se alimenta de respeito.',
      respostaFechada:
        'Sua guarda está baixa e você está aberto. Qualquer olho gordo pega, qualquer ambiente carregado te derruba e você sente tudo dos outros. Não entra em lugar pesado nem conta seus planos até firmar sua proteção de novo.',
      moedaEspiritual:
        'Na moeda espiritual, guarda de pé se mostra em Exu e Pombagira respondendo na frente, caminho vigiado e sonho avisando antes do golpe; guarda baixa é silêncio total justamente quando você mais precisa de aviso.',
      moedaMaterial:
        'Na moeda material, proteção também é discrição: não expor dinheiro, conquista e plano para qualquer ouvido. Muita demanda começa em boca que você mesmo alimentou.',
    },
  ],

  // 5 — Vitórias, demandas e inimigos
  5: [
    {
      pergunta: 'Tenho inimigo? Tem demanda contra mim?',
      respostaAberta:
        'Tem gente contra você, mas a demanda não está pegando. Sua guarda está segurando e quem arma contra você está gastando força à toa. Não baixa a vigilância nem entrega seus planos, que o inimigo se cansa e se expõe sozinho.',
      respostaFechada:
        'Tem inimigo e tem demanda pegada. Não é paranoia sua: tem palavra lançada, olho em cima do seu caminho e trava onde antes andava. Precisa cortar essa demanda e fechar seu corpo antes de ela fechar mais áreas da sua vida.',
      moedaEspiritual:
        'No espiritual, demanda contra você se mostra em caminho que fecha sem motivo material e palavra lançada contra seu nome; guarda firme faz esse ataque não pegar.',
      moedaMaterial:
        'No material, inimigo também age com fofoca, sabotagem no trabalho e papelada contra você. Guarda prova, registra tudo e não dá munição em rede social.',
    },
    {
      pergunta: 'Quem está contra mim é de perto ou de longe? É gente conhecida?',
      respostaAberta:
        'É gente de longe, de fora do seu convívio, e sem força para chegar perto. Inveja de quem só conhece seu nome e sua conquista de ouvir falar. Não merece nem seu pensamento, quanto mais seu medo.',
      respostaFechada:
        'É de perto. É gente que senta à sua mesa, sabe da sua vida e sorri na sua frente. O jogo mostra conhecido, alguém que você ajuda ou já ajudou muito. Corta o acesso dessa pessoa à sua intimidade antes de qualquer outra coisa.',
      moedaEspiritual:
        'Na moeda espiritual, inimigo de perto tem presença conhecida atravessada no seu caminho e sabe onde lançar; inimigo de longe só alcança seu nome e não encontra brecha.',
      moedaMaterial:
        'Na moeda material, inimigo de perto se entrega perguntando demais da sua vida e comemorando de menos suas vitórias; inimigo de longe só conhece seu nome e sua conquista de ouvir falar.',
    },
    {
      pergunta: 'Vou vencer essa briga, esse processo, essa disputa?',
      respostaAberta:
        'Vence. A verdade está do seu lado e aparece na hora decisiva, com prova, testemunha ou papel que vira o jogo. Mantém a cabeça fria, não aceita acordo rebaixado por cansaço e deixa quem te defende trabalhar.',
      respostaFechada:
        'Não vence do jeito que está conduzindo. Tem papel faltando, prazo correndo contra você ou gente influente do outro lado. Ou muda a estratégia e busca acordo que não te destrua, ou a derrota vem com custo maior ainda.',
      moedaEspiritual:
        'No espiritual, vitória em disputa é Cruzeiro guardando sua passagem e demanda do outro lado sendo cortada. Fechado na moeda espiritual, o outro lado está com trabalho feito para travar sua causa.',
      moedaMaterial:
        'No material, processo se vence com documento, prazo cumprido e advogado que trabalha de verdade. Fé sem papel não ganha causa nenhuma.',
    },
    {
      pergunta: 'Fizeram trabalho contra mim? Tem macumba feita no meu caminho?',
      respostaAberta:
        'Tentaram, mas não pegou. O que foi feito bateu na sua guarda e perdeu força antes de fechar seu caminho. Você sentiu o peso passar, mas ele não criou raiz. Mantém a firmeza que a próxima tentativa também não pega.',
      respostaFechada:
        'Fizeram, e pegou. O jogo mostra trabalho feito com intenção de travar seu dinheiro, seu amor e sua cabeça ao mesmo tempo. Isso não se desfaz sozinho nem com pensamento positivo: precisa de trabalho de limpeza e corte de demanda.',
      moedaEspiritual:
        'Na moeda espiritual, trabalho feito se mostra em caminho fechado em sequência, sonho com sujeira e peso no corpo sem doença; guarda firme faz a tentativa perder força antes de criar raiz.',
      moedaMaterial:
        'Na moeda material, desconfia de quem teve acesso à sua casa, sua roupa, sua foto e sua comida justamente antes de tudo travar. O fato concreto aponta a mão que fez.',
    },
    {
      pergunta: 'Essa demanda se quebra? Consigo sair disso?',
      respostaAberta:
        'Se quebra, e o corte já está a caminho. Feito o trabalho de limpeza e firmada sua guarda, o peso sai, o caminho reabre e quem lançou recebe de volta o que mandou. Depois do corte, não volta para perto de quem te demandou.',
      respostaFechada:
        'Não se quebra sozinha. A demanda criou raiz porque foi alimentada por tempo, mágoa ou contato mantido com quem fez. Precisa de trabalho sério, com fundamento, e de você cortar o vínculo que mantém a porta aberta.',
      moedaEspiritual:
        'No espiritual, demanda se quebra na Kalunga e no Cruzeiro: corte, encerramento e guarda de passagem para não voltar. Fechado aqui significa que o trabalho precisa ser mais fundo, não que você esteja condenado.',
      moedaMaterial:
        'No material, sair disso também é mudar rotina, endereço de contato e círculo de gente. Continuar colado em quem te faz mal reabre o que o trabalho fechou.',
    },
    {
      pergunta: 'Devo bater de frente ou recuar agora?',
      respostaAberta:
        'Bate de frente, mas com cabeça: palavra firme, prova na mão e hora certa. Recuar agora seria entregar o que é seu e ensinar o outro lado que você aceita qualquer coisa. O jogo está do seu lado nessa confrontação.',
      respostaFechada:
        'Recua agora. Não é covardia, é estratégia: o terreno é do outro, a força está do outro lado e bater de frente hoje só te expõe e te desgasta. Sai de cena, junta prova e força, e volta quando o jogo virar.',
      moedaEspiritual:
        'Na moeda espiritual, o tridente diz a direção: apontando para frente, avança; travado ou voltado contra, recua e firma a guarda antes de qualquer embate. Exu não manda ninguém para briga perdida.',
      moedaMaterial:
        'Na moeda material, avalia o custo real: dinheiro, emprego, processo e gente que pode se voltar contra você. Briga que custa mais do que vale não é coragem, é prejuízo.',
    },
    {
      pergunta: 'Minha vitória vem? Quando o jogo vira a meu favor?',
      respostaAberta:
        'Vem, e o sinal da virada é concreto: uma notícia boa, um pagamento destravado ou uma pessoa mudando de lado a seu favor. Você já passou da parte mais pesada da demanda. Sustenta a firmeza que a vitória se confirma em fato, não só em promessa.',
      respostaFechada:
        'A vitória não vem enquanto você repetir o mesmo movimento que te colocou nessa situação. O jogo mostra espera longa para quem insiste no caminho fechado. Muda a rota, corta o vínculo errado e aí a virada começa a se desenhar.',
      moedaEspiritual:
        'No espiritual, virada se mostra em sonho e arrepio antes do fato acontecer; caminho fechado repetido não vira sozinho: muda a rota e corta o vínculo errado.',
      moedaMaterial:
        'No material, vitória se mede em papel assinado, dinheiro na conta e nome limpo. Enquanto o fato não chega, não comemora nem gasta por conta.',
    },
  ],

  // 6 — Destino, caminhos e mudança
  6: [
    {
      pergunta: 'Meu caminho está aberto ou fechado?',
      respostaAberta:
        'Está aberto. Porta que estava travada destrava, contato aparece e o que você planta agora colhe sem tanto esforço. Não desperdiça essa fase com dúvida: caminho aberto também fecha para quem fica parado olhando.',
      respostaFechada:
        'Está fechado, e forçar só machuca. Você bate na mesma porta, recebe o mesmo não e sai mais cansado de cada tentativa. Primeiro limpa e destrava o caminho, depois volta a andar, senão é só desgaste.',
      moedaEspiritual:
        'Na moeda espiritual, caminho é Encruzilhada: aberto, o tridente aponta para frente e o Maioral confirma; fechado, tem demanda ou cobrança ancestral tampando a passagem. O reino de origem do jogo diz onde está a trava.',
      moedaMaterial:
        'Na moeda material, caminho fechado também é falta de preparo: sem dinheiro guardado, sem contato e sem plano, qualquer porta parece trancada. Preparo destrava metade das portas.',
    },
    {
      pergunta: 'Devo mudar de cidade ou de casa?',
      respostaAberta:
        'Deve, e a mudança te levanta. O lugar novo traz trabalho, gente nova e ar para sua cabeça respirar. Fecha o ciclo onde você está sem mágoa e vai, que sua sorte muda de endereço junto com você.',
      respostaFechada:
        'Não muda agora. Você levaria o problema na mala, porque o que trava sua vida não é o endereço, é a situação que você ainda não resolveu. Mudar nesse estado é trocar de cenário e repetir a mesma história com custo maior.',
      moedaEspiritual:
        'No espiritual, mudança boa vem com caminho de Praia ou Encruzilhada aberto, travessia guardada e sonho confirmando o lugar novo. Fechado no espiritual, a casa atual ainda guarda cobrança que precisa ser acertada antes de sair.',
      moedaMaterial:
        'No material, mudança se faz com dinheiro de entrada, trabalho garantido ou rede de apoio no lugar novo. Ir no impulso, sem chão, transforma libertação em desespero.',
    },
    {
      pergunta: 'Essa mudança que eu quero fazer vai dar certo?',
      respostaAberta:
        'Vai dar certo, porque você não está fugindo, está indo em direção a algo concreto. O plano tem chão, o momento é esse e sua guarda confirma a travessia. Executa sem anunciar para todo mundo e deixa o resultado aparecer.',
      respostaFechada:
        'Não vai dar certo do jeito que você desenhou. Tem furo no plano, dinheiro que não fecha ou pessoa envolvida que vai puxar para trás. Refaz a conta, corta o ponto fraco e só então tenta de novo.',
      moedaEspiritual:
        'Na moeda espiritual, mudança confirmada vem com sinal repetido: sonho, recado e caminho abrindo em sequência. Sem sinal nenhum e com caminho fechando, o ancestral está dizendo espera.',
      moedaMaterial:
        'Na moeda material, mudança certa tem número fechado: custo, prazo e plano B se a primeira tentativa falhar. Empolgação sem conta vira dívida.',
    },
    {
      pergunta: 'O que vem para mim nos próximos meses?',
      respostaAberta:
        'Vem movimento bom: dinheiro destravando, gente nova entrando e uma decisão sua finalmente rendendo fruto. É fase de colher o que você plantou calado. Aproveita para guardar e firmar, não para gastar mostrando para os outros.',
      respostaFechada:
        'Vem aperto e cobrança do que foi empurrado: conta vencendo, relação pedindo definição e corpo cobrando descanso. Não é castigo, é acerto de ciclo. Enfrenta item por item, sem desespero, que essa fase passa e limpa o caminho.',
      moedaEspiritual:
        'No espiritual, o que vem aparece antes no sonho e na intuição: fase boa vem com aviso claro e guarda perto; fase de acerto vem com cobrança ancestral pedindo cuidado e fundamento em dia.',
      moedaMaterial:
        'No material, os próximos meses já estão desenhados nas suas contas, contratos e compromissos assumidos. Olha o calendário e o extrato que metade da previsão está ali.',
    },
    {
      pergunta: 'Devo esperar ou agir agora?',
      respostaAberta:
        'Age agora. A janela está aberta e quem demora perde a vez para outro mais rápido. Você já pensou o suficiente; o que falta não é certeza, é coragem de dar o primeiro passo hoje.',
      respostaFechada:
        'Espera. Agir agora, com a cabeça quente e o caminho fechado, só cria problema maior para resolver depois. Usa esse tempo para juntar prova, dinheiro e força, e age quando o sinal virar.',
      moedaEspiritual:
        'Na moeda espiritual, a direção do tridente decide: apontando para frente, ação imediata; travado, recolhimento e firmeza. Maioral a favor apressa, Maioral negando manda aguardar o acerto.',
      moedaMaterial:
        'Na moeda material, ação boa é ação preparada: documento pronto, dinheiro separado e contato avisado; espera boa junta documento, dinheiro e força antes de agir.',
    },
    {
      pergunta: 'Vou conseguir o que estou buscando? Meu objetivo se realiza?',
      respostaAberta:
        'Consegue, e consegue pelo seu esforço reconhecido, não por favor de ninguém. O objetivo está dentro do seu caminho e sua guarda está empurrando junto. Não desvia na reta final por cansaço ou por opinião de quem nunca construiu nada.',
      respostaFechada:
        'Esse objetivo, desse jeito, não se realiza. Ou a meta não é sua de verdade, é sonho emprestado dos outros, ou o caminho para ela está fechado e insistir só consome anos. O jogo manda trocar a rota, não desistir de você.',
      moedaEspiritual:
        'No espiritual, objetivo confirmado vem com caminho aberto e ancestral sustentando a busca; objetivo negado pelo Maioral costuma esconder escape de um caminho que te destruiria por dentro.',
      moedaMaterial:
        'No material, objetivo se realiza com passo medido: quanto falta, quanto custa, quem pode ajudar e qual o prazo real. Sonho sem plano é só desejo bonito.',
    },
    {
      pergunta: 'Qual caminho devo seguir? Qual é a decisão certa?',
      respostaAberta:
        'Segue o caminho que te dá paz e dinheiro ao mesmo tempo, mesmo que seja o menos aplaudido pelos outros. O jogo aponta para a opção que você já sabe ser a certa e vinha adiando por medo de decepcionar alguém. Decide e sustenta.',
      respostaFechada:
        'Nenhum dos dois caminhos do jeito que estão postos te serve. Você está escolhendo entre dois prejuízos porque não quer enxergar a terceira saída, que exige cortar uma pessoa ou um costume. Corta primeiro, decide depois.',
      moedaEspiritual:
        'Na moeda espiritual, decisão certa é a que a guarda confirma em sonho, arrepio e caminho abrindo depois da escolha. Se tudo fecha depois de decidir, o ancestral está corrigindo sua rota.',
      moedaMaterial:
        'Na moeda material, decisão certa é a que cabe no bolso, no tempo e na sua saúde ao mesmo tempo. Caminho que exige se endividar e se humilhar já nasceu errado.',
    },
  ],

  // 7 — Ancestralidade, mortos e linhagem
  7: [
    {
      pergunta: 'Quem me guarda? Quem está comigo espiritualmente?',
      respostaAberta:
        'Você tem guarda firme e presente: ancestral de sangue e entidade de caminho andando junto, sem você precisar chamar no desespero. O jogo mostra proteção ativa, aviso em sonho e escape que você já percebeu mais de uma vez. Nome de quem guarda se confirma em jogo completo, com fundamento, não em caída solta.',
      respostaFechada:
        'Sua guarda existe, mas está afastada porque você largou o cuidado. Não é abandono do ancestral, é você que parou de firmar, de lembrar e de respeitar. Retoma o cuidado simples e constante que a presença volta a ser sentida.',
      moedaEspiritual:
        'Na moeda espiritual, quem guarda se mostra em aviso de sonho, escape concreto e presença que segura a coroa por trás.',
      moedaMaterial:
        'Na moeda material, guarda também se honra com vida em ordem: casa limpa, palavra cumprida e respeito aos mais velhos vivos. Ancestral não sustenta bagunça que a pessoa faz questão de manter.',
    },
    {
      pergunta: 'Tem padrão da minha família se repetindo em mim?',
      respostaAberta:
        'Você já enxergou o padrão e está quebrando a repetição: não está mais escolhendo igual, gastando igual nem se calando igual a quem veio antes. O jogo confirma que a corrente está afrouxando na sua geração. Sustenta a diferença, mesmo quando a família estranhar.',
      respostaFechada:
        'Tem, e está se repetindo inteiro: mesmo tipo de relação, mesmo buraco de dinheiro, mesma doença de tanto engolir calado. Você jurou que não seria igual e está andando no mesmo trilho sem perceber. Nomear o padrão é o primeiro corte.',
      moedaEspiritual:
        'No espiritual, padrão da família pesa como memória das Almas na linhagem; trabalho de ancestralidade encerra a dor que a família só empurrou e afrouxa a corrente na sua geração.',
      moedaMaterial:
        'No material, padrão se repete em hábito aprendido em casa: jeito de lidar com dinheiro, briga e amor. Mudar o hábito diário é o que prova que o padrão quebrou.',
    },
    {
      pergunta: 'Tem cobrança de ancestral ou de morto sobre mim?',
      respostaAberta:
        'Não tem cobrança pesada sobre você. Tem ancestral pedindo lembrança e respeito, que é diferente de cobrança: nome lembrado com carinho resolve. Quem te guarda quer presença, não está te punindo.',
      respostaFechada:
        'Tem cobrança, e ela está travando área importante da sua vida. Promessa feita e não cumprida, morto esquecido ou fundamento largado no meio do caminho estão sendo cobrados. Acerta o que deve que a trava solta junto.',
      moedaEspiritual:
        'Na moeda espiritual, cobrança ancestral fecha caminho sem motivo material e repete sonho com quem já morreu; ancestral lembrado com respeito pede presença, não pune.',
      moedaMaterial:
        'Na moeda material, cobrança também mora em herança mal dividida, documento de família pendente e parente vivo carregando mágoa antiga. Resolver o papel e a conversa também é acerto com os mortos.',
    },
    {
      pergunta: 'A herança ou a questão de família se resolve a meu favor?',
      respostaAberta:
        'Resolve a seu favor, mas não sem briga de papel e paciência. O que é seu por direito chega à sua mão, e quem tenta atravessar perde força no caminho. Mantém documento guardado e não assina nada sob pressão de parente.',
      respostaFechada:
        'Não se resolve a seu favor do jeito que está. Tem parente manobrando, papel faltando e gente contando com seu cansaço para você desistir do que é seu. Sem advogado e sem firmeza, você perde o que a linhagem deixou.',
      moedaEspiritual:
        'No espiritual, herança é questão das Almas: morto que deixou bem quer justiça entre os vivos, e demanda de parente ganancioso aparece travando a partilha. Firmeza de ancestralidade protege seu direito.',
      moedaMaterial:
        'No material, herança se ganha com inventário, certidão e prazo cumprido. Direito que não é reclamado no papel vira presente para quem reclamou.',
    },
    {
      pergunta: 'O sonho ou o aviso que recebi é recado verdadeiro? É de quem?',
      respostaAberta:
        'É recado verdadeiro e vem da sua guarda. O sonho não foi imaginação: foi aviso dado do jeito que ancestral fala, por imagem, nome e sensação que fica no corpo depois de acordar. Anota, leva a sério e age conforme o aviso antes de o fato acontecer.',
      respostaFechada:
        'Esse sonho é cabeça cheia, não é recado. Você dormiu pensando no problema e o sonho só repetiu seu medo com outra roupa. Não toma decisão grande baseado nele; espera sinal que se repita e se confirme no jogo.',
      moedaEspiritual:
        'Na moeda espiritual, recado de ancestral vem com clareza estranha: você acorda sabendo, o arrepio confirma e o mesmo sinal volta em outro dia. Quem manda é quem te guarda, e o nome se confirma em jogo completo.',
      moedaMaterial:
        'Na moeda material, sonho de preocupação some quando o problema se resolve e muda conforme o cansaço do dia. Recado verdadeiro não depende do seu humor para voltar.',
    },
    {
      pergunta: 'Meu Exu ou minha Pombagira está comigo? Está se confirmando no jogo?',
      respostaAberta:
        'Está com você e a força aparece neste jogo: a polaridade que respondeu no jogo é a força que vem te guardando, abrindo caminho ou firmando seu desejo e sua proteção. Nome fechado de entidade não se crava em caída solta; isso se confirma em jogo completo, com o fundamento inteiro na mesa.',
      respostaFechada:
        'A força existe na sua linhagem, mas não está firme com você agora. Falta cuidado, falta firmeza e sobra pedido no desespero sem sustentação depois. Retoma o respeito constante que a confirmação aparece no jogo e na vida.',
      moedaEspiritual:
        'Na moeda espiritual, força firmada se mostra em sonho que avisa, arrepio na hora certa e caminho que responde quando você chama.',
      moedaMaterial:
        'Na moeda material, entidade firmada aparece em resultado: caminho que abre, escape concreto e palavra sua ganhando peso na rua. Sem fato na vida, confirmação é só conversa bonita.',
    },
    {
      pergunta: 'Preciso cuidar da minha ancestralidade? Tenho obrigação com os mortos da família?',
      respostaAberta:
        'Você já cuida, e o jogo confirma que esse cuidado está sustentando sua vida mais do que você imagina. Mantém a lembrança e o respeito aos nomes da família, que é esse fio que segura seu caminho aberto.',
      respostaFechada:
        'Precisa, e está devendo. Você pede proteção e abertura, mas não lembra de quem veio antes nem acerta o que foi prometido. Ancestralidade largada vira caminho fechado; retoma o cuidado que a vida destrava junto.',
      moedaEspiritual:
        'Na moeda espiritual, obrigação com os mortos é fundamento das Almas: lembrar, firmar e encerrar o que ficou aberto na linhagem. Quem cuida da raiz tem copa forte; quem corta a raiz seca por cima.',
      moedaMaterial:
        'Na moeda material, cuidar da ancestralidade também é cuidar dos vivos da família, guardar foto, história e documento, e não deixar briga de herança apodrecer a linhagem.',
    },
  ],

  // 8 — Caída Extra: Descoberta e confirmação do Exu Ancestral
  8: [
    {
      pergunta: 'Este Exu já anda na frente da pessoa e responde nesta caída?',
      respostaAberta:
        'Responde e sustenta a passagem: o Exu deste cruzamento abre caminho, firma a guarda na rua e já atua na vida da pessoa quando chamado com respeito e palavra cumprida.',
      respostaFechada:
        'O Exu responde cobrando postura, limpeza ou firmeza antes de abrir frente: não falta força na raiz, mas há pendência, cabeça dispersa ou falta de cuidado afastando a presença.',
      moedaEspiritual:
        'Na moeda espiritual, a atuação deste Exu se mostra em aviso rápido, sonho de guarda e corte de demanda no momento exato.',
      moedaMaterial:
        'Na moeda material, a presença deste Exu se prova na rua: negociação que destrava, nome sustentado e limite imposto sem recuar.',
    },
    {
      pergunta: 'Como este Exu pede para ser firmado e tratado no dia a dia?',
      respostaAberta:
        'Pede firmeza limpa no fundamento do Reino dele, constância sem exagero e conduta reta: palavra cumprida e sigilo valem tanto quanto padê arriado.',
      respostaFechada:
        'Antes de firmar pedido grande, pede limpeza feita pelo Tata e correção da promessa quebrada: não se cobra vitória de Exu com a casa e a palavra em desordem.',
      moedaEspiritual:
        'Na moeda espiritual, a firmeza começa pela cabeça limpa, vela e respeito ao cruzamento onde ele respondeu.',
      moedaMaterial:
        'Na moeda material, o trato se confirma no trabalho diário, no dinheiro guardado e na firmeza de não entrar em acordo errado.',
    },
    {
      pergunta: 'Este cruzamento já confirma o nome ou pede confirmação na mão do Tata?',
      respostaAberta:
        'As possibilidades deste cruzamento mostram a falange e a ponte direta que se apresentou; cabe ao Tata confirmar na mão qual dos Exus da lista ou do fundamento responde pelo nome.',
      respostaFechada:
        'O cruzamento fechou apontando o campo onde a cobrança mora; o Tata confere na mão entre os Exus do cruzamento qual deles está à frente e exige acerto primeiro.',
      moedaEspiritual:
        'Na moeda espiritual, a confirmação aparece quando a fala, o arrepio e o jogo seguinte batem no mesmo Reino.',
      moedaMaterial:
        'Na moeda material, a confirmação vem do jeito prático da pessoa que espelha o temperamento e o ofício desse Exu.',
    },
  ],

  // 9 — Caída Extra: Descoberta e confirmação da Pombagira Ancestral
  9: [
    {
      pergunta: 'Esta Pombagira já acompanha a pessoa e sustenta a coroa nesta caída?',
      respostaAberta:
        'Acompanha e responde firme: a Pombagira deste cruzamento sustenta magnetismo, discernimento afetivo, defesa contra falsidade e proteção da dignidade.',
      respostaFechada:
        'Ela acompanha cobrando limite, corte de ilusão ou limpeza de mágoa: o poder está ali, mas está travado por exposição, vaidade ferida ou vínculo que suga força.',
      moedaEspiritual:
        'Na moeda espiritual, esta Pombagira se mostra na percepção fina das intenções alheias, no corte de encanto e no aviso sobre gente falsa.',
      moedaMaterial:
        'Na moeda material, a presença dela se prova na postura, no valor cobrado pelo próprio trabalho, na escolha afetiva madura e na independência financeira.',
    },
    {
      pergunta: 'O que esta Pombagira exige de conduta para caminhar junto?',
      respostaAberta:
        'Exige altivez sem soberba, verdade nos vínculos, zelo pela própria imagem e palavra sustentada — quando respeitada, vira muralha na porta.',
      respostaFechada:
        'Exige parar de aceitar migalha, cortar conversa escondida e limpar o peso emocional antes de cobrar resultado no amor ou no brilho pessoal.',
      moedaEspiritual:
        'Na moeda espiritual, pede limpeza de inveja, olho grande e amarração de sentimento passado, feita com o fundamento certo pelo Tata.',
      moedaMaterial:
        'Na moeda material, pede cuidado concreto com corpo, casa, dinheiro próprio e seleção firme de quem entra na intimidade.',
    },
    {
      pergunta: 'Este cruzamento já confirma o nome ou pede confirmação na mão do Tata?',
      respostaAberta:
        'As possibilidades deste cruzamento mostram a falange e a ponte direta que se apresentou; cabe ao Tata confirmar na mão qual Pombagira responde pelo nome.',
      respostaFechada:
        'O cruzamento fechou mostrando onde ela está cobrando ajuste; o Tata confere entre as Pombagiras possíveis qual delas responde à frente da pessoa.',
      moedaEspiritual:
        'Na moeda espiritual, o reconhecimento vem pelo sinal vivo na mesa e pelo conforto firme que fica após acertar o ponto.',
      moedaMaterial:
        'Na moeda material, o reconhecimento aparece na postura da pessoa diante do amor, do dinheiro e do respeito próprio.',
    },
  ],
};
