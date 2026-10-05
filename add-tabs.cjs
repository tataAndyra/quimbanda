const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const anchor = '{activeTab === "herbs" && (';
const herbsEndIdx = code.indexOf(anchor);

if (herbsEndIdx !== -1) {
  // Let's find the end of the herbs block
  // This is tricky using regex, we can just insert our tabs before the footer.
  const footerAnchor = '{/* Outer elegant decorative app foot margin */}';
  const footerIdx = code.indexOf(footerAnchor);
  
  if (footerIdx !== -1) {
    const tabsToInject = `
        {activeTab === "oracle" && (
          <div id="tab-oracle-reading" className="space-y-8">
            <OracleReading />
          </div>
        )}
        
        {activeTab === "entities" && (
          <div id="tab-entities" className="space-y-8">
            <div className="bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800">
              <h2 className="text-3xl font-serif text-stone-100 mb-2">Hierarquia das Entidades</h2>
              <p className="text-stone-400 mb-6">Lista de Exus e Pombagiras divididos por Reinos e Falanges.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ancestralEntities.map(ent => (
                  <div key={ent.id} className="p-4 bg-zinc-950 border border-zinc-850 rounded-xl">
                    <h4 className="text-amber-500 font-serif mb-1">{ent.name}</h4>
                    <p className="text-xs text-stone-400 mb-2">{ent.meaning}</p>
                    <p className="text-xs text-stone-300">{ent.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        
`;
    code = code.substring(0, footerIdx) + tabsToInject + code.substring(footerIdx);
    fs.writeFileSync('src/App.tsx', code);
  }
}
