/**
 * Motor de PREVISÕES & VISÕES concretas do Oráculo das 7 Caídas (+ 8ª e 9ª extras).
 * Entrega o que um jogo de oráculo real entrega na mesa do Tata:
 *   1. Visão concreta do que vem acontecendo e do que tende a acontecer (por caída × reino × Maioral).
 *   2. Cruzamento no horizonte (Origem → Direção, 49 combinações).
 *   3. Manifestação na moeda (Cara = sinal/ação no oculto | Coroa = fato concreto na rua).
 *   4. Ritmo do ciclo (velocidade/janela de manifestação).
 *
 * Sem linguagem de autoajuda, sem coaching, e sem citar outros sistemas oraculares.
 */

import { CROSSING_VISIONS, PredictionKingdomId } from './oraclePredictionsCrossings';

export type OracleForecast = {
  visaoPrincipal: string;
  cruzamentoHorizonte: string;
  manifestacaoMoeda: string;
  ritmo: string;
};

type PolarityPair = { pos: string; neg: string };

/** Visão oracular concreta por Caída (1–9) × Reino (7) × Maioral (+/-). */
const FALL_VISAO: Record<number, Record<PredictionKingdomId, PolarityPair>> = {
  // 1ª Caída — Cabeça, momento presente e o que chega agora na vida da pessoa
  1: {
    encruzilhada: {
      pos: 'Vem notícia, proposta ou encontro em rua aberta trazendo duas opções reais à sua frente. Uma porta que parecia travada abre por contato direto e tira você da espera.',
      neg: 'Risco real de deixar uma chance boa passar por dúvida ou conversa demais. Alguém perto joga conversa dupla e duas demandas chegam juntas apertando a cabeça.',
    },
    cruzeiro: {
      pos: 'Virada rápida saindo de um período suspenso: resposta que estava atrasada chega, assunto travado atravessa e começa uma fase visivelmente diferente.',
      neg: 'Fase de espera forçada em que os planos batem na trave. Uma pendência que você empurrou volta à porta exigindo solução antes de qualquer avanço novo.',
    },
    matas: {
      pos: 'Período de fôlego recuperado e crescimento firme: ajuda discreta chega de quem você menos espera e um projeto parado começa a mostrar sinal concreto de vida.',
      neg: 'A energia cai nos próximos dias se continuar carregando peso pelos outros. Ambiente fechado ou cansaço acumulado ameaça travar decisão simples.',
    },
    cemiterio: {
      pos: 'Chega o ponto final de um incômodo antigo: situação, cobrança ou pessoa desgastada sai de cena de vez, devolvendo silêncio e alívio real.',
      neg: 'Sinal de corte frio e desgaste: algo que já vinha rachado tende a quebrar ou esfriar de vez. Cuidado com afastamento repentino e notícia pesada.',
    },
    almas: {
      pos: 'Verdade escondida vem à tona a seu favor: intuição e aviso de sonho acertam antes do fato acontecer, livrando você de gente falsa e prejuízo.',
      neg: 'A cabeça fica agitada à noite com sonhos pesados, lembranças velhas e pressão espiritual. Fofoca ou gente de má intenção tenta minar sua confiança.',
    },
    lira: {
      pos: 'Entrada em fase de destaque e procura: seu nome ganha força, pessoas se aproximam com interesse real e surge chance concreta de ganho ou conquista.',
      neg: 'Olho grande e inveja acendem rápido em cima da sua imagem. Cuidado com promessa sedutora, gasto feito para aparecer e gente querendo vantagem fácil.',
    },
    praia: {
      pos: 'Notícia boa vinda de fora ou convite de mudança/viagem refresca a vida. A maré muda trazendo movimento leve e nova oportunidade em horizonte aberto.',
      neg: 'Dias de humor oscilando e respostas que mudam de uma hora para outra. Alguém promete apoio hoje e recua amanhã; não conte com palavra no ar.',
    },
  },

  // 2ª Caída — Amor, vínculo, retorno, terceira pessoa, definição
  2: {
    encruzilhada: {
      pos: 'Aproxima-se conversa franca que tira o amor de cima do muro: ou o vínculo assume rumo firme ou surge encontro novo inesperado que muda o jogo.',
      neg: 'Indefinição se prolonga e terceira pessoa (ex, família ou conselheiro) aparece no meio atrapalhando o entendimento. Promessa feita pode não se cumprir.',
    },
    cruzeiro: {
      pos: 'Movimento forte de retomada ou passagem de nível: reconciliação verdadeira, retorno de quem estava longe ou compromisso assumido em público.',
      neg: 'O contato esfria e fica num vai-e-vem cansativo. Uma resposta de amor atrasa e deixa a pessoa presa esperando quem ainda não se decidiu.',
    },
    matas: {
      pos: 'Relação ganha calma, lealdade e cuidado diário. Para quem está só, surge pessoa mais reservada e séria, sem barulho mas com intenção de ficar.',
      neg: 'Desinteresse e silêncio vão secando o desejo aos poucos. Falta de presença concreta afasta os dois mesmo sem briga aberta.',
    },
    cemiterio: {
      pos: 'Sai da vida o vínculo que só dava dor e abre espaço limpo. Se houve mágoa velha, ela finalmente é enterrada sem continuar mandando na casa.',
      neg: 'Risco claro de corte definitivo, bloqueio ou afastamento frio. Ciclo amoroso chega ao limite e insistir só prolonga a humilhação.',
    },
    almas: {
      pos: 'Sentimento antigo que parecia perdido volta com verdade e esclarece mal-entendido. A intuição mostra exatamente quem é sincero com você.',
      neg: 'Peso de passado, mágoa não resolvida ou demanda afetiva entra no meio do casal. Sonhos com ex ou ciúme antigo voltam a perturbar.',
    },
    lira: {
      pos: 'Atração alta, procura e volta de desejo: convite marcante, mensagem inesperada ou conquista forte com chance real de prosperar.',
      neg: 'Risco de triângulo, sedução vazia, ciúme pesado ou interesse material disfarçado de carinho. Alguém de fora fala mal tentando separar.',
    },
    praia: {
      pos: 'Vem leveza, passeio ou reencontro depois de tempo distante. Mensagem inesperada ou viagem aproxima pessoas e destrava a emoção.',
      neg: 'A pessoa oscila como maré: aparece doce num dia e some no outro. Relação fica instável e sujeita a promessas passageiras.',
    },
  },

  // 3ª Caída — Dinheiro, trabalho, negócios, entradas e perdas
  3: {
    encruzilhada: {
      pos: 'Proposta, cliente novo ou venda destrava por contato de rua ainda neste ciclo. Chegam duas frentes de ganho pedindo escolha rápida e pé no chão.',
      neg: 'Risco de prejuízo por negócio dividido ou intermediário comendo margem. Você corre muito, fala com muita gente, mas o dinheiro não fecha na mão.',
    },
    cruzeiro: {
      pos: 'Pagamento atrasado sai, aprovação acontece ou troca de função/emprego vira realidade concreta. Dinheiro parado atravessa e começa a circular.',
      neg: 'Burocracia ou recusa na última hora trava entrada esperada. Dívida ou conta que foi adiada bate à porta exigindo solução imediata.',
    },
    matas: {
      pos: 'Ganho cresce firme e constante: serviço contínuo, reserva aumentando ou ajuda de alguém confiável que fortalece sua base financeira.',
      neg: 'Faturamento encolhe devagar e o mês aperta por falta de giro. Plano bom fica parado na gaveta enquanto os gastos fixos continuam correndo.',
    },
    cemiterio: {
      pos: 'Corta-se um ralo grande de dinheiro: acordo ruim, dívida velha ou sociedade parada encerra de vez e o caixa respira.',
      neg: 'Sinal de perda, corte de renda ou demissão/encerramento de contrato. Gasto inesperado pesado pode cair se não houver reserva nem cautela.',
    },
    almas: {
      pos: 'Direito atrasado, acerto trabalhista ou dinheiro dado como perdido tende a retornar. Parceria antiga pode reabrir trazendo bom retorno.',
      neg: 'Erro antigo de conta, dívida de família ou olho grande de colega trava o crescimento. Alguém perto sabota ou fala mal do seu serviço.',
    },
    lira: {
      pos: 'Pico forte de vendas, comissão, clientela ou entrada extra inesperada. Boa fase para fechar preço justo, divulgar trabalho e lucrar.',
      neg: 'Dinheiro entra e sai pelo mesmo buraco: gasto impulsivo, calote de conhecido ou proposta vistosa que esconde golpe ou prejuízo.',
    },
    praia: {
      pos: 'Dinheiro vem de longe, pela internet, comércio externo ou viagem. Fase favorável para recebimento inesperado e renovação de carteira.',
      neg: 'Renda sobe e desce sem segurança: cliente promete fechar e some, data de pagamento muda e não dá para contar com valor antes de cair na conta.',
    },
  },

  // 4ª Caída — Saúde, corpo, sono, vitalidade e energia
  4: {
    encruzilhada: {
      pos: 'Troca de médico, horário ou tratamento traz resposta rápida e melhora visível. O corpo reage bem ao movimento e à quebra de rotina.',
      neg: 'Excesso de rua, correria e cabeça acelerada derrubam o sono e trazem irritação ou dor tensional. Risco de acidente leve por distração.',
    },
    cruzeiro: {
      pos: 'Virada clara de recuperação: resultado de exame favorece, sintoma antigo cede e a força física volta a subir semana após semana.',
      neg: 'Recuperação mais lenta que o esperado: um problema simples se arrasta se você continuar adiando exame ou ignorando aviso do corpo.',
    },
    matas: {
      pos: 'Revitalização forte e duradoura: imunidade sobe, sono aprofunda e cuidado natural somado ao médico devolve disposição plena.',
      neg: 'Desgaste silencioso por cansaço antigo, má alimentação ou ambiente abafado. O corpo pede pausa real antes de travar.',
    },
    cemiterio: {
      pos: 'A fase crítica passa e o organismo limpa o que estava intoxicando. Alívio concreto depois de período longo de incômodo ou fraqueza.',
      neg: 'Atenção redobrada com queda brusca de vitalidade, frieza no corpo, baixa de ânimo ou retorno de problema crônico. Não adie consulta.',
    },
    almas: {
      pos: 'Melhora clara no emocional e no sono: a cabeça sossega, o peso nas costas alivia e o corpo volta a responder bem ao descanso.',
      neg: 'Forte sinal de carga espiritual drenando energia: cansaço ao acordar, peso na nuca/ombros e insônia que exame comum não explica sozinho.',
    },
    lira: {
      pos: 'Vigor físico, autoestima em alta e disposição renovada. Corpo responde bem a cuidado, estética e vida ativa.',
      neg: 'Excesso em festa, bebida, noite virada ou ansiedade emocional cobra conta no estômago, coração ou pressão nos próximos dias.',
    },
    praia: {
      pos: 'Alívio mental e físico visível: descanso perto de água, mudança de ar ou ritmo mais leve devolvem sono e equilíbrio emocional.',
      neg: 'Oscilação emocional forte afetando o corpo: retenção, enxaqueca, cansaço ou instabilidade ligada ao estresse acumulado.',
    },
  },

  // 5ª Caída — Inimigos, disputas, fofoca, processos e demandas
  5: {
    encruzilhada: {
      pos: 'Você enxerga a jogada do adversário antes de acontecer e vira o jogo com inteligência. Disputa ou conversa difícil se resolve a seu favor.',
      neg: 'Pessoa de duas caras age por trás tentando fechar uma porta ou espalhar confusão sobre seu nome. Cuidado com quem pergunta demais.',
    },
    cruzeiro: {
      pos: 'Processo, briga ou impasse antigo tende a virar a seu favor com desfecho concreto. Quem tentou barrar perde força na hora decisiva.',
      neg: 'Disputa se arrasta e o rival ganha tempo se você mostrar o plano cedo. Documento ou prazo pode voltar contra se houver descuido.',
    },
    matas: {
      pos: 'A proteção silenciosa segura firme: tentativa de prejuízo ou demanda não pega e quem arma contra você acaba se enrolando sozinho.',
      neg: 'Inimizade escondida cresce devagar sem você perceber. Gente do convívio diário inveja seu esforço e torce silenciosamente contra.',
    },
    cemiterio: {
      pos: 'Corte seco e definitivo na oposição: demanda volta ao remetente ou pessoa nociva some da sua órbita de vez.',
      neg: 'Sinal de ataque mais sério — demanda fria, difamação grave ou perda em disputa se entrar de peito aberto sem guarda e prova.',
    },
    almas: {
      pos: 'Verdade oculta vem à luz e desmonta mentira: testemunha ou prova aparece inesperadamente limpando seu nome diante de todos.',
      neg: 'Demanda antiga ou inveja de família pesa nos bastidores. Fofoca velha reaparece exatamente para tentar queimar sua reputação.',
    },
    lira: {
      pos: 'Vitória pública e respeito retomado: quem quis diminuir você perde espaço e seu nome sai mais forte da situação.',
      neg: 'Escândalo, briga por ciúme/dinheiro ou rival sedutor tentando puxar cliente, parceiro ou atenção. Risco de perder por reação impulsiva.',
    },
    praia: {
      pos: 'A tormenta perde força e a oposição se afasta sozinha sem precisar de confronto pesado. Desfecho alivia a mente.',
      neg: 'Boatos que vão e voltam mudando de versão. Alguém promete apoio na disputa mas recua na hora de testemunhar.',
    },
  },

  // 6ª Caída — Caminho aberto, futuro próximo, mudanças e destino
  6: {
    encruzilhada: {
      pos: 'Uma bifurcação decisiva abre caminho novo de trabalho, cidade ou parceria. A decisão tomada agora redefine os próximos meses para cima.',
      neg: 'Andar em círculo se não houver escolha clara: chance grande passa para outra mão enquanto você tenta segurar duas estradas ao mesmo tempo.',
    },
    cruzeiro: {
      pos: 'Mudança estrutural confirmada: contrato, casa nova, promoção ou virada real de patamar sai da promessa e vira fato no seu destino.',
      neg: 'Atraso ou bloqueio em plano de longo prazo. Algo importante fica emperrado no papel exigindo revisão antes de seguir viagem.',
    },
    matas: {
      pos: 'Caminho sólido e duradouro à frente: fase de prosperidade sem solavancos, estabilidade em casa e proteção natural acompanhando cada passo.',
      neg: 'Futuro imediato pede pausa e reavaliação: avançar sem planejar seca recursos e traz arrependimento rápido.',
    },
    cemiterio: {
      pos: 'Renascimento após fase pesada: encerra-se de vez uma etapa difícil e começa ciclo muito mais leve, protegido e livre de amarras antigas.',
      neg: 'Caminho antigo bate em parede fechada. Forçar passagem onde o ciclo já morreu só gera perda maior e desgaste à toa.',
    },
    almas: {
      pos: 'O destino coloca você exatamente onde sua ancestralidade preparou: encontro decisivo, chamado espiritual ou justiça tardia finalmente chega.',
      neg: 'Se não acertar o que ficou pendente no passado, o mesmo tropeço volta a aparecer no novo trabalho, cidade ou relação.',
    },
    lira: {
      pos: 'Horizonte de brilho, expansão social e prosperidade real. Vêm convites, visibilidade, contatos fortes e melhora concreta de vida.',
      neg: 'Risco de ilusão grande: mudança feita só por vaidade ou promessa fácil de dinheiro pode virar dívida ou decepção à frente.',
    },
    praia: {
      pos: 'Viagem, mudança de ares ou virada leve vinda de longe marca a próxima etapa. O caminho se abre para horizontes maiores do que o atual.',
      neg: 'Futuro fica indefinido por excesso de oscilação. Data, local ou acordo tende a mudar mais de uma vez antes de firmar.',
    },
  },

  // 7ª Caída — Linhagem, ancestralidade, padrão de família
  7: {
    encruzilhada: {
      pos: 'A herança de quem abriu estradas desperta a seu favor: portas que a família nunca conseguiu abrir tendem a se abrir com você.',
      neg: 'Sinal de repetição de padrão de casa: rupturas, mudanças bruscas ou promessas quebradas tendem a se repetir até serem cortadas.',
    },
    cruzeiro: {
      pos: 'A linhagem firma uma virada de destino: você quebra um ciclo antigo de aperto ou instabilidade e assenta base nova para os seus.',
      neg: 'Pendência antiga dos antepassados segura o avanço da casa. Assunto de herança, nome ou promessa esquecida volta a cobrar.',
    },
    matas: {
      pos: 'Proteção discreta e antiga sustenta sua saúde e sua casa. Memória de gente trabalhadora e sábia abre recurso no momento certo.',
      neg: 'Cansaço e fechamento de geração pesam no ambiente doméstico. Segredo guardado por anos começa a dar sinal de desconforto.',
    },
    cemiterio: {
      pos: 'Corte de maldição, luto ou dor repetida na família: a raiz fecha a ferida antiga e devolve paz para seguir em frente.',
      neg: 'Sinal forte de cobrança de morto ou perda que ecoa de outra geração. Pesos antigos no sangue não podem ser ignorados.',
    },
    almas: {
      pos: 'Voz dos antepassados chega forte por sonho, aviso e encontro providencial. Uma verdade antiga de família vem à tona para libertar.',
      neg: 'Memórias pesadas, brigas velhas de sangue e cobrança espiritual rondam a casa pedindo acerto sério com a raiz.',
    },
    lira: {
      pos: 'Dom de prosperar, falar e encantar herdado da linhagem entra em alta: reconhecimento e fartura chegam para quem honra o próprio nome.',
      neg: 'Padrão de excesso, vaidade ou disputa por dinheiro entre parentes volta à mesa se não houver limite claro.',
    },
    praia: {
      pos: 'Força de linhagens distantes e viajantes traz movimento bom, reconciliação familiar e abertura em outros lugares.',
      neg: 'Inconstância de lar ou distância afetiva herdada de gerações reaparece trazendo sensação de nunca criar raiz.',
    },
  },

  // 8ª Caída — Exu Ancestral (onde ele atua e se manifesta primeiro)
  8: {
    encruzilhada: {
      pos: 'A força deste Exu aparece primeiro abrindo porta de negócio, destravando conversa empacada e colocando a chance certa no seu caminho.',
      neg: 'Ele segura o avanço até você cortar conversa dupla e cumprir o combinado. Antes de abrir, vai expor quem está travando sua rua.',
    },
    cruzeiro: {
      pos: 'Manifestação rápida em virada de situação: ele destrava papel, deslocamento, mudança ou passagem que parecia impossível.',
      neg: 'O Exu cobra firmeza no passo e acerto de pendência antiga antes de empurrar a porta. Sinal aparece em atrasos que param quando há ordem.',
    },
    matas: {
      pos: 'Atua na proteção silenciosa e na cura de cansaço pesado: livra você de emboscada na rua e abre sustento firme aos poucos.',
      neg: 'Exige limpeza do ambiente e afastamento de gente sugadora antes de soltar sua força total.',
    },
    cemiterio: {
      pos: 'Entra cortando demanda e encerrando ciclo inimigo sem piedade. Você nota a proteção quando quem atacava perde força e some.',
      neg: 'Alerta firme de corte necessário: o Exu avisa que algo podre precisa sair da sua vida agora, senão trava tudo em volta.',
    },
    almas: {
      pos: 'Fala direto por sonho, intuição e aviso de perigo: mostra a verdade antes de você cair em armadilha e defende seu nome.',
      neg: 'Cobra acerto com o passado e limpeza de cabeça carregada para que a guarda volte a responder limpa.',
    },
    lira: {
      pos: 'Puxa movimento de dinheiro, respeito na rua e autoridade pessoal. Sua presença ganha peso imediato em negociação e conquista.',
      neg: 'Testa sua postura diante de tentação, orgulho e dinheiro rápido: não tolera promessa vazia nem exibição tola.',
    },
    praia: {
      pos: 'Abre estradas para fora — viagens, contatos distantes e renovação inesperada de oportunidades depois de fase parada.',
      neg: 'Pede constância: avisa que enquanto você oscilar na decisão, o caminho continua indo e voltando sem firmar.',
    },
  },

  // 9ª Caída — Pombagira Ancestral (onde ela atua e se manifesta primeiro)
  9: {
    encruzilhada: {
      pos: 'Ela abre primeiro no encontro, na conversa certeira e na escolha afetiva ou financeira que coloca você no comando da própria vida.',
      neg: 'Ela trava relação morna ou acordo injusto até você assumir o próprio valor e cortar terceira pessoa ou dúvida.',
    },
    cruzeiro: {
      pos: 'Atua trazendo virada rápida de dignidade: quem menosprezou recua, situação presa anda e chega fase de retorno e respeito.',
      neg: 'Cobra fim imediato de espera humilhante. Mostra a porta aberta, mas não carrega quem teima em voltar para onde doeu.',
    },
    matas: {
      pos: 'Cuida da restauração da autoestima, do corpo e da paz afetiva. Atrai gente madura e leal que soma sem sugar energia.',
      neg: 'Pede recolhimento e limpeza de mágoas escondidas antes de abrir novo ciclo de prazer ou entrega.',
    },
    cemiterio: {
      pos: 'Corta encanto falso, inveja pesada e laço doente pela raiz. O alívio aparece rápido quando a pessoa falsa sai de cena.',
      neg: 'Aviso seco: existe desgaste ou olho grande minando seu brilho e seu amor; é hora de cortar antes que vire perda maior.',
    },
    almas: {
      pos: 'Desperta leitura fina das pessoas e avisos claros em sonho: você sente quem mente na primeira frase e se protege sem esforço.',
      neg: 'Cobra encerrar feridas velhas do coração e limpar influência de inveja antiga que pesa sobre seu nome.',
    },
    lira: {
      pos: 'Manifestação forte em magnetismo, dinheiro circulando, procura afetiva e presença marcante onde quer que você entre.',
      neg: 'Avisa contra vaidade excessiva, gasto por impulso e ciúme que vira escândalo. Cobra inteligência sobre o próprio dinheiro.',
    },
    praia: {
      pos: 'Traz leveza, encantamento saudável, convites e renovação emocional vinda de lugares novos ou pessoas distantes.',
      neg: 'Alerta para instabilidade e ilusão passageira: não entregue confiança inteira a promessa doce que muda com a maré.',
    },
  },
};

/** Manifestação concreta da Moeda (Cara = espiritual/oculto | Coroa = material/fato). */
const MOEDA_VISAO: Record<
  number,
  { caraPos: string; caraNeg: string; coroaPos: string; coroaNeg: string }
> = {
  1: {
    caraPos: 'No oculto: sonho claro, arrepio certo e pressentimento avisam antes da notícia chegar; a guarda está de pé.',
    caraNeg: 'No oculto: olho grande e carga acumulada estão embaralhando o pensamento e puxando o sono para baixo.',
    coroaPos: 'No concreto: sinal visível chega por conversa direta, proposta, telefone tocando ou dinheiro/papel destravando.',
    coroaNeg: 'No concreto: atraso de prazo, desencontro ou gasto inesperado mostra onde o nó está apertando na prática.',
  },
  2: {
    caraPos: 'No oculto: sintonia e atração forte seguram o laço; demanda de fora não acha brecha para esfriar o casal.',
    caraNeg: 'No oculto: energia de rival, inveja ou trabalho afetivo está interferindo no desejo e provocando briga sem motivo.',
    coroaPos: 'No concreto: atitude real — mensagem, encontro marcado, presença assumida e rotina alinhada entre os dois.',
    coroaNeg: 'No concreto: distância física, silêncio no telefone, dinheiro misturado ou rotina fria expõe a rachadura.',
  },
  3: {
    caraPos: 'No oculto: caminho de prosperidade destravado na porteira — cliente e oportunidade chegam quase sem forçar.',
    caraNeg: 'No oculto: inveja de colega ou trancamento de caminho faz o esforço render menos do que deveria.',
    coroaPos: 'No concreto: pagamento caindo, venda fechada, cliente novo procurando ou papel assinado com valor justo.',
    coroaNeg: 'No concreto: atraso de pagamento, imposto/multa/quebra inesperada ou contrato com furo comendo o lucro.',
  },
  4: {
    caraPos: 'No oculto: a guarda segura o corpo firme, acelerando a recuperação e afastando peso de ambiente carregado.',
    caraNeg: 'No oculto: demanda ou energia pesada de lugar/gente próxima suga sono, força e ânimo mesmo com exame normal.',
    coroaPos: 'No concreto: resultado de exame melhora, tratamento certo engrena e a energia volta na rotina diária.',
    coroaNeg: 'No concreto: corpo cobra em sintoma físico — insônia, dor recorrente, queda de pressão ou exame adiado.',
  },
  5: {
    caraPos: 'No oculto: ataque ou olho grande bate na guarda e volta sem atingir sua casa nem sua cabeça.',
    caraNeg: 'No oculto: demanda ou inveja ativa rondando — aviso aparece em quebra de objetos, briga boba ou sonho de perseguição.',
    coroaPos: 'No concreto: prova, documento ou testemunha aparece a tempo de desarmar o adversário e vencer a disputa.',
    coroaNeg: 'No concreto: boato correndo, documento faltando ou rival agindo em silêncio pode causar prejuízo direto.',
  },
  6: {
    caraPos: 'No oculto: o caminho espiritual já abriu adiante; os sinais de confirmação surgem em encontros e avisos claros.',
    caraNeg: 'No oculto: caminho travado por peso antigo exige limpeza antes de dar passo grande em terra nova.',
    coroaPos: 'No concreto: mudança, viagem, imóvel, emprego ou contrato tem chão firme para sair do papel.',
    coroaNeg: 'No concreto: detalhe escondido em contrato, custo maior que o previsto ou promessa frágil trava a mudança.',
  },
  7: {
    caraPos: 'No oculto: os mortos da linhagem seguram por trás e livram de queda grande; avisos chegam pela intuição e pelo sonho.',
    caraNeg: 'No oculto: promessa antiga ou pendência com antepassado pesa na coroa e se repete até ser acertada.',
    coroaPos: 'No concreto: assunto de família, herança, nome ou moradia encontra acordo e base estável.',
    coroaNeg: 'No concreto: dívida antiga, briga por bem ou desordem de casa se repete igual aconteceu antes na família.',
  },
  8: {
    caraPos: 'No oculto: presença firme na porteira, sonhos de alerta e resposta rápida quando chamado com seriedade.',
    caraNeg: 'No oculto: porteira precisando de limpeza e ordem para o Exu voltar a responder sem interferência.',
    coroaPos: 'No concreto: negócio destravado, proteção em viagem/rua e vitória rápida em impasse prático.',
    coroaNeg: 'No concreto: pequenos cortes e travas na rotina alertam onde falta postura e palavra cumprida.',
  },
  9: {
    caraPos: 'No oculto: intuição aguçada, corte imediato de inveja e proteção sobre o campo afetivo e emocional.',
    caraNeg: 'No oculto: olho grande de gente próxima pede limpeza antes que esfrie desejo ou manche o nome.',
    coroaPos: 'No concreto: valorização pessoal, dinheiro girando bem e atração de pessoas que somam de verdade.',
    coroaNeg: 'No concreto: exposição à toa, apego caro ou gasto impulsivo mostra onde ela manda fechar a torneira.',
  },
};

/** Ritmo natural de manifestação por Reino × Maioral. */
const RITMO_CICLO: Record<PredictionKingdomId, PolarityPair> = {
  encruzilhada: {
    pos: 'Ritmo: rápido — movimento visível ainda em dias curtos ou na próxima virada semanal.',
    neg: 'Ritmo: apressado e travado — muita agitação curta, mas sem desfecho se a escolha for empurrada.',
  },
  cruzeiro: {
    pos: 'Ritmo: em passagem — vira de fase nas próximas semanas, saindo de uma vez da espera.',
    neg: 'Ritmo: arrastado — resposta atrasa até que a pendência central seja encarada.',
  },
  matas: {
    pos: 'Ritmo: firme e contínuo — cresce sem barulho, mas cria raiz forte ao longo do ciclo lunar.',
    neg: 'Ritmo: lento — sinal discreto que exige atenção agora para não virar problema grande depois.',
  },
  cemiterio: {
    pos: 'Ritmo: corte seco e definitivo — resolve de uma vez e não volta a cobrar igual.',
    neg: 'Ritmo: pesado e frio — tende a encerrar ou esfriar de vez se não houver corte e proteção.',
  },
  almas: {
    pos: 'Ritmo: revelação no tempo certo — aviso vem antes do fato; verdade aparece de repente.',
    neg: 'Ritmo: insistente — peso do passado volta em ondas até ser acertado pela raiz.',
  },
  lira: {
    pos: 'Ritmo: imediato e vibrante — notícia, contato ou retorno financeiro chega rápido.',
    neg: 'Ritmo: volátil — sobe depressa e cai igual se faltar cabeça fria e limite.',
  },
  praia: {
    pos: 'Ritmo: em ondas favoráveis — destrava em etapas, trazendo movimento bom de fora.',
    neg: 'Ritmo: oscilante — muda conforme a maré; não firme conta antes de ver no concreto.',
  },
};

export function buildOraclePrevisao(params: {
  fallNumber: number;
  regenteKey: PredictionKingdomId;
  directionKey: PredictionKingdomId;
  isPositive: boolean;
  isSpiritual: boolean;
}): OracleForecast {
  const fall = params.fallNumber >= 1 && params.fallNumber <= 9 ? params.fallNumber : 1;
  const visaoEntry = FALL_VISAO[fall]?.[params.regenteKey] || FALL_VISAO[1].encruzilhada;
  const crossEntry =
    CROSSING_VISIONS[params.regenteKey]?.[params.directionKey] ||
    CROSSING_VISIONS.encruzilhada.encruzilhada;
  const moedaEntry = MOEDA_VISAO[fall] || MOEDA_VISAO[1];
  const ritmoEntry = RITMO_CICLO[params.regenteKey] || RITMO_CICLO.encruzilhada;

  return {
    visaoPrincipal: params.isPositive ? visaoEntry.pos : visaoEntry.neg,
    cruzamentoHorizonte: params.isPositive ? crossEntry.pos : crossEntry.neg,
    manifestacaoMoeda: params.isSpiritual
      ? params.isPositive
        ? moedaEntry.caraPos
        : moedaEntry.caraNeg
      : params.isPositive
        ? moedaEntry.coroaPos
        : moedaEntry.coroaNeg,
    ritmo: params.isPositive ? ritmoEntry.pos : ritmoEntry.neg,
  };
}
