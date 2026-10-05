const fs = require('fs');
let content = fs.readFileSync('src/components/OracleReading.tsx', 'utf8');

const regex = /let personalityAndMoment = '';[\s\S]*?return \(/;

const newLogic = `let personalityAndMoment = '';
    let practicalGuidance = '';
    let spiritualCounsel = '';

    if (definition.id === 1) {
      // ETAPA 1: PERSONALIDADE & ESTADO ATUAL
      if (isPositive) {
        personalityAndMoment = \`O consulente encontra-se em um momento de firmeza, consciência e magnetismo pessoal elevado. A regência do \${rulingKingdom.name} com Maioral Aberto (+) indica clareza mental, coragem para tomar decisões e capacidade de liderar o próprio destino. A pessoa vive uma fase de despertar para suas reais prioridades.\`;
        practicalGuidance = \`Momento favorável para se posicionar com autoridade, iniciar projetos e comunicar seus desejos com convicção. O cruzamento com o \${directionKingdom.name} traz fluidez e apoio do ambiente.\`;
        spiritualCounsel = \`Firmeza de vela branca/vermelha e agrado simples ao guardião para manter os caminhos limpos e a mente serena.\`;
      } else {
        personalityAndMoment = \`O consulente atravessa um período de instabilidade emocional, ansiedade ou sobrecarga mental. A regência do \${rulingKingdom.name} sob Maioral Fechado (-) revela desorientação, sentimento de pressão e dificuldade em encontrar foco. A pessoa pode estar absorvendo tensões do ambiente ou revivendo dúvidas antigas.\`;
        practicalGuidance = \`Evite decisões impulsivas ou confrontos no momento. É necessário silenciar a mente, filtrar interferências externas e buscar o próprio centro antes de agir.\`;
        spiritualCounsel = \`Necessidade de banho de descarrego com ervas frias (ou mornas) e firmeza de proteção no \${rulingKingdom.name} para afastar cargas e restabelecer o equilíbrio da coroa.\`;
      }
    } else if (definition.id === 2) {
      // ETAPA 2: AMOR & SENTIMENTAL
      if (isPositive) {
        personalityAndMoment = \`No campo afetivo, a previsão é de movimento favorável, magnetismo e abertura. \${rulingKingdom.lovePositive}\`;
        practicalGuidance = \`Aposte no diálogo aberto e no alinhamento de expectativas. O direcionamento do tridente para o \${directionKingdom.name} aponta para superação de conflitos.\`;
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
        practicalGuidance = \`Excelente momento para negociar, fechar acordos e investir. O cruzamento no \${directionKingdom.name} firma a prosperidade.\`;
        spiritualCounsel = \`Padê ou firmeza de prosperidade no \${rulingKingdom.name} pedindo abertura de portas e circulação de dinheiro.\`;
      } else {
        personalityAndMoment = \`A previsão material avisa sobre retenção, atrasos nos ganhos ou instabilidade nos negócios. \${rulingKingdom.workNegative}\`;
        practicalGuidance = \`Poupe recursos, evite empréstimos ou contratos duvidosos. Reorganize a planilha financeira com disciplina.\`;
        spiritualCounsel = \`Descarrego de inveja profissional e firmatura no \${rulingKingdom.name} para destravar o fluxo financeiro.\`;
      }
    } else if (definition.id === 4) {
      // ETAPA 4: SAÚDE & PROTEÇÃO ESPIRITUAL
      if (isPositive) {
        personalityAndMoment = \`Vitalidade preservada e corpo espiritual bem protegido. O consulente conta com boa imunidade energética.\`;
        practicalGuidance = \`Mantenha rotina de repouso, boa alimentação e proteja sua aura ao frequentar ambientes carregados.\`;
        spiritualCounsel = \`Manutenção das defesas com banhos de ervas de proteção e acendimento de vela aos guardiões.\`;
      } else {
        personalityAndMoment = \`Alertas oraculares de esgotamento físico, cansaço mental, insônia ou vulnerabilidade a vampirismo energético.\`;
        practicalGuidance = \`Reduza o ritmo de estresse imediatamente. Busque cuidados médicos de rotina e evite pessoas tóxicas.\`;
        spiritualCounsel = \`Banho forte de descarrego e defumação no ambiente de moradia para banir miasmas espirituais.\`;
      }
    } else if (definition.id === 5) {
      // ETAPA 5: VITÓRIA & DEMANDA
      if (isPositive) {
        personalityAndMoment = \`Caminhos livres de feitiçarias ativas ou amarrações. As oposições presentes não possuem força para derrubar o consulente.\`;
        practicalGuidance = \`Mantenha a discrição sobre seus planos. A melhor resposta para a inveja alheia é o seu sucesso e firmeza.\`;
        spiritualCounsel = \`Agradecimento ao Povo da Noite e reforço da tronqueira/proteção pessoal.\`;
      } else {
        personalityAndMoment = \`Presença de carga pesada, inveja, maus-olhados ou demanda espiritual tentando travar os passos do consulente.\`;
        practicalGuidance = \`Não comente sua vida íntima ou financeira com ninguém. Proteja suas fotos, objetos pessoais e hábitos.\`;
        spiritualCounsel = \`Trabalho imediato de quebra de demanda, sacudimento e firmatura de proteção no \${rulingKingdom.name}.\`;
      }
    } else if (definition.id === 6) {
      // ETAPA 6: DESTINO & CAMINHOS
      if (isPositive) {
        personalityAndMoment = \`Os búzios preveem caminhos abertos e em ascensão para o futuro. As escolhas certas feitas agora gerarão estabilidade e conquistas duradouras.\`;
        practicalGuidance = \`Siga firme no rumo traçado sem olhar para trás. A encruzilhada do destino sopra a seu favor apontando para o \${directionKingdom.name}.\`;
        spiritualCounsel = \`Oferenda de abertura de caminhos na Encruzilhada ou Cruzeiro para acelerar as vitórias.\`;
      } else {
        personalityAndMoment = \`Bifurcação no caminho com previsão de atrasos caso o consulente aja por impulso ou teimosia.\`;
        practicalGuidance = \`Reavalie as rotas. Se uma porta se fechou, não insista na mesma fechadura; procure a nova passagem. O alerta vem do \${directionKingdom.name}.\`;
        spiritualCounsel = \`Orientação oracular e firmeza de direcionamento espiritual para abrir novos caminhos.\`;
      }
    } else {
      // ETAPA 7: ANCESTRALIDADE & MORTOS (RAIZ DO CONSULENTE)
      personalityAndMoment = \`A 7ª Caída traz o testemunho supremo dos ancestrais e dos mortos da Kalunga. Revela os Espíritos de Raiz que protegem a coroa e a linhagem familiar do consulente, confirmando sua bagagem espiritual.\`;
      practicalGuidance = \`Honre suas raízes, escute sua intuição mais profunda e reconheça a força ancestral que caminha com você.\`;
      spiritualCounsel = \`Firmar a vela dos ancestrais/mortos, cultuar a coroa e manter a conexão sagrada com o Povo da Quimbanda.\`;
    }

    return (`;

content = content.replace(regex, newLogic);
fs.writeFileSync('src/components/OracleReading.tsx', content);
console.log("Done updating OracleReading.tsx logic");
