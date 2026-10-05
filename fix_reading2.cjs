const fs = require('fs');
let content = fs.readFileSync('src/components/OracleReading.tsx', 'utf8');

// 1. Update the definition of the 7th Caída logic
const regex7 = /\} else \{\s*\/\/ ETAPA 7: ANCESTRALIDADE[\s\S]*?return \(/;

const newLogic7 = `} else if (definition.id === 7) {
      // ETAPA 7A: ANCESTRALIDADE & MORTOS (RAIZ DO CONSULENTE) - EXU
      personalityAndMoment = \`A primeira rodada da 7ª Caída revela a firmeza do seu Exu de Raiz. O \${rulingKingdom.name} aponta qual a linha de frente masculina que defende sua coroa e abre seus caminhos.\`;
      practicalGuidance = \`Seu Exu Guardião exige respeito, estratégia e ação. A presença do \${directionKingdom.name} indica a forma como ele trabalha para derrubar seus obstáculos.\`;
      spiritualCounsel = \`Firmar a vela (preta/vermelha) para o seu Exu de frente, pedindo proteção contra inimigos ocultos e força nas encruzilhadas da vida.\`;
    } else {
      // ETAPA 7B (ID 8): ANCESTRALIDADE & MORTOS (RAIZ DO CONSULENTE) - POMBAGIRA
      personalityAndMoment = \`A segunda rodada da 7ª Caída revela a força da sua Pombagira de Raiz. O \${rulingKingdom.name} indica qual a linha de frente feminina que coroa seus sentimentos, intuição e magnetismo.\`;
      practicalGuidance = \`Sua Pombagira Guardiã traz vitalidade, sedução e proteção afetiva. O cruzamento com o \${directionKingdom.name} mostra onde a magia dela age mais forte na sua vida.\`;
      spiritualCounsel = \`Oferecer uma rosa vermelha e firmar a vela para sua Pombagira, pedindo abertura nos caminhos do amor, intuição afiada e prosperidade.\`;
    }

    return (`;

content = content.replace(regex7, newLogic7);

// 2. Update the polarity force logic in handleThrowNextStep
const throwLogicRegex = /const newCast = \{\s*\.\.\.generateCast\(\),\s*fallNumber: currentStep\s*\};/;
const throwLogicReplacement = `const newCast = {
          ...generateCast(),
          fallNumber: currentStep
        };
        if (currentStep === 7) {
          newCast.polarity = 'exu';
        } else if (currentStep === 8) {
          newCast.polarity = 'pombagira';
        }`;
content = content.replace(throwLogicRegex, throwLogicReplacement);

// 3. Update step bounds
content = content.replace(/currentStep > 7/g, 'currentStep > 8');
content = content.replace(/currentStep < 7/g, 'currentStep < 8');
content = content.replace(/setCurrentStep\(8\)/g, 'setCurrentStep(9)');
content = content.replace(/currentStep <= 7/g, 'currentStep <= 8');
content = content.replace(/currentStep : 7/g, 'currentStep : 8');
content = content.replace(/grid-cols-7/g, 'grid-cols-4 sm:grid-cols-8');
content = content.replace(/length\}\/7\)/g, 'length}/8)');
content = content.replace(/de 7 concluída/g, 'de 8 concluída');
content = content.replace(/PASSO A PASSO \(1 A 7\)/g, 'PASSO A PASSO (1 A 8)');

fs.writeFileSync('src/components/OracleReading.tsx', content);
console.log("Done updating OracleReading.tsx for 8 steps");
