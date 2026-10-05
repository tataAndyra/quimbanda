const fs = require('fs');

// --- 1. Fix oracle.ts ---
let oracleTs = fs.readFileSync('src/data/oracle.ts', 'utf8');
const newCaidas = `export const caidasDefinitions = [
  { id: 1, title: 'Essência & Momento Atual', description: 'Atitudes, forças internas, estado de espírito e firmeza do consulente.' },
  { id: 2, title: 'Caminhos do Amor & Sentimentos', description: 'Relacionamentos, afetos, sedução e vínculos sentimentais.' },
  { id: 3, title: 'Prosperidade & Vida Material', description: 'Trabalho, dinheiro, negócios e caminhos do Povo do Ouro.' },
  { id: 4, title: 'Saúde & Proteção Espiritual', description: 'Firmeza física, vitalidade, defesas e descarrego.' },
  { id: 5, title: 'Guerra & Demanda', description: 'Capacidade de vencer obstáculos, feitiços, inveja ou amarrações.' },
  { id: 6, title: 'Destino & Encruzilhada da Vida', description: 'Para onde os caminhos conduzem. As consequências das escolhas.' },
  { id: 7, title: 'Ancestralidade & Raiz', description: 'Mensagens dos antepassados, herança de linhagem e a coroa do consulente.' }
];`;
oracleTs = oracleTs.replace(/export const caidasDefinitions = \[[\s\S]*?\];/, newCaidas);
oracleTs = oracleTs.replace(/return \[1, 2, 3, 4, 5, 6, 7, 8, 9\]\.map/, 'return [1, 2, 3, 4, 5, 6, 7].map');
oracleTs = oracleTs.replace(/return \[1, 2, 3, 4, 5, 6, 7, 8\]\.map/, 'return [1, 2, 3, 4, 5, 6, 7].map');
fs.writeFileSync('src/data/oracle.ts', oracleTs);

// --- 2. Fix OracleReading.tsx ---
let readingTsx = fs.readFileSync('src/components/OracleReading.tsx', 'utf8');

// Replace the entire logic block from `let personalityAndMoment` down to the return statement
const logicRegex = /let personalityAndMoment = '';[\s\S]*?return \(/;

const newLogic = `let primaryInsightTitle = '';
    let primaryInsightText = '';
    let practicalGuidance = '';
    let spiritualCounsel = '';

    let traitText = '';
    switch(rulingKingdom.id) {
      case 'encruzilhada':
        traitText = "Energia astuta, inteligente e de extrema comunicação. Raciocínio rápido, adaptável, que não suporta estagnação e sabe encontrar saídas abertas em qualquer direção.";
        break;
      case 'cruzeiros':
      case 'cruzeiro':
        traitText = "Vibração severa, observadora e resiliente. Olhar profundo que aguarda o momento exato de agir, com extrema justiça e peso nas decisões.";
        break;
      case 'matas':
        traitText = "Força indomável, instintiva e corajosa. O espírito de caça, focado e determinado, agindo pela sobrevivência e pela força de vontade.";
        break;
      case 'kalunga':
      case 'cemiterio':
        traitText = "Energia introspectiva, profunda e misteriosa. Visão além das aparências, frieza racional e imensa força transformadora que não teme finais.";
        break;
      case 'almas':
        traitText = "Sabedoria, empatia e proteção. Vibração de quem carrega grande peso mas possui a chave do entendimento antigo e do amparo.";
        break;
      case 'lira':
      case 'ouro':
        traitText = "Magnetismo, vaidade e ambição. Força voltada aos prazeres, ao brilho e às vitórias materiais, com talento natural para encantar e negociar.";
        break;
      case 'praia':
        traitText = "Energia inconstante, expansiva e fluida. Serenidade e tempestade em um só corpo, um espírito livre que não aceita correntes e se adapta a tudo.";
        break;
      default:
        traitText = "Força profunda e ligada aos mistérios do reino oracular.";
    }

    if (definition.id === 1) {
      primaryInsightTitle = "1. Essência e Estado Atual:";
      if (isPositive) {
        primaryInsightText = \`A essência da pessoa reflete as forças do \${rulingKingdom.name}: \${traitText} No momento atual (Maioral Aberto +), essas virtudes estão em alta. O consulente encontra-se em um estado de firmeza, lucidez e capacidade de guiar o próprio destino.\`;
        practicalGuidance = \`Use suas qualidades a seu favor. É um período excelente para se posicionar com autoridade e convicção. O cruzamento com o \${directionKingdom.name} traz fluidez e apoio prático para seus objetivos.\`;
        spiritualCounsel = \`Firmeza de vela e agrado simples ao guardião para manter a clareza e os caminhos alinhados.\`;
      } else {
        primaryInsightText = \`A raiz vem do \${rulingKingdom.name}: \${traitText} Mas sob vibração fechada (Maioral Fechado -), a face sombria domina. O consulente atravessa instabilidade emocional, ansiedade ou esgotamento, agindo pelos instintos mais densos.\`;
        practicalGuidance = \`Cuidado com a autossabotagem e o próprio temperamento. Evite confrontos e decisões por impulso. Silencie a mente antes de agir. O \${directionKingdom.name} alerta para ilusões.\`;
        spiritualCounsel = \`Banho de descarrego (ervas frias/mornas) e firmeza na força do \${rulingKingdom.name} para restabelecer o equilíbrio da coroa.\`;
      }
    } else if (definition.id === 2) {
      primaryInsightTitle = "1. Revelação Sentimental & Afetiva:";
      if (isPositive) {
        primaryInsightText = \`No campo afetivo, a previsão é de atração, abertura e fluidez. \${rulingKingdom.lovePositive}\`;
        practicalGuidance = \`Aposte no diálogo e no alinhamento de expectativas. O \${directionKingdom.name} aponta para a superação de conflitos e laços se estreitando.\`;
        spiritualCounsel = \`Adoçamento simples ou firmatura para os guardiões do amor, visando harmonizar e firmar vínculos.\`;
      } else {
        primaryInsightText = \`O momento amoroso apresenta ruídos, esfriamento ou indefinição. \${rulingKingdom.loveNegative}\`;
        practicalGuidance = \`Evite cobranças, ciúmes ou agir por suposições infundadas. Dê espaço para os ânimos se acalmarem e as máscaras caírem, se houver.\`;
        spiritualCounsel = \`Limpeza energética do campo afetivo e quebra de amarras nocivas que estejam sugando a energia do casal ou do consulente.\`;
      }
    } else if (definition.id === 3) {
      primaryInsightTitle = "1. Leitura Material & Financeira:";
      if (isPositive) {
        primaryInsightText = \`O reino de Exu responde com expansão e giro. \${rulingKingdom.workPositive}\`;
        practicalGuidance = \`Momento de avançar, negociar e firmar negócios. A energia no \${directionKingdom.name} confirma estabilidade e materialização de ganhos.\`;
        spiritualCounsel = \`Oferenda de prosperidade (padê de Ouro/Lira) para acelerar o giro financeiro e agradecer os caminhos abertos.\`;
      } else {
        primaryInsightText = \`Alerta de retenção, atrasos ou possíveis perdas materiais. \${rulingKingdom.workNegative}\`;
        practicalGuidance = \`Feche as mãos. Evite novos empréstimos ou sociedades duvidosas. Reorganize suas contas com rigor máximo.\`;
        spiritualCounsel = \`Descarrego contra inveja no campo profissional e firmeza no \${rulingKingdom.name} para destravar bloqueios de ganho.\`;
      }
    } else if (definition.id === 4) {
      primaryInsightTitle = "1. Diagnóstico de Saúde & Proteção:";
      if (isPositive) {
        primaryInsightText = \`A vitalidade do consulente está preservada e o corpo espiritual fechado contra influências nocivas. Ótima imunidade astral.\`;
        practicalGuidance = \`Mantenha sua rotina física e evite se desgastar à toa em ambientes tumultuados, conservando sua energia.\`;
        spiritualCounsel = \`Banhos de defesa rotineiros (ervas doces) e vela firmada em agradecimento à proteção dos seus guias.\`;
      } else {
        primaryInsightText = \`Alerta severo de esgotamento. O corpo físico e espiritual acusam cansaço crônico, insônia, e forte vulnerabilidade a vampirismos astrais.\`;
        practicalGuidance = \`Busque amparo médico imediato se necessário, e reduza seu ritmo. Afaste-se de parentes ou relacionamentos tóxicos que sugam sua força.\`;
        spiritualCounsel = \`Banhos fortes de descarrego (espada de são jorge, guiné, arruda) e defumação pesada no lar para expulsar miasmas.\`;
      }
    } else if (definition.id === 5) {
      primaryInsightTitle = "1. Visão de Oposições & Demanda:";
      if (isPositive) {
        primaryInsightText = \`Caminhos sem amarrações macabras ativas. Invejas existem, mas quebram na sua guarda. Nenhuma demanda tem força para derrubá-lo hoje.\`;
        practicalGuidance = \`Trabalhe em silêncio. A melhor defesa contra olho-gordo é continuar prosperando sem contar seus planos a ninguém.\`;
        spiritualCounsel = \`Reforço da tronqueira ou do altar pessoal, louvando as forças que quebram as demandas diariamente por você.\`;
      } else {
        primaryInsightText = \`Confirmação de carga pesada, demanda, macumba ou inveja letal enviada para travar seus caminhos, sua saúde ou seu sustento.\`;
        practicalGuidance = \`Feche totalmente a sua vida. Não confie segredos, cuidado com quem frequenta a sua casa e proteja suas posses materiais.\`;
        spiritualCounsel = \`Trabalho de urgência para quebra de demanda (retorno/bate-volta), sacudimento e firmatura no \${rulingKingdom.name} para anular o feitiço.\`;
      }
    } else if (definition.id === 6) {
      primaryInsightTitle = "1. Revelação dos Caminhos Futuros:";
      if (isPositive) {
        primaryInsightText = \`Os búzios mostram a encruzilhada aberta. O caminho à frente é desimpedido e próspero; as sementes plantadas darão frutos muito sólidos.\`;
        practicalGuidance = \`Siga sem olhar para trás. Não se prenda ao que ficou, pois o \${directionKingdom.name} aponta para crescimento veloz.\`;
        spiritualCounsel = \`Oferenda de caminhos aos Senhores das Encruzilhadas ou do Cruzeiro, pedindo que a jornada seja reta e protegida.\`;
      } else {
        primaryInsightText = \`Bifurcação perigosa e caminhos trancados. As rotas atuais levarão a derrota ou longos atrasos se você agir com teimosia e ego cego.\`;
        practicalGuidance = \`Se uma porta não abre, pare de forçar a fechadura. Repense sua estratégia, engula o orgulho e busque um caminho novo.\`;
        spiritualCounsel = \`Consulta detalhada e firmeza profunda nos caminhos de Exu para destrancar a mente e afastar obstáculos ocultos.\`;
      }
    } else if (definition.id === 7) {
      primaryInsightTitle = "1. O Segredo da 7ª Caída (Ancestralidade & Mortos):";
      if (isPositive) {
        primaryInsightText = \`A 7ª Caída traz a confirmação do sagrado Povo da Kalunga e de sua Raiz. Há aceitação e bênçãos vindas dos seus ancestrais. Você não caminha só; a força que herdou da sua linhagem protege a sua coroa.\`;
        practicalGuidance = \`Confie profundamente na sua intuição. A ancestralidade que vibra em seu sangue está te guiando rumo à evolução. Honre a sabedoria dos mais velhos.\`;
        spiritualCounsel = \`Acender vela e prestar homenagens aos espíritos guardiões da sua família e aos Exus e Pombagiras que zelam por você.\`;
      } else {
        primaryInsightText = \`A 7ª Caída alerta para a dor na raiz! Cargas ancestrais, maldições de família, cobranças de espíritos antepassados ou quebras de preceitos afetam gravemente seus caminhos. A Kalunga exige atenção.\`;
        practicalGuidance = \`Você carrega fardos que não deveriam ser seus, ou ignorou quem lhe guarda. É preciso investigar as dores da sua família e não repetir os mesmos erros.\`;
        spiritualCounsel = \`Obrigação firme às Almas e aos ancestrais para quebra de repetições familiares e apaziguamento de obsessores ligados ao sangue.\`;
      }
    }

    return (`;

readingTsx = readingTsx.replace(logicRegex, newLogic);

// Fix the HTML title rendering to use the new variable
readingTsx = readingTsx.replace(/<h4 className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold">\s*1\. Personalidade \& Estado no Momento Presente:\s*<\/h4>/, 
  `<h4 className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold">\n                {primaryInsightTitle}\n              </h4>`);

readingTsx = readingTsx.replace(/\{personalityAndMoment\}/, '{primaryInsightText}');

// Remove the logic that sets step to 8 and 9, back to 7
const throwLogicRegex = /if \(currentStep === 8\) \{[\s\S]*?polarity = 'pombagira';\n\s*\}/;
readingTsx = readingTsx.replace(throwLogicRegex, '');

// Restore state bounds to 7
readingTsx = readingTsx.replace(/currentStep > 9/g, 'currentStep > 7');
readingTsx = readingTsx.replace(/currentStep < 9/g, 'currentStep < 7');
readingTsx = readingTsx.replace(/setCurrentStep\(10\)/g, 'setCurrentStep(8)');
readingTsx = readingTsx.replace(/currentStep <= 9/g, 'currentStep <= 7');
readingTsx = readingTsx.replace(/currentStep \? currentStep : 9/g, 'currentStep ? currentStep : 7');
readingTsx = readingTsx.replace(/grid-cols-5 sm:grid-cols-9/g, 'grid-cols-4 sm:grid-cols-7'); 
readingTsx = readingTsx.replace(/grid-cols-9/g, 'grid-cols-7');
readingTsx = readingTsx.replace(/length\}\/9\)/g, 'length}/7)');
readingTsx = readingTsx.replace(/de 9 concluída/g, 'de 7 concluída');
readingTsx = readingTsx.replace(/PASSO A PASSO \(1 A 9\)/g, 'PASSO A PASSO (1 A 7)');
readingTsx = readingTsx.replace(/Jogo Rituástico de 9 Caídas/g, 'Jogo Rituástico de 7 Caídas');
readingTsx = readingTsx.replace(/Voltar ao Ritual 9 Caídas/g, 'Voltar ao Ritual 7 Caídas');
readingTsx = readingTsx.replace(/Nova Leitura de 9 Caídas/g, 'Nova Leitura de 7 Caídas');
readingTsx = readingTsx.replace(/As 9 Caídas/g, 'As 7 Caídas');
readingTsx = readingTsx.replace(/9 CAÍDA/g, '7 CAÍDA');
// ensure isStepFinal logic is correct
readingTsx = readingTsx.replace(/const isStepFinal = definition\.id === 9;/g, 'const isStepFinal = definition.id === 7;');

fs.writeFileSync('src/components/OracleReading.tsx', readingTsx);
console.log("Done reverting to 7 falls and fixing text injection");
