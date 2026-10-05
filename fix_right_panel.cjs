const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /<div className="lg:col-span-9 space-y-6">\n\s*\{activeHerb \? \(\n\s*<div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-8">/;

const newLogic = `<div className="lg:col-span-9 space-y-6">
                {activeHerb ? (
                  (() => {
                     const isFree = ["aroeira", "arruda", "alecrim"].includes(activeHerb.id);
                     const isLocked = subscription.status !== "active" && !isFree;
                     
                     if (isLocked) {
                       return (
                          <div className="bg-zinc-900 border border-red-900/40 rounded-2xl p-12 text-center space-y-6 flex flex-col items-center justify-center relative overflow-hidden h-full min-h-[400px]">
                            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80 z-0" />
                            <div className="w-20 h-20 bg-red-950/50 rounded-full flex items-center justify-center border border-red-900/30 relative z-10">
                              <Lock className="w-10 h-10 text-red-500" />
                            </div>
                            <div className="space-y-3 relative z-10 max-w-lg">
                              <h3 className="text-2xl font-serif text-amber-300">Conteúdo Restrito ({activeHerb.nomePopular})</h3>
                              <p className="text-sm text-stone-400 leading-relaxed">
                                A ficha completa de propriedades magísticas, usos ancestrais e banhos desta erva é exclusiva para membros ativos.
                              </p>
                              <button 
                                onClick={() => setIsSubscriptionModalOpen(true)}
                                className="mt-4 px-6 py-3 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-xl font-bold flex items-center gap-2 mx-auto transition-all"
                              >
                                <Lock className="w-4 h-4" /> Desbloquear Catálogo Completo
                              </button>
                            </div>
                          </div>
                       );
                     }

                     return (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-8">`;

const replaceStr = content.replace(regex, newLogic);

// now find the end bracket of this block to add `)}) : (` instead of `) : (` 
const endRegex = /<\/div>\n\s*\) : \(\n\s*<div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center space-y-4 flex flex-col items-center justify-center">/;
const endNew = `</div>
                    );
                  })()
                ) : (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center space-y-4 flex flex-col items-center justify-center">`;

content = replaceStr.replace(endRegex, endNew);

fs.writeFileSync('src/App.tsx', content);
console.log("Right panel lock added.");
