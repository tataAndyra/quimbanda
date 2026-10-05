const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Set default subscription to inactive
const subInitRegex = /status: "active",\n\s*plan: "semanal",\n\s*planName: "Plano Semanal \(Acesso Ativo\)",/;
const newSubInit = `status: "inactive",
      plan: "free",
      planName: "Acesso Gratuito (Limitado)",`;
content = content.replace(subInitRegex, newSubInit);

// 2. We need to add the Lock icon import if it's not there, but it's already there in App.tsx!

// 3. Update the left sidebar mapping to check for locks
const mapRegex = /\{filteredHerbs\.map\(\(h\) => \(\n\s*<button\n\s*key=\{h\.id\}\n\s*onClick=\{.*?\}\n\s*className=\{.*?\n.*?\n.*?\n.*?\n.*?\n.*?<\/button>\n\s*\)\)}/s;

const newMap = `{filteredHerbs.map((h) => {
                      const isFree = ["aroeira", "arruda", "alecrim"].includes(h.id);
                      const isLocked = subscription.status !== "active" && !isFree;
                      return (
                      <button
                        key={h.id}
                        onClick={() => {
                          if (isLocked) {
                            setIsSubscriptionModalOpen(true);
                          } else {
                            setSelectedHerbId(h.id);
                          }
                        }}
                        className={\`w-full text-left p-3 rounded-lg border transition-all cursor-pointer flex flex-col justify-between \${selectedHerbId === h.id ? "bg-amber-500/10 border-amber-500/40 text-amber-300" : "bg-zinc-950 border-zinc-900 hover:bg-zinc-800 text-stone-300"} \${isLocked ? "opacity-70" : ""}\`}
                      >
                        <div className="flex justify-between items-start w-full gap-1">
                          <strong className="text-xs font-serif leading-tight flex items-center gap-1.5">
                            {isLocked && <Lock className="w-3 h-3 text-red-400" />}
                            {h.nomePopular}
                          </strong>
                          <span className={\`text-[8.5px] px-1 py-0.2 rounded uppercase font-mono tracking-tight shrink-0 h-fit \${
                            h.classificacaoEnergia === "Planta Quente" ? "bg-red-500/10 border border-red-500/25 text-red-300" : 
                            h.classificacaoEnergia === "Planta Morna" ? "bg-yellow-500/10 border border-yellow-500/25 text-yellow-300" : 
                            "bg-cyan-500/10 border border-cyan-500/25 text-cyan-300"
                          }\`}>{h.classificacaoEnergia.split(" ")[1]}</span>
                        </div>
                        <span className="text-[10px] text-stone-500 italic mt-1 font-mono line-clamp-1">{h.nomeCientifico}</span>
                      </button>
                    )})}`;
content = content.replace(mapRegex, newMap);

fs.writeFileSync('src/App.tsx', content);
console.log("App.tsx freemium logic updated.");
