const fs = require('fs');
let content = fs.readFileSync('src/components/OracleReading.tsx', 'utf8');

const regex = /let personalityAndMoment = '';[\s\S]*?return \(/;

const newLogic = `let personalityAndMoment = '';
    let practicalGuidance = '';
    let spiritualCounsel = '';

    let traitText = '';
    switch(rulingKingdom.id) {
      case 'encruzilhada':
        traitText = "Apresenta uma personalidade astuta, inteligente e extremamente comunicativa. É alguém de raciocínio rápido, persuasivo e adaptável, que não suporta a estagnação. Possui o dom da palavra, sabe negociar e encontra saídas onde os outros veem becos sem saída.";
        break;
      case 'cruzeiros':
      case 'cruzeiro':
        traitText = "Possui uma personalidade marcante, severa e observadora. É alguém resiliente, de olhar profundo, que sabe guardar segredos e aguardar o momento exato de agir. Tende a ser desconfiado, calculista e não esquece facilmente uma ofensa.";
        break;
      case 'matas':
        traitText = "Revela uma personalidade indomável, instintiva e corajosa. Tem um espírito caçador, focado e determinado em seus objetivos. Pode ser alguém de temperamento forte, por vezes solitário ou impaciente, agindo impulsionado pela força de vontade e pela sobrevivência.";
        break;
      case 'kalunga':
      case 'cemiterio':
        traitText = "Mostra uma personalidade introspectiva, profunda e carregada de mistérios. É alguém que enxerga além das aparências, agindo com frieza e racionalidade quando necessário. Tem imensa força transformadora, não temendo finais, perdas ou recomeços radicais.";
        break;
      case 'almas':
        traitText = "Traz uma personalidade empática, sábia e muitas vezes nostálgica. É alguém que costuma carregar o peso do mundo nas costas e protege os seus com intensidade. Apesar da grande sabedoria, pode sofrer com melancolia, ressentimentos guardados ou oscilações de humor.";
        break;
      case 'lira':
      case 'ouro':
        traitText = "Carrega uma personalidade magnética, vaidosa, sedutora e ambiciosa. É alguém voltado aos prazeres, ao brilho e às vitórias materiais. Sabe encantar as pessoas ao redor, possuindo um talento natural para o comércio, para as artes e para liderar através do carisma.";
        break;
      case 'praia':
        traitText = "Demonstra uma personalidade inconstante, expansiva e fluida. Como as águas, pode ser uma pessoa serena e acolhedora em um momento, e tempestuosa no outro. É um espírito livre que não aceita correntes, adaptando-se facilmente a diferentes realidades e pessoas.";
        break;
      default:
        traitText = "Possui uma personalidade complexa e multifacetada, profundamente ligada aos mistérios do reino oracular.";
    }

    if (definition.id === 1) {
      // ETAPA 1: PERSONALIDADE & ESTADO ATUAL
      if (isPositive) {
        personalityAndMoment = \`A essência da pessoa reflete as forças do \${rulingKingdom.name}: \${traitText} No momento atual (Maioral Aberto +), essas virtudes estão em alta. O consulente encontra-se em um estado de firmeza, consciência e magnetismo pessoal elevado, garantindo lucidez e capacidade de liderar o próprio destino.\`;
        practicalGuidance = \`Use suas qualidades naturais a seu favor. O momento é excelente para se posicionar com autoridade e comunicar desejos com convicção. O cruzamento com o \${directionKingdom.name} traz fluidez e apoio prático para realizar seus objetivos.\`;
        spiritualCounsel = \`Firmeza de vela (branca/vermelha/preta) e agrado simples ao Exu ou Pombagira regente para manter os caminhos abertos e a mente serena.\`;
      } else {
        personalityAndMoment = \`A raiz e o temperamento da pessoa vêm do \${rulingKingdom.name}: \${traitText} No entanto, sob vibração fechada (Maioral Fechado -), a face sombria dessa energia domina. O consulente atravessa um período de instabilidade emocional, ansiedade, teimosia ou esgotamento, agindo pelos seus piores instintos.\`;
        practicalGuidance = \`Cuidado para não se autossabotar com seu próprio temperamento. Evite decisões impulsivas ou confrontos no momento. É urgente silenciar a mente e buscar o próprio centro antes de agir. O \${directionKingdom.name} alerta para armadilhas da mente.\`;
        spiritualCounsel = \`Necessidade imediata de banho de descarrego com ervas frias (ou mornas) e firmeza de proteção na força do \${rulingKingdom.name} para restabelecer o equilíbrio.\`;
      }
    } else if (definition.id === 2) {
      // ETAPA 2: AMOR & SENTIMENTAL
      if (isPositive) {
        personalityAndMoment = \`No campo afetivo, a previsão é de movimento favorável, magnetismo e abertura. \${rulingKingdom.lovePositive}\`;
        practicalGuidance = \`Aposte no diálogo aberto e no alinhamento de expectativas. O direcionamento do tridente para o \${directionKingdom.name} aponta para superação de conflitos e força nos vínculos.\`;
        spiritualCounsel = \`Adoçamento simples ou firmatura de velas em conjunto para harmonização do casal ou atração de novo relacionamento.\`;
      } else {
        personalityAndMoment = \`O momento amoroso apresenta ruídos, ciúmes, distanciamento ou indefinição. \${rulingKingdom.loveNegative}\`;
        practicalGuidance = \`Cuidado com cobranças excessivas, suposições sem fundamento ou interferência de terceiros. Dê espaço para os ânimos se acalmarem.\`;
        spiritualCounsel = \`Limpeza energética do campo afetivo e corte de amarras emocionais nocivas.\`;
      }
    } else if (definition.id === 3) {
      // ETAPA 3: MATERIAL & FINANCEIRO
      if (isPositive) {
        personalityAndMoment = \`No campo material, os búzios indicam expansão e oportunidades. \${rulingKingdom.workPositive}\`;
        practicalGuidance = \`Excelente momento para negociar, fechar acordos e investir. O cruzamento no \${directionKingdom.name} firma a prosperidade e ajuda na organização financeira.\`;
        spiritualCounsel = \`Padê ou firmeza de prosperidade no \${rulingKingdom.name} pedindo abertura de portas e circulação rápida de dinheiro.\`;
      } else {
        personalityAndMoment = \`A previsão material avisa sobre retenção, perdas, atrasos nos ganhos ou instabilidade nos negócios. \${rulingKingdom.workNegative}\`;
        practicalGuidance = \`Poupe recursos de imediato, evite empréstimos e não feche contratos duvidosos. Reorganize a planilha financeira com rigor militar.\`;
        spiritualCounsel = \`Descarrego de inveja profissional e firmatura no \${rulingKingdom.name} para destravar os bloqueios no fluxo financeiro.\`;
      }
    } else if (definition.id === 4) {
      // ETAPA 4: SAÚDE & PROTEÇÃO ESPIRITUAL
      if (isPositive) {
        personalityAndMoment = \`Vitalidade preservada e corpo espiritual bem protegido e fechado contra o mal. O consulente conta com ótima imunidade energética.\`;
        practicalGuidance = \`Mantenha sua rotina de autocuidado, boa alimentação e proteja sua aura ao frequentar locais com aglomerações.\`;
        spiritualCounsel = \`Manutenção das defesas rotineiras com banhos de ervas doces de proteção e vela aos Exus e Pombagiras de guarda.\`;
      } else {
        personalityAndMoment = \`Alertas oraculares pesados apontam esgotamento físico, cansaço mental crônico, insônia ou vulnerabilidade a vampirismo e obsessão.\`;
        practicalGuidance = \`Reduza o ritmo de estresse agora mesmo. Busque cuidados médicos clínicos para o corpo físico e afaste-se de amizades e parentes tóxicos.\`;
        spiritualCounsel = \`Banho forte de descarrego (arruda, guiné, espada-de-são-jorge) e defumação no lar para banir larvas astrais e miasmas.\`;
      }
    } else if (definition.id === 5) {
      // ETAPA 5: VITÓRIA & DEMANDA
      if (isPositive) {
        personalityAndMoment = \`Seus caminhos estão livres de feitiçarias ativas, macumbas ou amarrações. As oposições e invejas presentes não têm força para derrubá-lo.\`;
        practicalGuidance = \`Mantenha a discrição sobre seus planos futuros e vida íntima. A melhor resposta para a energia de olho-gordo é continuar crescendo silenciosamente.\`;
        spiritualCounsel = \`Agradecimento sincero ao Povo da Noite e reforço quinzenal da tronqueira/firmeza pessoal.\`;
      } else {
        personalityAndMoment = \`Presença confirmada de carga pesada, inveja extrema, mau-olhado forte ou demanda (feitiçaria) tentando travar os seus passos ou saúde.\`;
        practicalGuidance = \`Tranque sua boca imediatamente. Não comente nada sobre seus ganhos ou intimidade. Cuide de quem entra na sua casa.\`;
        spiritualCounsel = \`Trabalho urgente de quebra de demanda, retorno (bate-volta), sacudimento e firmatura de guarda intensa no \${rulingKingdom.name}.\`;
      }
    } else if (definition.id === 6) {
      // ETAPA 6: DESTINO & CAMINHOS
      if (isPositive) {
        personalityAndMoment = \`Os búzios preveem caminhos abertos, desimpedidos e em plena ascensão. As sementes plantadas agora gerarão conquistas muito duradouras.\`;
        practicalGuidance = \`Siga o rumo atual sem olhar para o passado. A encruzilhada do destino sopra a seu favor apontando crescimento rumo ao \${directionKingdom.name}.\`;
        spiritualCounsel = \`Oferenda de abertura de caminhos na Encruzilhada ou no Cruzeiro das Almas para acelerar a chegada do sucesso.\`;
      } else {
        personalityAndMoment = \`Uma grande bifurcação perigosa está no caminho. Há previsão de derrotas e atrasos longos caso o consulente aja por impulso, teimosia ou ego.\`;
        practicalGuidance = \`Pare e reavalie suas rotas e opiniões. Se uma porta já se fechou, não insista na mesma fechadura. Aceite as mudanças e busque novos ares.\`;
        spiritualCounsel = \`Orientação oracular aprofundada (ir ao terreiro/templo) e firmeza de Exu para destrancar a mente e os novos caminhos.\`;
      }
    } else {
      // ETAPA 7: ANCESTRALIDADE & MORTOS (RAIZ DO CONSULENTE)
      personalityAndMoment = \`A 7ª Caída encerra a leitura trazendo o testemunho supremo dos espíritos antigos e da Kalunga. Ela revela a força da sua Raiz Ancestral e atesta que você não caminha sozinho.\`;
      practicalGuidance = \`Honre sempre suas raízes, confie mais na sua intuição, respeite os seus guias guardiões e lembre-se da imensa força espiritual que coroa sua vida.\`;
      spiritualCounsel = \`Firmar a vela dos ancestrais (ou das almas/mortos), cultuar o mistério de Exu que lhe coroa e manter lealdade absoluta com o Povo de Quimbanda.\`;
    }

    return (`;

content = content.replace(regex, newLogic);
fs.writeFileSync('src/components/OracleReading.tsx', content);
console.log("Done updating OracleReading.tsx logic");
