import React from 'react';

interface KingdomCaidaBlock {
  key: string;
  value: string;
}

interface KingdomCaidaBlockGridProps {
  items: KingdomCaidaBlock[];
  isPositive: boolean;
  isSpiritual: boolean;
}

export const KingdomCaidaBlockGrid: React.FC<KingdomCaidaBlockGridProps> = ({
  items,
  isPositive,
  isSpiritual,
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
    {items.map((item) => {
      const key = item.key.toLowerCase();
      const positiveBlock =
        key.includes('positivo') ||
        key.includes('previsão positiva') ||
        key.includes('maioral +') ||
        key.includes('vitória');
      const negativeBlock =
        key.includes('negativo') ||
        key.includes('previsão negativa') ||
        key.includes('maioral −') ||
        key.includes('maioral -') ||
        key.includes('derrota');
      const coinCaraBlock = key.includes('cara');
      const coinCoroaBlock = key.includes('coroa');
      const isCurrentActive =
        (positiveBlock && isPositive) ||
        (negativeBlock && !isPositive) ||
        (coinCaraBlock && isSpiritual) ||
        (coinCoroaBlock && !isSpiritual);

      let colorClass = 'text-stone-300 border-zinc-800';
      if (positiveBlock) {
        colorClass = isPositive
          ? 'text-emerald-300 border-emerald-500/60 bg-emerald-950/40'
          : 'text-stone-400 border-zinc-800 opacity-60';
      } else if (negativeBlock) {
        colorClass = !isPositive
          ? 'text-red-300 border-red-500/60 bg-red-950/40'
          : 'text-stone-400 border-zinc-800 opacity-60';
      } else if (coinCaraBlock) {
        colorClass = isSpiritual
          ? 'text-purple-300 border-purple-500/60 bg-purple-950/40'
          : 'text-stone-400 border-zinc-800 opacity-60';
      } else if (coinCoroaBlock) {
        colorClass = !isSpiritual
          ? 'text-amber-300 border-amber-500/60 bg-amber-950/40'
          : 'text-stone-400 border-zinc-800 opacity-60';
      } else if (key.includes('conselho') || key.includes('como vencer')) {
        colorClass = 'text-sky-300 border-sky-800/60 bg-sky-950/30';
      } else if (key.includes('núcleo')) {
        colorClass = 'text-stone-100 border-zinc-700 bg-zinc-900/60 md:col-span-2';
      } else if (
        key.includes('previsão') ||
        key.includes('tendência') ||
        key.includes('o que pode mudar')
      ) {
        colorClass = 'text-sky-200 border-sky-900/60 bg-sky-950/20';
      }

      return (
        <article
          key={item.key}
          className={`text-xs md:text-sm font-sans p-3 rounded-xl border flex flex-col gap-2 ${colorClass} ${
            isCurrentActive ? 'ring-1 ring-amber-500/50 shadow-sm' : ''
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h5 className="uppercase text-[10px] md:text-[11px] tracking-wider font-bold">
              {item.key}
            </h5>
            {isCurrentActive && (
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 font-bold uppercase whitespace-nowrap">
                Ativo na mesa
              </span>
            )}
          </div>
          <p className="leading-relaxed">{item.value}</p>
        </article>
      );
    })}
  </div>
);
