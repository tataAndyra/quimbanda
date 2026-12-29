export const renderKingdomDataSymbol = (id: string, strokeWidth = 1.5) => {
  switch (id) {
    case "encruzilhada":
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
      );
    case "cruzeiro":
    case "cruzeiros":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* A majestic spiritual cross (cruzeiro das almas) */}
          <line x1="20" y1="4" x2="20" y2="36" strokeWidth={strokeWidth + 0.5} />
          <line x1="10" y1="14" x2="30" y2="14" strokeWidth={strokeWidth + 0.5} />
          <line x1="14" y1="24" x2="26" y2="24" strokeWidth={strokeWidth} />
          {/* Base of the cross */}
          <path d="M 12 36 L 28 36 L 25 32 L 15 32 Z" fill="currentColor" fillOpacity="0.15" />
          <circle cx="20" cy="14" r="2.5" fill="currentColor" />
          {/* Raios da estrela */}
          <path d="M 15 9 L 12 6 M 25 9 L 28 6 M 15 19 L 12 22 M 25 19 L 28 22" strokeWidth={strokeWidth - 0.5} />
        </g>
      );
    case "matas":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Forest / Bow and Arrow / Leaf motif */}
          {/* Bow */}
          <path d="M 10 6 C 28 8, 28 32, 10 34" strokeWidth={strokeWidth + 0.5} />
          {/* Bow string */}
          <line x1="10" y1="6" x2="10" y2="34" strokeDasharray="2 2" strokeWidth={strokeWidth - 0.5} />
          {/* Arrow */}
          <line x1="4" y1="20" x2="28" y2="20" strokeWidth={strokeWidth} />
          <polygon points="28,20 24,17 25,20 24,23" fill="currentColor" />
          {/* Leaves crossing the arrow */}
          <path d="M 14 20 Q 18 14 22 20 Q 18 26 14 20 Z" fill="currentColor" fillOpacity="0.15" />
          <path d="M 18 20 L 22 20" />
        </g>
      );
    case "cemiterio":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Tombstone / Gate of the Cemetery */}
          <path d="M 12 20 L 12 12 C 12 6, 28 6, 28 12 L 28 20" strokeWidth={strokeWidth + 0.5} />
          <path d="M 10 34 L 10 20 L 30 20 L 30 34 Z" fill="currentColor" fillOpacity="0.1" />
          <line x1="8" y1="34" x2="32" y2="34" strokeWidth={strokeWidth + 1} />
          {/* Skull in the center */}
          <path d="M 16 26 C 16 23, 24 23, 24 26 C 24 28, 23 29, 22 29 L 22 31 L 18 31 L 18 29 C 17 29, 16 28, 16 26 Z" fill="currentColor" />
          {/* Cross on tombstone */}
          <line x1="20" y1="9" x2="20" y2="15" />
          <line x1="17" y1="11" x2="23" y2="11" />
        </g>
      );
    case "almas":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Ethereal Souls / Flame of the spirits */}
          <path d="M 20 4 C 16 12, 8 16, 14 28 C 17 34, 23 34, 26 28 C 32 16, 24 12, 20 4 Z" fill="currentColor" fillOpacity="0.15" strokeWidth={strokeWidth + 0.5} />
          {/* Inner flame */}
          <path d="M 20 12 C 17 17, 14 22, 17 26 C 19 29, 21 29, 23 26 C 26 22, 23 17, 20 12 Z" fill="currentColor" />
          {/* Rising spirit orbs */}
          <circle cx="12" cy="10" r="1.5" fill="currentColor" />
          <circle cx="28" cy="14" r="1" fill="currentColor" />
          <circle cx="16" cy="6" r="1" fill="currentColor" />
        </g>
      );
    case "lira":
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
      );
    case "praia":
      return (
        <g stroke="currentColor" strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Beach / Ocean / Trident in the waves */}
          {/* Water Waves */}
          <path d="M 4 28 Q 8 24 12 28 T 20 28 T 28 28 T 36 28" strokeWidth={strokeWidth + 0.5} />
          <path d="M 4 34 Q 8 30 12 34 T 20 34 T 28 34 T 36 34" strokeWidth={strokeWidth} opacity="0.6" />
          {/* Central Trident rising from the water */}
          <line x1="20" y1="8" x2="20" y2="28" strokeWidth={strokeWidth + 0.5} />
          <path d="M 12 16 Q 12 24 20 24 Q 28 24 28 16" strokeWidth={strokeWidth + 0.5} />
          <path d="M 18 11 L 20 7 L 22 11 Z" fill="currentColor" />
          <path d="M 10 18 L 12 14 L 14 18 Z" fill="currentColor" />
          <path d="M 26 18 L 28 14 L 30 18 Z" fill="currentColor" />
        </g>
      );
    default:
      return null;
  }
};
