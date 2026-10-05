const fs = require('fs');
let content = fs.readFileSync('src/data/oracle.ts', 'utf8');

const newCaidas = `export const caidasDefinitions = [
  { id: 1, title: 'Personalidade & Estado Atual', description: 'Como o consulente está no momento, suas atitudes, forças internas, estado de espírito e firmeza.' },
  { id: 2, title: 'Vida Amorosa & Sentimental', description: 'Relacionamentos amorosos, sexualidade, afeições, sedução, vínculos afetivos e acordos.' },
  { id: 3, title: 'Vida Material & Financeira', description: 'Trabalho, dinheiro, negócios, bens materiais, sustento e prosperidade do Povo do Ouro.' },
  { id: 4, title: 'Saúde & Proteção Espiritual', description: 'Estado da saúde física, vitalidade, guias espirituais, defesas, descarrego e firmeza nos 7 Reinos.' },
  { id: 5, title: 'Vitória & Demanda', description: 'Capacidade de vencer obstáculos, caminhos abertos ou fechados, presença de feitiços, demandas, inveja ou amarração.' },
  { id: 6, title: 'Destino & Caminhos', description: 'Para onde os caminhos conduzem. As consequências das escolhas na encruzilhada da vida.' },
  { id: 7, title: '7ª Caída: Raiz Ancestral (Exu)', description: 'Primeira rodada da 7ª Caída: Revelação do Exu de frente que protege a coroa e os caminhos.' },
  { id: 8, title: '7ª Caída: Raiz Ancestral (Pombagira)', description: 'Segunda rodada da 7ª Caída: Revelação da Pombagira de frente que protege a coroa e os afetos.' }
];`;

content = content.replace(/export const caidasDefinitions = \[[\s\S]*?\];/, newCaidas);
content = content.replace(/return \[1, 2, 3, 4, 5, 6, 7\].map/, 'return [1, 2, 3, 4, 5, 6, 7, 8].map');

fs.writeFileSync('src/data/oracle.ts', content);
console.log("Done updating oracle.ts definitions");
