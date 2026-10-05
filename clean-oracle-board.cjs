const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// The `throwPieces` function and all it's content should be wiped.
// It starts with `const throwPieces = () => {`
// Let's replace the whole block using regex
code = code.replace(/const throwPieces = \(\) => \{[\s\S]*?\};\n/m, '');

fs.writeFileSync('src/App.tsx', code);
