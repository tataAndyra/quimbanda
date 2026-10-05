const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const targetIdStart = code.indexOf('<div id="active-kingdom-detail-card">');
if (targetIdStart !== -1) {
  const nextSectionEnd = code.indexOf('{/* TAB 3: 22 FAMILIES ENCYCLOPEDIA - REMOVED */}');
  
  if (nextSectionEnd !== -1) {
    const newCardLogic = `<div id="active-kingdom-detail-card">
                {kingdomsData
                  .filter(king => king.id === activeKingdomId)
                  .map((king) => {
                    const getElementStyle = (el: string) => {
                      switch(el) {
                        case 'Fogo': return {
                          bg: "from-red-950/40 via-zinc-900/80 to-zinc-950 border-red-500/30",
                          text: "text-red-400",
                          icon: <Flame className="w-3.5 h-3.5 text-red-400" />
                        };
                        case 'Terra': return {
                          bg: "from-amber-950/40 via-zinc-900/80 to-zinc-950 border-amber-500/30",
                          text: "text-amber-400",
                          icon: <Mountain className="w-3.5 h-3.5 text-amber-400" />
                        };
                        case 'Água': return {
                          bg: "from-blue-950/40 via-zinc-900/80 to-zinc-950 border-blue-500/30",
                          text: "text-blue-400",
                          icon: <Droplets className="w-3.5 h-3.5 text-blue-400" />
                        };
                        case 'Ar': return {
                          bg: "from-emerald-950/40 via-zinc-900/80 to-zinc-950 border-emerald-500/30",
                          text: "text-emerald-400",
                          icon: <Wind className="w-3.5 h-3.5 text-emerald-400" />
                        };
                        case 'Éter': return {
                          bg: "from-purple-950/40 via-zinc-900/80 to-zinc-950 border-purple-500/30",
                          text: "text-purple-400",
                          icon: <Flame className="w-3.5 h-3.5 text-purple-400" />
                        };
                        default: return {
                          bg: "from-zinc-900 via-zinc-900/80 to-zinc-950 border-zinc-600/30",
                          text: "text-zinc-400",
                          icon: null
                        };
                      }
                    };
                    const style = getElementStyle(king.element);
                    return (
                      <div 
                        key={king.id} 
                        className={\`bg-gradient-to-br \${style.bg} border rounded-3xl p-6 md:p-8 transition-all duration-500 relative overflow-hidden shadow-2xl\`}
                      >
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                          <div className="lg:col-span-12 space-y-6">
                            <div className="space-y-3">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className={\`text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded-md border flex items-center gap-2 border-zinc-800 bg-black/40 \${style.text}\`}>
                                  {style.icon} {king.element}
                                </span>
                                <span className="bg-black/40 text-stone-400 text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-md border border-zinc-800">
                                  Reino {king.number}
                                </span>
                              </div>
                              <h3 className={\`text-4xl font-serif tracking-tight \${style.text} flex items-center gap-2 drop-shadow-sm\`}>
                                {king.name}
                              </h3>
                            </div>
                            
                            <div className="border-t border-zinc-800/80 pt-6">
                              <h4 className="text-xs font-mono uppercase tracking-widest text-stone-400 mb-3 flex items-center gap-1.5">
                                <BookMarked className="w-3.5 h-3.5 text-amber-500/80" /> Filosofia e Fundamentação
                              </h4>
                              <p className="text-sm text-stone-300 leading-relaxed font-serif text-justify indent-4">
                                {king.description}
                              </p>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-zinc-800/80">
                              <div className="space-y-1 bg-black/40 p-3 rounded-xl border border-zinc-800/50">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 block">Rei / Tuxaua</span>
                                <span className={\`text-sm font-serif font-semibold \${style.text} flex items-center gap-1.5\`}>
                                  <ShieldCheck className="w-4 h-4 shrink-0" /> {king.rulerExu}
                                </span>
                              </div>
                              <div className="space-y-1 bg-black/40 p-3 rounded-xl border border-zinc-800/50">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 block">Rainha</span>
                                <span className={\`text-sm font-serif font-semibold \${style.text} flex items-center gap-1.5\`}>
                                  <ShieldCheck className="w-4 h-4 shrink-0" /> {king.rulerPombagira}
                                </span>
                              </div>
                              <div className="space-y-1 bg-black/40 p-3 rounded-xl border border-zinc-800/50">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 block">Astrologia</span>
                                <span className={\`text-sm font-serif font-semibold text-stone-300 flex items-center gap-1.5\`}>
                                  {king.planet} ({king.day})
                                </span>
                              </div>
                            </div>

                            <div className="pt-6 border-t border-zinc-800/80">
                                <h4 className="text-xs font-mono uppercase tracking-widest text-stone-400 mb-4 flex items-center gap-1.5">
                                  <Users className="w-3.5 h-3.5 text-amber-500/80" /> Os 7 Povos (Legiões)
                                </h4>
                                <div className="space-y-3">
                                  {king.peoples.map((povo, idx) => (
                                    <div key={idx} className="bg-black/40 p-4 rounded-lg border border-zinc-800/50">
                                      <h5 className="text-sm font-serif text-stone-200 mb-1">{idx + 1}. {povo.name}</h5>
                                      <p className="text-[10px] font-mono text-amber-500/80 mb-2">Comando: {povo.rulers}</p>
                                      <p className="text-xs text-stone-400 font-serif leading-relaxed">{povo.description}</p>
                                    </div>
                                  ))}
                                </div>
                            </div>

                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          );
        })()}
        `;
    
    // We replace the code from `<div id="active-kingdom-detail-card">` down to before `{/* TAB 3: 22 FAMILIES ENCYCLOPEDIA - REMOVED */}`
    code = code.substring(0, targetIdStart) + newCardLogic + code.substring(nextSectionEnd);
  }
}

fs.writeFileSync('src/App.tsx', code);
