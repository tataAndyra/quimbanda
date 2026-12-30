// Base de conhecimento dos reinos — Oráculo de Quimbanda.
// Cada reino em profundidade: identidade, território, força, sombra,
// sinais, o que abre, o que fecha, guarda e conselho, e a leitura do reino
// em cada um dos 7 temas/caídas (1 personalidade, 2 amor, 3 trabalho/dinheiro,
// 4 saúde, 5 vitórias/demandas, 6 destino, 7 ancestralidade).
// Fundamento: livro Quimbanda Descomplicada (49 povos, 112 entidades) e os
// arquivos da casa (kingdoms.ts, oracle.ts). Ordem da casa: 1 Encruzilhadas,
// 2 Cruzeiros, 3 Matas, 4 Kalunga Pequena, 5 Almas, 6 Lira, 7 Praia.

export type ReinoId = 'encruzilhada' | 'cruzeiro' | 'matas' | 'cemiterio' | 'almas' | 'lira' | 'praia';

export interface ReinoTema {
  comoEsta: string;
  previsaoAberta: string;
  previsaoFechada: string;
  conselho: string;
}

export interface ReinoFundamento {
  id: ReinoId;
  numero: number;
  nome: string;
  fundamento: string;
  identidade: string;
  territorio: string;
  forca: string;
  sombra: string;
  sinais: string[];
  abre: string;
  fecha: string;
  guarda: string;
  conselho: string;
  perguntaEssencial?: string;
  chave?: string;
  nuncaSignifica?: string;
  leiTerritorio?: string;
  interpenetracoes?: string[];
  temas: Record<number, ReinoTema>;
}

export const kingdomArcana: Record<ReinoId, ReinoFundamento> = {
  encruzilhada: {
    id: 'encruzilhada',
    numero: 1,
    nome: 'Reino das Encruzilhadas',
    fundamento: 'onde o caminho obriga a escolher',
    identidade:
      'Governa Exu Rei das Sete Encruzilhadas com a Rainha das Sete Encruzilhadas, quarta-feira, Mercúrio, mercúrio mineral. É o reino da intersecção: nenhum caminho aqui existe sozinho, todo caminho cruza outro e cobra posição de quem passa. O livro põe nele comunicação, inteligência, mente aberta e astúcia capaz de ação que ninguém espera; a casa acrescenta o que o livro subentende — abrir e fechar caminho é o mesmo gesto, e quem abre para todos os lados não anda para nenhum. Não é reino de destino dado: é reino de decisão assumida diante de testemunha, porque na encruzilhada sempre há quem veja a escolha.',
    territorio:
      'Rua que cruza rua, estrada que cruza trilho, trilha que cruza mata, alameda que cruza alameda dentro da Kalunga Pequena, caminho que desemboca na areia da Kalunga Grande. A forma manda: o T de três pontas fecha a escolha em ficar ou partir, sem meio-termo; a cruz de quatro pontas espalha para os quatro ventos e descarrega; a estrela de muitas pontas, rótula e largo, desata nó que a linha reta não desata; o cruzo torto, beco e cotovelo, quebra a perseguição e esconde a passagem. Chão de terra recebe a palavra na raiz; asfalto de mercado faz a palavra girar com o dinheiro.',
    forca:
      'Velocidade com direção. A Encruzilhada destrava o que estava parado sem precisar derrubar a parede: acha a rua lateral, o contato certo, a frase que muda o acordo, a hora exata de atravessar. Quem está firmado nela lê intenção antes da palavra terminar, improvisa sob pressão sem perder o rumo e transforma encontro casual em porta. É força de mensageiro e de negociador antigo: leva recado, traz resposta, e cobra o preço de quem pediu.',
    sombra:
      'A sombra é a força espalhada: opção demais aberta, promessa feita para dois lados que se anulam, palavra dupla que volta como nome sujo. Também é a astúcia virada contra o dono — mascarar e desmascarar é trabalho deste povo, e quem vive de máscara na encruzilhada um dia é desmascarado nela, em público. Indecisão aqui não é prudência: é apodrecimento da chance, porque caminho aberto sem ninguém andando fecha sozinho.',
    sinais: [
      'Duas propostas, dois convites ou duas pessoas chegando ao mesmo tempo, exigindo resposta que exclui a outra.',
      'Conversa que estava travada destrava de repente por um contato inesperado, um recado ou um encontro na rua.',
      'A pessoa promete coisas incompatíveis para gente diferente e começa a ser cobrada dos dois lados.',
      'Sonho ou pensamento repetido com rua, esquina, trilho ou bifurcação, sempre com a sensação de ter de escolher já.',
      'Tudo se mexe — mensagem, ligação, movimento — mas nada fecha: muito corre-corre e nenhum acordo assinado.',
    ],
    abre:
      'Abre caminho novo onde só havia parede, acordo onde havia impasse, contato onde havia isolamento e saída lateral para situação que a linha reta não resolve. Abre também a boca: conversa franca, negociação destravada, recado que finalmente chega. O que ela abre, abre rápido — e cobra andar enquanto está aberto.',
    fecha:
      'Fecha o caminho de quem não escolhe, de quem promete e não cumpre e de quem quer manter duas estradas que se anulam. Fecha também por demanda: trancamento de passo plantado em cruzamento, porta que não abre mesmo com a pessoa se mexendo, chance que some na hora de fechar. O fechamento dela raramente é muro; é a estrada que vai sumindo enquanto a pessoa hesita.',
    guarda:
      'Guarda quem escolhe com cabeça fria e sustenta a palavra até o fim do combinado. A guarda aqui é de rua e de movimento: protege no deslocamento, no encontro, na negociação e na hora de atravessar território alheio. Não guarda indeciso nem mentiroso — esses ela entrega ao próprio cruzamento.',
    conselho:
      'Compare preço, prazo e consequência de cada rumo, escolha um e feche os outros com a própria boca, sem deixar porta entreaberta para voltar atrás. Não prometa o que ainda não pode cumprir e não conte o próximo passo para quem só quer saber onde você vai pisar.',
    perguntaEssencial: 'Que caminhos existem, qual deles será escolhido — e quem sustenta a palavra depois da escolha?',
    chave: 'Encruzilhada escolhe. Cruzeiro atravessa. Quem confunde os dois cobra decisão de quem só precisava de passagem, e passagem de quem ainda não decidiu.',
    nuncaSignifica: 'Sozinha, a Encruzilhada nunca significa separação, traição nem feitiço: significa escolha na mesa. Separação é uma das escolhas possíveis; terceira pessoa, demanda de rua ou acordo novo só se afirmam pelo cruzamento com o reino de direção, pela moeda e pelo Maioral — nunca pelo nome do reino isolado.',
    leiTerritorio: 'caminho aberto não anda sozinho e palavra dada no cruzamento tem testemunha. A geometria manda na leitura — T de três pontas fecha em ficar ou partir, cruz de quatro pontas espalha e descarrega, estrela de muitas pontas desata nó complexo, cruzo torto quebra perseguição. Nos arquivos da casa o cruzamento é o Pé-Asab, caminho que se cruza, lido também como Yowa/Dikenga: a linha horizontal, Kalunga, divide Ku-Nseke, chão dos vivos, de Ku-Mpemba, mundo ancestral, e o centro é onde os guardiões vigiam e cobram. Quarta-feira, Mercúrio; o livro dá mercúrio mineral como elemento, a casa lê Ar/Fogo na correspondência ritual — os dois registros ficam, sem trocar um pelo outro.',
    interpenetracoes: [
      'Encruzilhada urbana/de Lira (mercado, feira, bar, casa de finanças e de espetáculo): o caminho cruza com desejo e dinheiro; chefiam Exu Sete Encruzilhadas e Pombagira Sete Encruzilhadas, com mascarar e desmascarar, prosperidade e quebra de vício, como registra o livro.',
      'Encruzilhada das Matas (trilha de gente e de bicho, entrada de mata): folha, raiz e chão de terra na guarda de quem passa; chefiam Exu Tiriri e Pombagira das Encruzilhadas das Matas, abrindo mente e ideia nova contra depressão e trava.',
      'Encruzilhada da Kalunga Pequena (alameda interna e portão do cemitério): corte irrevogável de amarra e de demanda enterrada; chefiam Exu Sete Caveiras e Pombagira Sete Caveiras, conhecidos por cura e por ataque, sem meio-termo.',
      'Encruzilhada da Kalunga Grande (caminho que desemboca na areia, ponte sobre água): a maré lava o peso e a lua mexe na mente de quem consulta; chefiam Exu Meia-Noite e Pombagira Sete Gargalhadas, orientadores de rumo novo como embarcação que acha destino na praia.',
      'Encruzilhada da Lomba (ladeira, lombada, beira de ribanceira e lomba dentro do cemitério): obstáculo nascido da própria escolha e equilíbrio para triunfar; chefiam Exu das Almas e Pombagira das Almas, ligando o cruzamento à condução dos mortos.',
      'Encruzilhada dos Trilhos (estrada cortando linha de ferro): calor e movimento do trem rompem obstáculo e reativam o parado; chefiam Exu Marabô e Pombagira Maria dos Trilhos.',
      'Encruzilhada das Ruas/Estradas (perímetro urbano, rua ligando rua): rapidez, astúcia e recado levado e trazido; chefiam Exu Tranca Ruas das Encruzilhadas e Maria Padilha das Encruzilhadas.',
    ],
    temas: {
      1: {
        comoEsta:
          'A cabeça está rápida e atenta a chance, lendo gente e situação ao mesmo tempo. A pessoa enxerga saída onde os outros veem parede, mas carrega mais rumos abertos do que consegue andar, e a força vaza entre eles.',
        previsaoAberta:
          'Com o Maioral aberto, a astúcia trabalha a favor: improviso certo sob pressão, palavra que destrava acordo e decisão tomada na hora em que a chance ainda está de pé. Quem sustentar a escolha colhe nome de pessoa que resolve.',
        previsaoFechada:
          'Com o Maioral fechado, a mesma cabeça vira armadilha: pensa demais, promete no impulso, mantém dois planos que se anulam e termina a semana sem nenhum fechado. A ansiedade aqui não é fraqueza; é força dividida cobrando direção.',
        conselho:
          'Escolha um rumo só para os próximos dias e trate os outros como fechados, mesmo que doa. Decisão sustentada vale mais neste reino do que três chances pela metade.',
      },
      2: {
        comoEsta:
          'O amor está parado numa bifurcação: ficar ou partir, assumir ou soltar, falar a verdade ou seguir na dúvida. Terceira pessoa está no cruzo — família, ex ou conselheiro metido na escolha do casal.',
        previsaoAberta:
          'Com o Maioral aberto, a conversa definitiva acontece e destrava: assunto pendente é falado sem rodeio, acordo novo é fechado ou gente nova chega por encontro que ninguém planejou. Liberdade com lealdade é a forma sadia deste reino no amor.',
        previsaoFechada:
          'Com o Maioral fechado, a palavra não bate: promessa contraditória, coração dividido e relação que nem termina nem assume. Demanda de rua sobre o casal se mostra exatamente assim: interferência escondida travando a conversa dos dois.',
        conselho:
          'Diga o que você quer construir antes de cobrar definição do outro. Neste reino, quem não escolhe o próprio rumo entrega a escolha para quem está no meio do cruzamento.',
      },
      3: {
        comoEsta:
          'O dinheiro depende de caminho e de contato: proposta, cliente, venda e mudança de trabalho chegam pela conversa e pelo movimento, não pela espera. Ao mesmo tempo há frente demais aberta e nenhuma pagando o que promete.',
        previsaoAberta:
          'Com o Maioral aberto, a negociação fecha: proposta se confirma, sociedade se acerta, venda destrava pelo contato certo na hora certa. É o momento de cobrar preço sem vergonha e assinar o que foi combinado.',
        previsaoFechada:
          'Com o Maioral fechado, a força espalhada come o lucro: contrato mal lido, intermediário desleal comendo a margem e troca do certo pelo duvidoso. Trancamento de passo também fala assim — a pessoa se mexe e a porta do ganho não abre.',
        conselho:
          'Leia a condição por escrito, compare quanto pagam e quanto custa, e concentre a força na proposta que se sustenta. Corte o intermediário que só come margem e não divida a estrada com quem anula o seu caminho.',
      },
      4: {
        comoEsta:
          'O corpo está pagando o excesso de rua: cabeça acelerada, sono quebrado, agitação de quem vive entre compromissos e gente. A guarda de deslocamento está bagunçada pelo corre-corre, e a cabeça acelerada confunde o pensamento.',
        previsaoAberta:
          'Com o Maioral aberto, mudança de ares, de rotina ou de tratamento acerta o corpo, e a guarda de rua volta a fechar o corpo nos deslocamentos. A força retorna pelo movimento certo, não pelo repouso forçado.',
        previsaoFechada:
          'Com o Maioral fechado, o esgotamento nervoso aprofunda: insônia, irritação constante e decisão tomada de cabeça quente que depois cobra no corpo. Limpeza e ordem em quem guarda a pessoa vêm antes de qualquer escolha grande.',
        conselho:
          'Corte compromisso que só gasta força, ponha horário para dormir e diminua o corre-corre por uns dias. Cabeça sem descanso neste reino escolhe o caminho errado achando que escolheu certo.',
      },
      5: {
        comoEsta:
          'A demanda aqui é de caminho: trancamento de passo, confusão plantada em cruzamento, inimigo de duas caras negociando a sua derrota na esquina seguinte enquanto sorri na sua frente. A briga não é de força bruta; é de rota e de informação.',
        previsaoAberta:
          'Com o Maioral aberto, vence quem enxerga o passo do inimigo antes, muda de rota sem avisar e usa a palavra certa para desarmar antes da briga começar. A vitória é limpa porque o adversário perde o rastro.',
        previsaoFechada:
          'Com o Maioral fechado, a queda vem por hesitar na hora decisiva, confiar em fofoqueiro e mostrar o plano antes da hora. Quem conta o próximo passo na encruzilhada entrega a própria estrada ao inimigo.',
        conselho:
          'Feche a boca sobre o próximo movimento, diminua as frentes abertas e mude a rota sem anunciar. Neste reino, sigilo é guarda e palavra solta é demanda contra si mesmo.',
      },
      6: {
        comoEsta:
          'O destino está num ponto de escolha que não dá mais para adiar: os caminhos estão visíveis, o preço de cada um também, e a vida só anda depois que um for assumido. Andar em círculo voltando à mesma esquina é o sinal de que a escolha foi empurrada tempo demais.',
        previsaoAberta:
          'Com o Maioral aberto, a estrada escolhida abre território novo — trabalho, cidade, parceria ou condição de vida que só existia depois da decisão. A liberdade aqui não é ausência de rumo; é rumo próprio sustentado.',
        previsaoFechada:
          'Com o Maioral fechado, a cobrança da linha da Encruzilhada aperta: quem abre estrada cobra respeito, palavra cumprida e decisão assumida, e o atraso vira perda concreta de chance que não volta igual.',
        conselho:
          'Assuma o preço da escolha e ande. Destino neste reino não é o que está escrito longe; é o que a decisão de agora abre ou fecha para os próximos anos.',
      },
      7: {
        comoEsta:
          'A raiz é de gente que desbravou, vendeu, viajou e sobreviveu negociando a própria liberdade em chão estranho. Junto com o dom de recomeçar do nada vem a marca da ruptura: família dividida em duas casas, pai ou avô que partiu sem olhar para trás, promessa quebrada que os descendentes ainda pagam.',
        previsaoAberta:
          'Com o Maioral aberto, a herança de estrada trabalha a favor: a pessoa abre caminho onde não havia trilha e a coroa responde com comando de rua, cobrando lealdade de palavra de quem anda com ela.',
        previsaoFechada:
          'Com o Maioral fechado, repete-se a inconstância da linhagem: mudança atrás de mudança, moradia instável, filho criado no meio de caminho partido. A raiz cobra parar de fugir chamando fuga de liberdade.',
        conselho:
          'Honre quem abriu estrada antes de você firmando no caminho que abriu: ficar, ganhar e sustentar a palavra é o acerto que esta linhagem pede.',
      },
    },
  },
  cruzeiro: {
    id: 'cruzeiro',
    numero: 2,
    nome: 'Reino dos Cruzeiros',
    fundamento: 'o portal que cobra concluir a passagem',
    identidade:
      'Governa Exu Rei dos Cruzeiros com a Pombagira Rainha dos Cruzeiros, terça-feira, Marte, ferro. O livro é direto: é reino de recomeço por caminho doloroso e perigoso, provação de fé e de força de vontade, com entidades belicosas e agressivas que, ao mesmo tempo, são referência para quem está perdido na angústia. O cruzeiro é portal de duplo fluxo — entrada e saída, ganho e perda — e por isso este reino não pergunta para onde ir: pergunta se a pessoa aguenta atravessar e quem guarda a passagem enquanto ela atravessa. Encruzilhada escolhe; Cruzeiro atravessa, e travessia largada no meio é a pior posição da vida.',
    territorio:
      'Cruzeiro das Almas no terreiro e no campo santo, cruzeiro de estrada onde alguém morreu, divisa de bairro e de cidade, cruzeiro ao pé de figueira e de árvore-mestre, cruzeiro mestre da Kalunga Pequena, monumento de praça, marco de costão e de pedra à beira-mar. Não é só cruz: é todo marco erguido onde um limite precisa ser lembrado — ídolo, obelisco, placa de tragédia, portão. Onde há fronteira entre dois tempos, dois territórios ou dois mundos, há um cruzeiro guardando, mesmo que ninguém tenha erguido pedra.',
    forca:
      'Resistência com autoridade. Este reino sustenta a pessoa no meio da prova sem deixar a guarda cair: filtra quem entra e quem sai, barra demanda atravessada, leva a palavra do vivo ao ancestral e traz resposta. É força de farol para alma errante e de sentinela para vivo em mudança — paciência dura, palavra com peso e corte certeiro antes que o ataque passe do portão.',
    sombra:
      'A sombra é ficar parado no meio da passagem: nem o tempo velho terminou, nem o novo começou, e a pessoa apodrece no limiar carregando peso dos outros como se fosse dever. Também é a agressividade do reino virada para dentro — defensiva permanente, limite sem porta, guerra com todo mundo que se aproxima. Quem guarda tudo e não atravessa nada vira o próprio bloqueio.',
    sinais: [
      'Papelada, autorização, processo ou exame travado justamente no ponto em que alguém tem poder de barrar ou liberar.',
      'Mudança começada e não concluída há meses: casa, cargo, estado civil ou cidade suspensos entre dois tempos.',
      'Sensação física de peso nas costas e nas juntas, como se carregasse fardo que não é seu.',
      'Gente invadindo limite — casa, trabalho, relação — porque a fronteira nunca foi marcada com palavra firme.',
      'Sonho com portão, ponte, divisa, cruz de estrada ou alguém esperando do outro lado para deixar passar.',
    ],
    abre:
      'Abre passagem: libera o papel retido, a promoção depois da prova, a reconciliação depois da crise, a entrada no tempo novo da vida. Abre também comunicação entre lados que não se falavam — vivo e morto, família dividida, patrão e empregado — porque o cruzeiro é o ponto onde os dois lados se enxergam.',
    fecha:
      'Fecha a passagem de quem quer atravessar sem respeitar o limite, sem cumprir a exigência ou sem encerrar o que ficou para trás. Fecha por demanda atravessada no portal, feita para bloquear processo, travar subida e romper a guarda. O fechamento aqui tem rosto: é uma autoridade, um papel, um portão concreto barrando.',
    guarda:
      'Guarda a fronteira: casa, corpo, território, nome e a passagem dos mortos. É a guarda mais militar dos sete reinos — filtra visitante, barra invasor e mantém a ordem no limite enquanto a travessia acontece. Quem respeita o marco e cumpre a palavra dada diante dele atravessa protegido.',
    conselho:
      'Defina o que falta para concluir a travessia, marque prazo e cumpra cada exigência sem pular etapa. Ajude quem precisa atravessar, mas não carregue nas costas quem se recusa a andar com as próprias pernas.',
    perguntaEssencial: 'O que precisa ser atravessado para chegar ao outro lado — e quem guarda a passagem enquanto atravessa?',
    chave: 'Cruzeiro atravessa. Encruzilhada escolhe. No Cruzeiro a direção já se sabe; o que falta é concluir a passagem sem largar no meio.',
    nuncaSignifica: 'Sozinho, o Cruzeiro nunca significa morte nem fim: significa passagem guardada entre dois tempos. Morte, luto e encerramento são matéria da Kalunga Pequena e das Almas; aqui o marco indica fronteira, prova e liberação, e só o cruzamento diz se a travessia é de relação, de papel, de corpo ou de fundamento.',
    leiTerritorio: 'portal de duplo fluxo — entrada e saída, ganho e perda — cobra respeito ao limite, exigência cumprida e travessia concluída. Marco erguido não é enfeite: cruzeiro de estrada onde alguém morreu, divisa, portão e monumento de praça filtram quem entra e quem sai. Quem atravessa sem licença ou larga no meio volta travado; quem cumpre a prova atravessa com guarda. Terça-feira, Marte, ferro.',
    interpenetracoes: [
      'Cruzeiro das Almas (terreiro e campo santo): controle dos mortos que entram e saem, farol para alma errante e palavra levada ao ancestral; chefiam Exu Tranca Ruas das Almas e Maria Padilha das Almas.',
      'Cruzeiro da Lira (teatro, casa de show, bar, biblioteca): vitalidade para largar vício e medo que aprisiona sentimento; chefiam Exu Sete Cruzeiros da Lira e Pombagira dos Sete Cruzeiros da Lira.',
      'Cruzeiro das Matas (entrada de mata, pé de figueira): ponte orientadora para alma e vivo perdidos, onde houve tragédia, sepultamento ou cemitério clandestino; chefiam Exu Figueira e Pombagira da Figueira.',
      'Cruzeiro da Kalunga Pequena (cruzeiro mestre, demarcação de túmulo): guarda agressiva e resposta rápida e incisiva, sem paciência para pedido enrolado; chefiam Exu dos Sete Cruzeiros e Maria Mulambo do Cruzeiro.',
      'Cruzeiro da Praça (monumento, homenagem, ídolo em lugar de referência): influência pública, lapidação da conduta e vitória inclusive judicial; chefiam Exu Kirombó e Pombagira do Cruzeiro da Praça.',
      'Cruzeiro da Praia/Kalunga Grande (costão, pedra à beira-mar): orientação de alma de afogado e de quem morreu em travessia, quebra de vício e de maldição; chefiam Exu Maré e Pombagira do Cruzeiro da Praia.',
      'Cruzeiro da Estrada/Rua (beira de estrada, esquina, frente de comércio e hospital): vontade posta em prática e meta conquistada em vida e em morte; chefiam Exu Tranca Tudo e Pombagira dos Sete Cruzeiros.',
    ],
    temas: {
      1: {
        comoEsta:
          'A pessoa está em posição de sentinela da própria vida: firme na crise, boa para apartar conflito, com palavra que os outros respeitam. O custo é assumir problema alheio até se sobrecarregar e adiar a própria travessia enquanto guarda a dos outros.',
        previsaoAberta:
          'Com o Maioral aberto, a firmeza vira comando reconhecido: limite justo imposto sem gritaria, mudança difícil conduzida até o fim e respeito ganho pelo exemplo. A cabeça aguenta a prova sem rachar.',
        previsaoFechada:
          'Com o Maioral fechado, a defensiva fecha a pessoa: desconfiança de tudo, travessia arrastada por falta de conclusão e cansaço de quem sustenta o mundo sozinho. O limite vira muro e ninguém mais chega perto, nem quem vem ajudar.',
        conselho:
          'Encerre uma pendência do meio do caminho por vez, com prazo marcado. Guardar os outros não pode ser a desculpa para nunca atravessar a própria passagem.',
      },
      2: {
        comoEsta:
          'A relação está no meio da travessia: crise que precisa ser vencida, compromisso que precisa ser assumido ou separação que precisa ser concluída. Nem termina de vez, nem avança — e essa suspensão é exatamente o que mais desgasta os dois.',
        previsaoAberta:
          'Com o Maioral aberto, o casal atravessa junto: assume, mora junto e reconcilia de verdade depois da prova. A mudança de lugar na relação se conclui e o peso sai das costas.',
        previsaoFechada:
          'Com o Maioral fechado, mágoa mal resolvida e promessa antiga cobram na passagem: a relação carrega ligação anterior não encerrada ou terceira pessoa metida entre os dois tempos do casal. Sem limpar esse peso, nenhum dos dois chega ao outro lado.',
        conselho:
          'Não aceite relação parada no meio: ou atravessam juntos e assumem o lugar novo, ou cada um segue para o seu lado com o acerto feito. Suspensão longa neste reino vira doença dos dois.',
      },
      3: {
        comoEsta:
          'O trabalho está retido numa fronteira: promoção esperando prova, transferência esperando papel, pagamento esperando assinatura, disputa de território com quem quer barrar a subida. A pessoa carrega o peso do serviço sem receber o lugar que o peso merece.',
        previsaoAberta:
          'Com o Maioral aberto, a barreira de papelada vence: aprovação, seleção, processo ou transferência se conclui e a pessoa passa para lugar de maior autoridade e melhor pagamento. Prova cumprida aqui paga com respeito, não só com dinheiro.',
        previsaoFechada:
          'Com o Maioral fechado, a trava aperta por exigência não cumprida, inveja barrando a passagem ou rival disputando o território. Dinheiro retido em papel é o sintoma clássico deste reino fechado.',
        conselho:
          'Cumpra cada exigência legal e de documento com rigor, guarde prova de tudo e defenda seu lugar sem largar no meio da travessia. Neste reino, quem desiste a dois passos do portão perde o que já pagou de prova.',
      },
      4: {
        comoEsta:
          'O corpo cobra a tensão prolongada da travessia: dor nas costas e nas juntas pelo peso carregado, cansaço profundo de quem não baixa a guarda nunca.',
        previsaoAberta:
          'Com o Maioral aberto, vem a virada: crise forte vencida, tratamento fazendo efeito e guarda espiritual firme na fronteira do corpo e da casa. A recuperação aqui é travessia concluída, não milagre instantâneo.',
        previsaoFechada:
          'Com o Maioral fechado, o corpo segue em estado de guerra sem pausa e a guarda fraca deixa entrar o que deveria barrar. Limpeza e reforço de limite caminham junto do cuidado médico, sem trocar um pelo outro.',
        conselho:
          'Respeite o tempo de se recuperar e pare de carregar fardo que não é seu. Sentinela sem revezamento adoece no posto — e corpo adoecido não guarda passagem nenhuma.',
      },
      5: {
        comoEsta:
          'A demanda é de bloqueio: trabalho atravessado em cruzeiro para travar processo, barrar subida ou romper a guarda, e no plano concreto, autoridade, fiscalização ou rival tentando cobrar pedágio indevido na sua passagem. O inimigo aqui não ataca de frente; ele se planta no portão.',
        previsaoAberta:
          'Com o Maioral aberto, a defesa do território segura: limite fechado, papel em ordem, prova guardada e corte no ataque antes que passe da fronteira. A vitória é o inimigo desistir de barrar quem não encontra brecha.',
        previsaoFechada:
          'Com o Maioral fechado, a perda vem por deixar invadir o limite, hesitar no meio da travessia ou se gastar lutando em território alheio sem retaguarda. Quem sai do próprio portão para brigar na rua do outro volta travado.',
        conselho:
          'Feche seu limite, cumpra a lei e o papel com rigor e corte o acesso de quem tenta invadir seu território. Não negocie pedágio com quem não tem direito de cobrar passagem.',
      },
      6: {
        comoEsta:
          'O destino pede travessia de condição: cargo, estado civil, cidade ou fundamento mudando de patamar, com prova no meio do caminho. A pessoa já sabe para onde vai; o que falta é atravessar a parte dolorosa sem voltar para a margem antiga.',
        previsaoAberta:
          'Com o Maioral aberto, a travessia se conclui para um tempo de mais firmeza, respeito e comando da própria vida. Confirmação no fundamento ou responsabilidade maior assumida marcam a chegada ao outro lado.',
        previsaoFechada:
          'Com o Maioral fechado, o medo de encerrar o tempo anterior mantém a pessoa entre duas margens, e a vida cobra em forma de repetição: mesma prova, mesmo portão, mesmo peso, ano após ano.',
        conselho:
          'Assuma o preço da mudança e atravesse a prova inteira, sem olhar para trás no meio da ponte. Destino neste reino é margem alcançada, não intenção declarada.',
      },
      7: {
        comoEsta:
          'A raiz é de pilar de família: gente que apartava briga, parteira, soldado, guardião, quem sustentou os seus em tempo de crise e de guerra. Junto vem a marca da travessia interrompida — exílio forçado, morte em estrada ou longe de casa, promessa que o ancestral não pôde cumprir.',
        previsaoAberta:
          'Com o Maioral aberto, a herança de guarda sustenta a coroa: palavra firme, proteção que não quebra e autoridade para conduzir os vivos e honrar os mortos. A linhagem reconhece quem conclui o que ela deixou suspenso.',
        previsaoFechada:
          'Com o Maioral fechado, o descendente sente carregar o mundo nos ombros e repete a travessia interrompida dos antigos, parando sempre no mesmo ponto em que eles pararam. A cobrança é de postura: disciplina dura e palavra reta.',
        conselho:
          'Conclua na prática o que ficou suspenso entre duas margens na história da família, sem carregar quem se recusa a andar. Honrar esta raiz é terminar a passagem, não eternizar o peso.',
      },
    },
  },
  matas: {
    id: 'matas',
    numero: 3,
    nome: 'Reino das Matas',
    fundamento: 'lei, raiz e sustento de quem conhece o chão',
    identidade:
      'Governa Exu Pantera Negra com a Pombagira Rainha das Matas, quinta-feira, Júpiter, estanho; Exu Rei das Matas existe como entidade do reino, sem tomar o governo de Pantera Negra. O livro define sem rodeio: reino de Lei e sabedoria dentro do caos, autoridade, conhecimento, cura, fertilidade e ciências, de entidades honestas, de raciocínio lógico e bom julgamento, ligadas às antigas autoridades e à ancestralidade. A casa completa o que a leitura rasa esquece: a Mata não é boazinha nem é só cura — é território vivo de caça, disputa por chão, veneno e remédio na mesma folha. Quem conhece o chão come dele; quem entra sem preparo vira caça.',
    territorio:
      'Mata fechada e clareira, tronco-mestre e raiz que ramifica, campina aberta de solo arenoso, serra íngreme, mina e pedreira no fundo da terra, montanha de pedra, parque verde dentro da cidade, manguezal onde a mata costeia a Kalunga Grande. Cada povo guarda um pedaço: Árvores guardam o saber passado de geração em geração; Parques filtram a energia da cidade; Campinas dão expansão e fartura; Serras e Montanhas cobram subida e controlam o descontrole; Minas fazem aflorar o que estava reprimido. Território aqui não é cenário: é quem manda.',
    forca:
      'Sustento com raiz. A Mata faz crescer devagar e firme o que tem base: corpo que se refaz, ofício dominado até virar autoridade, bem real guardado, saber antigo que resolve o que o diploma não resolve. É força de instinto treinado — arrepio e estômago avisando do perigo antes da razão — e de paciência de quem sabe a estação certa de plantar, caçar e colher.',
    sombra:
      'A sombra é o escondido agindo por trás: segredo guardado até apodrecer, ciúme de território que sufoca quem está perto, isolamento que vira prisão e uma área da vida crescendo e tomando o ar de todas as outras. Também é entrar em chão alheio sem licença — na mata, na casa dos outros, no assunto dos outros — e descobrir tarde que o território tinha dono e tinha armadilha.',
    sinais: [
      'Plano ou trabalho crescendo em silêncio, longe dos olhos dos outros, ganhando corpo sem anúncio.',
      'Desconfiança corporal antes de qualquer prova: arrepio, estômago fechado, vontade de sair de um lugar ou de perto de uma pessoa.',
      'Disputa por território concreto — terra, casa, ponto de trabalho, clientela — com rival querendo tomar o chão.',
      'Segredo antigo, de família ou de relação, começando a pesar mais do que a verdade pesaria.',
      'Falta de contato com terra, água e ar livre cobrando no corpo: cansaço que descanso de cama não resolve.',
    ],
    abre:
      'Abre sustento: colheita no tempo certo, material na mão, saber raro valorizado, corpo refeito e reserva para o tempo fraco. Abre também o que estava escondido e precisava aparecer — a mina deste reino traz à tona qualidade e defeito, e o que aflora pode finalmente ser tratado.',
    fecha:
      'Fecha para quem tem pressa, para quem se expõe à toa e para quem colhe antes da estação. Fecha por demanda escondida plantada contra o sustento, que trava a colheita mesmo com trabalho feito, e por território invadido sem preparo, onde a pessoa se perde ou é derrubada sem ver de onde veio.',
    guarda:
      'Guarda território, corpo, raiz e saber de ofício. A guarda da Mata é silenciosa e antiga: não anuncia, não ameaça, apenas está — e quem respeita o chão, pede licença e conhece a folha anda protegido dentro dela. Não guarda quem destrói o próprio sustento por vaidade de mostrar.',
    conselho:
      'Cuide da base antes de cobrar fruto: domine o ofício, guarde reserva, proteja sua fonte de renda do olho dos outros e respeite a estação das coisas. Na Mata, quem mostra a caça antes de chegar em casa perde a caça no caminho.',
    perguntaEssencial: 'O que está vivo, crescendo, escondido ou buscando sobreviver — e quem conhece esse chão?',
    chave: 'Mata sustenta quem conhece o chão. Lira gira quem sabe se mostrar. Confundir os dois é expor a caça antes de chegar em casa.',
    nuncaSignifica: 'Sozinha, a Mata nunca significa só cura nem só natureza boa: significa território vivo com lei própria, onde remédio e veneno moram na mesma folha. Cura, sustento, segredo, disputa por chão e demanda escondida são leituras possíveis; qual delas fala, só o cruzamento, a moeda e o Maioral decidem.',
    leiTerritorio: 'quem entra pede licença, conhece a folha e respeita a estação; quem entra sem preparo vira caça. É reino de Lei e sabedoria dentro do caos, autoridade antiga em contato com a ancestralidade. Pantera Negra governa com a Rainha das Matas; Quinta-feira, Júpiter, estanho.',
    interpenetracoes: [
      'Mata que costeia a Kalunga Grande (mangue, duna com vegetação, brejo): negociação de marinheiro e pirata, segredo de mercadoria e ancestral de naufrágio; chefiam Exu Kaminaloá e Pombagira das Matas da Praia.',
      'Mata dentro da cidade (parque e praça verde): filtra a energia que circula, muito dela vinda da Lira, das Encruzilhadas e das Almas; chefiam Exu Morcego e Maria Farrapo da Praça.',
      'Árvore-mestre e raiz antiga: saber passado de geração em geração, caboclo e Nganga sábio como o tempo, cura da carne e do espírito; chefiam Exu Mangueira e Pombagira das Matas.',
      'Campina aberta de solo arenoso: expansão, fartura e pluralidade, alma perdida orientada na imensidão; chefiam Exu Campina e Pombagira das Campinas.',
      'Serra e montanha: subida íngreme que fortalece, controle de ansiedade, impulsividade e agressividade; chefiam Exu Serra Negra e Pombagira da Serra Negra, Exu Sete Montanhas e Pombagira das Sete Montanhas.',
      'Mina e pedreira: o interior aflora, qualidade e defeito, sentimento reprimido que paralisava; chefiam Exu Sete Pedreiras e Pombagira das Sete Pedreiras.',
    ],
    temas: {
      1: {
        comoEsta:
          'A pessoa está observadora e reservada, medindo o ambiente antes de confiar e só se expondo onde conhece o chão. Valoriza se sustentar sozinha e resolver com a própria mão; o risco é esconder problema até ele crescer no escuro.',
        previsaoAberta:
          'Com o Maioral aberto, o instinto e a prática trabalham juntos: aprende com a experiência, é leal a quem merece e persiste até dominar o ofício e firmar o sustento. A autoridade aqui é quieta e reconhecida por quem entende.',
        previsaoFechada:
          'Com o Maioral fechado, a desconfiança vira isolamento, a mágoa guardada vira veneno e a necessidade de controlar tudo impede pedir ajuda. O que a pessoa esconde de si mesma é o que mais a derruba neste lado.',
        conselho:
          'Guarde sua vida privada, mas peça ajuda quando o peso passar da sua força. Escolha uma tarefa concreta e faça o próximo passo; medo de se expor não pode virar cativeiro.',
      },
      2: {
        comoEsta:
          'O amor aqui é de raiz: lealdade, corpo que se quer, proteção mútua na dificuldade e construção devagar de um abrigo a dois. O peso está no ciúme de território e no segredo — um dos dois fechado no silêncio, tratando o outro como invasor do próprio chão.',
        previsaoAberta:
          'Com o Maioral aberto, a relação firma como tronco: fidelidade de instinto, presença na hora ruim e desejo que não precisa de plateia. O que é de verdade cresce devagar e dura; a casa dos dois vira território protegido.',
        previsaoFechada:
          'Com o Maioral fechado, posse e sufocamento matam a raiz que a relação criou, e segredo guardado a sete chaves apodrece a confiança. Demanda escondida plantada contra o casal se mostra como esse sufoco sem causa visível.',
        conselho:
          'Cuide da relação com presença e tempo, respeitando o espaço de cada um. Ciúme de território não protege amor nenhum; só ensina o outro a esconder melhor.',
      },
      3: {
        comoEsta:
          'O dinheiro é de crescimento lento e base real: ofício dominado, material na mão, bem guardado, terra, casa, ferramenta e reserva. Não é ganho rápido de rua; é safra. O problema é dinheiro parado sem girar ou trabalho pesado em chão predatório que come o lucro.',
        previsaoAberta:
          'Com o Maioral aberto, a colheita vem farta no tempo certo: saber raro valorizado, bem real firmado e sustento garantido pelo próprio trabalho. É o momento de guardar reserva e comprar base, não de gastar para mostrar.',
        previsaoFechada:
          'Com o Maioral fechado, a perda vem por agir sem conhecer o chão — entrar em negócio, sociedade ou território que não domina — ou por demanda escondida contra o sustento fechando a colheita. Falta de material e de onde mostrar o serviço também travam aqui.',
        conselho:
          'Não cobre resultado antes do tempo: planeje o ano como safra, proteja a fonte de renda e guarde para o tempo fraco. Crescer firme vale mais neste reino do que crescer rápido e cair na primeira seca.',
      },
      4: {
        comoEsta:
          'O corpo pede chão: peso acumulado, raiva engolida em silêncio, gente que suga sem se mostrar e esgotamento por vida longe de terra, água e mato. A reserva do corpo é forte, mas está sendo gasta sem reposição.',
        previsaoAberta:
          'Com o Maioral aberto, o corpo se refaz bem e responde ao tratamento certo, ao descanso e ao retorno ao chão. A cura aqui é de raiz: comida, sono, exame e rotina refeita sustentam o que o remédio começa.',
        previsaoFechada:
          'Com o Maioral fechado, o cansaço calado vira doença e o que foi reprimido aflora pelo corpo, como a mina deste reino faz aflorar o interior. Adiar exame e tratamento por teimosia é a forma mais comum de queda neste tema.',
        conselho:
          'Cuide do corpo e fortaleça a base antes que o peso vire diagnóstico: exame em dia, comida de verdade, sono respeitado e pé na terra. Corpo é o primeiro território; quem não guarda ele não guarda mais nada.',
      },
      5: {
        comoEsta:
          'A demanda é escondida e de território: trabalho plantado na mata ou enterrado contra o sustento, rival querendo tomar seu chão, emboscada de quem conhece seu caminho melhor do que você. O inimigo aqui não aparece; ele espera você entrar onde ele manda.',
        previsaoAberta:
          'Com o Maioral aberto, vence quem conhece o próprio território, não se expõe e deixa o inimigo se perder no seu chão. A guarda da Mata cobra caro de invasor: quem entra sem licença para demandar sai desorientado.',
        previsaoFechada:
          'Com o Maioral fechado, a queda vem por entrar em chão desconhecido sem preparo, mostrar onde guarda o sustento ou reagir no impulso dentro do território do outro. Raiva sem estratégia na mata é armadilha anunciada.',
        conselho:
          'Não mostre onde está sua reserva, seu material nem seu próximo passo, e não aceite briga em chão que você não conhece. Fortaleça a base em silêncio; território bem guardado dispensa guerra.',
      },
      6: {
        comoEsta:
          'O destino está em estação de crescimento, não de colheita: plano amadurecendo em silêncio, raiz aprofundando antes do tronco aparecer. Quem cobra fruto agora arranca a planta; quem entende a estação constrói a base que sustenta os próximos anos.',
        previsaoAberta:
          'Com o Maioral aberto, o crescimento firma em autoridade e fartura: saber reconhecido, bem real consolidado e posição de quem manda no próprio território. A lei deste reino premia honestidade e bom julgamento com chão próprio.',
        previsaoFechada:
          'Com o Maioral fechado, o destino trava por isolamento, segredo ou crescimento de um lado só sufocando o resto da vida. Planta que só cresce para dentro apodrece a raiz.',
        conselho:
          'Respeite a estação: plante, cuide e guarde, sem anunciar colheita antes da hora. Destino neste reino é raiz profunda — quem tem raiz aguenta seca que derruba árvore de copa bonita.',
      },
      7: {
        comoEsta:
          'A raiz é de gente da terra: caçador, lavrador, parteira, conhecedor de folha e de chão, caboclo e ancestral que sabia sobreviver com o que a mata dá. O saber veio passado de geração em geração, muitas vezes sem escrita, guardado no corpo e no costume.',
        previsaoAberta:
          'Com o Maioral aberto, os antigos da mata aconselham e clareiam a visão: intuição aguçada, cura pelo chão e autoridade de quem carrega saber raro. A coroa responde com lei e bom julgamento herdados.',
        previsaoFechada:
          'Com o Maioral fechado, a raiz cobra o abandono da terra e do saber: descendente que despreza o ofício dos antigos, vende o chão da família ou repete o isolamento e a mágoa calada da linhagem. O que não foi ensinado por silêncio dos velhos também pesa aqui.',
        conselho:
          'Honre quem viveu da terra aprendendo o que eles sabiam e guardando chão, ferramenta e saber. Raiz que não é alimentada seca — e descendente sem raiz cai com qualquer vento.',
      },
    },
  },
  cemiterio: {
    id: 'cemiterio',
    numero: 4,
    nome: 'Reino da Kalunga Pequena (Cemitério)',
    fundamento: 'o fim que iguala e recicla',
    identidade:
      'Governa Exu Rei/Omulu com a Pombagira Rainha do Cemitério, sábado, Saturno, chumbo. O livro põe neste reino tudo o que é antigo e tradicional, a importância da ancestralidade e da família, elevação espiritual, solidez, seriedade, movimento e constância — senhores altruístas, de bom senso, quase neutros diante das questões, que ensinam sucesso por organização do espiritual e do físico. A casa diz a outra metade sem suavizar: é o território do fim material, onde a verdade é seca e nem tudo que morreu volta. As duas metades são o mesmo reino: só organiza a vida quem aceita enterrar o que acabou, porque a Kalunga Pequena recicla plano e sonho de quem partiu e entrega a quem sabe encerrar.',
    territorio:
      'Portão e porteira, alameda entre túmulos, cova e lomba de terra recém-fechada, catacumba, forno da cremação, cruzeiro mestre, cemitério clandestino dentro da mata, chão de morto onde planta nasce diferente. Cada povo guarda um processo: Porteira filtra quem entra e sai; Tumbas acompanham a decomposição e transformam essa energia violenta em movimento; Forno orienta alma abalada pela queima; Caveiras são linha de frente, igualdade e ética sem rodeio; Kalunga da Mata delimita morto revoltado; Lomba conduz o recém-enterrado; Mirongas guardam o segredo, do quimbundo milonga, e o saber dos antigos feiticeiros que curavam carne com erva e alma com cântico.',
    forca:
      'Encerramento que liberta força. Este reino corta o que apodrece, iguala rico e pobre na mesma terra e devolve para a vida a energia que estava presa em situação morta. É força de organização profunda: casa, conta, dívida, luto e fundamento postos em ordem depois do fim. Quem atravessa a Kalunga Pequena com respeito sai mais leve e mais sério, com a vida refeita desde a base.',
    sombra:
      'A sombra é segurar cadáver: relação, trabalho, mágoa ou ilusão que já morreu e a pessoa insiste em carregar, apodrecendo dinheiro, corpo e cabeça junto. Também é o luto que vira morada, a culpa que não solta e a tentação de usar o cemitério só para atacar, sem entender que quem demanda na Kalunga sem fundamento recebe a conta da própria terra.',
    sinais: [
      'Situação que claramente acabou — relação, emprego, sociedade — sendo mantida só por medo, costume ou dívida emocional.',
      'Perda recente ou antiga voltando a pesar no corpo e na rotina, como se o luto nunca tivesse sido concluído.',
      'Dinheiro e força vazando para manter o que não se sustenta: prejuízo repetido, conta que só cresce, esforço sem retorno.',
      'Sonho com cemitério, cova, portão de ferro, morto conhecido chamando ou terra sendo fechada.',
      'Vontade súbita e lúcida de encerrar, limpar, jogar fora, fechar conta e pôr a casa em ordem.',
    ],
    abre:
      'Abre o depois do fim: vida refeita desde a base, aprendizado tirado da perda, casa e contas em ordem, energia reciclada de plano que outro deixou e que agora pode ser seu. Abre também caminho impedido, inclusive judicial, para quem saúda a Porteira e respeita o campo santo — o livro é explícito que este povo soluciona impedimento espiritual, físico e jurídico.',
    fecha:
      'Fecha o que precisa fechar, sem negociação: ciclo, relação, trabalho, vício, demanda inimiga levada à cinza no Forno. Fecha também para quem entra sem respeito, curioso ou demandante sem fundamento — a filtragem da Porteira não é metáfora. O fechamento aqui é definitivo por natureza; o que a Kalunga Pequena encerra não reabre por saudade.',
    guarda:
      'Guarda o campo santo, a ordem dos mortos e quem encerra com dignidade. É guarda de igualdade e de ética: não protege privilégio, protege verdade — palavra cumprida, morto respeitado, fim assumido. Quem honra a terra que recebe os seus anda guardado por ela.',
    conselho:
      'Enterre o que morreu com nome, data e acerto feito, e pare de pagar manutenção de cadáver. Organize casa, conta e fundamento depois do fim; a Kalunga Pequena recompensa constância, não drama.',
    perguntaEssencial: 'O que acabou, o que precisa acabar — e o que a terra já recebeu?',
    chave: 'Kalunga Pequena encerra o que morreu. Almas conduzem o que continuou. Enterrar não é o mesmo que cobrar, e cobrar não é o mesmo que enterrar.',
    nuncaSignifica: 'Sozinha, a Kalunga Pequena nunca significa morte física de quem consulta nem de parente: significa fim de ciclo, de forma ou de situação que a terra já recebeu. Morte literal não se lê de um reino isolado; o que se lê aqui é encerramento, reciclagem e ordem depois do fim.',
    leiTerritorio: 'a terra iguala todo mundo e recicla plano, sonho e energia de quem partiu, entregando a quem sabe encerrar. Porteira filtra visitante e curioso e deve ser saudada em toda ritualística no reino; quem entra sem respeito é barrado ou atacado. Antigo, tradicional, solidez e constância: sucesso por organização do espiritual e do físico. Sábado, Saturno, chumbo; governa Exu Rei/Omulu com a Rainha do Cemitério.',
    interpenetracoes: [
      'Porteira: controle do fluxo de energia do campo santo, caminho aberto e impedimento solucionado, inclusive judicial; chefiam Exu Sete Porteiras e Pombagira Sete Porteiras.',
      'Tumbas e catacumbas: decomposição acompanhada e energia violenta transformada em movimento e reciclagem; chefiam Exu Sete Catacumbas e Rainha das Sete Catacumbas.',
      'Forno: cremação, cinza e orientação de alma abalada pela queima; chefiam Exu Pinga Fogo e Pombagira Rainha do Forno.',
      'Caveiras: linha de frente, morte e transformação, igualdade e ética, ensino de magia a quem tem êxito por merecer; chefiam Exu Caveira e Pombagira Caveira.',
      'Kalunga da Mata: cemitério antigo ou clandestino na mata, morto revoltado delimitado, inimigo desorientado mata adentro, vício e maldição hereditária destruídos; chefiam Exu Pimenta e Pombagira Maria Pimenta.',
      'Lomba do cemitério: recém-enterrado conduzido à ascensão, feitiço mascarado e sentido do inimigo tirado; chefiam Exu Corcunda e Pombagira Rainha da Lomba.',
      'Mirongas: segredo, do quimbundo milonga, desencarne e saber de mirongueiro antigo que curava carne com erva e alma com cântico; chefiam Exu Malê e Pombagira Rainha da Mironga.',
    ],
    temas: {
      1: {
        comoEsta:
          'A pessoa está em tempo de balanço sério: menos ilusão, mais verdade seca sobre si mesma, vontade de pôr ordem e cortar o que não serve. Pode parecer fria para os outros; na verdade está encerrando um tempo por dentro e ainda não pôs isso em palavra.',
        previsaoAberta:
          'Com o Maioral aberto, a seriedade vira solidez: decisão de corte tomada sem culpa, vida reorganizada e respeito ganho pela constância. A pessoa sai do luto ou da crise mais inteira do que entrou.',
        previsaoFechada:
          'Com o Maioral fechado, o peso vira morada: mágoa guardada, culpa que não solta e dificuldade de aceitar que acabou travam o passo em todas as áreas. A cabeça fica presa no túmulo de uma fase que já foi enterrada pelos fatos.',
        conselho:
          'Nomeie o que acabou e encerre por escrito, por conversa ou por ato concreto, sem deixar ponta solta. Balanço sem corte neste reino vira só tristeza organizada.',
      },
      2: {
        comoEsta:
          'O amor está diante do fim de um jeito de existir: ou a forma antiga da relação morre para outra nascer, ou a relação mesma acabou e os dois mantêm o corpo dela por costume. Desgaste, medo de encerrar e conflito que precisa ser visto de frente mandam nesta área.',
        previsaoAberta:
          'Com o Maioral aberto, o padrão velho morre e o amor se refaz sobre base honesta: boa relação social e felicidade amorosa para quem organiza o espiritual e o físico, começando pelo fim bem feito.',
        previsaoFechada:
          'Com o Maioral fechado, os dois seguram o que morreu e apodrecem juntos: cobrança, frieza, traição como sintoma e luto de uma relação que nenhum dos dois enterra. Saudade não é sinal de volta; neste reino, saudade é só o peso da terra.',
        conselho:
          'Decida se o que morreu foi o jeito ou foi a relação, e aja conforme a verdade, não conforme o medo de ficar só. Fim assumido liberta os dois; fim adiado cobra dos dois.',
      },
      3: {
        comoEsta:
          'O trabalho e o dinheiro mostram o que não se sustenta: prejuízo repetido, dívida crescendo, esforço mantendo estrutura morta. Ao mesmo tempo há força de reorganização — fechar o que dá perda e pôr conta em ordem é exatamente o movimento que este reino favorece.',
        previsaoAberta:
          'Com o Maioral aberto, o corte do prejuízo libera caixa e cabeça: dívida renegociada, trabalho encerrado sem pendência e base nova organizada com constância. Sucesso aqui é solidez construída depois do fim, não golpe de sorte.',
        previsaoFechada:
          'Com o Maioral fechado, insistir no que morreu sangra o dinheiro mês após mês, e a pessoa chama de perseverança o que é só medo de encerrar. Perda que se repete igual é a Kalunga avisando que a terra já recebeu aquilo.',
        conselho:
          'Feche o que dá prejuízo, renegocie o que deve e organize a conta antes de tentar ganhar de novo. Neste reino, primeiro se enterra a perda; depois se planta.',
      },
      4: {
        comoEsta:
          'O corpo carrega luto, peso antigo e costume que faz mal pedindo corte. Saúde aqui é também encerramento: parar o que adoece, tratar o que foi adiado e aceitar que certo vigor de antes não volta igual — volta diferente, com organização de sono, comida e tratamento.',
        previsaoAberta:
          'Com o Maioral aberto, a saúde firma pela ordem: tratamento levado até o fim, costume cortado, corpo refeito desde a base com constância. Os senhores deste reino conhecem cura da carne e do espírito; a parte do vivo é não interromper o processo no meio.',
        previsaoFechada:
          'Com o Maioral fechado, o luto pesa no corpo, a mágoa vira sintoma e a pessoa adia exame e tratamento como adia todo encerramento. Peso de morto e demanda de cova também falam neste tema, e pedem limpeza junto do cuidado médico.',
        conselho:
          'Corte o costume que adoece, faça o exame adiado e conclua o tratamento começado. Corpo neste reino melhora por constância e verdade, não por promessa de ano novo.',
      },
      5: {
        comoEsta:
          'A demanda é de cemitério: trabalho enterrado, palavra quebrada cobrada pela linha das Caveiras, traição e demanda feita contra a família. O inimigo usa o fim contra você: guerra encerrada sendo reaberta para te prender no túmulo dela.',
        previsaoAberta:
          'Com o Maioral aberto, o corte é cirúrgico e definitivo: demanda desfeita na própria terra, inimigo igualado e neutralizado, impedimento inclusive judicial solucionado pela Porteira respeitada. Vitória neste reino não humilha; encerra.',
        previsaoFechada:
          'Com o Maioral fechado, quem demanda sem fundamento ou entra no campo santo sem respeito recebe o retorno da terra, e quem se recusa a encerrar a disputa apodrece junto com ela. Mironga mal feita cobra do feiticeiro antes de cobrar do alvo.',
        conselho:
          'Encerre a guerra pelo corte certo, com fundamento e respeito ao território, e não reabra o que foi enterrado por provocação. Neste reino, quem volta ao túmulo para brigar fica nele.',
      },
      6: {
        comoEsta:
          'O destino pede fechamento de ciclo grande: uma fase inteira da vida terminou e a próxima só começa depois do enterro bem feito da anterior. A pessoa sente isso como peso e como lucidez ao mesmo tempo — sabe o que acabou, só falta concluir.',
        previsaoAberta:
          'Com o Maioral aberto, o fim vira fundação: vida refeita com solidez, seriedade e constância, recompensa pelo que foi organizado no espiritual e no físico. O ciclo novo nasce limpo porque o velho foi encerrado sem pendência.',
        previsaoFechada:
          'Com o Maioral fechado, o destino fica suspenso sobre o que não foi enterrado: mesmos problemas, mesmas pessoas, mesma perda se repetindo com roupa nova. A terra espera; enquanto não recebe o que é dela, não entrega o próximo ciclo.',
        conselho:
          'Conclua o ciclo com acerto, despedida e ordem, e só depois peça caminho novo. Destino neste reino é o que nasce depois do enterro, não antes.',
      },
      7: {
        comoEsta:
          'A raiz está no centro da mesa: ancestralidade, família, mortos antigos e o que é tradicional cobrando respeito e organização. É o reino onde o livro manda olhar para trás para andar para frente — quem não sabe onde seus mortos estão enterrados não sabe onde pisa.',
        previsaoAberta:
          'Com o Maioral aberto, os antigos sustentam com solidez: herança material ou de fundamento recebida e bem administrada, nome da família honrado e coroa firme pela constância. A terra dos ancestrais vira base, não peso.',
        previsaoFechada:
          'Com o Maioral fechado, pendência com morto, herança disputada, túmulo abandonado ou promessa feita a quem partiu e não cumprida pesam sobre os descendentes. A cobrança aqui é seca e justa: acerte o que deve aos que vieram antes.',
        conselho:
          'Cuide dos mortos da família com nome, memória e acerto concreto, e organize o que eles deixaram sem briga nem abandono. Ancestralidade neste reino é fundamento prático, não discurso.',
      },
    },
  },
  almas: {
    id: 'almas',
    numero: 5,
    nome: 'Reino das Almas',
    fundamento: 'memória, nome e dívida que atravessam a morte',
    identidade:
      'Governa Exu Rei das Almas com a Pombagira Rainha das Almas, segunda-feira, Lua, prata. Se a Kalunga Pequena pergunta o que morreu, as Almas perguntam o que continuou depois da morte: nome, lembrança, dívida, promessa, mágoa, herança e consequência seguindo entre os vivos. O livro põe nele emoção boa e má, força intuitiva, feminino receptivo ligado à criação, ligação ancestral, força da terra funda do submundo, raciocínio rápido e lúcido e, pela irradiação da Lua, cortejo e sedução. É reino dos Bakulu e dos mortos da família — e cobrança de morto se lê no jogo inteiro, caída junto de caída.',
    territorio:
      'Lomba que sobe do cemitério, velório onde a vela ilumina a despedida, hospital e templo na fronteira do nascer e do morrer, mata onde houve morte e cemitério clandestino tomado pela vegetação, Kalunga Pequena onde a alma é acolhida e selecionada, alto-mar onde escravizado, rei e rainha perderam a vida na travessia, e o Oriente de saber antigo, sigilo e medicina exótica. O território das Almas é onde quer que um morto ainda tenha assunto com os vivos — e isso inclui a casa, o sonho e o corpo de quem ficou.',
    forca:
      'Continuidade que ampara. Este reino sustenta a coroa de quem honra a linhagem, avisa em sonho e arrepio, conduz recém-morto ao seu lugar e recicla oportunidade deixada por quem partiu sem concluir o plano. É força de memória viva: lição tirada do erro antigo, acerto com a própria história e corte da dor que se repetia de geração em geração.',
    sombra:
      'A sombra é o passado governando o presente: culpa e remorso que não soltam, repetição do mesmo erro da família, morto encostado ou pendência antiga pesando, e a pessoa vivendo para trás, presa no que já foi. Também é usar o morto como desculpa para não decidir — ancestral sustenta, não substitui a vontade do vivo.',
    sinais: [
      'Sonho repetido com morto da família, casa antiga ou pessoa que partiu, sempre com recado ou cobrança no ar.',
      'Padrão de família se repetindo na sua vida: mesmo jeito de amar, de perder dinheiro, de adoecer ou de romper.',
      'Arrepio, lembrança súbita ou cheiro conhecido em momento de decisão, como aviso antes do fato.',
      'Pendência concreta com quem morreu: promessa não cumprida, herança travada, objeto ou casa que ninguém resolve.',
      'Dor antiga, de luto ou de mágoa, voltando em data, lugar ou situação parecida com a original.',
    ],
    abre:
      'Abre amparo e aviso dos ancestrais, ideia boa que vem como intuição certeira, reconciliação com a própria história e oportunidade reaproveitada de quem partiu. Abre também a condução: alma perdida ganha caminho, vivo perdido ganha clareza — o povo dos Velórios e o das Almas da Kalunga Grande existem para ninguém ficar vagando.',
    fecha:
      'Fecha para quem desrespeita a linhagem, repete o erro sabendo que é erro ou mantém pendência com morto por preguiça de acertar. Fecha por demanda e feitiço que este povo quebra — e contra-ataca quando se sente desrespeitado, como o livro registra das Almas da Kalunga Pequena. O fechamento aqui é o passado apertando até o acerto ser feito.',
    guarda:
      'Guarda memória, nome e ligação entre mortos e vivos. É guarda maternal e severa ao mesmo tempo: acolhe, conduz, seleciona quem tem valor para a corrente e cobra honra à linhagem de quem recebe amparo. Quem acende sua vela, lembra seu nome e acerta sua pendência anda acompanhado.',
    conselho:
      'Acerte o que ficou pendente com os mortos e com a família, escute sonho e arrepio sem transformar aviso em prisão, e corte na sua conduta o erro que a linhagem repete. Honrar ancestral é não repetir a dor dele.',
    perguntaEssencial: 'O que do passado continua presente — nome, dívida, promessa, mágoa ou amparo?',
    chave: 'Almas conduzem o que continuou. Kalunga Pequena enterra o que acabou. Quem só enterra sem conduzir deixa alma vagando; quem só conduz sem enterrar carrega cadáver.',
    nuncaSignifica: 'Sozinho, o Reino das Almas nunca confirma cobrança de morto, encosto nem demanda: confirma que memória, linhagem e pendência estão na mesa. Cobrança só se afirma no jogo inteiro, caída junto de caída, com cruzamento e Maioral — nunca pelo nome do reino isolado.',
    leiTerritorio: 'morto com assunto entre os vivos precisa de condução, nome lembrado e pendência acertada; vivo que honra a linhagem recebe amparo e aviso. Energia ctônica, feminino receptivo ligado à criação, Lua e prata, segunda-feira. Governa Exu Rei das Almas com a Pombagira Rainha das Almas; ancestral sustenta a coroa, não substitui a vontade do vivo.',
    interpenetracoes: [
      'Lomba das Almas: subida e ascensão da alma, superação e vontade fortalecida; quanto mais elevada a energia, menos demanda a combater; chefiam Exu Sete Lombas e Maria Mulambo das Sete Lombas.',
      'Velórios: vela que ilumina a despedida, recém-morto desvinculado de dor, crença e materialismo e conduzido à sua corrente; chefiam Exu Marabá e Pombagira das Almas.',
      'Hospitais e Templos: fronteira do nascer e do morrer, medicina, resgate e milagre com lógica do plano espiritual; chefiam Exu Curador e Pombagira Maria Quitéria.',
      'Almas da Mata: morte em mata e floresta, cemitério clandestino tomado pela vegetação, perdido conduzido ou aprisionado; chefiam Exu das Matas e Pombagira das Matas.',
      'Almas da Kalunga Pequena: acolhimento e seleção do recém-morto, desapego do material, oportunidade reciclada, feitiço quebrado e contra-ataque a quem demandou desrespeitando; chefiam Exu Tatá Caveira e Rosa Caveira.',
      'Almas da Kalunga Grande: resgate de alma perdida em alto-mar e beira-mar, escravizado, rei e rainha da travessia, comércio ligado ao mar; chefiam Exu Sete Almas e Pombagira Sete Almas.',
      'Almas do Oriente: símbolo, sigilo, cântico, medicina exótica e doutrina antiga ensinada só a quem demonstra interesse verdadeiro; chefiam Exu Sete Poeiras e Pombagira Sete Poeiras.',
    ],
    temas: {
      1: {
        comoEsta:
          'A cabeça está permeada pelo passado: emoção antiga, intuição forte e lembrança influenciando decisão de hoje. A pessoa percebe o que os outros não percebem — sonho, arrepio, clima de ambiente — mas pode confundir memória com destino.',
        previsaoAberta:
          'Com o Maioral aberto, a intuição vira lucidez: raciocínio rápido, ideia boa na hora certa e amparo ancestral sustentando a coroa. A pessoa decide com a própria história a favor, não contra.',
        previsaoFechada:
          'Com o Maioral fechado, culpa, remorso e dor antiga bagunçam o pensamento e a pessoa não vive o hoje, presa no que já foi. Peso de morto e pendência antiga pesam junto na cabeça.',
        conselho:
          'Escute o aviso, anote o sonho e decida com a cabeça de hoje. Ancestral que ampara não pede que você pare a vida; pede que você não repita o erro.',
      },
      2: {
        comoEsta:
          'O amor carrega história: mágoa antiga, questão de família metida na relação, jeito de amar aprendido em casa e repetido sem perceber.',
        previsaoAberta:
          'Com o Maioral aberto, o casal acerta o que vinha de trás e a relação ganha seriedade acolhedora: gente amistosa, séria e de extrema confiança. Cortejo e sedução voltam a ter lugar sem virar engano.',
        previsaoFechada:
          'Com o Maioral fechado, o passado senta na mesa do casal: ex que não morreu por dentro, mãe ou pai governando a escolha, promessa antiga cobrando. A relação paga dívida que não contraiu enquanto ninguém nomeia de onde vem o peso.',
        conselho:
          'Separe o que é do casal do que é da família e do passado de cada um, e acerte cada coisa no seu lugar. Amor neste reino floresce quando os mortos são honrados e os vivos, liberados.',
      },
      3: {
        comoEsta:
          'O dinheiro está ligado à herança de família, para o bem e para o mal: saber e prática transmitidos que sustentam, ou crença antiga sobre dinheiro, dívida de parente e pendência de herança travando a decisão. Oportunidade deixada por quem partiu pode estar esperando ser reaproveitada.',
        previsaoAberta:
          'Com o Maioral aberto, o conhecimento herdado vira renda e a oportunidade reciclada dos antigos chega na mão de quem está pronto. Comércio ligado a mar, viagem e gente de longe também recebe ajuda deste povo.',
        previsaoFechada:
          'Com o Maioral fechado, repete-se o jeito da família de perder: mesma dívida, mesma sociedade errada, mesma vergonha de cobrar. Pendência de herança e promessa feita a morto pesando no bolso são sinais clássicos deste lado.',
        conselho:
          'Use o saber que a família transmitiu, acerte a pendência de herança e quebre na prática o padrão de perda da linhagem. Dinheiro neste reino anda quando o passado é honrado e não obedecido cegamente.',
      },
      4: {
        comoEsta:
          'O corpo sente o que a memória guarda: dor antiga somatizada, luto não concluído pesando no peito e no sono, sensibilidade aguçada a ambiente carregado. O povo de Hospitais e Templos deste reino conhece medicina, resgate e a fronteira entre vida e morte — saúde aqui é física e espiritual juntas.',
        previsaoAberta:
          'Com o Maioral aberto, força física e espiritual voltam juntas: tratamento acertado, mente acalmada e amparo de quem conduz alma também cuidando de quem ficou. A recuperação tem qualidade de reconciliação consigo mesmo.',
        previsaoFechada:
          'Com o Maioral fechado, o passado adoece o presente: insônia de lembrança, ansiedade de culpa e corpo pagando mágoa que a boca nunca falou. Limpeza, acerto pendente e cuidado médico caminham juntos, sem trocar um pelo outro.',
        conselho:
          'Trate o corpo com exame e tratamento e trate a memória com acerto e despedida bem feita. Neste reino, saúde que ignora o luto volta a cair no mesmo ponto.',
      },
      5: {
        comoEsta:
          'A demanda vem pela via dos mortos: feitiço antigo, cobrança de pendência, alma revoltada usada contra a família e padrão de ataque que se repete de geração em geração.',
        previsaoAberta:
          'Com o Maioral aberto, este povo quebra feitiço e demanda de diversas formas e, desrespeitado, contra-ataca quem demandou. A vitória é proteção de linhagem: quem tem morto honrado atrás de si não cai fácil.',
        previsaoFechada:
          'Com o Maioral fechado, a pendência antiga é a brecha por onde a demanda entra, e a pessoa repete a posição em que os antigos foram atingidos. Sem acertar a raiz, cada limpeza dura pouco.',
        conselho:
          'Acerte a pendência com os mortos, reforce a guarda da linhagem e não responda provocação no impulso. Neste reino, defesa forte é raiz honrada, não gritaria.',
      },
      6: {
        comoEsta:
          'O destino está sendo puxado pela história da família: caminho que os antigos abriram, erro que eles repetiram e missão que ficou suspensa esperando descendente. A pessoa sente que a vida pede algo maior do que o interesse imediato — e pede mesmo.',
        previsaoAberta:
          'Com o Maioral aberto, a subida da alma que o povo da Lomba representa acontece na vida concreta: superação de dificuldade, vontade fortalecida e transformação verdadeira, com os ancestrais empurrando para cima. Quem sobe com a linhagem atrás encontra menos demanda pela frente.',
        previsaoFechada:
          'Com o Maioral fechado, o destino gira em torno do mesmo ponto da família há gerações, e a pessoa chama de azar o que é padrão não cortado. Medo e preconceito herdados fecham a trilha que os antigos não ousaram abrir.',
        conselho:
          'Assuma a parte da missão que é sua e corte o padrão que não é: destino neste reino é linhagem corrigida em vida, não sina repetido.',
      },
      7: {
        comoEsta:
          'Bakulu na mesa: herança de família, padrão da linhagem e recado dos ancestrais pedindo leitura. Nome, memória e dívida atravessam a morte e chegam na vida de hoje.',
        previsaoAberta:
          'Com o Maioral aberto, a linhagem sustenta e orienta: amparo, aviso e seleção de quem tem valor para a corrente trabalhando a favor do descendente. A coroa firme aqui é herança bem recebida e bem guardada.',
        previsaoFechada:
          'Com o Maioral fechado, a pendência da raiz pesa: promessa não cumprida, morto sem condução, erro repetido e cobrança pesando na vida de hoje. Raiz fechada não se resolve com pressa; resolve-se com acerto.',
        conselho:
          'Honre nome, memória e fundamento dos seus, acerte a pendência concreta e confirme no jogo quem responde pela coroa. Ancestralidade neste reino é relação viva, não enfeite de discurso.',
      },
    },
  },
  lira: {
    id: 'lira',
    numero: 6,
    nome: 'Reino da Lira',
    fundamento: 'desejo, dinheiro e palavra sob Lucifér e Padilha',
    identidade:
      'Governa Exu Lucifér, Rei da Lira, com Maria Padilha, Rainha da Lira, domingo, Sol, ouro. Lucifér aqui é liberdade de ser e de viver, quebra de corrente e de dogma, sem abrir a leitura defendendo que ele não é o diabo — veste a demonização e manda na própria vida. Padilha é soberania, liberdade e beleza da mulher brasileira que trabalha, constrói e vive, não mulher do Diabo à toa. O livro põe na Lira triunfo sobre a matéria, poder aquisitivo, criatividade, alegria, expansão, comunicação forte, vitalidade, libido, fertilidade e controle contra vício e perdição. A casa resume o campo: onde o valor depende do que o outro vê, quer e aceita pagar, a Lira responde.',
    territorio:
      'Praça, mercado, feira, bar, casa noturna, cabaré, comércio, rua de gente reunida e o Inferno interior de cada um, que o livro define sem rodeio: confusão, desordem e angústia que alimentam o pior da pessoa. Povos: Inferno liberta comportamento destrutivo e dá rumo a alma errante; Cabaré reúne banqueiro, juiz, magnata, músico, dama da noite e também assassino, traficante e agiota — negociadores influentes para amor, dinheiro, justiça e feitiçaria; Malandros, com Zé Pelintra e Maria Navalha, apaziguam confusão na lábia; Oriente traz cigano, perfume, pedra, veneno e medicina antiga; Ouro é conhecimento que gera fluxo monetário; Praças e Comércio ligam tudo e todos e fazem a palavra ficar atraente e incisiva.',
    forca:
      'Girar valor entre pessoas. A Lira atrai cliente, desejo, respeito e dinheiro pela palavra certa, pela presença e pelo nome conhecido na rua. É força de expansão e de alegria com caixa: venda andando, acordo fechado sem briga, prazer sem vergonha e liberdade sustentada por trabalho. Quem está firmado nela não pede licença para existir — negocia de igual para igual.',
    sombra:
      'A sombra é aparência sem caixa: gasto para aparecer, conta estourada, dívida para sustentar imagem, relação só por dinheiro ou só por sexo, vício da noite e necessidade de aplauso. Também é o Inferno interior sem governo — comportamento destrutivo repetido chamando-se liberdade. Na Lira, palavra bonita sem entrega vira nome sujo na praça, e nome sujo não vende.',
    sinais: [
      'Nome sendo falado na rua, para o bem ou para o mal: cliente chegando por indicação ou boato correndo na praça.',
      'Dinheiro girando rápido — entrando e saindo — com gasto de aparência crescendo junto da renda.',
      'Desejo, atração ou proposta de relação onde dinheiro, status ou prazer estão misturados ao sentimento.',
      'Vontade de noite, de palco, de ser visto, brigando com a necessidade de guardar caixa e cumprir acordo.',
      'Conversa que convence todo mundo menos a própria conta: promessa bonita e entrega atrasada.',
    ],
    abre:
      'Abre venda, cliente, nome, desejo e acordo: fluxo monetário desembaraçado, situação difícil clareada, amizade boa, amor com contentamento e empreendimento novo favorecido, como o livro registra. Abre também a liberdade prática — sair da corrente imposta, do dogma e da vida que os outros escolheram — desde que haja trabalho sustentando a saída.',
    fecha:
      'Fecha para quem gasta o que não tem para parecer o que não é, para quem promete na lábia e não entrega e para quem confunde liberdade com vício. Fecha por dívida, nome sujo e palavra desacreditada na praça. O fechamento da Lira é público: a rua para de acreditar, e sem crença da rua não há venda nem desejo.',
    guarda:
      'Guarda quem trabalha, constrói e manda na própria vida com verdade no acordo. Sob Lucifér e Padilha, a guarda protege trabalhador da noite, artista, vendedor e mulher soberana contra armadilha, abuso e corrente imposta. Não guarda ostentação vazia nem malandro que só tira dos outros — o Malandro deste reino resolve, não rouba o próprio nome.',
    conselho:
      'Faça a palavra valer: preço certo, entrega no prazo, gasto abaixo do ganho e prazer sem dívida. Liberdade neste reino se prova no caixa e na conduta, não no discurso.',
    perguntaEssencial: 'O que está sendo desejado, negociado, comunicado e posto para girar entre as pessoas?',
    chave: 'Lira gira desejo, dinheiro e palavra. Encruzilhada escolhe o caminho. Girar sem escolher espalha; escolher sem girar não vende nem conquista.',
    nuncaSignifica: 'Sozinha, a Lira nunca significa só sexo, só cabaré nem só dinheiro fácil: significa valor negociado entre pessoas sob Lucifér e Padilha. Amor, venda, nome, vício, liberdade e Inferno interior são leituras possíveis; qual fala, decidem cruzamento, moeda e Maioral.',
    leiTerritorio: 'onde o valor depende do que o outro vê, quer e aceita pagar, a Lira responde — e cobra verdade no acordo e controle do gasto. Lucifér é liberdade de ser e viver e quebra de corrente, sem defesa de que não é o diabo; Padilha é soberania da mulher que trabalha, constrói e vive. Domingo, Sol, ouro; o Ouro deste reino é conhecimento escavado que gera fluxo, não brilho sem escavação.',
    interpenetracoes: [
      'Inferno: o inferno verdadeiro é a mente em confusão e angústia; libertação de comportamento destrutivo e rumo para alma errante; chefiam Exu Rei dos Sete Infernos e Pombagira Rainha dos Sete Infernos.',
      'Cabaré: banqueiro, juiz, magnata, músico, dama da noite e também assassino, traficante e agiota; negociação influente para amor, dinheiro, justiça e feitiçaria; chefiam Exu Rei dos Cabarés e Rainha dos Cabarés.',
      'Malandros: lábia que apazigua confusão, estratégia e hora exata de agir, proteção de quem trabalha na noite; chefiam Zé Pelintra e Maria Navalha.',
      'Oriente: árabe, judeu, persa, cigano com perfume, tecido, pedra, erva e veneno; medicina antiga, fertilidade e, afrontado, maldição e ruína; chefiam Exu Pagão e Pombagira do Oriente.',
      'Ouro: conhecimento e estudo que capacitam e geram fluxo monetário, escavado com preparo e direção; chefiam Exu Chama Dinheiro e Pombagira Chama Dinheiro.',
      'Praças: lazer, comércio e ligação de todos os grupos, unindo energia dos demais reinos; chefiam Exu Veludo da Lira e Pombagira Sete Saias.',
      'Comércio: troca e reciclagem de energia, palavra atraente e incisiva para entrevista, negócio, compra e venda, sem ostentação; chefiam Exu Cigano e Pombagira Cigana das Sete Saias, com Exu Chama Dinheiro registrado no livro junto ao governo deste povo.',
    ],
    temas: {
      1: {
        comoEsta:
          'A pessoa está comunicativa e desejante, querendo ser vista e reconhecida, com talento para negociar e convencer. Por dentro, o Inferno particular — confusão, angústia, comportamento que se repete — pede governo, porque é ele que decide se a expansão vira triunfo ou perdição.',
        previsaoAberta:
          'Com o Maioral aberto, criatividade, alegria e palavra forte trabalham juntas: a pessoa atrai gente, fecha acordo e sustenta a liberdade com trabalho. Vitalidade e libido em harmonia com a cabeça, como o livro descreve este reino em equilíbrio.',
        previsaoFechada:
          'Com o Maioral fechado, a necessidade de aplauso manda: gasto para aparecer, promessa vazia, vício da noite e palavra que convence os outros e engana a si mesma. O caos interior sem lapidação vira o pior da pessoa em público.',
        conselho:
          'Governe o próprio Inferno antes de querer governar a rua: corte o comportamento destrutivo, cumpra o combinado e deixe o nome crescer pela entrega. Na Lira, reputação é capital.',
      },
      2: {
        comoEsta:
          'O amor está misturado com desejo, atração e valor: os dois se vendo, se querendo e negociando — consciente ou não — o que cada um oferece e cobra. Encanto forte e prazer real estão na mesa, e o risco é a relação se sustentar só por dinheiro, status ou cama.',
        previsaoAberta:
          'Com o Maioral aberto, atração e respeito andam juntos: contentamento no amor, harmonia de sentimento e liberdade dos dois sem traição de acordo. Padilha neste tema é soberania: ninguém se diminui para ser amado.',
        previsaoFechada:
          'Com o Maioral fechado, falta compromisso ou clareza: infidelidade, expectativa desencontrada, ciúme de posse disfarçado de amor e palavra bonita sem entrega. Relação só por interesse cobra a conta em humilhação.',
        conselho:
          'Ponha o acordo na mesa com verdade: o que cada um quer, oferece e não aceita. Desejo sem acordo neste reino vira dívida afetiva, e dívida afetiva cobra com juros.',
      },
      3: {
        comoEsta:
          'Trabalho e dinheiro estão no campo natural da Lira: venda, arte, palavra, cliente e nome girando. O Ouro deste reino é conhecimento escavado com preparo que faz o dinheiro girar — quem só quer o brilho sem escavar fica com a conta.',
        previsaoAberta:
          'Com o Maioral aberto, cliente chega, venda anda, entrevista e fechamento de negócio favorecem quem sabe falar, e o dinheiro gira com sobra para guardar. É o momento de cobrar bem, ampliar praça e transformar nome em caixa.',
        previsaoFechada:
          'Com o Maioral fechado, gasto por aparência, aposta arriscada e acordo pouco claro comem o ganho, e a dívida cresce para sustentar imagem. Comércio sem verdade neste reino perde cliente e nome ao mesmo tempo.',
        conselho:
          'Aplique o dinheiro a seu favor sem ostentação, como ensina o povo do Comércio: preço certo, palavra cumprida, reserva guardada e conhecimento escavado todo dia. Caixa firme é a liberdade verdadeira da Lira.',
      },
      4: {
        comoEsta:
          'O corpo mostra o ritmo da rua: vitalidade, libido e beleza pedindo cuidado, ou desgaste de noite, vício e excesso cobrando. O livro põe neste reino equilíbrio mental e espiritual e forte controle contra vício e tentação — saúde aqui é governo do próprio desejo.',
        previsaoAberta:
          'Com o Maioral aberto, corpo e mente em ordem: força para trabalhar e viver, prazer sem destruição e autoestima sustentada por conduta. A pessoa aparece sem se queimar.',
        previsaoFechada:
          'Com o Maioral fechado, o vício e a noite sem limite cobram no corpo, no sono e na cabeça, e a busca de aplauso substitui o cuidado. Inferno interior sem governo adoece primeiro quem o carrega.',
        conselho:
          'Ponha limite no excesso antes que o corpo ponha por você: sono, comida, corte do vício que manda e prazer com hora para acabar. Liberdade que destrói o corpo é corrente com outro nome.',
      },
      5: {
        comoEsta:
          'A demanda é de rua e de nome: boato, inveja de quem vê você girando, concorrente desleal, encanto ou trabalho para fechar venda e desejo. O inimigo aqui ataca a reputação, porque na Lira quem perde o nome perde tudo junto.',
        previsaoAberta:
          'Com o Maioral aberto, a lábia e a presença desarmam: malandro que apazigua confusão, negociador que resolve causa judicial e amorosa, nome que a praça defende porque conhece a entrega. Vitória é seguir girando com respeito.',
        previsaoFechada:
          'Com o Maioral fechado, a própria conduta entrega a arma ao inimigo: promessa não cumprida, dívida escondida, escândalo de noite e palavra desacreditada. Demanda neste reino pega fácil em quem já está devendo verdade.',
        conselho:
          'Limpe o nome com entrega e acerto, feche a boca sobre ganho e não responda boato com escândalo. Na Lira, quem se explica demais na praça perde a praça.',
      },
      6: {
        comoEsta:
          'O destino pede expansão e liberdade assumida: sair da vida imposta, construir nome próprio e viver do que sabe fazer diante das pessoas. A corrente a quebrar é a vida imposta: dogma, família, emprego e medo de ser visto como se é.',
        previsaoAberta:
          'Com o Maioral aberto, triunfo sobre a matéria com alegria: empreendimento que cresce, nome conhecido com respeito e liberdade sustentada por trabalho e caixa. Lucifér neste tema não promete céu; promete vida própria.',
        previsaoFechada:
          'Com o Maioral fechado, a liberdade vira fuga e o destino gira em torno de dívida, vício e aplauso, sem construir nada que fique. Quem só quer parecer livre termina preso à opinião da rua.',
        conselho:
          'Construa a liberdade com trabalho, conhecimento e caixa, e quebre a corrente sem quebrar a palavra. Destino neste reino é soberania provada na prática.',
      },
      7: {
        comoEsta:
          'A raiz é de gente da rua e do comércio: vendedor, artista, músico, dama da noite, malandro, cigano, negociante que sobreviveu pela palavra e pela presença. Junto vem a marca do Inferno familiar — vício, escândalo ou liberdade paga caro pelos antigos.',
        previsaoAberta:
          'Com o Maioral aberto, a herança de lábia, arte e negociação sustenta a coroa, e os antigos da Lira abrem praça para quem honra o nome trabalhando. Padilha e Lucifér na raiz cobram soberania, não submissão.',
        previsaoFechada:
          'Com o Maioral fechado, repete-se o vício, a dívida de aparência ou a vida dupla da linhagem, e a pessoa chama de destino o que é padrão não governado. O Inferno dos antigos pede lapidação, não repetição.',
        conselho:
          'Honre quem viveu da rua vivendo dela com verdade e caixa, cortando o vício que a linhagem não cortou. Raiz da Lira se honra com nome limpo e liberdade sustentada.',
      },
    },
  },
  praia: {
    id: 'praia',
    numero: 7,
    nome: 'Reino da Praia (Kalunga Grande)',
    fundamento: 'o que chega de longe, o que a água leva e o que precisa de direção',
    identidade:
      'Governa Exu Rei das Praias com a Pombagira Rainha das Praias, sexta-feira, Vênus, cobre. É a Kalunga Grande: mar, rio, foz, porto, costão e areia onde a onda quebra — nem terra firme nem mar aberto, beira que muda com a maré. O livro põe nele equilíbrio emocional, físico e espiritual, esperança como força passiva criadora, controle da ansiedade nascida do medo, confiança em si para descobrir e conquistar, e influência do sagrado feminino sobre fertilidade, sedução, beleza, liberdade e autoestima, sem esquecer a virilidade. A casa completa: a água leva o peso e traz chance de longe, mas também espalha quem não tem direção nem reserva.',
    territorio:
      'Orla e areia batida, foz onde rio encontra mar, porto e cais, costão de pedra, mangue e restinga na transição entre água e terra, cachoeira que bate e lava, fundo de lodo onde a matéria decomposta recicla energia, mar aberto que foi travessia para mundo novo e também castigo de escravizado, prisioneiro e exilado. Povos: Rios movem e contornam pedra; Cachoeiras pressionam demanda e maldição com a queda; Pedras guardam segredo e proteção; Marinheiros conhecem mundo, cultura e comércio; Lodo refaz a pessoa a partir do pior medo; Mar orienta duro e ríspido; Ventos dispersam, polinizam e varrem o parado.',
    forca:
      'Movimento que renova. A Praia lava peso que a terra não absorveu, traz gente, notícia e chance de longe, abre praça nova para vender e permite recomeço depois da lavagem nas águas. É força de adaptação com direção: saber a hora de ir com a maré, a hora de firmar o pé na areia e a hora de não entrar no mar.',
    sombra:
      'A sombra é instabilidade sem rumo: plano mudando toda hora, humor e dinheiro subindo e descendo como maré, sentimento governando decisão e nada firmando. Também é o fundo escuro da água — lodo onde demanda e mágoa apodrecem escondidas — e o mar como devorador de alma e sonho de quem entra sem respeito nem preparo.',
    sinais: [
      'Notícia, gente ou oportunidade chegando de longe — outra cidade, outro estado, outro país — mudando o plano.',
      'Humor e dinheiro oscilando juntos, em ciclo que a pessoa já reconhece mas ainda não governa.',
      'Vontade forte de viajar, mudar de lugar ou começar de novo depois de período de peso.',
      'Sonho com mar, rio, onda, barco, porto ou água subindo, com sensação de aviso ou de limpeza.',
      'Assunto antigo voltando trazido pela maré: pessoa, dívida, saudade ou oportunidade que parecia encerrada.',
    ],
    abre:
      'Abre viagem, distância vencida, venda para longe, praça nova, chegada de quem estava longe e começo novo depois da lavagem. Abre também o peito: sentimento represado que a água dissolve, ansiedade que baixa e confiança que volta. O que a Praia abre vem de longe e vem em movimento — precisa ser agarrado na hora da maré.',
    fecha:
      'Fecha para quem não tem direção nem reserva: a maré leva o dinheiro que entrou, o plano que não firmou e a relação sem rumo. Fecha por demanda enterrada na água e por peso no fundo do lodo que ninguém tratou. O fechamento aqui é dispersão — nada quebra de uma vez, tudo vai embora aos poucos.',
    guarda:
      'Guarda travessia, porto, chegada e partida, e quem trabalha com água, viagem e gente de longe. A guarda da Praia é de maré e de pedra: o povo das Pedras firma contra onda e inveja, o do Mar orienta com dureza quem está disposto a mudar. Quem respeita a água e conhece a hora dela anda protegido nela.',
    conselho:
      'Tenha direção e reserva antes de se entregar ao movimento: saiba para onde vai, guarde parte do que a maré traz e não decida no pico da onda nem no fundo da vazante. Água boa é água governada.',
    perguntaEssencial: 'O que está se movimentando, chegando, partindo ou mudando de forma — e para onde a maré está levando?',
    chave: 'Praia move e lava. Mata firma e guarda. Quem só move dispersa; quem só firma apodrece parado.',
    nuncaSignifica: 'Sozinha, a Praia nunca significa só viagem boa nem só instabilidade: significa movimento de maré entre chegada e partida. Viagem, distância, lavagem, venda para longe e dispersão são leituras possíveis; direção e reserva decidem se a maré traz ou leva.',
    leiTerritorio: 'beira que muda com a maré cobra direção, reserva e respeito à hora da água. Mar foi travessia para mundo novo e castigo de escravizado, prisioneiro e exilado — devorador de alma e sonho de quem entra sem preparo, fartura de quem sabe pescar, navegar e captar. Sexta-feira, Vênus, cobre; governa Exu Rei das Praias com a Pombagira Rainha das Praias.',
    interpenetracoes: [
      'Rios: locomoção, movimento que contorna pedra, pescador e caçador que mostram o que não se vê; chefiam Exu dos Rios e Pombagira dos Rios.',
      'Cachoeiras: queda que incentiva circulação e imunidade, purifica e pressiona demanda e maldição; chefiam Exu das Sete Cachoeiras e Pombagira das Sete Cachoeiras.',
      'Pedras: transição entre água e terra, mangue e restinga, segredo guardado e proteção que gera caminho pela dificuldade; chefiam Exu Pedra Lisa e Pombagira da Pedra Preta.',
      'Marinheiros: abundância, cultura de muitos mundos, comércio e comunicação em qualquer porto, condução de quem arrisca apesar do medo; chefiam Exu Marinheiro e Pombagira Maria do Cais.',
      'Lodo: fundo de rio, lago e pântano, reciclagem de energia e alquimia da decomposição que refaz a pessoa do pior medo; chefiam Exu do Lodo e Pombagira do Lodo.',
      'Mar: pesca, navegação e captação, movimento violento e transformação, orientação dura e ríspida para quem se dispõe a mudar; chefiam Exu Maré e Pombagira Menina da Praia.',
      'Ventos: dispersão do poluente, polinização e movimento que tira tudo da estagnação com agilidade; chefiam Exu Ventania e Pombagira Rosa dos Ventos.',
    ],
    temas: {
      1: {
        comoEsta:
          'A cabeça está em maré: sentimento subindo e descendo, ansiedade nascida do medo e vontade de mudar tudo de uma vez. A pessoa sente antes de entender, e o humor do dia está decidindo o que devia ser decisão de rumo.',
        previsaoAberta:
          'Com o Maioral aberto, o equilíbrio emocional volta e a confiança em si sustenta descoberta e conquista: a pessoa usa a sensibilidade como leitura fina da situação, sem ser arrastada por ela. Esperança aqui vira força criadora, não espera parada.',
        previsaoFechada:
          'Com o Maioral fechado, a instabilidade governa: plano muda toda hora, decisão tomada na onda é desfeita na vazante e a ansiedade vira o leme da vida. O fundo do lodo — medo antigo não tratado — puxa para baixo.',
        conselho:
          'Não decida no pico da emoção nem assine nada na vazante do medo: espere a água baixar, confira o fato e só então mova. Direção firme transforma maré em caminho.',
      },
      2: {
        comoEsta:
          'O amor está ligado a distância, saudade e renovação: gente de longe chegando, relação que precisa de lavagem para recomeçar, ou sentimento oscilando sem clareza de futuro. Sedução, beleza e autoestima do sagrado feminino deste reino estão na mesa, para o bem e para o engano.',
        previsaoAberta:
          'Com o Maioral aberto, a relação se renova: viagem a dois, aproximação de quem estava longe, mágoa lavada e desejo com liberdade e respeito. O que vem de longe e é de verdade firma depois da maré.',
        previsaoFechada:
          'Com o Maioral fechado, insegurança e distância sem acordo corroem: promessa de longe que nunca chega, ciúme de quem está ausente e sentimento subindo e descendo sem virar compromisso. Saudade não é prova de amor neste reino; é só água mexida.',
        conselho:
          'Cobre presença concreta, não promessa de maré: data, acerto e atitude de quem diz que vem. Amor neste reino floresce com direção dos dois, não com espera infinita na areia.',
      },
      3: {
        comoEsta:
          'Trabalho e dinheiro estão em movimento de distância: venda para outra região, turismo, comércio com gente de fora, chance vinda de longe — e, junto, dinheiro entrando e saindo sem ficar guardado. O fluxo existe; o que falta é represa.',
        previsaoAberta:
          'Com o Maioral aberto, negócio com outra praça anda, marinheiro e comerciante deste reino abrem rota e a fartura do mar chega para quem sabe pescar na estação. É o momento de ampliar alcance e guardar parte do que entra.',
        previsaoFechada:
          'Com o Maioral fechado, contrato incerto, rumo pouco claro e dinheiro vazando em gasto de onda deixam a pessoa sempre recomeçando do zero. Maré cheia sem reserva vira vazante com dívida.',
        conselho:
          'Guarde parte fixa de tudo que a maré trouxer, firme contrato por escrito com gente de longe e escolha uma rota principal. Fluxo sem direção neste reino é só água passando.',
      },
      4: {
        comoEsta:
          'O corpo pede lavagem e ritmo: tensão acumulada, ansiedade no peito, sono mexido como maré e peso antigo que a terra não absorveu pedindo água. Cachoeira deste reino incentiva circulação e imunidade — saúde aqui responde a movimento e limpeza.',
        previsaoAberta:
          'Com o Maioral aberto, o alívio vem depois da lavagem: corpo desinchado de tensão, mente clareada e força renovada para recomeçar. Corpo, sentimento e guarda voltam a andar juntos.',
        previsaoFechada:
          'Com o Maioral fechado, o fundo do lodo pesa: mágoa e medo decompostos sem tratamento adoecem devagar, e a oscilação de humor vira sintoma no corpo. Demanda enterrada na água também fala aqui e pede limpeza junto do cuidado médico.',
        conselho:
          'Cuide do corpo com água, movimento, sono e exame em dia, e trate o medo antigo que o lodo guarda. Corpo neste reino melhora quando a água interna volta a correr.',
      },
      5: {
        comoEsta:
          'A demanda está na água: trabalho enterrado em lodo, peso levado e trazido pela maré, inimigo de longe e inveja que bate como onda repetida, espalhando sua força para nada firmar.',
        previsaoAberta:
          'Com o Maioral aberto, a cachoeira pressiona e desfaz demanda e maldição, a pedra firma contra a onda e o vento varre o parado: o ataque perde força na água e volta para quem mandou sem rumo. Vitória é seguir navegando com direção.',
        previsaoFechada:
          'Com o Maioral fechado, a pessoa entra no mar da disputa sem preparo e é arrastada: provocação respondida no impulso, gasto e palavra dispersos, inimigo usando sua própria instabilidade contra você. Mar devora quem não respeita a hora dele.',
        conselho:
          'Firme o pé na pedra: limite, reserva e sigilo, e deixe a água levar o peso na limpeza certa, sem entrar em guerra no pico da onda. Neste reino, quem tem direção não é levado.',
      },
      6: {
        comoEsta:
          'O destino pede travessia e começo novo: viagem, mudança de lugar, praça nova ou vida refeita depois da lavagem de um ciclo pesado. O ponto de partida deste reino está aberto — o que falta é rumo assumido, não oportunidade.',
        previsaoAberta:
          'Com o Maioral aberto, a travessia chega a porto novo: lugar, trabalho e condição de vida que só existiam do outro lado da água, com fartura e nome firmados em terra nova. Quem se dispõe a mudar recebe orientação dura e certa deste povo.',
        previsaoFechada:
          'Com o Maioral fechado, a pessoa fica na areia vendo navio passar: medo de atravessar, plano que muda toda hora e sonho devorado pela espera. Maré que não é usada volta vazia.',
        conselho:
          'Escolha o porto, prepare reserva e atravesse na maré certa, sem inventar mudança toda semana. Destino neste reino é chegada, não deriva.',
      },
      7: {
        comoEsta:
          'A raiz é de gente da água e da travessia: pescador, marinheiro, comerciante de porto, e também os que perderam a vida no mar — escravizados na travessia, exilados, náufragos — cuja memória o povo das Almas da Kalunga Grande resgata. Saudade de longe e chamado para partir podem vir dessa linhagem.',
        previsaoAberta:
          'Com o Maioral aberto, os antigos da água orientam e abrem rota: comércio, viagem e recomeço sustentados por quem conheceu mundo e mar. A coroa responde com liberdade e autoestima herdadas do sagrado feminino deste reino.',
        previsaoFechada:
          'Com o Maioral fechado, pesa a travessia interrompida da família: parente que partiu e não voltou, morte na água sem condução, medo de mar e de mudança repetido sem saber por quê. A raiz cobra memória e acerto com quem ficou no fundo.',
        conselho:
          'Honre quem atravessou antes de você lembrando nome e história, e atravesse a sua parte com direção e reserva. Raiz da Praia se honra chegando ao outro lado, não naufragando igual.',
      },
    },
  },
};
