const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Import Kingdom type
if (!code.includes('import { Kingdom } from "./data/kingdoms"')) {
  code = code.replace(/import \{ kingdoms as kingdomsData \} from "\.\/data\/kingdoms";/, 'import { kingdoms as kingdomsData, Kingdom } from "./data/kingdoms";');
}

// Fix geomancyFig error (leftover console.log or something)
code = code.replace(/console.log\(`\[Oráculo\] Geomancy state: \$\{geomancyFig\?\.name \?\? "N\/A"\} \| \$\{oracleKingdom\?\.name \?\? "N\/A"\}`\);/g, '');


// Find the Active Kingdom panel
const activeKingdomStart = code.indexOf('{activeKingdom && (');
if (activeKingdomStart !== -1) {
  const activeKingdomEnd = code.indexOf('{/* END OF KINGDOM DETAIL MODAL */}');
  
  if (activeKingdomEnd !== -1) {
    const newKingdomPanel = `{activeKingdom && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="bg-black/90 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl z-50 flex flex-col max-h-[85vh] h-full"
                >
                  {/* HEADER */}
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

                  {/* SCROLLABLE CONTENT */}
                  <div className="p-6 md:p-8 overflow-y-auto flex-1 custom-scrollbar">
                    
                    {/* SUMMARY & CORE */}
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

                    {/* RULERS */}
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

                    {/* PEOPLES / FALANGES */}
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
              )}
              {/* END OF KINGDOM DETAIL MODAL */}`;
              
    code = code.substring(0, activeKingdomStart) + newKingdomPanel + code.substring(activeKingdomEnd + 35);
  }
}

// Remove LunarPhase filtering block since we don't have lunar phases in kingdoms anymore
const activeLunarStart = code.indexOf('{activeTab === "lunar" && (');
if (activeLunarStart !== -1) {
  const activeLunarEnd = code.indexOf('{activeTab === "herbs" && (');
  if (activeLunarEnd !== -1) {
    code = code.substring(0, activeLunarStart) + code.substring(activeLunarEnd);
  }
}
// Remove Lunar menu button
code = code.replace(/<button[^>]+onClick=\{\(\) => setActiveTab\("lunar"\)\}[^>]*>[\s\S]*?<\/button>/g, '');

fs.writeFileSync('src/App.tsx', code);
