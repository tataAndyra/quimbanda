const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(/\/\/ Perform cowrie shell throw \(Oráculo de Búzios\)[\s\S]*?const addToHistory = /m, 'const addToHistory = ');

fs.writeFileSync('src/App.tsx', code);
