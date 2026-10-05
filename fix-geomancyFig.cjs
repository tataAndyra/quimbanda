const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(/const determinedPolarity = geomancyFig\.polarity === "neutral" \? \(openCount >= 2 \? "positive" : "negative"\) : geomancyFig\.polarity;/g, 
'const determinedPolarity = openCount >= 2 ? "positive" : "negative";');

fs.writeFileSync('src/App.tsx', code);
