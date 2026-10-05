const fs = require('fs');

let content = fs.readFileSync('src/data/oracle.ts', 'utf8');

const regex = /export function generateCast\(\): CastResult \{[\s\S]*?return \{/;

const newLogic = `export function generateCast(): CastResult {
  const openCowries = Math.floor(Math.random() * 7) + 1;
  const maioral = Math.random() > 0.5 ? 'positive' : 'negative';
  const coin = Math.random() > 0.5 ? 'espiritual' : 'material';
  const tridentDirection = Math.floor(Math.random() * 7) + 1;
  
  let polarity: 'exu' | 'pombagira' = 'exu';
  if ([2, 3, 4].includes(tridentDirection)) {
    polarity = 'pombagira';
  } else if ([5, 6, 7].includes(tridentDirection)) {
    polarity = 'exu';
  } else {
    polarity = Math.random() > 0.5 ? 'exu' : 'pombagira';
  }
  
  return {`;

content = content.replace(regex, newLogic);
fs.writeFileSync('src/data/oracle.ts', content);
console.log("Done updating generateCast");
