const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Kingdoms buttons
const kingdomBtnRegex = /<button\n\s*key=\{kingInfo\.id\}\n\s*id=\{\`btn-kingdom-tab-\$\{kingInfo\.id\}\`\}\n\s*onClick=\{.*?\}\n\s*className="flex flex-col/s;

const newKingdomBtn = `<button
                        key={kingInfo.id}
                        id={\`btn-kingdom-tab-\${kingInfo.id}\`}
                        onClick={() => {
                          const isFree = kingInfo.id === "encruzilhada";
                          if (subscription.status !== "active" && !isFree) {
                            setIsSubscriptionModalOpen(true);
                            return;
                          }
                          setKingdomDataSearch(kingInfo.id);
                          // Soft focus scroll to active card top
                          const container = document.getElementById("active-kingdom-detail-card");
                          if (container) {
                            container.scrollIntoView({ behavior: "smooth", block: "nearest" });
                          }
                        }}
                        className="flex flex-col`;

content = content.replace(kingdomBtnRegex, newKingdomBtn);

// 2. Add lock icon on the kingdom medallion
const kingdomIconRegex = /<div className="absolute inset-0 flex items-center justify-center">.*?<\/div>\n\s*<\/div>\n\s*<span className=/s;

const newKingdomIcon = `<div className="absolute inset-0 flex items-center justify-center">
                            {subscription.status !== "active" && kingInfo.id !== "encruzilhada" ? (
                              <Lock className="w-8 h-8 md:w-10 md:h-10 text-red-900/50" />
                            ) : (
                              <span 
                                className="text-3xl md:text-4xl text-amber-500 font-bold" 
                                dangerouslySetInnerHTML={{ __html: \`&#x\${kingInfo.sigilUnicode};\`.replace('&#xundefined;', '✧') }} 
                              />
                            )}
                          </div>
                        </div>
                        <span className=`;

content = content.replace(kingdomIconRegex, newKingdomIcon);

// 3. Kingdom active detail card lock
const activeKingdomRegex = /\{activeKingdomObj \? \(\n\s*<div id="active-kingdom-detail-card" className="bg-zinc-950\/80 border border-zinc-900 rounded-3xl p-6 md:p-10 shadow-2xl space-y-12 backdrop-blur-xl relative overflow-hidden">/;

const newActiveKingdom = `{activeKingdomObj ? (
                (() => {
                  const isFree = activeKingdomObj.id === "encruzilhada";
                  if (subscription.status !== "active" && !isFree) {
                    return (
                      <div id="active-kingdom-detail-card" className="bg-zinc-950/80 border border-red-900/40 rounded-3xl p-12 shadow-2xl space-y-6 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[500px]">
                        <div className="w-20 h-20 bg-red-950/50 rounded-full flex items-center justify-center border border-red-900/30 relative z-10 mb-4">
                          <Lock className="w-10 h-10 text-red-500" />
                        </div>
                        <h3 className="text-3xl font-serif text-amber-300">Fundamento Restrito</h3>
                        <p className="text-stone-400 max-w-lg leading-relaxed">
                          O estudo profundo, sigilos, falanges e pontos firmados do <strong>{activeKingdomObj.name}</strong> estão abertos apenas para membros do Plano Semanal.
                        </p>
                        <button 
                          onClick={() => setIsSubscriptionModalOpen(true)}
                          className="mt-6 px-6 py-3 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-xl font-bold flex items-center gap-2 transition-all"
                        >
                          <Lock className="w-4 h-4" /> Desbloquear os 7 Reinos
                        </button>
                      </div>
                    );
                  }
                  return (
                    <div id="active-kingdom-detail-card" className="bg-zinc-950/80 border border-zinc-900 rounded-3xl p-6 md:p-10 shadow-2xl space-y-12 backdrop-blur-xl relative overflow-hidden">`;

content = content.replace(activeKingdomRegex, newActiveKingdom);

// Now close it properly 
// Original: `</div>\n                ) : (`
const activeKingdomCloseRegex = /<\/div>\n\s*\) : \(\n\s*<div className="text-center py-12 text-stone-600 font-serif text-lg">/s;

const newActiveKingdomClose = `</div>
                  );
                })()
              ) : (
                <div className="text-center py-12 text-stone-600 font-serif text-lg">`;
content = content.replace(activeKingdomCloseRegex, newActiveKingdomClose);

fs.writeFileSync('src/App.tsx', content);
console.log("Kingdoms locked.");
