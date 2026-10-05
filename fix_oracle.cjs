const fs = require('fs');

// --- 1. Fix oracle.ts ---
let oracleTs = fs.readFileSync('src/data/oracle.ts', 'utf8');
const newCaidas = `export const caidasDefinitions = [
  { id: 1, title: 'Personalidade & Estado Atual', description: 'Como o consulente está no momento, suas atitudes, forças internas, estado de espírito e firmeza.' },
  { id: 2, title: 'Vida Amorosa & Sentimental', description: 'Relacionamentos amorosos, sexualidade, afeições, sedução, vínculos afetivos e acordos.' },
  { id: 3, title: 'Vida Material & Financeira', description: 'Trabalho, dinheiro, negócios, bens materiais, sustento e prosperidade do Povo do Ouro.' },
  { id: 4, title: 'Saúde & Proteção Espiritual', description: 'Estado da saúde física, vitalidade, guias espirituais, defesas, descarrego e firmeza nos 7 Reinos.' },
  { id: 5, title: 'Vitória & Demanda', description: 'Capacidade de vencer obstáculos, caminhos abertos ou fechados, presença de feitiços, demandas, inveja ou amarração.' },
  { id: 6, title: 'Destino & Caminhos', description: 'Para onde os caminhos conduzem. As consequências das escolhas na encruzilhada da vida.' },
  { id: 7, title: 'Ancestralidade & Mortos', description: 'Mensagens dos ancestrais e da Kalunga. Herança de linhagem, resgates de família espiritual e axé dos antepassados.' },
  { id: 8, title: 'Confirmação: Exu de Frente', description: 'Revelação da linha de frente masculina que coroa o consulente e protege seus caminhos.' },
  { id: 9, title: 'Confirmação: Pombagira de Frente', description: 'Revelação da linha de frente feminina que coroa a consulente e rege sua intuição.' }
];`;
oracleTs = oracleTs.replace(/export const caidasDefinitions = \[[\s\S]*?\];/, newCaidas);
oracleTs = oracleTs.replace(/return \[1, 2, 3, 4, 5, 6, 7, 8\]\.map/, 'return [1, 2, 3, 4, 5, 6, 7, 8, 9].map');
oracleTs = oracleTs.replace(/return \[1, 2, 3, 4, 5, 6, 7\]\.map/, 'return [1, 2, 3, 4, 5, 6, 7, 8, 9].map');
fs.writeFileSync('src/data/oracle.ts', oracleTs);

// --- 2. Fix OracleReading.tsx ---
let readingTsx = fs.readFileSync('src/components/OracleReading.tsx', 'utf8');

// Replace the logic block for 7, 8, 9
const logicRegex = /\} else if \(definition\.id === 7\) \{[\s\S]*?return \(/;
const newLogic = `} else if (definition.id === 7) {
      // ETAPA 7: ANCESTRALIDADE & MORTOS
      if (isPositive) {
        personalityAndMoment = \`A 7ª Caída traz o testemunho supremo dos ancestrais e dos mortos da Kalunga. Revela que os Espíritos de Raiz protegem a sua coroa e a sua linhagem familiar.\`;
        practicalGuidance = \`Honre suas raízes, escute sua intuição mais profunda e reconheça a força ancestral que caminha com você. O \${directionKingdom.name} confirma esse axé.\`;
        spiritualCounsel = \`Firmar a vela das Almas/Mortos, cultuar a coroa e manter a conexão sagrada com o Povo da Quimbanda.\`;
      } else {
        personalityAndMoment = \`A 7ª Caída alerta para um distanciamento ou cobrança da sua ancestralidade. Os mortos da Kalunga e seus guias de raiz cobram maior atenção.\`;
        practicalGuidance = \`Você pode ter quebrado algum preceito ou esquecido de quem lhe protege. Reveja suas atitudes espirituais. O \${directionKingdom.name} mostra onde está a falha.\`;
        spiritualCounsel = \`Obrigação imediata aos ancestrais e firmeza para os guias de raiz para apaziguar cobranças.\`;
      }
    } else if (definition.id === 8) {
      // ETAPA 8: EXU DE FRENTE
      personalityAndMoment = \`A 8ª Caída é a confirmação do seu Exu de Raiz. O \${rulingKingdom.name} aponta qual a linha de frente masculina que defende sua coroa e abre seus caminhos.\`;
      practicalGuidance = \`Seu Exu Guardião exige respeito, estratégia e ação. A presença do \${directionKingdom.name} indica a forma como ele trabalha para derrubar seus obstáculos.\`;
      spiritualCounsel = \`Firmar a vela (preta/vermelha) para o seu Exu de frente, pedindo proteção contra inimigos ocultos e força nas encruzilhadas da vida.\`;
    } else {
      // ETAPA 9: POMBAGIRA DE FRENTE
      personalityAndMoment = \`A 9ª Caída é a confirmação da sua Pombagira de Raiz. O \${rulingKingdom.name} indica qual a linha de frente feminina que coroa seus sentimentos, intuição e magnetismo.\`;
      practicalGuidance = \`Sua Pombagira Guardiã traz vitalidade, sedução e proteção afetiva. O cruzamento com o \${directionKingdom.name} mostra onde a magia dela age mais forte na sua vida.\`;
      spiritualCounsel = \`Oferecer uma rosa vermelha e firmar a vela para sua Pombagira, pedindo abertura nos caminhos do amor, intuição afiada e prosperidade.\`;
    }

    return (`;
readingTsx = readingTsx.replace(logicRegex, newLogic);

// Replace polarity logic in handleThrowNextStep
const throwLogicRegex = /if \(currentStep === 7\) \{[\s\S]*?polarity = 'pombagira';\n\s*\}/;
const newThrowLogic = `if (currentStep === 8) {
          newCast.polarity = 'exu';
        } else if (currentStep === 9) {
          newCast.polarity = 'pombagira';
        }`;
readingTsx = readingTsx.replace(throwLogicRegex, newThrowLogic);

// State bounds updates
readingTsx = readingTsx.replace(/currentStep > 8/g, 'currentStep > 9');
readingTsx = readingTsx.replace(/currentStep < 8/g, 'currentStep < 9');
readingTsx = readingTsx.replace(/setCurrentStep\(9\)/g, 'setCurrentStep(10)');
readingTsx = readingTsx.replace(/currentStep <= 8/g, 'currentStep <= 9');
readingTsx = readingTsx.replace(/stepNumber=\{currentStep <= 8 \? currentStep : 8\}/g, 'stepNumber={currentStep <= 9 ? currentStep : 9}');
readingTsx = readingTsx.replace(/grid-cols-4 sm:grid-cols-8/g, 'grid-cols-5 sm:grid-cols-9'); // Much better layout for 9
readingTsx = readingTsx.replace(/grid-cols-8/g, 'grid-cols-9');
readingTsx = readingTsx.replace(/length\}\/8\)/g, 'length}/9)');
readingTsx = readingTsx.replace(/de 8 concluída/g, 'de 9 concluída');
readingTsx = readingTsx.replace(/PASSO A PASSO \(1 A 8\)/g, 'PASSO A PASSO (1 A 9)');
readingTsx = readingTsx.replace(/Jogo Rituástico de 7 Caídas/g, 'Jogo Rituástico de 9 Caídas');
readingTsx = readingTsx.replace(/Voltar ao Ritual 7 Caídas/g, 'Voltar ao Ritual 9 Caídas');
readingTsx = readingTsx.replace(/Nova Leitura de 7 Caídas/g, 'Nova Leitura de 9 Caídas');
readingTsx = readingTsx.replace(/As 7 Caídas/g, 'As 9 Caídas');
readingTsx = readingTsx.replace(/7 CAÍDA/g, '9 CAÍDA');

fs.writeFileSync('src/components/OracleReading.tsx', readingTsx);
console.log("Done updating OracleReading.tsx for 9 steps");
