const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// just extract the kingdoms tab
let start = content.indexOf('activeTab === "kingdoms"');
console.log(content.substring(start, start + 2000));
