const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const startIdx = code.indexOf('export const renderKingdomDataSymbol =');
const endIdx = code.indexOf('};// High-fidelity vector SVG rendering', startIdx) + 2;

const newSvgFunc = `export const renderKingdomDataSymbol = (id: string, strokeWidth = 1.5) => {
  switch (id) {
    case "encruzilhada":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Perspectiva de caminhos se cruzando (X) */}
          <path d="M 6 36 C 14 26, 20 18, 20 8" strokeWidth={strokeWidth + 1} />
          <path d="M 34 36 C 26 26, 20 18, 20 8" strokeWidth={strokeWidth + 1} />
          {/* Trilhas secundárias */}
          <path d="M 12 36 C 18 28, 20 22, 20 14" opacity="0.5" />
          <path d="M 28 36 C 22 28, 20 22, 20 14" opacity="0.5" />
          {/* Ponto central */}
          <circle cx="20" cy="18" r="3" fill="currentColor" />
          {/* Seta direcional no centro */}
          <path d="M 16 10 L 20 4 L 24 10" strokeWidth={strokeWidth + 0.5} />
        </g>
      );
    case "cruzeiros":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Cruz monumental */}
          <line x1="20" y1="4" x2="20" y2="30" strokeWidth={strokeWidth + 1.5} />
          <line x1="12" y1="12" x2="28" y2="12" strokeWidth={strokeWidth + 1.5} />
          {/* Base da Cruz em degraus */}
          <path d="M 16 30 L 24 30 L 24 33 L 16 33 Z" fill="currentColor" fillOpacity="0.8" stroke="none" />
          <path d="M 12 33 L 28 33 L 28 36 L 12 36 Z" fill="currentColor" stroke="none" />
          {/* Esplendor (raios) atrás da cruz */}
          <path d="M 14 6 L 11 3 M 26 6 L 29 3 M 14 18 L 11 21 M 26 18 L 29 21" strokeWidth={strokeWidth - 0.5} opacity="0.6" />
          <circle cx="20" cy="12" r="5" strokeWidth={strokeWidth - 0.5} opacity="0.4" />
        </g>
      );
    case "matas":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Árvore / Folhagem detalhada */}
          {/* Tronco */}
          <path d="M 20 36 C 20 30, 22 24, 20 18" strokeWidth={strokeWidth + 1.5} />
          <path d="M 20 36 C 20 30, 18 24, 20 18" strokeWidth={strokeWidth + 1.5} />
          {/* Galhos */}
          <path d="M 20 26 C 14 24, 10 20, 8 16" />
          <path d="M 20 23 C 26 21, 30 18, 32 14" />
          <path d="M 20 18 C 16 14, 14 10, 14 6" />
          <path d="M 20 18 C 24 14, 26 10, 26 6" />
          {/* Folhas ao redor */}
          <circle cx="10" cy="14" r="3" fill="currentColor" fillOpacity="0.3" />
          <circle cx="30" cy="12" r="3" fill="currentColor" fillOpacity="0.3" />
          <circle cx="14" cy="4" r="3" fill="currentColor" fillOpacity="0.3" />
          <circle cx="26" cy="4" r="3" fill="currentColor" fillOpacity="0.3" />
          <circle cx="20" cy="8" r="4" fill="currentColor" fillOpacity="0.3" />
        </g>
      );
    case "cemiterio":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Lápide clássica com cruz e solo */}
          <path d="M 12 32 L 12 16 C 12 8, 28 8, 28 16 L 28 32" strokeWidth={strokeWidth + 1} fill="currentColor" fillOpacity="0.1" />
          <line x1="6" y1="32" x2="34" y2="32" strokeWidth={strokeWidth + 1} />
          {/* Cruz na lápide */}
          <line x1="20" y1="14" x2="20" y2="24" strokeWidth={strokeWidth} />
          <line x1="16" y1="18" x2="24" y2="18" strokeWidth={strokeWidth} />
          {/* Portão do cemitério em miniatura ao lado ou grade na frente */}
          <path d="M 12 32 L 12 28 M 16 32 L 16 28 M 24 32 L 24 28 M 28 32 L 28 28" opacity="0.5" />
        </g>
      );
    case "almas":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Chama espiritual / Lágrima da alma */}
          <path d="M 20 4 C 20 4, 10 16, 10 24 C 10 30, 14 34, 20 34 C 26 34, 30 30, 30 24 C 30 16, 20 4, 20 4 Z" fill="currentColor" fillOpacity="0.2" strokeWidth={strokeWidth + 0.5} />
          <path d="M 20 14 C 20 14, 14 20, 14 25 C 14 28, 17 30, 20 30 C 23 30, 26 28, 26 25 C 26 20, 20 14, 20 14 Z" fill="currentColor" fillOpacity="0.6" stroke="none" />
          {/* Brilho da alma */}
          <circle cx="20" cy="25" r="2" fill="currentColor" stroke="none" />
          <path d="M 20 34 L 20 38" strokeWidth={strokeWidth} opacity="0.5" />
        </g>
      );
    case "lira":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Lira (Instrumento clássico) */}
          {/* Base da caixa de ressonância */}
          <path d="M 14 26 C 14 32, 26 32, 26 26 C 26 22, 14 22, 14 26 Z" fill="currentColor" fillOpacity="0.3" strokeWidth={strokeWidth + 0.5} />
          {/* Hastes laterais */}
          <path d="M 14 24 C 10 18, 10 8, 12 4 C 13 2, 16 4, 15 6 C 13 10, 16 16, 17 22" strokeWidth={strokeWidth + 0.5} />
          <path d="M 26 24 C 30 18, 30 8, 28 4 C 27 2, 24 4, 25 6 C 27 10, 24 16, 23 22" strokeWidth={strokeWidth + 0.5} />
          {/* Barra superior (Canga) */}
          <line x1="12" y1="8" x2="28" y2="8" strokeWidth={strokeWidth} />
          {/* Cordas */}
          <line x1="17" y1="8" x2="17" y2="23" strokeWidth={strokeWidth - 0.75} />
          <line x1="20" y1="8" x2="20" y2="23" strokeWidth={strokeWidth - 0.75} />
          <line x1="23" y1="8" x2="23" y2="23" strokeWidth={strokeWidth - 0.75} />
        </g>
      );
    case "praia":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Ondas do mar e elementos da praia */}
          {/* Onda grande */}
          <path d="M 4 22 C 10 16, 14 16, 20 22 C 26 28, 30 28, 36 22" strokeWidth={strokeWidth + 1} />
          <path d="M 4 30 C 10 24, 14 24, 20 30 C 26 36, 30 36, 36 30" strokeWidth={strokeWidth + 1} opacity="0.6" />
          {/* Espuma / Cristas da onda */}
          <circle cx="12" cy="18" r="1.5" fill="currentColor" />
          <circle cx="28" cy="26" r="1.5" fill="currentColor" opacity="0.6" />
          {/* Concha no fundo */}
          <path d="M 18 10 C 14 10, 14 14, 20 16 C 26 14, 26 10, 22 10 Z" fill="currentColor" fillOpacity="0.4" />
          <path d="M 18 10 L 20 16 L 22 10" strokeWidth={strokeWidth - 0.5} />
        </g>
      );
    default:
      return null;
  }
};`

if (startIdx !== -1) {
  code = code.substring(0, startIdx) + newSvgFunc + code.substring(endIdx - 1);
  fs.writeFileSync('src/App.tsx', code);
}
