import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Download, Smartphone, Monitor, Share, PlusSquare, CheckCircle2, X } from "lucide-react";
import { usePWAInstall, useOnlineStatus } from "../hooks/usePWAInstall";

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) {
        setShowGuideModal(true);
      }
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      <button
        id="footer-btn-install-pwa"
        onClick={handleInstallClick}
        className="mt-3 mx-auto px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-200 inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-900 text-amber-300 border border-amber-500/40 hover:border-amber-400 shadow-md"
        title="Instalar Aplicativo Oficial Quimbanda Ypykuera no Celular (Android/iPhone) ou Programa para Windows/PC"
      >
        <Smartphone className="w-3.5 h-3.5 text-amber-400" />
        <Monitor className="w-3.5 h-3.5 text-amber-400" />
        <span>Instalar App no Celular ou Programa no Windows/PC</span>
      </button>

      {showGuideModal &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
            <div className="w-full max-w-md rounded-3xl bg-zinc-950 border-2 border-amber-500/50 p-6 sm:p-8 shadow-2xl space-y-5 relative text-left">
              <button
                onClick={() => setShowGuideModal(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-stone-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3.5">
                <img
                  src="/pwa-192x192.png"
                  alt="Quimbanda Ypykuera App"
                  className="w-14 h-14 rounded-2xl border border-amber-500/50 shadow-lg"
                />
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                    APLICATIVO OFICIAL (WINDOWS · ANDROID · IPHONE)
                  </span>
                  <h3 className="text-xl font-serif font-bold text-stone-100">
                    Instalar Quimbanda Ypykuera
                  </h3>
                </div>
              </div>

              {isInstallable ? (
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                    Clique abaixo para instalar o programa direto na Área de Trabalho do seu Windows/PC ou na tela inicial do seu celular:
                  </p>
                  <button
                    onClick={async () => {
                      await install();
                      setShowGuideModal(false);
                    }}
                    className="w-full py-3.5 px-5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black font-black text-xs uppercase tracking-wider rounded-2xl shadow-xl flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Instalar Agora</span>
                  </button>
                </div>
              ) : isIOS ? (
                <div className="space-y-3 bg-black/70 border border-zinc-800 rounded-2xl p-4 text-xs sm:text-sm text-stone-200">
                  <p className="font-bold text-amber-300">
                    Como instalar no iPhone / iPad (Safari):
                  </p>
                  <div className="flex items-start gap-2.5">
                    <Share className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      1. Toque no botão <strong>Compartilhar</strong> na barra inferior do Safari.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <PlusSquare className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      2. Role para baixo e toque em <strong>"Adicionar à Tela de Início"</strong>.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>
                      3. Toque em <strong>Adicionar</strong> — o App aparecerá na sua tela inicial!
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 bg-black/70 border border-zinc-800 rounded-2xl p-4 text-xs sm:text-sm text-stone-200">
                  <p className="font-bold text-amber-300">
                    Como instalar no Windows/PC ou Android (Chrome / Edge):
                  </p>
                  <p className="leading-relaxed">
                    1. Abra o link público do site em uma aba normal do <strong>Chrome</strong> ou <strong>Microsoft Edge</strong>.
                  </p>
                  <p className="leading-relaxed">
                    2. No canto direito da barra de endereço (ou no menu <strong>⋮</strong>), clique em <strong>"Instalar Quimbanda Ypykuera"</strong>.
                  </p>
                  <p className="leading-relaxed">
                    3. No Windows, ele cria um atalho na sua <strong>Área de Trabalho</strong> e na Barra de Tarefas e abre como um programa de computador dedicado!
                  </p>
                </div>
              )}

              <button
                onClick={() => setShowGuideModal(false)}
                className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-stone-200 cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-black shadow-2xl border border-yellow-300">
      <span className="h-2 w-2 rounded-full bg-black animate-ping" />
      <span>Modo Offline Ativo — Acervo em cache disponível</span>
    </div>
  );
};
