const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const regex = /\{filtered\.map\(ent => \{\n\s*const kingdomLabels: Record<string, string> = \{/s;

const newBlock = `{filtered.map(ent => {
                      const isFree = ent.id === "exu-rei-7-encruzilhadas";
                      const isLocked = subscription.status !== "active" && !isFree;
                      
                      if (isLocked) {
                         return (
                            <div key={ent.id} className="p-6 bg-zinc-950 border border-red-900/40 rounded-2xl flex flex-col justify-center items-center space-y-4 text-center shadow-xl opacity-90 h-full min-h-[300px]">
                              <Lock className="w-8 h-8 text-red-500 mb-2" />
                              <h4 className="text-xl md:text-2xl font-serif text-stone-300 font-bold leading-tight flex items-center justify-center gap-2">
                                {ent.name}
                              </h4>
                              <p className="text-xs text-stone-500 max-w-[250px] leading-relaxed">
                                Catálogo exclusivo. Assine para liberar o fundamento de oferendas, fumo, bebida e ervas de culto.
                              </p>
                              <button 
                                onClick={() => setIsSubscriptionModalOpen(true)}
                                className="px-4 py-2 mt-2 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 rounded-xl text-xs font-bold transition-all"
                              >
                                Desbloquear Entidade
                              </button>
                            </div>
                         );
                      }

                      const kingdomLabels: Record<string, string> = {`;

content = content.replace(regex, newBlock);

fs.writeFileSync('src/App.tsx', content);
console.log("Entities tab locked.");
