const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Replace imports
code = code.replace(
  /import \{ geomancyFigures, GeomancyFigure, GeomancyKey, GeomancyState \} from "\.\/data\/geomancy";/g,
  'import { oracleKingdoms, caidasDefinitions, CastResult, generateReading, OracleKingdom } from "./data/oracle";'
);
code = code.replace(
  /import \{ ancestralEntities \} from "\.\/data\/entities";/g,
  'import { entities as ancestralEntities } from "./data/entities";'
);
code = code.replace(
  /import \{ kingdomsData \} from "\.\/data\/kingdoms";/g,
  'import { kingdoms as kingdomsData } from "./data/kingdoms";'
);
code = code.replace(
  /import \{ Chapter, Kingdom, PastReading, DictionaryEntry, AncestralEntity \} from "\.\/types";/g,
  'import { Chapter, PastReading, DictionaryEntry } from "./types";'
);

// Replace kingdomsInCircle
const oldKingdomsInCircle = /export const kingdomsInCircle = \[\s+[\s\S]+?\];/g;
const newKingdomsInCircle = `export const kingdomsInCircle = [
  { id: "encruzilhada", name: "Reino das Encruzilhadas", color: "#ef4444", bg: "rgba(239,68,68,0.15)" },
  { id: "cruzeiros", name: "Reino dos Cruzeiros", color: "#8b5cf6", bg: "rgba(139,92,246,0.15)" },
  { id: "matas", name: "Reino das Matas", color: "#22c55e", bg: "rgba(34,197,94,0.15)" },
  { id: "cemiterio", name: "Reino do Cemitério", color: "#778899", bg: "rgba(119,136,153,0.15)" },
  { id: "almas", name: "Reino das Almas", color: "#f43f5e", bg: "rgba(244,63,94,0.15)" },
  { id: "lira", name: "Reino da Lira", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" },
  { id: "praia", name: "Reino da Praia", color: "#06b6d4", bg: "rgba(6,182,212,0.15)" }
];`;
code = code.replace(oldKingdomsInCircle, newKingdomsInCircle);

// Replace getSectorIndex
const oldGetSectorIndex = /export const getSectorIndex = \([\s\S]+?\};/g;
const newGetSectorIndex = `export const getSectorIndex = (x: number, y: number): number => {
  const angle = Math.atan2(y, x);
  let bestIdx = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < 7; i++) {
    const alpha = Math.PI / 2 + (i - 3) * ((2 * Math.PI) / 7);
    const diff = Math.abs(Math.atan2(Math.sin(angle - alpha), Math.cos(angle - alpha)));
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return bestIdx;
};`;
code = code.replace(oldGetSectorIndex, newGetSectorIndex);

fs.writeFileSync('src/App.tsx', code);
