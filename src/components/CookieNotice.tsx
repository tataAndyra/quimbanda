import { useState } from "react";
import { X } from "lucide-react";

const CHAVE = "qmb_cookie_notice_v1";

export function CookieNotice({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const [visivel, setVisivel] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(CHAVE);
    } catch {
      return true;
    }
  });

  if (!visivel) return null;

  const aceitar = () => {
    try {
      localStorage.setItem(CHAVE, "1");
    } catch {}
    setVisivel(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4" role="region" aria-label="Aviso de cookies e memória do navegador">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 rounded-2xl border border-red-500/50 bg-black/95 p-4 shadow-2xl sm:flex-row sm:p-5">
        <button
          type="button"
          onClick={aceitar}
          aria-label="Fechar aviso"
          className="order-3 shrink-0 cursor-pointer rounded-full border border-stone-700 p-1.5 text-stone-400 transition hover:border-red-400 hover:text-white sm:order-none"
        >
          <X size={16} />
        </button>
        <p className="flex-1 text-center text-sm leading-relaxed text-stone-300 sm:text-left">
          <strong className="text-white">Cookies e memória do navegador:</strong> este site guarda informações no seu
          aparelho, na memória do navegador, só para lembrar o seu plano e funcionar offline. Não usamos cookies de
          publicidade.{" "}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="cursor-pointer font-semibold text-amber-200 underline underline-offset-2 hover:text-amber-100"
          >
            Privacidade e LGPD
          </button>
        </p>
        <button
          type="button"
          onClick={aceitar}
          className="shrink-0 cursor-pointer border border-red-500/70 bg-red-950/80 px-6 py-2.5 font-serif text-[11px] font-bold uppercase tracking-[.24em] text-red-100 transition hover:bg-red-900/80 hover:text-white"
        >
          Entendi
        </button>
      </div>
    </div>
  );
}
