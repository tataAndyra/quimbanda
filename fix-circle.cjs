const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const startIdx = code.indexOf('export const kingdomsInCircle = [');
const endIdx = code.indexOf('];', startIdx) + 2;

const newCircle = `export const kingdomsInCircle = [
  { id: "praia", name: "Reino da Praia", color: "#06b6d4", bg: "rgba(6,182,212,0.15)" },
  { id: "almas", name: "Reino das Almas", color: "#f43f5e", bg: "rgba(244,63,94,0.15)" },
  { id: "cruzeiros", name: "Reino dos Cruzeiros", color: "#8b5cf6", bg: "rgba(139,92,246,0.15)" },
  { id: "encruzilhada", name: "Reino das Encruzilhadas", color: "#ef4444", bg: "rgba(239,68,68,0.15)" },
  { id: "lira", name: "Reino da Lira", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" },
  { id: "matas", name: "Reino das Matas", color: "#22c55e", bg: "rgba(34,197,94,0.15)" },
  { id: "cemiterio", name: "Reino do Cemitério", color: "#778899", bg: "rgba(119,136,153,0.15)" }
];`;

if (startIdx !== -1) {
  code = code.substring(0, startIdx) + newCircle + code.substring(endIdx);
  fs.writeFileSync('src/App.tsx', code);
}
