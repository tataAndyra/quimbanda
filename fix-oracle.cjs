const fs = require('fs');

let code = fs.readFileSync('src/data/oracle.ts', 'utf8');

// I will extract the blocks and swap the keys.
const kingdomPattern = /(\d+):\s*\{\s*id:\s*'([^']+)',[\s\S]*?spiritual: '[^']*'\s*\}/g;

let match;
const kingdoms = {};
while ((match = kingdomPattern.exec(code)) !== null) {
  kingdoms[match[2]] = match[0].replace(/^\d+:/, '').trim(); // Remove the leading "number:" part
}

// Ensure the types match the new ones
// 1: Praia, 2: Almas, 3: Cruzeiros, 4: Encruzilhada, 5: Lira, 6: Matas, 7: Cemiterio

const newOracleKingdoms = `export const oracleKingdoms: Record<number, OracleKingdom> = {
  1: ${kingdoms['praia'].replace(/number:\s*\d+,/, "number: 1,")},
  2: ${kingdoms['almas'].replace(/number:\s*\d+,/, "number: 2,")},
  3: ${kingdoms['cruzeiro'].replace(/number:\s*\d+,/, "number: 3,")},
  4: ${kingdoms['encruzilhada'].replace(/number:\s*\d+,/, "number: 4,")},
  5: ${kingdoms['lira'].replace(/number:\s*\d+,/, "number: 5,")},
  6: ${kingdoms['matas'].replace(/number:\s*\d+,/, "number: 6,")},
  7: ${kingdoms['cemiterio'].replace(/number:\s*\d+,/, "number: 7,")}
};`;

code = code.replace(/export const oracleKingdoms: Record<number, OracleKingdom> = \{[\s\S]*?^\};\n?/m, newOracleKingdoms + '\n\n');

fs.writeFileSync('src/data/oracle.ts', code);
