const fs=require('fs');
const s=fs.readFileSync('src/components/TataCaidaFullOracleCard.tsx','utf8');
const anchor = "        <div className=\"relative\">\n          <Search className=\"w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2\" />";
console.log(s.includes(anchor));
