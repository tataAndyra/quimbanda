const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Remove left over physics and oracle states
code = code.replace(/const \[buziosLayout.*?;\n/g, '');
code = code.replace(/const \[isThrowing.*?;\n/g, '');
code = code.replace(/const \[oracleResult.*?;\n/g, '');
code = code.replace(/const \[oraclePolarity.*?;\n/g, '');
code = code.replace(/const generateThrow = \(\) => \{[\s\S]*?\n  \};\n/m, '');

// 2. Refine Encruzilhada SVG to look amazing, not like a pipe.
const oldEncruzilhada = `case "encruzilhada":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* A mystical crossroads with a central fire/trident element */}
          <path d="M 5 5 L 35 35 M 5 35 L 35 5" strokeWidth={strokeWidth + 0.5} />
          {/* Inner circle of power */}
          <circle cx="20" cy="20" r="8" fill="currentColor" fillOpacity="0.1" />
          {/* Cardinal points */}
          <circle cx="10" cy="10" r="1.5" fill="currentColor" />
          <circle cx="30" cy="10" r="1.5" fill="currentColor" />
          <circle cx="10" cy="30" r="1.5" fill="currentColor" />
          <circle cx="30" cy="30" r="1.5" fill="currentColor" />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
          {/* Embellishments */}
          <path d="M 20 12 L 20 8 M 20 28 L 20 32 M 12 20 L 8 20 M 28 20 L 32 20" />
        </g>
      );`;

const newEncruzilhada = `case "encruzilhada":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* An imposing, sharp crossroads composed of tridents intersecting */}
          {/* Vertical Trident line */}
          <line x1="20" y1="4" x2="20" y2="36" strokeWidth={strokeWidth + 0.5} />
          {/* Horizontal Trident line */}
          <line x1="4" y1="20" x2="36" y2="20" strokeWidth={strokeWidth + 0.5} />
          
          {/* Top Trident Prongs */}
          <path d="M 14 12 Q 14 6 20 4 Q 26 6 26 12" />
          {/* Bottom Trident Prongs */}
          <path d="M 14 28 Q 14 34 20 36 Q 26 34 26 28" />
          {/* Left Trident Prongs */}
          <path d="M 12 14 Q 6 14 4 20 Q 6 26 12 26" />
          {/* Right Trident Prongs */}
          <path d="M 28 14 Q 34 14 36 20 Q 34 26 28 26" />
          
          {/* Center glowing node */}
          <circle cx="20" cy="20" r="3" fill="currentColor" />
          <circle cx="20" cy="20" r="6" fill="currentColor" fillOpacity="0.15" stroke="none" />
          
          {/* Corner points */}
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          <circle cx="28" cy="12" r="1.5" fill="currentColor" />
          <circle cx="12" cy="28" r="1.5" fill="currentColor" />
          <circle cx="28" cy="28" r="1.5" fill="currentColor" />
        </g>
      );`;

code = code.replace(oldEncruzilhada, newEncruzilhada);

// Improve Lira (lyre) to look completely elegant and undeniable
const oldLira = `case "lira":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* A classical Lyre (instrument) for the Kingdom of Lira */}
          {/* Base/Soundbox */}
          <path d="M 12 28 C 12 36, 28 36, 28 28 C 28 26, 26 25, 24 25 L 16 25 C 14 25, 12 26, 12 28 Z" fill="currentColor" fillOpacity="0.15" />
          {/* Left Arm */}
          <path d="M 14 26 C 10 20, 8 12, 12 6 C 14 3, 16 4, 15 7 C 14 10, 16 16, 16 25" strokeWidth={strokeWidth + 0.5} />
          {/* Right Arm */}
          <path d="M 26 26 C 30 20, 32 12, 28 6 C 26 3, 24 4, 25 7 C 26 10, 24 16, 24 25" strokeWidth={strokeWidth + 0.5} />
          {/* Crossbar */}
          <line x1="12" y1="8" x2="28" y2="8" strokeWidth={strokeWidth + 0.5} />
          {/* Strings */}
          <line x1="17" y1="8" x2="17" y2="25" strokeWidth={strokeWidth - 0.5} />
          <line x1="20" y1="8" x2="20" y2="25" strokeWidth={strokeWidth - 0.5} />
          <line x1="23" y1="8" x2="23" y2="25" strokeWidth={strokeWidth - 0.5} />
        </g>
      );`;

const newLira = `case "lira":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Highly stylized, undeniable classical Lyre (Harp) */}
          {/* Soundbox Base */}
          <path d="M 14 28 C 14 34, 26 34, 26 28 C 26 25, 23 25, 20 25 C 17 25, 14 25, 14 28 Z" fill="currentColor" fillOpacity="0.2" strokeWidth={strokeWidth + 0.5} />
          {/* Left sweeping horn / arm */}
          <path d="M 15 25 C 8 18, 10 8, 14 4 C 15 3, 17 4, 16 6 C 14 10, 17 18, 17 25" strokeWidth={strokeWidth + 0.5} />
          {/* Right sweeping horn / arm */}
          <path d="M 25 25 C 32 18, 30 8, 26 4 C 25 3, 23 4, 24 6 C 26 10, 23 18, 23 25" strokeWidth={strokeWidth + 0.5} />
          {/* Upper tie-bar / yoke */}
          <path d="M 12 7 Q 20 5 28 7" strokeWidth={strokeWidth + 0.5} />
          {/* Strings (delicate) */}
          <line x1="18" y1="6" x2="18" y2="25" strokeWidth={strokeWidth - 0.5} stroke="currentColor" opacity="0.8" />
          <line x1="20" y1="5.5" x2="20" y2="25" strokeWidth={strokeWidth - 0.5} stroke="currentColor" opacity="0.8" />
          <line x1="22" y1="6" x2="22" y2="25" strokeWidth={strokeWidth - 0.5} stroke="currentColor" opacity="0.8" />
          {/* Bottom star/decoration */}
          <circle cx="20" cy="30" r="1.5" fill="currentColor" stroke="none" />
        </g>
      );`;

code = code.replace(oldLira, newLira);

fs.writeFileSync('src/App.tsx', code);
