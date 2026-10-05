const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// There's a generateThrow or similar function that generates text based on old Kingdom properties
// I'll replace it with a dummy or use the new properties
// Let's find `function getOracleInterpretation` or something similar.
// It seems there's a big block for "oracleSynthesis" generation. Let's just remove that old logic entirely since the new Oracle tab does this properly.
// The old generation logic is probably inside the `throwPieces` function (around line 438-488).

// Let's replace the content of that function or just remove references to old properties.
// Actually, since we completely removed the old "Búzios" tab which was `activeTab === "oracle"`, and replaced it with `<OracleReading />`, we can delete `throwPieces` completely.

// Let's find throwPieces and delete it.
const startThrow = code.indexOf('const throwPieces = () => {');
if (startThrow !== -1) {
  // Let's find where the next function or component block starts
  // We can just regex replace the body with `return;`
  code = code.replace(/const throwPieces = \(\) => \{[\s\S]*?setPastReadings\(\[newReading, \.\.\.pastReadings\]\);\n  \};/m, 'const throwPieces = () => {};');
}

// And the `activeKingdom` modal errors are at 1327-1528. Did my previous script fail to match `{activeKingdom && (`?
// Let's look for `{activeKingdom && (` in the code again and just replace its content with the new one.
// Let's just replace from `{activeKingdom && (` to `{/* END OF KINGDOM DETAIL MODAL */}`
const activeKingdomStart = code.indexOf('{activeKingdom && (');
const activeKingdomEnd = code.indexOf('{/* END OF KINGDOM DETAIL MODAL */}');

if (activeKingdomStart !== -1 && activeKingdomEnd !== -1) {
  const newKingdomPanel = `{activeKingdom && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="bg-black/90 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl z-50 flex flex-col max-h-[85vh] h-full"
                >
                  <div className="relative p-6 md:p-8 flex-shrink-0 bg-gradient-to-b from-zinc-900 to-black border-b border-zinc-800">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="bg-zinc-800 text-stone-300 text-xs font-mono uppercase tracking-widest px-2 py-1 rounded">Reino {activeKingdom.number}</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-serif text-stone-100 uppercase tracking-wide">
                          {activeKingdom.name}
                        </h2>
                      </div>
                      <button
                        onClick={() => setActiveKingdom(null)}
                        className="bg-black/50 text-stone-400 hover:text-white p-2 rounded-full border border-zinc-800 hover:bg-zinc-800 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 overflow-y-auto flex-1 custom-scrollbar">
                    
                    <div className="mb-8">
                      <p className="text-lg font-serif text-stone-300 leading-relaxed mb-6">
                        {activeKingdom.description}
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800">
                          <span className="text-[10px] font-mono text-stone-500 uppercase block mb-1">Dia</span>
                          <span className="text-stone-300 font-serif">{activeKingdom.day}</span>
                        </div>
                        <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800">
                          <span className="text-[10px] font-mono text-stone-500 uppercase block mb-1">Planeta</span>
                          <span className="text-stone-300 font-serif">{activeKingdom.planet}</span>
                        </div>
                        <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800">
                          <span className="text-[10px] font-mono text-stone-500 uppercase block mb-1">Elemento</span>
                          <span className="text-stone-300 font-serif">{activeKingdom.element}</span>
                        </div>
                      </div>
                    </div>

                    <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent my-8" />

                    <div className="mb-8">
                      <h3 className="text-xl font-serif text-amber-500 mb-4 flex items-center gap-2">
                        <Crown className="w-5 h-5" /> Governantes (Reis)
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800">
                          <span className="text-xs font-mono text-stone-500 uppercase block mb-1">Rei / Tuxaua</span>
                          <span className="text-lg font-serif text-stone-200">{activeKingdom.rulerExu}</span>
                        </div>
                        <div className="bg-zinc-900/50 p-4 rounded border border-zinc-800">
                          <span className="text-xs font-mono text-stone-500 uppercase block mb-1">Rainha</span>
                          <span className="text-lg font-serif text-stone-200">{activeKingdom.rulerPombagira}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-serif text-amber-500 mb-4 flex items-center gap-2">
                        <Users className="w-5 h-5" /> Os 7 Povos / Legiões
                      </h3>
                      <div className="space-y-4">
                        {activeKingdom.peoples.map((povo, idx) => (
                          <div key={idx} className="bg-zinc-900/30 p-5 rounded-lg border border-zinc-800/80">
                            <h4 className="text-lg font-serif text-stone-200 mb-2">{idx + 1}. {povo.name}</h4>
                            <p className="text-xs font-mono text-amber-500/80 uppercase mb-2">Chefiado por: {povo.rulers}</p>
                            <p className="text-sm text-stone-400 leading-relaxed font-serif">{povo.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}`;
              
  code = code.substring(0, activeKingdomStart) + newKingdomPanel + code.substring(activeKingdomEnd + 35);
}

// Remove the remaining geomancyFig references
code = code.replace(/console.log\(`\[Oráculo\] Geomancy state: \$\{geomancyFig\?\.name \?\? "N\/A"\} \| \$\{oracleKingdom\?\.name \?\? "N\/A"\}`\);/g, '');


fs.writeFileSync('src/App.tsx', code);
