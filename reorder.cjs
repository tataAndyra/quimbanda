const fs = require('fs');

const tsCode = fs.readFileSync('src/data/kingdoms.ts', 'utf8');
const order = [
  "encruzilhada", 
  "cruzeiro", 
  "cemiterio", 
  "africanos", 
  "lira", 
  "almas", 
  "trevas", 
  "aguas", 
  "oriente", 
  "matas", 
  "terra"
];

// parse the kingdoms out
const kingdomRegex = /\{\s*id:\s*"([^"]+)",[\s\S]*?detailedProse:\s*`([\s\S]*?)`\n\s*\}/g;
const kingdomsStrList = [];
let match;
while ((match = kingdomRegex.exec(tsCode)) !== null) {
  kingdomsStrList.push({
    id: match[1],
    fullStr: match[0]
  });
}

kingdomsStrList.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

let newTs = `import { Kingdom } from "../types";\n\nexport const kingdomsData: Kingdom[] = [\n`;
for (let i = 0; i < kingdomsStrList.length; i++) {
  newTs += `  ${kingdomsStrList[i].fullStr}${i < kingdomsStrList.length - 1 ? ',' : ''}\n`;
}
newTs += `];\n`;

fs.writeFileSync('src/data/kingdoms.ts', newTs);
