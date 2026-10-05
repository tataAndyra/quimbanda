const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Add import for OracleReading
if (!code.includes("import { OracleReading }")) {
  code = code.replace(
    /import React, \{ useState, useEffect \} from "react";/,
    'import React, { useState, useEffect } from "react";\nimport { OracleReading } from "./components/OracleReading";'
  );
}

// Remove the Geomancy state and logic since we're using OracleReading component now
// Actually, it might be easier to just find the `activeTab === "oracle"` section and replace it.

const startOracleTab = code.indexOf('{activeTab === "oracle" && (');
if (startOracleTab !== -1) {
  // Find the end of this block. It's a bit tricky. We know the next tab is 'geomancy' or 'lunar'
  const endOracleTab = code.indexOf('{activeTab === "geomancy" && (');
  if (endOracleTab !== -1) {
    // Replace both the oracle and geomancy blocks with just the new oracle block
    const endGeomancyTab = code.indexOf('{activeTab === "lunar" && (');
    
    if (endGeomancyTab !== -1) {
      const newTabCode = `{activeTab === "oracle" && (
            <motion.div
              key="oracle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-8">
                <h2 className="text-3xl font-serif text-amber-500 mb-4 flex items-center gap-3">
                  <Sparkles className="w-8 h-8"/> Oráculo de Quimbanda
                </h2>
                <p className="text-stone-400">Consulte o verdadeiro oráculo dos 7 búzios, moeda e tridente.</p>
              </div>
              <OracleReading />
            </motion.div>
          )}\n\n          `;
      
      code = code.substring(0, startOracleTab) + newTabCode + code.substring(endGeomancyTab);
    }
  }
}

// Remove geomancy from the sidebar menu
code = code.replace(/<button[^>]+onClick=\{\(\) => setActiveTab\("geomancy"\)\}[^>]+>[\s\S]+?<\/button>/g, '');

fs.writeFileSync('src/App.tsx', code);
