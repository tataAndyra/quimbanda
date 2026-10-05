const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Ensure the word Geomancia is removed from the UI buttons
code = code.replace(
  /<button[^>]+onClick=\{\(\) => setActiveTab\("geomancy"\)\}[^>]*>[\s\S]*?<\/button>/g,
  ''
);

fs.writeFileSync('src/App.tsx', code);
