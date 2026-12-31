/**
 * Matriz de visões e movimentos dos 49 cruzamentos (Origem → Direção)
 * para as previsões concretas do Oráculo das 7 Caídas.
 * Linguagem direta de consulta — sem conselho genérico e sem termos externos à tradição.
 */

export type PredictionKingdomId =
  | 'encruzilhada'
  | 'cruzeiro'
  | 'matas'
  | 'cemiterio'
  | 'almas'
  | 'lira'
  | 'praia';

export interface CrossingVision {
  pos: string;
  neg: string;
}

export const CROSSING_VISIONS: Record<
  PredictionKingdomId,
  Record<PredictionKingdomId, CrossingVision>
> = {
  encruzilhada: {
    encruzilhada: {
      pos: 'Sinal dobrado de encruzilhada: em dias curtos aparecem duas propostas, dois convites ou dois caminhos concretos ao mesmo tempo. Uma conversa presencial ou ligação direta abre a porta certa enquanto a outra se fecha sozinha.',
      neg: 'Sinal dobrado de impasse: muita mensagem, muito corre-corre e nenhuma assinatura fechada. Alguém promete para dois lados ao mesmo tempo e a oportunidade escapa se a escolha for adiada mais um ciclo.',
    },
    cruzeiro: {
      pos: 'A escolha que chega agora vira travessia real: sai do papel para virar mudança de casa, de função, de estado ou retomada definitiva de algo que estava suspenso.',
      neg: 'Você fica parado na beira do portal: uma decisão adiada atrasa uma viagem, segura uma mudança ou mantém em aberto uma situação que já devia ter sido resolvida.',
    },
    matas: {
      pos: 'A saída que aparece traz alívio rápido, recuperação de ânimo e notícia boa ligada a projeto que cresce em silêncio — ajuda vem de pessoa discreta e sem barulho.',
      neg: 'Falta de rumo cansa o corpo e espalha a força: pessoa próxima fala demais, tira foco e atrasa um plano que precisava amadurecer quieto antes de sair à rua.',
    },
    cemiterio: {
      pos: 'A escolha que bate à porta serve para encerrar de vez um ciclo pesado: corte seco de dívida, vínculo ou situação antiga que limpa o terreno para começar do zero.',
      neg: 'Decisão tomada no impulso empurra para perda fria ou rompimento definitivo sem volta. O que for quebrado aqui dificilmente volta ao lugar antigo.',
    },
    almas: {
      pos: 'Uma conversa reveladora esclarece o passado: segredo antigo vem à tona sem estrago e destrava um peso familiar ou espiritual que segurava seus próximos passos.',
      neg: 'Notícia ou lembrança do passado volta para cobrar erro não acertado. Gente de longe ou situação mal enterrada reaparece gerando inquietação e dúvida na cabeça.',
    },
    lira: {
      pos: 'O movimento da rua traz dinheiro e visibilidade: proposta de venda, convite social, cliente novo ou pessoa de presença forte cruza seu caminho com interesse claro.',
      neg: 'Ilusão de brilho e conversa sedutora tiram o foco do que dá retorno real. Risco de gasto por impulso, promessa vazia ou triângulo criado por fofoca.',
    },
    praia: {
      pos: 'Porta aberta para fora do lugar atual: notícia que vem de longe, contato de outra cidade, viagem ou virada leve que tira um peso grande das costas.',
      neg: 'Promessas que mudam conforme a maré: alguém fala uma coisa hoje e outra amanhã. Contrato, encontro ou recebimento balança e pode escorregar se não for travado por escrito.',
    },
  },
  cruzeiro: {
    encruzilhada: {
      pos: 'Uma travessia que estava em andamento finalmente entrega duas opções claras para avançar. Chega resposta esperada destravando escolha que você vinha segurando.',
      neg: 'Você atravessa metade do caminho e encontra nova dúvida ou obstáculo de última hora. Papel ou acordo volta para revisão antes de andar.',
    },
    cruzeiro: {
      pos: 'Sinal dobrado de portal aberto: reviravolta marcante e rápida. Reconciliação concreta, aprovação, alta, saída de aperto ou entrada em fase totalmente nova de vida.',
      neg: 'Sinal dobrado de trava na passagem: atraso em resposta oficial, porta que parecia aberta voltando a fechar e sensação de bater na trave até corrigir a pendência raiz.',
    },
    matas: {
      pos: 'A mudança em curso leva para chão mais firme e calmo: alívio em problema longo, ambiente mais saudável e ganho que entra devagar mas cria raiz forte.',
      neg: 'A demora na travessia gera cansaço físico e emocional. Um assunto pendente suga energia semana após semana enquanto ninguém corta a causa.',
    },
    cemiterio: {
      pos: 'Encerramento limpo e definitivo de uma fase difícil: assunto de anos se fecha no papel ou na alma, devolvendo paz e silêncio merecido.',
      neg: 'Risco real de corte abrupto, perda material ou afastamento frio. Algo que já mostrava sinal de desgaste pode chegar ao fim neste ciclo.',
    },
    almas: {
      pos: 'Retorno que traz justiça e acerto: pessoa ou assunto do passado reaparece para acertar o que ficou devendo ou devolver dignidade ao seu nome.',
      neg: 'Peso antigo volta a cobrar passagem: culpa, dívida emocional ou demanda velha trava uma mudança que já estava pronta para acontecer.',
    },
    lira: {
      pos: 'A passagem abre período de destaque e procura: seu trabalho ou presença ganha espaço, atrai dinheiro e coloca pessoa de interesse forte à sua frente.',
      neg: 'Na hora de atravessar, excesso de exposição ou gasto chama olho grande. Pessoa que elogia demais pode atrapalhar exatamente no fechamento.',
    },
    praia: {
      pos: 'Abertura clara para viagem, mudança, reencontro ou recebimento vindo de longe. O fluxo se solta depois de um período travado.',
      neg: 'Instabilidade e espera cansativa: data adiada, ida e volta sem conclusão e dificuldade para saber se a outra pessoa vem ou recua.',
    },
  },
  matas: {
    encruzilhada: {
      pos: 'Algo que você cultivou em silêncio chama a atenção e abre duas frentes novas de trabalho ou relação. Chega hora de sair do abrigo e negociar firme.',
      neg: 'Alguém tenta apressar uma colheita que ainda não amadureceu. Proposta fora de hora ameaça dividir sua atenção e estragar o resultado.',
    },
    cruzeiro: {
      pos: 'Recuperação sólida seguida de avanço: saúde, dinheiro ou vínculo que estava se refazendo finalmente atravessa a fase lenta e mostra resultado visível.',
      neg: 'Falta de ação concreta deixa um assunto se arrastando sem saída. A melhora existe em potencial, mas não cruza a porta enquanto faltar decisão.',
    },
    matas: {
      pos: 'Sinal dobrado de cura e colheita: crescimento firme e seguro em dinheiro, vitalidade ou afeto. Ajuda leal e recurso natural aparecem no momento exato.',
      neg: 'Sinal dobrado de estagnação: isolamento excessivo, cansaço que se acumula e dinheiro ou relação murchando por falta de cuidado contínuo.',
    },
    cemiterio: {
      pos: 'Desintoxicação necessária: sai da vida o que estava adoecendo corpo, casa ou bolso. Depois do corte seco, o alívio é real e imediato.',
      neg: 'Desgaste silencioso que já passou do limite: problema de saúde, perda financeira ou esfriamento afetivo que vinha escondido cobra atenção urgente.',
    },
    almas: {
      pos: 'Proteção discreta de quem veio antes: intuição e aviso em sonho chegam a tempo de livrar você de prejuízo ou cilada. Cura de mágoa antiga.',
      neg: 'Peso de tristeza antiga e cansaço de espírito voltam à tona. Ambiente carregado ou lembrança persistente drena a vontade e o sono.',
    },
    lira: {
      pos: 'O que estava guardado nos bastidores aparece e rende fruto: reconhecimento, pagamento melhor, proposta de parceria ou romance intenso e duradouro.',
      neg: 'Gente de conversa doce se aproxima mirando o que você construiu quieto. Risco de drenar energia ou dinheiro com quem não soma nada.',
    },
    praia: {
      pos: 'Notícia boa vinda de fora traz renovação e leveza: fase de descanso merecido, viagem ou mudança de ambiente que restaura força e sorte.',
      neg: 'Inconstância seca o que precisava de rotina: promessas vão e vêm, gente próxima soma e some, e o plano perde ritmo sem estabilidade.',
    },
  },
  cemiterio: {
    encruzilhada: {
      pos: 'Um fim necessário abre uma bifurcação limpa: encerrar o que não presta coloca logo à frente uma opção nova muito mais verdadeira.',
      neg: 'Resto de briga ou corte mal digerido fecha portas que estavam prontas para abrir. Palavra dura demais pode custar uma chance real.',
    },
    cruzeiro: {
      pos: 'A passagem mais dura já aconteceu: vem encerramento de pendência velha, alívio de dívida/processo e retomada de vida com pé firme.',
      neg: 'Atraso frio em papel, pagamento ou resposta importante. Uma situação já esgotada continua arrastada por falta de coragem de assinar o ponto final.',
    },
    matas: {
      pos: 'Depois da poda forte, o broto nasce saudável: recuperação de saúde, recomeço financeiro ou vínculo novo curando cicatriz antiga.',
      neg: 'Tristeza ou perda recente ainda pesa no corpo e no sono. Ambiente fechado ou luto não elaborado segura a volta da disposição.',
    },
    cemiterio: {
      pos: 'Sinal dobrado de encerramento e proteção fechada: demanda nenhuma atravessa e um ciclo de anos chega ao fim definitivo para dar lugar a vida nova.',
      neg: 'Sinal dobrado de corte frio e perda: rompimento definitivo, silêncio absoluto, prejuízo ou bloqueio pesado cobrando limpeza e recuo estratégico.',
    },
    almas: {
      pos: 'A verdade oculta aparece por inteiro e liberta: acerto de herança, dívida moral ou história de família que finalmente para de perseguir você.',
      neg: 'Forte presença de peso ancestral ou demanda antiga: sonhos carregados, sensação de atraso constante e assuntos de mortos ou promessas pedindo acerto.',
    },
    lira: {
      pos: 'Corte de ilusão que devolve dinheiro e respeito: máscara de pessoa falsa cai diante dos outros e você sai fortalecido e livre.',
      neg: 'Fim frio provocado por traição, fofoca ou gasto escondido. Relação ou sociedade acaba deixando amargor se não for cortada antes.',
    },
    praia: {
      pos: 'A dor antiga vai sendo levada embora como maré vazante: mudança de lugar ou notícia inesperada marca o fim de um capítulo pesado.',
      neg: 'Afastamento silencioso e frio: alguém some sem dar explicação clara ou promessa morre aos poucos sem ninguém assumir o fim.',
    },
  },
  almas: {
    encruzilhada: {
      pos: 'Aviso claro da ancestralidade mostra qual caminho escolher antes do fato acontecer. Notícia ou recado inesperado traz a peça que faltava.',
      neg: 'Dúvida vinda de fofoca ou lembrança velha embaralha a escolha. Pessoa do passado volta exatamente na hora em que você precisava olhar para frente.',
    },
    cruzeiro: {
      pos: 'Justiça atrasada começa a andar: processo, dívida, reconhecimento ou resposta que estava travada muda de mão e se encaminha para solução.',
      neg: 'Pendência antiga trava a passagem nova: algo não resolvido com família, ex ou trabalho cobra acerto antes de a próxima porta abrir.',
    },
    matas: {
      pos: 'Cura profunda de raiz: tratamento ou cuidado espiritual acerta o alvo, trazendo paz de mente, sono melhor e alívio de peso nos ombros.',
      neg: 'Peso acumulado de tristeza ou ambiente carregado baixa a imunidade e o ânimo. Risco de se isolar demais e ruminações à noite.',
    },
    cemiterio: {
      pos: 'Encerramento justo de uma cobrança antiga: o que vinha puxando para trás é pago e sepultado, devolvendo leveza à cabeça e à casa.',
      neg: 'Risco de rompimento amargo ou repetição de perda antiga da família. Carga de morto ou promessa esquecida pesa com força nesta fase.',
    },
    almas: {
      pos: 'Sinal dobrado de revelação e guarda espiritual: sonhos lúcidos, pressentimentos certeiros e proteção ancestral forte desmascarando mentiras antes que doam.',
      neg: 'Sinal dobrado de peso no espírito: cansaço sem causa aparente, insônia, pesadelos, retorno de mágoas velhas e necessidade real de limpeza.',
    },
    lira: {
      pos: 'A verdade vem à luz diante de testemunhas: pessoa que falou mal perde força e seu nome ganha respeito, abrindo ganho e interesse sincero.',
      neg: 'Segredo de bastidor, fofoca ou inveja antiga pode estourar em público. Cuidado com gente que usa conversa bonita para puxar informação.',
    },
    praia: {
      pos: 'Alívio emocional real e retorno de paz: notícia de longe ou reencontro cura distância antiga e devolve esperança concreta.',
      neg: 'Nostalgia e choro escondido prendem a mente no que já partiu. Alguém promete retorno que oscila conforme a maré sem firmar compromisso.',
    },
  },
  lira: {
    encruzilhada: {
      pos: 'Fase de muito movimento, procura e convite: duas oportunidades ligadas a venda, visibilidade ou conquista chegam juntas e pedem escolha esperta.',
      neg: 'Excesso de vaidade ou conversa solta cria conflito entre dois lados. Risco de perder negócio ou relação boa por querer agradar todos.',
    },
    cruzeiro: {
      pos: 'Virada rápida para cima: ganho extra, convite importante, mudança de padrão ou pessoa de peso assumindo espaço real na sua vida.',
      neg: 'Expectativa alta bate em demora ou mudança de condição na última hora. Alguém que prometeu apoio ou pagamento recua na hora H.',
    },
    matas: {
      pos: 'Beleza e resultado com substância: dinheiro que entra vira patrimônio ou reserva, e o afeto que começa agora ganha profundidade e lealdade.',
      neg: 'Gasto com aparência e festa seca o que deveria sustentar o mês. Esgotamento por tentar manter imagem o tempo todo.',
    },
    cemiterio: {
      pos: 'Falsidade cai por terra de vez: gente aproveitadora sai de cena e você protege seu nome, seu corpo e seu bolso.',
      neg: 'Traição, escândalo ou quebra brusca em relação ou sociedade. O que parecia só prazer ou parceria fácil cobra conta amarga.',
    },
    almas: {
      pos: 'Carisma com respaldo real: sua palavra convence, pessoas de influência reconhecem seu valor e segredo de inimigo chega aos seus ouvidos.',
      neg: 'Olho grande e inveja declarada batem direto na sua casa ou imagem. Alguém elogia na frente e trabalha contra nas costas.',
    },
    lira: {
      pos: 'Sinal dobrado de brilho, dinheiro e magnetismo: procura alta, faturamento subindo, encontro marcante e sorte firme em negociação e conquista.',
      neg: 'Sinal dobrado de excesso e armadilha: gasto fora de controle, ciúme, triângulo, promessa falsa ou sedução que esconde interesse financeiro.',
    },
    praia: {
      pos: 'Convite de viagem, festa, parceria à distância ou encontro leve que traz alegria e retorno rápido. Fase excelente para contatos novos.',
      neg: 'Brilho passageiro: dinheiro entra fácil mas escorre igual água, e pessoa atraente aparece sem intenção de ficar firme.',
    },
  },
  praia: {
    encruzilhada: {
      pos: 'Notícia vinda de longe destrava uma escolha que estava parada. Oportunidade ligada a viagem, internet, comércio ou outra cidade bate à porta.',
      neg: 'Vai-e-vem de mensagens e promessas sem definição concreta. Dificuldade para decidir porque a outra ponta muda de ideia a cada dia.',
    },
    cruzeiro: {
      pos: 'A maré vira a favor de uma vez: viagem confirmada, mudança destravada, dinheiro liberado ou reconciliação vinda depois de silêncio longo.',
      neg: 'Onda forte adia plano já marcado. Resposta de fora demora mais que o esperado e cobra paciência fria para não estragar tudo.',
    },
    matas: {
      pos: 'Renovação profunda e calma: recuperação física e mental, dinheiro que começa a sobrar em ritmo contínuo e ambiente leve em casa.',
      neg: 'Cansaço emocional que tira constância. O plano começa empolgado mas perde fôlego no meio se não houver disciplina de rotina.',
    },
    cemiterio: {
      pos: 'Limpeza de maré grande: leva embora rancor, gente fria e pendência antiga sem precisar de briga aberta.',
      neg: 'Desapego forçado ou despedida dolorosa: pessoa, trabalho ou fase escorrega das mãos mesmo com esforço para segurar.',
    },
    almas: {
      pos: 'Intuição aflorada avisa antes da notícia chegar. Reencontro com alguém distante ou descoberta de verdade calma que traz paz.',
      neg: 'Saudade pesada e insegurança constante: medo de perda ou sonho confuso voltando antes de dormir. Emoção à flor da pele.',
    },
    lira: {
      pos: 'Encontro marcante, convite prazeroso e circulação rápida de dinheiro por contatos de fora. Fase ótima para mostrar trabalho e fechar vendas.',
      neg: 'Romance instável ou proposta bonita de longe sem garantia real. Cuidado com gente que promete muito e some quando chega a conta.',
    },
    praia: {
      pos: 'Sinal dobrado de renovação e fluxo aberto: mudança de cidade/fase, viagem marcada, cura emocional e oportunidades chegando em ondas boas.',
      neg: 'Sinal dobrado de instabilidade: tudo muda de hora em hora — humor, resposta, data e dinheiro. Nada deve ser contado como certo antes de estar na mão.',
    },
  },
};
