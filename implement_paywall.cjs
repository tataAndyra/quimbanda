const fs = require('fs');

let content = fs.readFileSync('src/components/OracleReading.tsx', 'utf8');

// 1. Update imports
content = content.replace(
  /import { Sparkles.*? } from 'lucide-react';/,
  "import { Sparkles, ArrowRight, RotateCw, Dices, Flame, CheckCircle2, ShieldCheck, Compass, Lock, QrCode, Unlock } from 'lucide-react';"
);

// 2. Add state variables
const stateRegex = /const \[isThrowing, setIsThrowing\] = useState<boolean>\(false\);/;
const newState = `const [isThrowing, setIsThrowing] = useState<boolean>(false);
  const [hasSubscription, setHasSubscription] = useState<boolean>(false);
  const [showPaywall, setShowPaywall] = useState<boolean>(false);`;
content = content.replace(stateRegex, newState);

// 3. Update handleThrowNextStep
const handleRegex = /if \(currentStep > 7 \|\| isThrowing\) return;\n\n\s*setIsThrowing\(true\);/;
const newHandle = `if (currentStep > 7 || isThrowing) return;

    if (currentStep === 7 && !hasSubscription) {
      setShowPaywall(true);
      return;
    }

    setIsThrowing(true);`;
content = content.replace(handleRegex, newHandle);

// 4. Update handleRestartRitual to NOT reset subscription
// it's already not resetting it, so we don't need to change it.

// 5. Add AnimatePresence and modal below return (
const returnRegex = /return \(\n\s*<div className="max-w-4xl mx-auto space-y-8">/;
const newReturn = `return (
    <div className="max-w-4xl mx-auto space-y-8 relative">
      <AnimatePresence>
        {showPaywall && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-zinc-950 max-w-lg w-full rounded-3xl border border-red-900/50 shadow-2xl overflow-hidden relative"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-600 via-amber-500 to-red-600" />
              <div className="p-8 space-y-6">
                <div className="w-16 h-16 bg-red-950/50 rounded-full flex items-center justify-center mx-auto border border-red-900/30 shadow-inner">
                  <Lock className="w-8 h-8 text-red-500" />
                </div>
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-serif font-bold text-amber-300">Descubra sua Raiz e Ancestralidade</h2>
                  <p className="text-stone-400 text-sm leading-relaxed">
                    A 7ª Caída é o fundamento supremo do oráculo. Ela revelará seu <strong className="text-stone-200">Exu e Pombagira de Raiz</strong> e os mistérios herdados da sua linhagem.
                  </p>
                </div>
                
                <div className="bg-black p-5 rounded-2xl border border-zinc-900 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <span className="text-stone-300 font-medium font-serif">Plano Semanal Quimbanda</span>
                    <span className="text-amber-400 font-bold text-xl">R$ 15,00</span>
                  </div>
                  <ul className="space-y-3 text-xs text-stone-400">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> 7ª Caída Liberada (Raiz e Entidades)</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Leituras oraculares ilimitadas por 7 dias</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Acesso total sem anúncios ou bloqueios</li>
                  </ul>
                </div>

                <div className="space-y-3 pt-2">
                  {/* INSTRUÇÃO PARA O DESENVOLVEDOR: Substitua o onClick abaixo por um window.location.href = "SEU_LINK_MERCADO_PAGO" */}
                  <button 
                    onClick={() => {
                      // Simulação temporária de pagamento
                      setHasSubscription(true);
                      setShowPaywall(false);
                      // Dica: Para integrar de verdade, redirecione o usuário para o Mercado Pago aqui
                      // window.open('https://mpago.la/SEULINK', '_blank');
                    }}
                    className="w-full bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 text-white font-bold py-4 px-4 rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] shadow-xl"
                  >
                    <QrCode className="w-5 h-5" />
                    Pagar com Pix Agora (R$ 15)
                  </button>
                  
                  <button
                    onClick={() => setShowPaywall(false)}
                    className="w-full py-3 text-stone-500 hover:text-stone-300 text-xs font-medium transition-colors"
                  >
                    Agora não, voltar ao tabuleiro
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>`;

content = content.replace(returnRegex, newReturn);

fs.writeFileSync('src/components/OracleReading.tsx', content);
console.log("Paywall implemented");
