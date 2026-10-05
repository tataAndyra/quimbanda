const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// The error is because we still have `geomancyFigures` in `App.tsx`.
// We completely removed the geomancy feature, so we need to remove the state variables and logic.

// 1. Remove Geomancy State declarations
code = code.replace(/const \[oracleGeomancyFig.*?;\n/g, '');
code = code.replace(/const \[selectedGeomancyKey.*?;\n/g, '');
code = code.replace(/const \[selectedGeomancyKingdom.*?;\n/g, '');
code = code.replace(/const activeGeomancyFigure.*?;\n/g, '');

// 2. Remove Geomancy logic in generateThrow (around line 872)
code = code.replace(/const geoKey =.*?;/g, '');
code = code.replace(/const geomancyFig = geomancyFigures.*?;/g, '');
code = code.replace(/setOracleGeomancyFig.*?;\n/g, '');

// 3. We previously replaced `activeTab === "oracle"` but let's just make sure there are no other geomancy references
// It looks like `geomancyFigures` is still used in `{Object.values(geomancyFigures).map((fig) => {`
// Let's remove the geomancy tab content completely if it's still there.

const startGeomancyTab = code.indexOf('{activeTab === "geomancy" && (');
if (startGeomancyTab !== -1) {
  const endGeomancyTab = code.indexOf('{activeTab === "lunar" && (');
  if (endGeomancyTab !== -1) {
    code = code.substring(0, startGeomancyTab) + code.substring(endGeomancyTab);
  }
}

// 4. Also there is geomancy logic in the old `oracle` tab which might have been left over if my previous replace failed.
code = code.replace(/\{oracleGeomancyFig && \([\s\S]*?\}\)\}/g, '');
code = code.replace(/geomancyFigures/g, '{}'); // catch any other rogue references

fs.writeFileSync('src/App.tsx', code);
