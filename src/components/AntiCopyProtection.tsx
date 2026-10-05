import React, { useState, useEffect } from "react";
import { ShieldAlert } from "lucide-react";

interface AntiCopyProtectionProps {
  userEmail?: string;
  subscriberId?: string;
  isAdmin?: boolean;
}

export const AntiCopyProtection: React.FC<AntiCopyProtectionProps> = ({
  userEmail = "iniciado@quimbandaypykuera.com",
  subscriberId = "QMB-777-ATIVO",
  isAdmin = false
}) => {
  const [warningMessage, setWarningMessage] = useState<string | null>(null);

  const showWarning = (msg: string) => {
    setWarningMessage(msg);
    setTimeout(() => {
      setWarningMessage(null);
    }, 3000);
  };

  useEffect(() => {
    if (isAdmin) return;

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      showWarning("O clique direito foi desativado para proteger o conteúdo sagrado.");
    };

    const handleCopyCut = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }
      e.preventDefault();
      if (e.clipboardData) {
        e.clipboardData.setData(
          "text/plain",
          "⚠️ Conteúdo protegido por Direitos Autorais e Tradição Quimbanda Ypykuera. Cópias não são permitidas."
        );
      }
      showWarning("Cópia de texto bloqueada! Todo o conteúdo é protegido.");
    };

    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    const handleSelectStart = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }
      const isCtrlOrMeta = e.ctrlKey || e.metaKey;
      if (e.key === "F12" || e.key === "PrintScreen") {
        e.preventDefault();
        showWarning("Captura e ferramentas de inspeção desativadas.");
        return;
      }
      if (isCtrlOrMeta) {
        const key = e.key.toLowerCase();
        if (key === "c" || key === "u" || key === "p" || key === "s" || key === "a" || key === "x") {
          e.preventDefault();
          showWarning(`Atalho Ctrl+${key.toUpperCase()} bloqueado pela proteção anti-cópia.`);
          return;
        }
        if (e.shiftKey && (key === "i" || key === "c" || key === "j" || key === "k" || key === "s")) {
          e.preventDefault();
          showWarning("Inspeção de elemento desativada.");
          return;
        }
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopyCut);
    document.addEventListener("cut", handleCopyCut);
    document.addEventListener("dragstart", handleDragStart);
    document.addEventListener("selectstart", handleSelectStart);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopyCut);
      document.removeEventListener("cut", handleCopyCut);
      document.removeEventListener("dragstart", handleDragStart);
      document.removeEventListener("selectstart", handleSelectStart);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isAdmin]);

  if (isAdmin) return null;

  return (
    <>
      <style>{`
        #quimbanda-app-root {
          -webkit-user-select: none !important;
          -moz-user-select: none !important;
          -ms-user-select: none !important;
          user-select: none !important;
          -webkit-touch-callout: none !important;
        }
        #quimbanda-app-root input,
        #quimbanda-app-root textarea {
          -webkit-user-select: text !important;
          -moz-user-select: text !important;
          user-select: text !important;
        }
        @media print {
          body * {
            display: none !important;
            visibility: hidden !important;
          }
          body::before {
            content: "IMPRESSÃO E EXPORTAÇÃO BLOQUEADAS — DIREITOS RESERVADOS QUIMBANDA YPYKUÉRA";
            display: block !important;
            visibility: visible !important;
            font-size: 18px;
            padding: 40px;
            text-align: center;
          }
        }
      `}</style>
      <div
        className="fixed inset-0 pointer-events-none z-50 overflow-hidden opacity-[0.035] select-none flex flex-wrap content-start justify-around p-4 gap-16 mix-blend-difference"
        aria-hidden="true"
      >
        {Array.from({ length: 24 }).map((_, index) => (
          <div
            key={index}
            className="text-xs font-mono tracking-widest text-amber-300 transform -rotate-12 uppercase whitespace-nowrap"
          >
            Quimbanda Ypykuera • {userEmail} • ID: {subscriberId}
          </div>
        ))}
      </div>

      {warningMessage && (
        <div className="fixed bottom-6 right-6 z-[9999] max-w-md bg-red-950/95 border border-red-500/80 text-red-100 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md flex items-center gap-3 animate-bounce">
          <ShieldAlert className="w-6 h-6 text-red-400 shrink-0" />
          <div className="text-xs leading-relaxed font-sans">
            <span className="font-bold text-red-300 block mb-0.5">
              Proteção Contra Cópias Ativa
            </span>
            {warningMessage}
          </div>
        </div>
      )}
    </>
  );
};
