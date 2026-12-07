import React, { useState, useEffect } from "react";
import { OracleReading } from "./components/OracleReading";
import { FlamingSevenStar } from "./components/FlamingSevenStar";
import { AntiCopyProtection } from "./components/AntiCopyProtection";
import { SubscriptionModal, SubscriptionState } from "./components/SubscriptionModal";
import { LunarMagicSection } from "./components/LunarMagicSection";
import { Moon3D } from "./components/Moon3D";
import { EmbersCanvas } from "./components/EmbersCanvas";
import { JogoView } from "./components/JogoView";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen, Compass, Moon, Volume2, Award,
  ShieldCheck, Heart, Coins, Trees, Activity, Trophy,
  Calendar, Search, Filter, RotateCw, History, Trash2,
  CalendarDays, ChevronRight, Info, Clock, BookMarked,
  Leaf, Download, Map, Mountain, Droplets, Wind, Users,
  QrCode, Zap, Lock, CreditCard, Dices, CheckCircle2, Copy
} from "lucide-react";
import { TataConsultationStudio } from "./components/TataConsultationStudio";
import { historyChapters } from "./data/history";
import { 
  kingdoms as kingdomsData, 
  KingdomData, 
  kingdomsTreatiseIntro, 
  kingdomsEditorialRules, 
  kingdomCombinations21, 
  readingOrderGuide, 
  KingdomCombination 
} from "./data/kingdoms";
import { herbsData, Herb } from "./data/herbs";
import { dictionaryData } from "./data/languages";
import { oracleKingdoms, caidasDefinitions, CastResult, generateReading, OracleKingdom, getKingdomCombinationByKeys, normalizeKingdomKey } from "./data/oracle";
import { entities as ancestralEntities } from "./data/entities";
import { Chapter, PastReading, DictionaryEntry } from "./types";

export const kingdomsInCircle = [
  { id: "praia", name: "Reino da Praia", color: "#06b6d4", bg: "rgba(6,182,212,0.15)" },
  { id: "almas", name: "Reino das Almas", color: "#cbd5e1", bg: "rgba(203,213,225,0.15)" },
  { id: "cruzeiro", name: "Reino dos Cruzeiros", color: "#a855f7", bg: "rgba(168,85,247,0.15)" },
  { id: "encruzilhada", name: "Reino das Encruzilhadas", color: "#ef4444", bg: "rgba(239,68,68,0.15)" },
  { id: "lira", name: "Reino da Lira", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" },
  { id: "matas", name: "Reino das Matas", color: "#22c55e", bg: "rgba(34,197,94,0.15)" },
  { id: "cemiterio", name: "Reino do Cemitério", color: "#94a3b8", bg: "rgba(148,163,184,0.15)" }
];

// Resolves which segment index a point belongs to
export const getSectorIndex = (x: number, y: number): number => {
  const angle = Math.atan2(y, x);
  let bestIdx = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < 7; i++) {
    const alpha = Math.PI / 2 + (i - 3) * ((2 * Math.PI) / 7);
    const diff = Math.abs(Math.atan2(Math.sin(angle - alpha), Math.cos(angle - alpha)));
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return bestIdx;
};

// Renders a mystical high-fidelity vector symbol of Quimbanda kingdoms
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
          {/* Aura rays */}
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

// High-fidelity vector SVG rendering of extremely realistic geomancy pieces
const renderVectorPiece = (type: "dente" | "moeda" | "buzio" | "semente", isOpen: boolean) => {
  switch (type) {
    case "dente":
      if (isOpen) {
        // Active Dente: Sharp ivory tusk with glowing red/orange fire runes
        return (
          <svg width="28" height="38" viewBox="0 0 28 38" className="overflow-visible filter drop-shadow-[0_4px_10px_rgba(239,68,68,0.5)]">
            {/* Curved tusk path */}
            <path d="M 6 4 C 10 10, 22 24, 20 34 C 18 36, 12 36, 10 32 C 8 26, 4 12, 6 4 Z" fill="url(#ivoryTuskGrad)" stroke="#fca5a5" strokeWidth="1" />
            {/* Glowing fire rune on tusk */}
            <path d="M 11 16 L 15 20 M 15 20 L 11 24 M 13 16 L 13 24 M 16 18 L 12 22" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" className="animate-pulse" />
            <path d="M 6 4 Q 10 16 11 28" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="1.5" fill="none" />
            <defs>
              <linearGradient id="ivoryTuskGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="40%" stopColor="#fef08a" />
                <stop offset="100%" stopColor="#ca8a04" />
              </linearGradient>
            </defs>
          </svg>
        );
      } else {
        // Passive Dente: Dark, bone-colored curved tusk with charcoal markings
        return (
          <svg width="28" height="38" viewBox="0 0 28 38" className="overflow-visible filter drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)]">
            <path d="M 6 4 C 10 10, 22 24, 20 34 C 18 36, 12 36, 10 32 C 8 26, 4 12, 6 4 Z" fill="url(#darkTuskGrad)" stroke="#4b5563" strokeWidth="0.8" />
            <path d="M 12 18 Q 15 22 13 26" stroke="#1f2937" strokeWidth="1" fill="none" strokeDasharray="2 2" />
            <path d="M 6 4 Q 10 16 11 28" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1.2" fill="none" />
            <defs>
              <linearGradient id="darkTuskGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4b5563" />
                <stop offset="50%" stopColor="#1f2937" />
                <stop offset="100%" stopColor="#111827" />
              </linearGradient>
            </defs>
          </svg>
        );
      }

    case "moeda":
      if (isOpen) {
        // Active Moeda de Prata: Bright shiny silver coin with wind swirls and glowing cyan highlights
        return (
          <svg width="30" height="30" viewBox="0 0 30 30" className="overflow-visible filter drop-shadow-[0_4px_10px_rgba(6,182,212,0.5)]">
            <circle cx="15" cy="15" r="14" fill="url(#silverCoinGrad)" stroke="#22d3ee" strokeWidth="1" />
            <circle cx="15" cy="15" r="11" fill="none" stroke="rgba(34, 211, 238, 0.4)" strokeWidth="0.8" strokeDasharray="3 2" />
            {/* Wind symbol/swirl inside */}
            <path d="M 9 12 Q 13 12 15 15 T 21 15 M 10 18 Q 14 18 16 15" fill="none" stroke="#22d3ee" strokeWidth="1.2" strokeLinecap="round" className="animate-pulse" />
            <ellipse cx="11" cy="11" rx="5" ry="2" fill="none" stroke="rgba(255, 255, 255, 0.6)" transform="rotate(-30 11 11)" />
            <defs>
              <radialGradient id="silverCoinGrad" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#64748b" />
              </radialGradient>
            </defs>
          </svg>
        );
      } else {
        // Passive Moeda de Prata: Aged, tarnished silver coin with dark patina
        return (
          <svg width="30" height="30" viewBox="0 0 30 30" className="overflow-visible filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.7)]">
            <circle cx="15" cy="15" r="14" fill="url(#tarnishedCoinGrad)" stroke="#374151" strokeWidth="0.8" />
            <circle cx="15" cy="15" r="11" fill="none" stroke="rgba(75, 85, 99, 0.3)" strokeWidth="0.8" />
            <path d="M 10 15 H 20 M 15 10 V 20" fill="none" stroke="#1f2937" strokeWidth="1" />
            <defs>
              <radialGradient id="tarnishedCoinGrad" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#9ca3af" />
                <stop offset="60%" stopColor="#4b5563" />
                <stop offset="100%" stopColor="#1f2937" />
              </radialGradient>
            </defs>
          </svg>
        );
      }

    case "buzio":
      if (isOpen) {
        // Active Búzio Negro (Água): Split open black cowrie with glowing deep-blue heart/pearl
        return (
          <svg width="24" height="32" viewBox="0 0 24 32" className="overflow-visible filter drop-shadow-[0_4px_10px_rgba(59,130,246,0.6)]">
            <ellipse cx="12" cy="16" rx="10.5" ry="14.5" fill="#030712" stroke="#1d4ed8" strokeWidth="1" />
            <path d="M 5 6 C 2 11, 2 21, 5 26 C 8 29.5, 16 29.5, 19 26 C 22 21, 22 11, 19 6 C 16 3, 8 3, 5 6 Z" fill="url(#obsidianBlueGrad)" stroke="#1e1b4b" strokeWidth="1" />
            {/* Glowing blue slit with core */}
            <path d="M 10 5.5 C 11.5 7.5, 11.5 24.5, 10 26.5 Q 11.5 24.5, 10 5.5" fill="url(#blueGlazeGrad)" />
            <path d="M 14 5.5 C 12.5 7.5, 12.5 24.5, 14 26.5 Q 12.5 24.5, 14 5.5" fill="url(#blueGlazeGrad)" />
            {/* Teeth */}
            <path d="M 8.5 8.5 h 1.5 M 8.5 12.5 h 1.5 M 8.5 16.5 h 1.5 M 8.5 20.5 h 1.5 M 8.5 23.5 h 1.5" stroke="#3b82f6" strokeWidth="0.8" />
            <path d="M 14 8.5 h 1.5 M 14 12.5 h 1.5 M 14 16.5 h 1.5 M 14 20.5 h 1.5 M 14 23.5 h 1.5" stroke="#3b82f6" strokeWidth="0.8" />
            <line x1="12" y1="5" x2="12" y2="27" stroke="#172554" strokeWidth="1" />
            <defs>
              <radialGradient id="obsidianBlueGrad" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#1e3a8a" />
                <stop offset="40%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#020617" />
              </radialGradient>
              <linearGradient id="blueGlazeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1d4ed8" />
                <stop offset="50%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>
          </svg>
        );
      } else {
        // Passive Búzio Negro: Safe closed dark-purple obsidian back
        return (
          <svg width="24" height="32" viewBox="0 0 24 32" className="overflow-visible filter drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
            <ellipse cx="12" cy="16" rx="10.5" ry="14.5" fill="#02010a" stroke="#1f1a3a" strokeWidth="0.8" />
            <path d="M 5 6 C 2 11, 2 21, 5 26 C 8 29.5, 16 29.5, 19 26 C 22 21, 22 11, 19 6 C 16 3, 8 3, 5 6 Z" fill="url(#closedBuzioGrad)" stroke="#090514" strokeWidth="1" />
            <path d="M 8.5 6 Q 6 15 8.5 24" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <defs>
              <radialGradient id="closedBuzioGrad" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#312e81" />
                <stop offset="35%" stopColor="#0f0b29" />
                <stop offset="100%" stopColor="#02010a" />
              </radialGradient>
            </defs>
          </svg>
        );
      }

    case "semente":
      if (isOpen) {
        // Active Semente de Sucumã (Terra): Wooden nut cracked open with glowing golden roots/sprouts
        return (
          <svg width="28" height="28" viewBox="0 0 28 28" className="overflow-visible filter drop-shadow-[0_4px_10px_rgba(245,158,11,0.5)]">
            <circle cx="14" cy="14" r="13" fill="url(#activeSementeGrad)" stroke="#d97706" strokeWidth="1" />
            {/* Crack lines showing internal golden energy */}
            <path d="M 14 3 C 12 10, 16 18, 14 25 M 6 14 C 11 12, 18 16, 22 14" fill="none" stroke="#f59e0b" strokeWidth="1.8" className="animate-pulse" />
            <circle cx="14" cy="14" r="3" fill="#f59e0b" className="animate-ping" style={{ animationDuration: "3s" }} />
            <defs>
              <radialGradient id="activeSementeGrad" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="60%" stopColor="#78350f" />
                <stop offset="100%" stopColor="#451a03" />
              </radialGradient>
            </defs>
          </svg>
        );
      } else {
        // Passive Semente de Sucumã: Matte dark brown wooden ball
        return (
          <svg width="28" height="28" viewBox="0 0 28 28" className="overflow-visible filter drop-shadow-[0_2px_5px_rgba(0,0,0,0.7)]">
            <circle cx="14" cy="14" r="13" fill="url(#passiveSementeGrad)" stroke="#451a03" strokeWidth="0.8" />
            {/* Textured spots */}
            <circle cx="9" cy="10" r="1" fill="#1c0d02" />
            <circle cx="18" cy="16" r="1" fill="#1c0d02" />
            <ellipse cx="11" cy="18" rx="2" ry="1" fill="none" stroke="#271102" strokeWidth="0.5" />
            <defs>
              <radialGradient id="passiveSementeGrad" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#78350f" />
                <stop offset="70%" stopColor="#451a03" />
                <stop offset="100%" stopColor="#1c0d02" />
              </radialGradient>
            </defs>
          </svg>
        );
      }
    default:
      return null;
  }
};

const getKingdomDataInterpretation = () => {};

import { AdminAccessModal } from './components/AdminAccessModal';
import { AdminBookPdfModal } from './components/AdminBookPdfModal';
import { SymbologySection } from './components/SymbologySection';
import { PriesthoodAttendanceSection } from './components/PriesthoodAttendanceSection';
import { PWAInstallButton, OfflineIndicator } from './components/PWAInstallButton';
import { applyDynamicSeoForTab } from './utils/seoEngine';
import {
  verifySubscriptionSignature,
  computeSubscriptionSignature,
  getPlanPermissions,
} from './utils/licenseManager';

export default function App() {
  // Subscription & Paywall State
  const [subscription, setSubscription] = useState<SubscriptionState>(() => {
    try {
      const saved = localStorage.getItem("quimbanda_subscription");
      if (saved) {
        const parsed = JSON.parse(saved);
        // Validação V5 estrita: derruba 100% das chaves e sessões antigas (V1/V2/V3/V4) ou objetos sem chave V5 autêntica
        if (verifySubscriptionSignature(parsed)) {
          return parsed;
        }
        localStorage.removeItem("quimbanda_subscription");
      }
    } catch (e) {}
    return {
      status: "inactive",
      plan: "free",
      planName: "Acesso Gratuito (Limitado)",
      expiresAt: new Date().toISOString(),
      userEmail: "",
      subscriberId: "GRATIS",
    };
  });

  const isSubscribed = verifySubscriptionSignature(subscription);
  const isAdmin = isSubscribed && subscription.plan === "master";
  const planPermissions = getPlanPermissions(subscription);

  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isBookPdfModalOpen, setIsBookPdfModalOpen] = useState(false);
  const [adminClickCount, setAdminClickCount] = useState(0);
  const [adminCopyToast, setAdminCopyToast] = useState<string | null>(null);

  const handleAdminCopy = (text: string, label: string = "Texto copiado com sucesso!") => {
    navigator.clipboard.writeText(text);
    setAdminCopyToast(label);
    setTimeout(() => setAdminCopyToast(null), 2800);
  };

  const handleAdminTrigger = () => {
    const newCount = adminClickCount + 1;
    if (newCount >= 7) {
      setIsAdminModalOpen(true);
      setAdminClickCount(0);
    } else {
      setAdminClickCount(newCount);
    }
  };

  const updateSubscription = (newSub: SubscriptionState) => {
    if (newSub.status === "active" && verifySubscriptionSignature(newSub)) {
      setSubscription(newSub);
      try {
        localStorage.setItem("quimbanda_subscription", JSON.stringify(newSub));
      } catch (e) {}
    } else {
      const freeState: SubscriptionState = {
        status: "inactive",
        plan: "free",
        planName: "Acesso Gratuito (Limitado)",
        expiresAt: new Date().toISOString(),
        userEmail: "",
        subscriberId: "GRATIS",
      };
      setSubscription(freeState);
      try {
        localStorage.removeItem("quimbanda_subscription");
      } catch (e) {}
    }
  };

  // Periodic integrity & expiration check
  useEffect(() => {
    const checkIntegrity = () => {
      try {
        const saved = localStorage.getItem("quimbanda_subscription");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (!verifySubscriptionSignature(parsed)) {
            localStorage.removeItem("quimbanda_subscription");
            setSubscription({
              status: "inactive",
              plan: "free",
              planName: "Acesso Gratuito (Limitado)",
              expiresAt: new Date().toISOString(),
              userEmail: "",
              subscriberId: "GRATIS",
            });
          }
        } else if (subscription.status === "active" && !verifySubscriptionSignature(subscription)) {
          setSubscription({
            status: "inactive",
            plan: "free",
            planName: "Acesso Gratuito (Limitado)",
            expiresAt: new Date().toISOString(),
            userEmail: "",
            subscriberId: "GRATIS",
          });
        }
      } catch (e) {}
    };
    window.addEventListener("storage", checkIntegrity);
    window.addEventListener("focus", checkIntegrity);
    const timer = setInterval(checkIntegrity, 15000);
    return () => {
      window.removeEventListener("storage", checkIntegrity);
      window.removeEventListener("focus", checkIntegrity);
      clearInterval(timer);
    };
  }, [subscription]);

  // Master Cloud Sync System: Nuvem Ka'auna
  const [isCloudSyncing, setIsCloudSyncing] = useState(false);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<"idle" | "success" | "error">("idle");

  const syncAllDataWithCloud = async () => {
    setIsCloudSyncing(true);
    try {
      const res = await fetch("/api/sync/bulk-get");
      const result = await res.json();
      if (!result.success || !result.data) {
        throw new Error("Erro na resposta da nuvem");
      }

      const cloudData = result.data;
      const localUpdates: Record<string, any> = {};

      // 1. Sincronizar Configurações do Sacerdócio (custom texts, bios, whatsapps, photos)
      const priesthoodKey = "qmb_priesthood_attendance_v3";
      const cloudPriesthood = cloudData[priesthoodKey];
      const localPriesthoodRaw = localStorage.getItem(priesthoodKey);
      const localPriesthood = localPriesthoodRaw ? JSON.parse(localPriesthoodRaw) : null;
      if (cloudPriesthood) {
        localStorage.setItem(priesthoodKey, JSON.stringify(cloudPriesthood));
      } else if (localPriesthood) {
        localUpdates[priesthoodKey] = localPriesthood;
      }

      // 2. Sincronizar Consultas do Tata (Mesclagem Inteligente de Prontuários por ID)
      const consultationsKey = "ypykuera-tata-consultations";
      const cloudConsultations: any[] = cloudData[consultationsKey] || [];
      const localConsultationsRaw = localStorage.getItem(consultationsKey);
      const localConsultations: any[] = localConsultationsRaw ? JSON.parse(localConsultationsRaw) : [];

      const mergedConsultationsMap = new window.Map<string, any>();
      localConsultations.forEach(c => {
        if (c && c.id) mergedConsultationsMap.set(c.id, c);
      });
      cloudConsultations.forEach(cc => {
        if (cc && cc.id) {
          const existing = mergedConsultationsMap.get(cc.id);
          if (!existing || new Date(cc.timestamp || 0) > new Date(existing.timestamp || 0)) {
            mergedConsultationsMap.set(cc.id, cc);
          }
        }
      });
      const mergedConsultations = Array.from(mergedConsultationsMap.values())
        .sort((a: any, b: any) => new Date(b.timestamp || 0).getTime() - new Date(a.timestamp || 0).getTime());

      localStorage.setItem(consultationsKey, JSON.stringify(mergedConsultations));
      localUpdates[consultationsKey] = mergedConsultations;

      // 3. Sincronizar Histórico de Leituras Salvas (Para estudo / visitantes)
      const readingsKey = "ypykuera-readings";
      const cloudReadings: any[] = cloudData[readingsKey] || [];
      const localReadingsRaw = localStorage.getItem(readingsKey);
      const localReadings: any[] = localReadingsRaw ? JSON.parse(localReadingsRaw) : [];
      const mergedReadingsMap = new window.Map<string, any>();
      localReadings.forEach(r => { if (r && r.timestamp) mergedReadingsMap.set(r.timestamp, r); });
      cloudReadings.forEach(cr => { if (cr && cr.timestamp) mergedReadingsMap.set(cr.timestamp, cr); });
      const mergedReadings = Array.from(mergedReadingsMap.values())
        .sort((a: any, b: any) => new Date(b.timestamp || 0).getTime() - new Date(a.timestamp || 0).getTime());
      localStorage.setItem(readingsKey, JSON.stringify(mergedReadings));
      setPastReadings(mergedReadings);
      localUpdates[readingsKey] = mergedReadings;

      // 4. Sincronizar Chaves de Clientes Geradas pelo Tata (Admin)
      const licensesKey = "qmb_issued_licenses_v5";
      const cloudLicenses: any[] = cloudData[licensesKey] || [];
      const localLicensesRaw = localStorage.getItem(licensesKey);
      const localLicenses: any[] = localLicensesRaw ? JSON.parse(localLicensesRaw) : [];
      const mergedLicensesMap = new window.Map<string, any>();
      localLicenses.forEach(l => { if (l && l.id) mergedLicensesMap.set(l.id, l); });
      cloudLicenses.forEach(cl => { if (cl && cl.id) mergedLicensesMap.set(cl.id, cl); });
      const mergedLicenses = Array.from(mergedLicensesMap.values());
      localStorage.setItem(licensesKey, JSON.stringify(mergedLicenses));
      localUpdates[licensesKey] = mergedLicenses;

      // 5. Sincronizar Chaves Revogadas
      const revokedKey = "qmb_revoked_licenses_v5";
      const cloudRevoked: any[] = cloudData[revokedKey] || [];
      const localRevokedRaw = localStorage.getItem(revokedKey);
      const localRevoked: any[] = localRevokedRaw ? JSON.parse(localRevokedRaw) : [];
      const mergedRevoked = Array.from(new Set([...localRevoked, ...cloudRevoked]));
      localStorage.setItem(revokedKey, JSON.stringify(mergedRevoked));
      localUpdates[revokedKey] = mergedRevoked;

      // Se houver atualizações locais pendentes ou novos dados fundidos, envia de volta para atualizar o servidor
      if (Object.keys(localUpdates).length > 0) {
        await fetch("/api/sync/bulk-save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(localUpdates)
        });
      }

      setCloudSyncStatus("success");
      window.dispatchEvent(new CustomEvent("ka-auna-sync-complete"));
      setTimeout(() => setCloudSyncStatus("idle"), 4000);
    } catch (err) {
      console.error("Erro na sincronizacao Ka'auna Cloud:", err);
      setCloudSyncStatus("error");
      setTimeout(() => setCloudSyncStatus("idle"), 4000);
    } finally {
      setIsCloudSyncing(false);
    }
  };

  // Sincroniza dados com a nuvem automaticamente na inicialização da página
  useEffect(() => {
    syncAllDataWithCloud();
  }, []);

  const [welcomeBanner, setWelcomeBanner] = useState<string | null>(null);

  // URL parameter cleanup (No automatic URL bypass without email + key authentication)
  useEffect(() => {
    document.title = "Tratado Quimbanda Ypykuera — Oráculo & Grimório da Família Ka'auna";
    try {
      const params = new URLSearchParams(window.location.search);
      const hasParams = Array.from(params.keys()).length > 0;

      if (hasParams) {
        // Clean up URL parameters without granting unauthorized access
        const cleanUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
      }
    } catch (err) {
      console.error("Erro ao limpar parâmetros da URL:", err);
    }
  }, []);

  // Navigation State (supports deep-linking via ?secao= for SEO sitemap URLs)
  const [activeTab, setActiveTab] = useState<"inicio" | "jogo" | "book" | "kingdoms" | "symbology" | "oracle" | "geomancy" | "lunar" | "tupi" | "herbs" | "entities" | "priesthood" | "tata">(() => {
    if (typeof window !== "undefined") {
      const secao = new URLSearchParams(window.location.search).get("secao") || "";
      if (secao.includes("consulta") || secao.includes("tata") || secao.includes("rosa")) return "priesthood";
      if (secao.includes("oraculo")) return "oracle";
      if (secao.includes("reino")) return "kingdoms";
      if (secao.includes("lua") || secao.includes("astro")) return "lunar";
      if (secao.includes("erva")) return "herbs";
      if (secao.includes("entidade") || secao.includes("exu")) return "entities";
      if (secao.includes("simbologia") || secao.includes("ponto")) return "symbology";
      if (secao.includes("tupi") || secao.includes("lingua")) return "tupi";
    }
    return "inicio";
  });

  useEffect(() => {
    applyDynamicSeoForTab(activeTab);
  }, [activeTab]);
  const [oracleMode, setOracleMode] = useState<'ritual' | 'study' | 'interactive' | 'tata-consultation'>('ritual');
  const [selectedEntityId, setSelectedEntityId] = useState<string>("exu-rei-7-encruzilhadas");
  const [entitySearchQuery, setEntitySearchQuery] = useState<string>("");
  const [entityTypeFilter, setEntityTypeFilter] = useState<"all" | "exu" | "pombagira">("all");
  const [entityKingdomDataFilter, setEntityKingdomDataFilter] = useState<string>("all");
  const [kingdomSearch, setKingdomDataSearch] = useState<string>("all");
  const [comboK1, setComboK1] = useState<string>("encruzilhada");
  const [comboK2, setComboK2] = useState<string>("lira");
  const [comboFilter, setComboFilter] = useState<string>("");

  const showKingdomDataDetails = (kingId: string) => {
    if (!isSubscribed && kingId !== "encruzilhada") {
      setIsSubscriptionModalOpen(true);
      return;
    }
    setKingdomDataSearch(kingId);
    setActiveTab("kingdoms");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHerbClick = (herbName: string) => {
    const normName = herbName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const match = herbsData.find(h => {
      const hId = h.id.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const hPop = h.nomePopular.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return hId.includes(normName) || hPop.includes(normName) || normName.includes(hId) || normName.includes(hPop);
    });
    if (match) {
      setSelectedHerbLetter(match.letra);
      setSelectedHerbId(match.id);
      setActiveTab("herbs");
    } else {
      setSelectedHerbLetter("all");
      setActiveTab("herbs");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Herbs Encyclopedia State
  const [selectedHerbId, setSelectedHerbId] = useState<string>("aroeira");
  const [herbSearch, setHerbSearch] = useState<string>("");
  const [selectedHerbLetter, setSelectedHerbLetter] = useState<string>("all");
  const [herbEnergyFilter, setHerbEnergyFilter] = useState<string>("all");

  // Herbs data computations
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const lettersWithHerbs = new Set(herbsData.map(h => h.letra));

  const filteredHerbs = herbsData.filter((herb) => {
    const matchesSearch = 
      herb.nomePopular.toLowerCase().includes(herbSearch.toLowerCase()) ||
      herb.nomeCientifico.toLowerCase().includes(herbSearch.toLowerCase()) ||
      herb.outrosNomes.some(n => n.toLowerCase().includes(herbSearch.toLowerCase())) ||
      herb.familiaBotanica.toLowerCase().includes(herbSearch.toLowerCase());

    const matchesLetter = selectedHerbLetter === "all" || herb.letra === selectedHerbLetter;
    const matchesEnergy = herbEnergyFilter === "all" || herb.classificacaoEnergia === herbEnergyFilter;

    return matchesSearch && matchesLetter && matchesEnergy;
  });

  // Safe selection of active herb with fallback
  const activeHerb = filteredHerbs.find((h) => h.id === selectedHerbId) || filteredHerbs[0] || null;

  // Book reader state
  const [selectedChapterId, setSelectedChapterId] = useState<string>("visao-kaauna");
  const [tratadoSearchQuery, setTratadoSearchQuery] = useState<string>("");
  const effectiveChapterId = !planPermissions.canAccessTreatise ? "visao-kaauna" : selectedChapterId;
  const activeChapter = historyChapters.find(c => c.id === effectiveChapterId) || historyChapters[0];

  // Oracle state
    const [oracleQuestion, setOracleQuestion] = useState<string>("");
        const [oracleDist, setOracleDist] = useState<Record<string, { total: number; open: number }>>({});
  const [hoveredsetHoveredKingdomData] = useState<string | null>(null);
  const [pastReadings, setPastReadings] = useState<PastReading[]>([]);
  
  // Tupi simulator state
  const [activeLitany, setActiveLitany] = useState<string | null>(null);
  const [phoneticIndex, setPhoneticIndex] = useState<number>(-1);

  // Menstrual / Lunar state
  const [selectedLunarPhase, setSelectedLunarPhase] = useState<"Nova" | "Crescente" | "Cheia" | "Minguante">("Nova");

  // Linguistic Dictionary State
  const [dictSearch, setDictSearch] = useState<string>("");
  const [selectedDivision, setSelectedDivision] = useState<string>("all");
  const [selectedWordId, setSelectedWordId] = useState<string>("aba");
  const [selectedDictLetter, setSelectedDictLetter] = useState<string>("all");
  const [playingWordAudioId, setPlayingWordAudioId] = useState<string | null>(null);

  const dictAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const dictLettersWithWords = new Set(
    dictionaryData.map((w) =>
      w.word
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")[0]
        .toUpperCase()
    )
  );

  const filteredWords = dictionaryData.filter((entry) => {
    const normWord = entry.word
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toUpperCase();
    const matchesLetter =
      selectedDictLetter === "all" || normWord.startsWith(selectedDictLetter);

    const matchesSearch =
      dictSearch === "" ||
      entry.word.toLowerCase().includes(dictSearch.toLowerCase()) ||
      entry.literalMeaning.toLowerCase().includes(dictSearch.toLowerCase()) ||
      entry.culturalMeaning.toLowerCase().includes(dictSearch.toLowerCase()) ||
      entry.spiritualMeaning.toLowerCase().includes(dictSearch.toLowerCase()) ||
      entry.originalWriting.toLowerCase().includes(dictSearch.toLowerCase()) ||
      entry.variations.some((v) => v.toLowerCase().includes(dictSearch.toLowerCase()));

    const matchesDivision =
      selectedDivision === "all" ||
      (selectedDivision === "tupi" &&
        (entry.originLanguage.includes("Tupi") || entry.originLanguage.includes("Guarani"))) ||
      (selectedDivision === "bantu" &&
        (entry.originLanguage.includes("Bantu") ||
          entry.originLanguage.includes("Kimbundu") ||
          entry.originLanguage.includes("Kikongo") ||
          entry.originLanguage.includes("Yorùbá"))) ||
      (selectedDivision === "brasil" &&
        (entry.originLanguage.includes("Ritual") ||
          entry.originLanguage.includes("Brasileiras") ||
          entry.originLanguage.includes("Africanas")));

    return matchesLetter && matchesSearch && matchesDivision;
  });

  const activeWord =
    filteredWords.find((w) => w.id === selectedWordId) || filteredWords[0] || null;

  const playWordPronunciation = (wordId: string) => {
    setPlayingWordAudioId(wordId);
    setTimeout(() => {
      setPlayingWordAudioId(null);
    }, 2000);
  };

  // Load past oracle readings on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("ypykuera-readings");
      if (stored) {
        setPastReadings(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Erro ao carregar o histórico de leituras:", e);
    }
  }, []);

  // Handler to clear history
  const handleClearHistory = () => {
    try {
      localStorage.removeItem("ypykuera-readings");
      setPastReadings([]);
    } catch (e) {
      console.error(e);
    }
  };
  // Speaks pronunciation guidelines through visual cues
  const startLitanyGuide = () => {
    setActiveLitany("Abertura");
    setPhoneticIndex(0);
    const orderPhonetic = [0, 1, 2, 3, 4, 5];
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i < orderPhonetic.length) {
        setPhoneticIndex(i);
      } else {
        clearInterval(interval);
        setPhoneticIndex(-1);
        setActiveLitany(null);
      }
    }, 1800);
  };



  const TAB_BG: Record<string, string> = {
    inicio: "/reino_cemiterio.jpg",
    book: "/reino_cemiterio.jpg",
    kingdoms: "/reino_cemiterio.jpg",
    symbology: "/flaming_heptagram.jpg",
    oracle: "/quimbanda_oracle_altar.jpg",
    jogo: "/quimbanda_buzios_trident.jpg",
    geomancy: "/reino_matas.jpg",
    lunar: "/reino_aguas.jpg",
    tupi: "/reino_encruzilhada.jpg",
    herbs: "/reino_matas.jpg",
    entities: "/reino_almas.jpg",
    priesthood: "/reino_lira.jpg",
    tata: "/quimbanda_oracle_altar.jpg",
  };


  return (
    <div id="quimbanda-app-root" className="min-h-screen bg-transparent text-stone-100 flex flex-col font-sans selection:bg-red-600/30 selection:text-white">
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10"
        style={{
          backgroundImage: `url(${TAB_BG[activeTab] || TAB_BG.inicio})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(.38) contrast(1.25) sepia(.55) hue-rotate(-18deg) saturate(1.35)",
          transition: "opacity .45s ease",
        }}
      />
      
      {/* Immersive Header Backdrop Accent */}
      <div className="absolute top-0 left-0 right-0 h-[280px] bg-gradient-to-b from-amber-950/20 via-black to-transparent pointer-events-none" />

      {/* Main Structural Layout Header */}
      <header id="quimbanda-header" className="relative z-10 border-b border-zinc-900 bg-black/95 backdrop-blur-md px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-5">
          <div className="flex flex-col justify-center">
            <h1 className="text-2xl md:text-3xl font-semibold tracking-wide text-white font-serif" style={{ textShadow: "0 2px 0 #000, 0 4px 18px rgba(0,0,0,.9)" }}>Quimbanda Ypykuera</h1>
            <p className="text-sm md:text-base text-stone-300/80 font-serif italic tracking-wide mt-1.5 font-light">
              Família Ka'auna <span className="mx-1.5 text-amber-700/60">—</span> Tradição & Oráculo
            </p>
          </div>
        </div>

        {/* Global Nav Targets */}
        <nav id="quimbanda-nav" className="flex flex-wrap justify-center gap-2 bg-black p-2 rounded-2xl border border-zinc-900 shadow-xl">
          <button
            id="nav-btn-inicio"
            onClick={() => setActiveTab("inicio")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${activeTab === "inicio" ? "bg-red-950/80 text-white border border-red-500/50 shadow-md" : "text-stone-300 hover:text-white hover:bg-red-950/40"}`}
          >
            <FlamingSevenStar size={16} showBorder={false} />
            Início
          </button>
          <button 
            id="nav-btn-book"
            onClick={() => setActiveTab("book")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${activeTab === "book" ? "bg-red-950/80 text-white border border-red-500/50 shadow-md" : "text-stone-300 hover:text-white hover:bg-red-950/40"}`}
          >
            <BookOpen className="w-4 h-4" />
            Tratado
          </button>
          <button 
            id="nav-btn-kingdoms"
            onClick={() => setActiveTab("kingdoms")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${activeTab === "kingdoms" ? "bg-red-950/80 text-white border border-red-500/50 shadow-md" : "text-stone-300 hover:text-white hover:bg-red-950/40"}`}
          >
            <Compass className="w-4 h-4" />
            7 Reinos
          </button>

          <button 
            id="nav-btn-symbology"
            onClick={() => setActiveTab("symbology")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${activeTab === "symbology" ? "bg-red-950/80 text-white border border-red-500/50 shadow-md" : "text-stone-300 hover:text-white hover:bg-red-950/40"}`}
          >
            <Award className="w-4 h-4" />
            Simbologia & Arte Ancestral
          </button>

          <button 
            id="nav-btn-lunar"
            onClick={() => setActiveTab("lunar")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${activeTab === "lunar" ? "bg-red-950/80 text-white border border-red-500/50 shadow-md" : "text-stone-300 hover:text-white hover:bg-red-950/40"}`}
          >
            <Moon className="w-4 h-4" />
            Lua, Astros & Matriarcado
          </button>

          <button
            id="nav-btn-jogo"
            onClick={() => setActiveTab("jogo")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${activeTab === "jogo" ? "bg-red-950/80 text-white border border-red-500/50 shadow-md" : "text-stone-300 hover:text-white hover:bg-red-950/40"}`}
          >
            <FlamingSevenStar size={16} showBorder={false} />
            Jogo
          </button>
          <button 
            id="nav-btn-oracle"
            onClick={() => setActiveTab("oracle")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${activeTab === "oracle" ? "bg-red-950/80 text-white border border-red-500/50 shadow-md" : "text-stone-300 hover:text-white hover:bg-red-950/40"}`}
          >
            <FlamingSevenStar size={16} showBorder={false} />
            Oráculo
          </button>
          
          <button 
            id="nav-btn-herbs"
            onClick={() => setActiveTab("herbs")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${activeTab === "herbs" ? "bg-red-950/80 text-white border border-red-500/50 shadow-md" : "text-stone-300 hover:text-white hover:bg-red-950/40"}`}
          >
            <Leaf className="w-4 h-4" />
            Guia de Ervas
          </button>
          <button 
            id="nav-btn-tupi"
            onClick={() => setActiveTab("tupi")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${activeTab === "tupi" ? "bg-red-950/80 text-white border border-red-500/50 shadow-md" : "text-stone-300 hover:text-white hover:bg-red-950/40"}`}
          >
            <Volume2 className="w-4 h-4" />
            Línguas Ancestrais & Dicionário
          </button>
          <button 
            id="nav-btn-entities"
            onClick={() => setActiveTab("entities")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${activeTab === "entities" ? "bg-red-950/80 text-white border border-red-500/50 shadow-md" : "text-stone-300 hover:text-white hover:bg-red-950/40"}`}
          >
            <Users className="w-4 h-4" />
            Entidades Ancestrais
          </button>

          <button 
            id="nav-btn-priesthood"
            onClick={() => setActiveTab("priesthood")}
            className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${
              activeTab === "priesthood"
                ? "bg-gradient-to-r from-red-700 via-red-600 to-red-800 text-white font-bold shadow-lg ring-2 ring-red-500/50"
                : "text-red-200 hover:text-white bg-red-950/60 border border-red-500/60 hover:bg-red-900/60 shadow-md"
            }`}
            title="Agendar Consulta com Tata Quimbanda Andyrá & Rosa Kibolongonyo"
          >
            <FlamingSevenStar size={16} showBorder={false} className="animate-pulse" />
            <span>Tata Andyrá & Rosa • Consultas</span>
            <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">
              ORÁCULO
            </span>
          </button>

          {isAdmin && (
            <button 
              id="nav-btn-tata"
              onClick={() => setActiveTab("tata")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 ${
                activeTab === "tata"
                  ? "bg-gradient-to-r from-red-600 via-amber-500 to-red-600 text-black font-bold shadow-lg ring-2 ring-amber-400/50"
                  : "text-amber-200 hover:text-white bg-red-950/80 border border-red-500/60 hover:bg-red-900/70 shadow-md"
              }`}
              title="Gabinete Exclusivo do Tata: Oráculo Interativo Completo, Consultas com I.A., Anotação Caída por Caída, Ervas, Oferendas e Prontuário"
            >
              <FlamingSevenStar size={16} showBorder={false} className="animate-pulse" />
              <span>Atendimento do Tata & Oráculo Interativo</span>
              <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">
                ADMIN
              </span>
            </button>
          )}

          <button 
            id="nav-btn-subscription"
            onClick={() => setIsSubscriptionModalOpen(true)}
            className="px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-all duration-200 flex items-center gap-2 bg-red-950/50 text-red-100 border border-red-500/60 hover:border-red-400 shadow-md shadow-md hover:brightness-110"
          >
            <QrCode className="w-4 h-4 text-amber-400" />
            <span>Planos & Pix</span>
            <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded-md uppercase font-bold tracking-wider">
              {isSubscribed ? "VIP" : "ASSINAR"}
            </span>
          </button>
        </nav>
      </header>
      <OfflineIndicator />

      {/* Welcome Celebration Banner */}
      {welcomeBanner && (
        <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 border-b border-emerald-500/60 px-6 py-3 text-xs md:text-sm text-emerald-100 flex items-center justify-between shadow-2xl z-20 animate-fadeIn">
          <div className="flex items-center gap-3">
            <FlamingSevenStar size={20} showBorder={false} className="shrink-0 animate-pulse" />
            <span className="font-semibold">{welcomeBanner}</span>
          </div>
          <button
            onClick={() => setWelcomeBanner(null)}
            className="text-emerald-300 hover:text-white text-xs bg-black/40 px-2.5 py-1 rounded-lg border border-emerald-500/30 ml-3"
          >
            Dispensar
          </button>
        </div>
      )}

      {/* Subscription Status Bar */}
      {isSubscribed ? (
        <div className="bg-slate-950/90 border-b border-amber-900/30 px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-200/90 z-10 shadow-inner select-none">
          <div className="flex items-center gap-2.5 flex-wrap">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Assinatura Ativa: <strong className="text-emerald-300">{subscription.planName}</strong>
            </span>
            <span className="hidden sm:inline text-slate-500">•</span>
            <span className="hidden sm:inline text-slate-400 font-mono text-[11px]">
              ID: {subscription.subscriberId}
            </span>
            {isAdmin ? (
              <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/50 text-amber-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                Modo Tata Admin • Cópia Livre & Tudo Desbloqueado
              </span>
            ) : !planPermissions.canAccessOracle ? (
              <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-500/40 text-amber-200 font-mono text-[10px] font-bold uppercase tracking-wider">
                Oráculo Restrito ao Plano Anual VIP (R$ 777,00)
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                Acesso Total + Oráculo 777 Liberado
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {adminCopyToast && (
              <span className="px-2.5 py-1 rounded-lg bg-emerald-950 border border-emerald-500/50 text-emerald-300 font-semibold text-[11px] animate-fadeIn">
                ✓ {adminCopyToast}
              </span>
            )}
            <span className="text-slate-400 text-[11px] font-mono">
              Válido até: {new Date(subscription.expiresAt).toLocaleDateString("pt-BR")}
            </span>
            {!planPermissions.canAccessOracle && (
              <button
                onClick={() => setIsSubscriptionModalOpen(true)}
                className="px-3 py-1 bg-gradient-to-r from-amber-500 to-red-600 hover:brightness-110 text-black font-bold rounded-lg text-[11px] transition-all cursor-pointer shadow-md"
              >
                Upgrade p/ Anual 777 (Liberar Oráculo)
              </button>
            )}
            {isAdmin && (
              <>
                <button
                  onClick={() => {
                    setActiveTab("tata");
                  }}
                  className="px-3.5 py-1 bg-gradient-to-r from-red-600 via-amber-600 to-yellow-500 hover:brightness-110 text-white font-bold rounded-lg text-[11px] transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-amber-900/30"
                  title="Atendimento Sacerdotal & Oráculo Interativo Completo com registro manual caída por caída, parecer da I.A. e prontuário"
                >
                  <FlamingSevenStar size={14} showBorder={false} />
                  <span>Atendimento do Tata & Oráculo Interativo</span>
                </button>
                <button
                  onClick={() => setIsBookPdfModalOpen(true)}
                  className="px-3.5 py-1 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:brightness-110 text-black font-bold rounded-lg text-[11px] transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
                  title="Exclusivo Tata Andyrá: Gerar e Baixar o Livro/Grimório PDF Completo com todas as imagens e conteúdos"
                >
                  <Download className="w-3.5 h-3.5 text-black" />
                  <span>Baixar Livro PDF Completo</span>
                </button>
                <button
                  onClick={() => setIsAdminModalOpen(true)}
                  className="px-3 py-1 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-bold rounded-lg text-[11px] transition-colors cursor-pointer"
                >
                  Painel do Tata / Registro de Senhas
                </button>
              </>
            )}
            <button
              onClick={syncAllDataWithCloud}
              disabled={isCloudSyncing}
              className="px-3 py-1 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-bold rounded-lg text-[11px] transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Sincronizar consultas e configurações com a nuvem"
            >
              <RotateCw className={`w-3.5 h-3.5 ${isCloudSyncing ? "animate-spin" : ""}`} />
              <span>
                {isCloudSyncing 
                  ? "Sincronizando..." 
                  : cloudSyncStatus === "success" 
                  ? "Nuvem Sincronizada! ✓" 
                  : cloudSyncStatus === "error" 
                  ? "Erro Sinc. ✕" 
                  : "Sincronizar Nuvem"}
              </span>
            </button>
            <button
              onClick={() => setIsSubscriptionModalOpen(true)}
              className="px-3 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg font-semibold text-[11px] transition-colors"
            >
              Gerenciar Assinatura / Pix
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-amber-950/40 border-b border-amber-500/30 px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-200 z-10 shadow-inner select-none">
          <div className="flex items-center gap-2.5">
            <FlamingSevenStar size={16} showBorder={false} className="shrink-0 animate-pulse" />
            <span className="text-stone-300">
              Acesso Visitante Limitado: <strong className="text-amber-300">Assine o Semanal, Mensal, Trimestral ou o Anual VIP 777 (Acesso Total + Oráculo Sagrado)</strong>.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={syncAllDataWithCloud}
              disabled={isCloudSyncing}
              className="px-3.5 py-1 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 font-bold rounded-lg text-[11px] transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Sincronizar consultas e configurações com a nuvem"
            >
              <RotateCw className={`w-3.5 h-3.5 ${isCloudSyncing ? "animate-spin" : ""}`} />
              <span>{isCloudSyncing ? "Sincronizando..." : "Sincronizar Nuvem"}</span>
            </button>
            <button
              onClick={() => setIsSubscriptionModalOpen(true)}
              className="px-3.5 py-1 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold rounded-lg text-[11px] shadow-md transition-all flex items-center gap-1.5"
            >
              <FlamingSevenStar size={14} showBorder={false} />
              <span>Ver Planos / Ativar Chave</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main id="quimbanda-main-view" className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 z-10">
        
        {/* NOVA PÁGINA INICIAL — migração visual Fase 1 (casca + home) */}
        {activeTab === "inicio" && (
          <div id="tab-inicio" className="space-y-14">
            <section className="relative overflow-hidden rounded-2xl border border-red-900/60 shadow-2xl">
              <img src="/reino_cemiterio.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" style={{ filter: "brightness(.52) sepia(.55) hue-rotate(-18deg) saturate(1.35) contrast(1.25)" }} />
              <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,.94) 0%, rgba(0,0,0,.82) 46%, rgba(0,0,0,.35) 72%, transparent 92%), linear-gradient(180deg, rgba(2,0,0,.7), rgba(10,1,0,.35) 45%, #030202)" }} />
              <div className="pointer-events-none absolute left-1/2 top-[44%] h-[600px] w-[min(1040px,96vw)] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,.94) 0%, rgba(0,0,0,.86) 44%, rgba(0,0,0,.55) 66%, transparent 78%)", filter: "blur(3px)", zIndex: 2 }} />
              <EmbersCanvas className="pointer-events-none absolute inset-0 z-[3] h-full w-full" />
              <svg className="mv-roots pointer-events-none absolute left-0 top-0 z-[4] h-[230px] w-full" viewBox="0 0 1440 230" preserveAspectRatio="xMidYMin slice" fill="none" stroke="#120202" strokeWidth="5" aria-hidden="true">
                <path d="M-5,6 C240,52 460,0 700,34 C940,66 1180,10 1445,48" />
                <path d="M150,2 C178,74 132,118 182,196 M520,10 C548,80 506,124 552,202 M980,6 C954,76 1004,120 962,198 M1300,12 C1274,82 1320,122 1280,196" strokeWidth="3.4" />
                <path d="M182,196 C210,168 234,176 254,152 M552,202 C578,174 602,182 622,158 M962,198 C936,170 912,178 892,154 M1280,196 C1254,168 1230,176 1210,152" strokeWidth="2.2" />
              </svg>
              <div className="absolute left-6 top-1/2 z-[6] -translate-y-1/2 rotate-180 font-serif text-[12px] tracking-[.9em] text-white/40 [writing-mode:vertical-rl]">RAIZ · TERRA · ENCruzilhada</div>
              <div className="absolute right-6 top-1/2 z-[6] -translate-y-1/2 font-serif text-[12px] tracking-[.9em] text-white/40 [writing-mode:vertical-rl]">7 REINOS · 7 CAÍDAS · 1 COROA</div>
              <div className="relative flex flex-col items-center px-6 py-10 text-center">
                <img
                  src="/flaming_seven_star.jpg"
                  alt="Estrela Flamejante de Sete Pontas"
                  className="h-[168px] w-[168px] rounded-full object-cover"
                  style={{
                    border: "1px solid rgba(255,106,42,.45)",
                    boxShadow: "0 0 70px rgba(255,80,10,.45), 0 0 140px rgba(160,10,0,.35), 0 30px 60px rgba(0,0,0,.85)",
                    filter: "saturate(1.25) contrast(1.12)",
                  }}
                />
                <p className="mt-6 text-[12px] font-semibold uppercase tracking-[.5em] text-red-400">Família Ka'auna · Quimbanda Ypykuéra</p>
                <h2 className="mt-3 font-serif text-4xl font-black leading-none text-white md:text-6xl" style={{ textShadow: "0 3px 0 #000, 0 6px 26px #000" }}>
                  TRATADO QUIMBANDA
                  <span className="mt-2 block text-3xl tracking-[.14em] md:text-5xl" style={{ color: "transparent", WebkitTextStroke: "1.6px #fff" }}>YPYKUÉRA</span>
                </h2>
                <p className="mt-4 max-w-2xl text-lg italic leading-relaxed text-stone-200" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
                  Na boca da mata escura, onde a terra cruza e o búzio responde:{" "}
                  <strong className="text-red-300">conhece a tua raiz, conhece os teus guardiões.</strong>
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  <button onClick={() => setActiveTab("book")} className="bg-gradient-to-b from-red-700 to-red-900 px-8 py-3.5 font-serif text-sm font-bold tracking-[.22em] text-white uppercase shadow-lg shadow-red-900/50 transition hover:brightness-125">
                    Tratado
                  </button>
                  <button onClick={() => setActiveTab("kingdoms")} className="border border-white/60 bg-black/50 px-8 py-3.5 font-serif text-sm font-bold tracking-[.22em] text-white uppercase transition hover:border-red-400 hover:text-red-200">
                    Ver os 7 Reinos
                  </button>
                </div>
              </div>
            </section>

            <section>
              <p className="text-center text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Território sagrado</p>
              <h3 className="mt-3 text-center font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>Os 7 Reinos</h3>
              <div className="mx-auto my-5 h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
              <p className="mx-auto mb-10 max-w-xl text-center text-base italic text-stone-300">Sete matas, sete leis — toca num reino para abrir o território dele.</p>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
                {[
                  { img: "/reino_encruzilhada.jpg", n: "I", t: "Encruzilhadas", d: "onde o caminho se abre" },
                  { img: "/reino_cruzeiro.jpg", n: "II", t: "Cruzeiros", d: "firmeza de tronqueira" },
                  { img: "/reino_matas.jpg", n: "III", t: "Matas", d: "folha, caça e segredo" },
                  { img: "/reino_cemiterio.jpg", n: "IV", t: "Kalunga Pequena", d: "o cemitério guarda" },
                  { img: "/reino_almas.jpg", n: "V", t: "Almas", d: "raiz ancestral" },
                  { img: "/reino_lira.jpg", n: "VI", t: "Lira", d: "ouro e palavra" },
                  { img: "/reino_aguas.jpg", n: "VII", t: "Praia", d: "kalunga grande" },
                ].map((r) => (
                  <button key={r.n} onClick={() => setActiveTab("kingdoms")} className="group relative h-44 overflow-hidden rounded-lg border border-red-900/50 text-left shadow-xl">
                    <img src={r.img} alt="" className="absolute inset-0 h-full w-full object-cover brightness-[.65] sepia-[.3] transition duration-500 group-hover:scale-110 group-hover:brightness-90" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-3 pb-3 pt-10 text-center">
                      <span className="font-serif text-[11px] tracking-[.3em] text-red-400">{r.n}</span>
                      <span className="block font-serif text-sm font-bold uppercase tracking-wide text-white">{r.t}</span>
                      <span className="block text-xs italic text-stone-300">{r.d}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <p className="text-center text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Atendimento sacerdotal</p>
              <h3 className="mt-3 text-center font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>Consultas</h3>
              <div className="mx-auto my-5 h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
              <p className="mx-auto mb-10 max-w-xl text-center text-base italic text-stone-300">Quem conduz o jogo e quem escuta a tua chegada.</p>
              <div className="grid gap-6 md:grid-cols-2">
                {[
                  { img: "/tata_andyra.jpg", name: "Tata Quimbanda Andyrá", desc: "Sacerdote e dirigente da casa. Jogo completo das sete caídas, quebra de demanda e trabalhos nos sete reinos." },
                  { img: "/rosa_kibolongonyo.jpeg", name: "Rosa Kibolongonyo", desc: "Oraculista da casa. Leitura das caídas, revelação de Exu e Pombagira de coroa e cuidado de quem chega." },
                ].map((p) => (
                  <div key={p.name} className="overflow-hidden rounded-xl border border-red-900/50 bg-black/70 shadow-2xl">
                    <img src={p.img} alt={p.name} className="h-72 w-full object-cover object-top brightness-90 sepia-[.25]" />
                    <div className="px-7 pb-8 pt-2 text-center">
                      <h4 className="font-serif text-xl font-bold tracking-wide text-white">{p.name}</h4>
                      <p className="mt-3 text-base italic leading-relaxed text-stone-300">{p.desc}</p>
                      <button onClick={() => setActiveTab("priesthood")} className="mt-6 border border-red-500/70 px-7 py-3 font-serif text-[11px] font-bold uppercase tracking-[.28em] text-red-200 transition hover:bg-red-950/80 hover:text-white">
                        Agendar consulta
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 1: BOOK READER */}
        {activeTab === "book" && (
          <>
          <div className="mb-10 space-y-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Tratado completo</p>
            <h2 className="font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>Grimório dos 7 Reinos</h2>
            <div className="mx-auto h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
            <p className="mx-auto max-w-2xl text-base italic text-stone-300">O livro da casa: reinos, povos, pontos riscados e a lei de cada mata.</p>
          </div>
          <figure className="relative mb-10 overflow-hidden rounded-2xl border border-red-500/40 shadow-2xl">
            <img src="/quimbanda_buzios_trident.jpg" alt="" className="h-[320px] w-full object-cover brightness-90 sepia-[.25]" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-6 pb-5 pt-16 text-center font-serif text-sm uppercase tracking-[.3em] text-white" style={{ textShadow: "0 2px 12px #000" }}>
              Tridente, búzios e pontos riscados
            </figcaption>
          </figure>
          <div className="mx-auto mb-12 grid max-w-3xl gap-1">
            {[
              { n: "Tomo I", t: "Encruzilhadas" },
              { n: "Tomo II", t: "Cruzeiros" },
              { n: "Tomo III", t: "Matas" },
              { n: "Tomo IV", t: "Kalunga Pequena" },
              { n: "Tomo V", t: "Almas" },
              { n: "Tomo VI", t: "Lira" },
              { n: "Tomo VII", t: "Praia · Kalunga Grande" },
            ].map((t) => (
              <button key={t.n} onClick={() => document.getElementById("tab-book-reader")?.scrollIntoView({ behavior: "smooth" })} className="flex items-baseline justify-between gap-4 border-b border-dotted border-red-500/30 px-2 py-2.5 text-left text-base text-stone-100 transition hover:text-white">
                <span><strong className="font-serif text-red-300">{t.n}</strong> — {t.t}</span>
                <span className="text-sm italic text-stone-400">ler no tratado ↓</span>
              </button>
            ))}
          </div>
          <div id="tab-book-reader" className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Sidebar with Chapter Targets */}
            <div className="lg:col-span-1 space-y-4">
              <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500 font-mono">
                    Sumário do Tratado ({historyChapters.length} Partes)
                  </h3>
                </div>

                {/* Live Search across all Chapters & Sections */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={tratadoSearchQuery}
                    onChange={(e) => setTratadoSearchQuery(e.target.value)}
                    placeholder="Buscar: Yurupari, Anhangá, Calundu, Maioral..."
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500/60 rounded-lg pl-8 pr-3 py-2 text-xs text-stone-200 placeholder:text-stone-500 outline-none"
                  />
                  {tratadoSearchQuery && (
                    <button
                      onClick={() => setTratadoSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-amber-400 hover:text-amber-300"
                    >
                      Limpar
                    </button>
                  )}
                </div>

                <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
                  {historyChapters
                    .filter((ch) => {
                      if (!tratadoSearchQuery.trim()) return true;
                      const q = tratadoSearchQuery.toLowerCase();
                      const isFreeChap = ch.id === "visao-kaauna";
                      if (!planPermissions.canAccessTreatise && !isFreeChap) {
                        return ch.title.toLowerCase().includes(q) || ch.subtitle.toLowerCase().includes(q);
                      }
                      return (
                        ch.title.toLowerCase().includes(q) ||
                        ch.subtitle.toLowerCase().includes(q) ||
                        ch.sections.some(
                          (s, idx) =>
                            (planPermissions.canAccessTreatise || idx === 0) &&
                            (s.title.toLowerCase().includes(q) ||
                              s.content.toLowerCase().includes(q))
                        )
                      );
                    })
                    .map((ch) => {
                      const isChapterLocked = !planPermissions.canAccessTreatise && ch.id !== "visao-kaauna";
                      const isSelected = activeChapter.id === ch.id;
                      const showSubsections = isSelected || tratadoSearchQuery.trim().length > 0;
                      return (
                        <div
                          key={ch.id}
                          className={`rounded-xl border transition-all ${
                            isSelected
                              ? "bg-amber-500/10 border-amber-500/40"
                              : "bg-zinc-950/40 border-zinc-800/70 hover:border-zinc-700"
                          } ${isChapterLocked ? "opacity-80" : ""}`}
                        >
                          <button
                            onClick={() => {
                              if (isChapterLocked) {
                                setIsSubscriptionModalOpen(true);
                                return;
                              }
                              setSelectedChapterId(ch.id);
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className={`w-full text-left px-3.5 py-3 rounded-xl text-sm font-medium cursor-pointer transition-all flex items-start gap-2.5 ${
                              isSelected
                                ? "text-amber-300 font-semibold"
                                : "text-stone-200 hover:text-white"
                            }`}
                          >
                            {isChapterLocked ? (
                              <Lock className="w-4 h-4 mt-0.5 shrink-0 text-red-400" />
                            ) : (
                              <ChevronRight
                                className={`w-4 h-4 mt-0.5 shrink-0 text-amber-500 transition-transform ${
                                  isSelected ? "rotate-90" : ""
                                }`}
                              />
                            )}
                            <div>
                              <div className="leading-snug flex items-center gap-1.5">
                                <span>{ch.title}</span>
                              </div>
                              <div className="text-[11px] text-stone-400 font-mono font-normal mt-0.5 leading-snug">
                                {ch.subtitle}
                              </div>
                            </div>
                          </button>

                          {/* Expandable clickable list of sections inside the chapter */}
                          {showSubsections && (
                            <div className="px-3 pb-3 pt-1 border-t border-zinc-800/70 space-y-1">
                              {ch.sections.map((sec, sIdx) => {
                                const isSecLocked = !planPermissions.canAccessTreatise && (ch.id !== "visao-kaauna" || sIdx > 0);
                                const q = tratadoSearchQuery.trim().toLowerCase();
                                const matchesSec =
                                  !isSecLocked &&
                                  q.length > 0 &&
                                  (sec.title.toLowerCase().includes(q) ||
                                    sec.content.toLowerCase().includes(q));
                                return (
                                  <button
                                    key={sIdx}
                                    onClick={() => {
                                      if (isSecLocked) {
                                        setIsSubscriptionModalOpen(true);
                                        return;
                                      }
                                      setSelectedChapterId(ch.id);
                                      setTimeout(() => {
                                        const el = document.getElementById(
                                          `tratado-section-${sIdx}`
                                        );
                                        if (el) {
                                          el.scrollIntoView({
                                            behavior: "smooth",
                                            block: "start",
                                          });
                                        }
                                      }, 60);
                                    }}
                                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-serif transition-colors flex items-start gap-1.5 cursor-pointer ${
                                      matchesSec
                                        ? "bg-amber-500/20 text-amber-200 border border-amber-500/40 font-bold"
                                        : "text-stone-400 hover:text-amber-300 hover:bg-zinc-900/80"
                                    }`}
                                  >
                                    {isSecLocked ? (
                                      <Lock className="w-3 h-3 text-red-400 mt-0.5 shrink-0" />
                                    ) : (
                                      <FlamingSevenStar size={12} showBorder={false} className="mt-0.5 shrink-0" />
                                    )}
                                    <span className="leading-snug">{sec.title}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
              {/* Litany Callout */}
              <div className="bg-zinc-900/40 border border-zinc-850 rounded-xl p-4 text-sm space-y-2 text-stone-300">
                <div className="flex items-center gap-1.5 text-amber-400 font-medium font-serif text-base">
                  <Info className="w-4 h-4" />
                  Instrução de Estudo
                </div>
                <p className="leading-relaxed text-stone-300 text-sm">Este tratado investiga as autênticas raízes históricas e xamânicas da Quimbanda Ka'auna. Para maior compreensão, acompanhe as lições de Língua Tupi e consulte os 7 Reinos.</p>
              </div>
            </div>

            {/* Main Reading Canvas */}
            <div className="lg:col-span-3 bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 md:p-10 space-y-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-amber-500 font-bold bg-amber-500/10 px-3 py-1 rounded border border-amber-500/20">TRATADO SAGRADO</span>
                  {isAdmin && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() => setIsBookPdfModalOpen(true)}
                        className="px-3.5 py-1.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:brightness-110 rounded-xl text-xs font-bold text-black flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
                        title="Exclusivo Tata: Gerar e baixar o Livro/Grimório Completo em PDF com todas as imagens e 7 Tomos"
                      >
                        <Download className="w-3.5 h-3.5 text-black" />
                        <span>Baixar Grimório Completo em PDF (Ilustrado)</span>
                      </button>
                      <button
                        onClick={() => {
                          const fullText = `${activeChapter.title}\n${activeChapter.subtitle}\n\n` +
                            activeChapter.sections.map(s => `### ${s.title}\n\n${s.content}`).join("\n\n---\n\n");
                          handleAdminCopy(fullText, `Capítulo "${activeChapter.title}" copiado!`);
                        }}
                        className="px-3 py-1.5 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 rounded-xl text-xs font-semibold text-amber-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                        title="Admin: Copiar todo o texto deste capítulo"
                      >
                        <Copy className="w-3.5 h-3.5 text-amber-400" />
                        <span>Copiar Capítulo (Admin)</span>
                      </button>
                    </div>
                  )}
                </div>
                <h2 className="text-3xl md:text-4xl font-serif text-stone-100 tracking-wide mt-4 font-bold">{activeChapter.title}</h2>
                <p className="text-sm text-amber-400/90 font-mono mt-1.5 italic">{activeChapter.subtitle}</p>
                <div className="h-0.5 bg-gradient-to-r from-amber-500/40 via-amber-500/10 to-transparent mt-4" />
              </div>

              {/* Rendering long research prose */}
              <div className="space-y-10">
                {(planPermissions.canAccessTreatise ? activeChapter.sections : activeChapter.sections.slice(0, 1)).map((sect, index) => (
                  <div key={index} id={`tratado-section-${index}`} className="space-y-4 scroll-mt-24">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg md:text-xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500 font-serif flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                        {sect.title}
                      </h3>
                      {isAdmin && (
                        <button
                          onClick={() => handleAdminCopy(`${sect.title}\n\n${sect.content}`, `Seção "${sect.title}" copiada!`)}
                          className="px-2.5 py-1 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-[11px] font-mono text-amber-300 flex items-center gap-1 transition-colors cursor-pointer"
                          title="Admin: Copiar esta seção"
                        >
                          <Copy className="w-3 h-3 text-amber-400" /> Copiar Seção
                        </button>
                      )}
                    </div>
                    
                    {sect.image ? (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-2">
                        <div className="lg:col-span-7 text-base md:text-lg text-stone-200 leading-relaxed font-sans space-y-4 whitespace-pre-wrap pl-4 border-l-2 border-amber-500/30">
                          {sect.content}
                        </div>
                        
                        <div className="lg:col-span-5 space-y-3 bg-zinc-950/60 p-4 rounded-2xl border border-zinc-800/80 shadow-[0_0_30px_rgba(0,0,0,0.6)] relative overflow-hidden group">
                          {/* Warm amber backlight glow */}
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-12 bg-amber-500/10 blur-xl rounded-full pointer-events-none group-hover:bg-amber-500/20 transition-all duration-700" />
                          
                          <div className="relative rounded-xl overflow-hidden border border-zinc-900 shadow-2xl">
                            <img 
                              src={sect.image.startsWith("/") ? (((import.meta as any).env?.BASE_URL || "/") + sect.image.slice(1)).replace(/\/+/g, "/") : sect.image} 
                              alt={sect.imageCaption || sect.title} 
                              className="w-full h-auto aspect-[3/4] object-cover hover:scale-[1.03] transition-transform duration-700 select-none"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-base md:text-lg text-stone-200 leading-relaxed font-sans space-y-4 whitespace-pre-wrap pl-4 border-l-2 border-amber-500/30">
                        {sect.content}
                      </div>
                    )}
                  </div>
                ))}

                {!planPermissions.canAccessTreatise && (
                  <div className="bg-zinc-950 border-2 border-red-900/60 rounded-3xl p-8 md:p-12 text-center space-y-5 flex flex-col items-center justify-center shadow-2xl">
                    <div className="w-16 h-16 rounded-full bg-red-950/60 border border-red-700/50 flex items-center justify-center">
                      <Lock className="w-8 h-8 text-red-400" />
                    </div>
                    <div className="space-y-2 max-w-xl">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                        MODO VISITANTE • AMOSTRA DA 1ª SEÇÃO
                      </span>
                      <h3 className="text-2xl md:text-3xl font-serif text-amber-300 font-bold">
                        Tratado Sagrado Completo Restrito a Assinantes
                      </h3>
                      <p className="text-sm text-stone-400 leading-relaxed">
                        As demais seções desta Parte e os capítulos completos (Partes II a VII — Raízes Indígenas, Herança Bantu, Pajelança, Calundu, Maioral e Liturgia) são exclusivos para membros com Chave de Acesso ativa (a partir do Plano Semanal R$ 47,00).
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubscriptionModalOpen(true)}
                      className="px-6 py-3.5 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Lock className="w-4 h-4" /> Desbloquear Tratado Completo
                    </button>
                  </div>
                )}

                {/* Previous / Next Chapter Navigation Footer */}
                {(() => {
                  const currIdx = historyChapters.findIndex(c => c.id === activeChapter.id);
                  const prevChap = currIdx > 0 ? historyChapters[currIdx - 1] : null;
                  const nextChap = currIdx >= 0 && currIdx < historyChapters.length - 1 ? historyChapters[currIdx + 1] : null;
                  return (
                    <div className="pt-8 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                      {prevChap ? (
                        <button
                          onClick={() => {
                            if (!planPermissions.canAccessTreatise && prevChap.id !== "visao-kaauna") {
                              setIsSubscriptionModalOpen(true);
                              return;
                            }
                            setSelectedChapterId(prevChap.id);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="px-4 py-3 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 rounded-xl text-left transition-all cursor-pointer"
                        >
                          <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block">
                            ← Capítulo Anterior
                          </span>
                          <span className="text-sm font-serif font-bold text-amber-300">
                            {prevChap.title}
                          </span>
                        </button>
                      ) : <div />}

                      {nextChap && (
                        <button
                          onClick={() => {
                            if (!planPermissions.canAccessTreatise) {
                              setIsSubscriptionModalOpen(true);
                              return;
                            }
                            setSelectedChapterId(nextChap.id);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="px-4 py-3 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/40 rounded-xl text-right transition-all cursor-pointer ml-auto"
                        >
                          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 block">
                            {!planPermissions.canAccessTreatise ? "Desbloquear Próximo Capítulo →" : "Próximo Capítulo →"}
                          </span>
                          <span className="text-sm font-serif font-bold text-stone-100">
                            {nextChap.title}
                          </span>
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
            </div>

          </div>
          </>
        )}

        {/* TAB 2: KINGDOMS EXPLORER */}
        {activeTab === "kingdoms" && (() => {
          const activeKingdomDataId = (!isSubscribed || kingdomSearch === "all" || kingdomSearch === "") ? "encruzilhada" : kingdomSearch;
          const activeCombo = kingdomCombinations21.find(
            c => (c.k1 === comboK1 && c.k2 === comboK2) || (c.k1 === comboK2 && c.k2 === comboK1)
          ) || kingdomCombinations21[0];

          const filteredCombinations = kingdomCombinations21.filter(c => {
            if (!comboFilter) return true;
            const q = comboFilter.toLowerCase();
            return (
              c.title.toLowerCase().includes(q) ||
              c.formula.toLowerCase().includes(q) ||
              c.summary.toLowerCase().includes(q) ||
              c.love.toLowerCase().includes(q) ||
              c.financial.toLowerCase().includes(q) ||
              c.spiritual.toLowerCase().includes(q)
            );
          });
          
          return (
            <div id="tab-kingdoms" className="space-y-12">
              {/* Layout novo: território sagrado + cards + detalhe do reino (dados reais) */}
              <figure className="relative overflow-hidden rounded-2xl border border-red-500/40 shadow-2xl">
                <img src="/reino_cemiterio.jpg" alt="" className="h-[340px] w-full object-cover" style={{ filter: "brightness(.65) sepia(.5) hue-rotate(-16deg) saturate(1.3) contrast(1.2)" }} />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-6 pb-5 pt-16 text-center font-serif text-sm uppercase tracking-[.3em] text-white" style={{ textShadow: "0 2px 12px #000" }}>
                  Território Sagrado · Kalunga Pequena
                </figcaption>
              </figure>

              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
                {kingdomsData.map((k, idx) => (
                  <button
                    key={k.id}
                    onClick={() => showKingdomDataDetails(k.id)}
                    className={`group relative h-48 overflow-hidden rounded-lg border text-left shadow-xl ${k.id === activeKingdomDataId ? "border-red-400 shadow-[0_0_24px_rgba(255,60,0,.35)]" : "border-red-900/50"}`}
                  >
                    <img
                      src={{ encruzilhada: "/reino_encruzilhada.jpg", cruzeiro: "/reino_cruzeiro.jpg", cruzeiros: "/reino_cruzeiro.jpg", matas: "/reino_matas.jpg", cemiterio: "/reino_cemiterio.jpg", almas: "/reino_almas.jpg", lira: "/reino_lira.jpg", praia: "/reino_aguas.jpg" }[k.id] || "/reino_almas.jpg"}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover brightness-[.65] sepia-[.3] transition duration-500 group-hover:scale-110 group-hover:brightness-90"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent px-3 pb-3 pt-10 text-center">
                      <span className="font-serif text-[11px] tracking-[.3em] text-red-400">{["I", "II", "III", "IV", "V", "VI", "VII"][idx] || ""}</span>
                      <span className="block font-serif text-sm font-bold uppercase tracking-wide text-white">{k.name}</span>
                    </div>
                  </button>
                ))}
              </div>

              {(() => {
                const k = kingdomsData.find((x) => x.id === activeKingdomDataId) || kingdomsData[0];
                return (
                  <div className="rounded-2xl border border-red-500/40 bg-black/70 p-6 text-center shadow-2xl md:p-8" style={{ backdropFilter: "blur(4px)" }}>
                    <p className="text-[11px] font-semibold uppercase tracking-[.45em] text-red-400">Reino selecionado</p>
                    <h3 className="mt-3 font-serif text-2xl font-bold text-white md:text-3xl" style={{ textShadow: "0 3px 16px #000" }}>{k.name}</h3>
                    <p className="mt-1 text-base italic text-stone-300">{k.subhead}</p>
                    <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-stone-200">{k.fundamento}</p>
                    <div className="mx-auto mt-5 grid max-w-3xl gap-2 text-left text-sm text-stone-200 md:text-base">
                      <p><strong className="text-red-300">Princípio:</strong> {k.principle}</p>
                      <p><strong className="text-red-300">Movimento:</strong> {k.movement}</p>
                      <p><strong className="text-red-300">Guardiões:</strong> {k.rulersTradition.exu} · {k.rulersTradition.pombagira}</p>
                    </div>
                  </div>
                );
              })()}

              {/* Grand Cosmology Treaty Header */}
              <div className="bg-gradient-to-b from-zinc-900/90 via-zinc-950/90 to-black border border-amber-500/30 rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl backdrop-blur-md relative overflow-hidden space-y-8">
                <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="text-center max-w-3xl mx-auto space-y-3 relative z-10">
                  <span className="text-[10px] font-mono tracking-widest text-amber-400 font-bold bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/20 uppercase shadow-[0_0_15px_rgba(245,158,11,0.15)] inline-block">
                    COSMOLOGIA TRADICIONAL AFRO-BRASILEIRA
                  </span>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-100 font-bold tracking-tight">
                    {kingdomsTreatiseIntro.title}
                  </h2>
                  <p className="text-sm md:text-base text-amber-400/90 font-mono font-medium tracking-wide">
                    {kingdomsTreatiseIntro.subtitle}
                  </p>
                </div>

                {/* Approach & Teia Definition */}
                <div className="relative z-10 max-w-4xl mx-auto bg-black/60 border border-amber-500/20 rounded-2xl p-6 md:p-8 shadow-inner space-y-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block text-center">
                    {kingdomsTreatiseIntro.approach} 
                  </span>
                  <p className="text-sm md:text-base font-serif italic text-amber-100/90 text-center leading-relaxed">
                    "{kingdomsTreatiseIntro.teiaDefinition}"
                  </p>
                </div>

                {/* The 5 Dimensions of a Kingdom */}
                <div className="relative z-10 max-w-5xl mx-auto space-y-4 pt-2">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center gap-2">
                    <Compass className="w-4 h-4 text-amber-500" />
                    As 5 Dimensões de um Reino na Quimbanda
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                    {kingdomsTreatiseIntro.dimensions.map((dim, idx) => (
                      <div key={idx} className="bg-black/60 p-4 rounded-xl border border-zinc-800/80 space-y-1.5">
                        <span className="text-amber-400 font-serif font-bold text-sm block">
                          {dim.number}. {dim.title}
                        </span>
                        <p className="text-xs text-stone-300 font-serif leading-relaxed">
                          {dim.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* The 7 Synthesis Questions */}
                <div className="relative z-10 max-w-5xl mx-auto space-y-3 pt-4 border-t border-zinc-800">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-stone-300 font-bold flex items-center gap-2">
                    <FlamingSevenStar size={16} showBorder={false} />
                    As 7 Perguntas Essenciais dos Reinos
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {kingdomsTreatiseIntro.synthesis7Questions.map((sq, idx) => (
                      <div key={idx} className="bg-zinc-950/80 p-3.5 rounded-xl border border-zinc-850 space-y-1">
                        <span className="text-[11px] font-mono text-amber-400 font-bold block">
                          {sq.kingdom}
                        </span>
                        <p className="text-xs text-stone-300 font-serif italic">
                          "{sq.question}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* The 4 Editorial Rules */}
                <div className="relative z-10 max-w-5xl mx-auto space-y-4 pt-4 border-t border-zinc-800">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-stone-300 font-bold flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-amber-500" />
                      {kingdomsEditorialRules.title} — {kingdomsEditorialRules.subtitle}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {kingdomsEditorialRules.categories.map((r, idx) => (
                      <div key={idx} className="bg-zinc-950/70 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider block">
                            {r.type}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-stone-400">
                            {r.badge}
                          </span>
                        </div>
                        <p className="text-xs text-stone-300 font-serif leading-relaxed">
                          {r.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 7 Sacred Kingdom Navigational Medallions */}
              <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md space-y-4">
                <div className="text-center space-y-1">
                  <h3 className="text-xs font-mono uppercase tracking-widest text-amber-500 font-bold flex items-center justify-center gap-2">
                    <FlamingSevenStar size={16} showBorder={false} />
                    Selecione um Reino para Exibir o Fundamento Integral
                  </h3>
                  <p className="text-xs text-stone-400 font-mono">
                    Navegue pelos 7 reinos para desvendar sua teologia, mistérios, povos e atuações no amor, finanças e espírito
                  </p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-7 lg:gap-8 max-w-7xl mx-auto pt-4">
                  {kingdomsInCircle.map((kingInfo) => {
                    const isSelected = activeKingdomDataId === kingInfo.id;
                    const borderActiveColor = kingInfo.color;
                    
                    return (
                      <button
                        key={kingInfo.id}
                        id={`btn-kingdom-tab-${kingInfo.id}`}
                        onClick={() => {
                          const isFree = kingInfo.id === "encruzilhada";
                          if (!isSubscribed && !isFree) {
                            setIsSubscriptionModalOpen(true);
                            return;
                          }
                          setKingdomDataSearch(kingInfo.id);
                          const container = document.getElementById("active-kingdom-detail-card");
                          if (container) {
                            container.scrollIntoView({ behavior: "smooth", block: "nearest" });
                          }
                        }}
                        className="flex flex-col items-center justify-center group cursor-pointer transition-all duration-300 hover:scale-[1.08] active:scale-95 focus:outline-none"
                      >
                        {/* Mystic Circular Medallion */}
                        <div 
                          className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-xl ${
                            isSelected 
                              ? "bg-zinc-950 scale-105 z-10" 
                              : "bg-zinc-950/40 hover:bg-zinc-900/60"
                          }`}
                          style={{
                            boxShadow: isSelected ? `0 0 30px ${borderActiveColor}25, inset 0 0 15px ${borderActiveColor}15` : undefined
                          }}
                        >
                          <svg className="absolute inset-0 w-full h-full pointer-events-none select-none" viewBox="0 0 100 100">
                            <circle 
                              cx="50" 
                              cy="50" 
                              r="47" 
                              fill="none" 
                              stroke={isSelected ? borderActiveColor : "rgba(212, 163, 89, 0.15)"} 
                              strokeWidth={isSelected ? "1.25" : "0.75"} 
                              strokeDasharray={isSelected ? "3 1.5" : "3 4"}
                              className="transition-all duration-500" 
                            />
                            <circle 
                              cx="50" 
                              cy="50" 
                              r="42" 
                              fill="none" 
                              stroke={isSelected ? borderActiveColor : "rgba(212, 163, 89, 0.1)"} 
                              strokeWidth="0.5" 
                              className="transition-all duration-500 opacity-80"
                            />
                            <circle 
                              cx="50" 
                              cy="50" 
                              r="36" 
                              fill={isSelected ? `${borderActiveColor}08` : "transparent"} 
                              stroke={isSelected ? borderActiveColor : "rgba(212, 163, 89, 0.25)"} 
                              strokeWidth={isSelected ? "1.5" : "1"} 
                              className="transition-all duration-500"
                            />
                            <line x1="50" y1="2" x2="50" y2="7" stroke={isSelected ? borderActiveColor : "rgba(212, 163, 89, 0.3)"} strokeWidth={isSelected ? "1.5" : "0.75"} />
                            <line x1="50" y1="93" x2="50" y2="98" stroke={isSelected ? borderActiveColor : "rgba(212, 163, 89, 0.3)"} strokeWidth={isSelected ? "1.5" : "0.75"} />
                            <line x1="2" y1="50" x2="7" y2="50" stroke={isSelected ? borderActiveColor : "rgba(212, 163, 89, 0.3)"} strokeWidth={isSelected ? "1.5" : "0.75"} />
                            <line x1="93" y1="50" x2="98" y2="50" stroke={isSelected ? borderActiveColor : "rgba(212, 163, 89, 0.3)"} strokeWidth={isSelected ? "1.5" : "0.75"} />
                          </svg>

                          <div
                            className="relative z-10 w-9 h-9 md:w-11 md:h-11 flex items-center justify-center transition-all duration-500"
                            style={{
                              color: isSelected ? borderActiveColor : "rgba(212, 163, 89, 0.55)",
                              filter: isSelected ? `drop-shadow(0 0 8px ${borderActiveColor}60)` : "none"
                            }}
                          >
                            <svg className="w-full h-full" viewBox="0 0 40 40">
                              {renderKingdomDataSymbol(kingInfo.id, 1.4)}
                            </svg>
                          </div>
                        </div>
                        
                        <span 
                          className="text-xs md:text-sm font-bold font-mono tracking-widest uppercase text-center w-28 leading-snug transition-colors duration-300 mt-2 select-none"
                          style={{
                            color: isSelected ? borderActiveColor : "rgba(168, 162, 158, 0.7)"
                          }}
                        >
                          {kingInfo.name.replace("Reino do ", "").replace("Reino da ", "").replace("Reino das ", "").replace("Reino dos ", "")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Kingdom In-Depth Content Section */}
              <div id="active-kingdom-detail-card">
                {kingdomsData
                  .filter(king => king.id === activeKingdomDataId)
                  .map((king) => {
                    const getKingdomStyle = (kId: string) => {
                      switch (kId) {
                        case 'encruzilhada':
                          return {
                            bg: "from-red-950/40 via-zinc-900/80 to-zinc-950 border-red-500/30",
                            text: "text-red-400",
                            accentBg: "bg-red-950/40 border-red-800/40",
                            icon: <FlamingSevenStar size={16} showBorder={false} />
                          };
                        case 'cruzeiro':
                        case 'cruzeiros':
                          return {
                            bg: "from-purple-950/40 via-zinc-900/80 to-zinc-950 border-purple-500/30",
                            text: "text-purple-300",
                            accentBg: "bg-purple-950/40 border-purple-800/40",
                            icon: <FlamingSevenStar size={16} showBorder={false} />
                          };
                        case 'matas':
                          return {
                            bg: "from-emerald-950/40 via-zinc-900/80 to-zinc-950 border-emerald-500/30",
                            text: "text-emerald-400",
                            accentBg: "bg-emerald-950/40 border-emerald-800/40",
                            icon: <Wind className="w-4 h-4 text-emerald-400" />
                          };
                        case 'cemiterio':
                          return {
                            bg: "from-zinc-950/70 via-zinc-900/80 to-zinc-950 border-stone-600/30",
                            text: "text-stone-300",
                            accentBg: "bg-stone-900/50 border-stone-700/40",
                            icon: <Mountain className="w-4 h-4 text-stone-400" />
                          };
                        case 'almas':
                          return {
                            bg: "from-slate-950/70 via-zinc-900/80 to-zinc-950 border-slate-400/30",
                            text: "text-slate-200",
                            accentBg: "bg-slate-900/60 border-slate-700/50",
                            icon: <FlamingSevenStar size={16} showBorder={false} />
                          };
                        case 'lira':
                          return {
                            bg: "from-amber-950/40 via-zinc-900/80 to-zinc-950 border-amber-500/30",
                            text: "text-amber-400",
                            accentBg: "bg-amber-950/40 border-amber-800/40",
                            icon: <FlamingSevenStar size={16} showBorder={false} />
                          };
                        case 'praia':
                          return {
                            bg: "from-cyan-950/40 via-zinc-900/80 to-zinc-950 border-cyan-500/30",
                            text: "text-cyan-400",
                            accentBg: "bg-cyan-950/40 border-cyan-800/40",
                            icon: <Droplets className="w-4 h-4 text-cyan-400" />
                          };
                        default:
                          return {
                            bg: "from-purple-950/40 via-zinc-900/80 to-zinc-950 border-purple-500/30",
                            text: "text-purple-400",
                            accentBg: "bg-purple-950/40 border-purple-800/40",
                            icon: <FlamingSevenStar size={16} showBorder={false} />
                          };
                      }
                    };
                    const style = getKingdomStyle(king.id);

                    return (
                      <div 
                        key={king.id} 
                        className={`bg-gradient-to-br ${style.bg} border rounded-3xl p-6 sm:p-8 md:p-12 transition-all duration-500 relative overflow-hidden shadow-2xl space-y-10`}
                      >
                        {/* Kingdom Header Banner */}
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className={`text-xs font-mono tracking-widest uppercase px-3.5 py-1.5 rounded-md border flex items-center gap-2 border-zinc-800 bg-black/60 font-semibold ${style.text}`}>
                              {style.icon} Elemento: {king.esotericCorrespondences.element}
                            </span>
                            <span className="bg-black/60 text-amber-300 text-xs font-mono tracking-wider uppercase px-3.5 py-1.5 rounded-md border border-amber-500/30 font-semibold">
                              Metal: {king.esotericCorrespondences.metal}
                            </span>
                            <span className="bg-black/60 text-stone-300 text-xs font-mono tracking-wider uppercase px-3.5 py-1.5 rounded-md border border-zinc-800 font-semibold">
                              {king.esotericCorrespondences.planet} • {king.esotericCorrespondences.day}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <h3 className={`text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight ${style.text} font-bold drop-shadow-sm`}>
                              {king.name}
                            </h3>
                            <p className="text-lg md:text-xl text-amber-200/90 font-serif italic">
                              "{king.subhead}"
                            </p>
                          </div>
                        </div>

                        {/* Summary Triad: Princípio, Movimento & Campo Humano */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                          <div className="bg-black/60 p-5 rounded-2xl border border-zinc-800/80 space-y-1">
                            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block font-bold">
                              Princípio Central
                            </span>
                            <p className="text-sm md:text-base font-serif font-bold text-stone-100">
                              {king.principle}
                            </p>
                          </div>

                          <div className="bg-black/60 p-5 rounded-2xl border border-zinc-800/80 space-y-1">
                            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block font-bold">
                              Movimento Principal
                            </span>
                            <p className="text-sm md:text-base font-serif font-bold text-stone-100">
                              {king.movement}
                            </p>
                          </div>

                          <div className="bg-black/60 p-5 rounded-2xl border border-zinc-800/80 space-y-1">
                            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block font-bold">
                              Campo Humano
                            </span>
                            <p className="text-sm md:text-base font-serif font-bold text-stone-100">
                              {king.humanField}
                            </p>
                          </div>
                        </div>

                        {/* Pergunta Essencial Callout */}
                        <div className="bg-gradient-to-r from-amber-950/40 via-black/80 to-amber-950/40 border border-amber-500/40 rounded-2xl p-6 shadow-xl space-y-2">
                          <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center gap-2">
                            <FlamingSevenStar size={16} showBorder={false} />
                            A Pergunta Essencial do Reino
                          </span>
                          <p className="text-base sm:text-lg md:text-xl font-serif font-bold text-amber-100 italic">
                            "{king.essentialQuestion}"
                          </p>
                          {king.distinctionKey && (
                            <div className="pt-2 border-t border-amber-900/40 text-xs font-mono text-stone-300">
                              <strong className="text-amber-400">Chave de Distinção:</strong> {king.distinctionKey}
                            </div>
                          )}
                        </div>

                        {/* SECTION 1: O Fundamento no Tratado dos Sete Reinos */}
                        <div className="border-t border-zinc-800/80 pt-8 space-y-3">
                          <h4 className="text-sm font-mono uppercase tracking-widest text-amber-400 flex items-center gap-2 font-bold">
                            <BookMarked className="w-4 h-4 text-amber-500" />
                            O Fundamento na Teia Viva do Maioral
                          </h4>
                          <div className="bg-black/40 border border-zinc-800/70 rounded-2xl p-6 md:p-8">
                            <p className="text-base md:text-lg text-stone-200 leading-relaxed font-serif text-justify whitespace-pre-wrap">
                              {king.fundamento}
                            </p>
                          </div>
                        </div>

                        {/* SECTION 2: Polaridades (+ e -) */}
                        <div className="border-t border-zinc-800/80 pt-8 space-y-4">
                          <h4 className="text-sm font-mono uppercase tracking-widest text-stone-200 flex items-center gap-2 font-bold">
                            <Compass className="w-4 h-4 text-amber-500" />
                            Dinâmica de Polaridade: Quando Atua (+) e em Tensão (-)
                          </h4>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {/* Favorable */}
                            <div className="bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 space-y-3">
                              <div className="flex items-center gap-2 text-emerald-400">
                                <ShieldCheck className="w-5 h-5" />
                                <h5 className="text-base font-serif font-bold">
                                  Quando Atua Favoravelmente (+)
                                </h5>
                              </div>
                              <ul className="space-y-2 text-sm text-stone-200 font-serif">
                                {king.whenFavorable.map((item, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className="text-emerald-400 font-bold">✓</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Tension */}
                            <div className="bg-rose-950/20 border border-rose-800/40 rounded-2xl p-6 space-y-3">
                              <div className="flex items-center gap-2 text-rose-400">
                                <FlamingSevenStar size={20} showBorder={false} />
                                <h5 className="text-base font-serif font-bold">
                                  Quando Atua em Tensão ou Bloqueio (-)
                                </h5>
                              </div>
                              <ul className="space-y-2 text-sm text-stone-200 font-serif">
                                {king.whenTension.map((item, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className="text-rose-400 font-bold">✕</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>

                        {/* SECTION 3: Atuação nos 3 Campos Humanos (Amor, Dinheiro, Espírito) */}
                        <div className="border-t border-zinc-800/80 pt-8 space-y-4">
                          <h4 className="text-sm font-mono uppercase tracking-widest text-amber-400 flex items-center gap-2 font-bold">
                            <FlamingSevenStar size={16} showBorder={false} />
                            Atuação nos Três Grandes Campos Humanos
                          </h4>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {/* Amor */}
                            <div className="bg-black/60 border border-zinc-800/80 rounded-2xl p-6 space-y-2.5">
                              <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold flex items-center gap-1.5">
                                <Heart className="w-4 h-4" /> No Amor & Relações
                              </span>
                              <p className="text-sm text-stone-300 font-serif leading-relaxed">
                                {king.domains.love}
                              </p>
                            </div>

                            {/* Financeiro */}
                            <div className="bg-black/60 border border-zinc-800/80 rounded-2xl p-6 space-y-2.5">
                              <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                                <Coins className="w-4 h-4" /> No Material & Dinheiro
                              </span>
                              <p className="text-sm text-stone-300 font-serif leading-relaxed">
                                {king.domains.financial}
                              </p>
                            </div>

                            {/* Espiritual */}
                            <div className="bg-black/60 border border-zinc-800/80 rounded-2xl p-6 space-y-2.5">
                              <span className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold flex items-center gap-1.5">
                                <FlamingSevenStar size={16} showBorder={false} /> No Espiritual & Liturgia
                              </span>
                              <p className="text-sm text-stone-300 font-serif leading-relaxed">
                                {king.domains.spiritual}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* SECTION 4: Regência Tradicional & Correspondências */}
                        <div className="border-t border-zinc-800/80 pt-8 space-y-4">
                          <h4 className="text-sm font-mono uppercase tracking-widest text-stone-200 flex items-center gap-2 font-bold">
                            <ShieldCheck className="w-4 h-4 text-amber-500" />
                            Regência Ritual & Tradição da Quimbanda
                          </h4>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="space-y-1.5 bg-black/70 p-5 rounded-2xl border border-zinc-800/90 hover:border-amber-500/30 transition-all">
                              <span className="text-xs font-mono uppercase tracking-widest text-amber-400/90 block font-bold">Exu Regente</span>
                              <span className="text-lg md:text-xl font-serif font-bold text-amber-300 tracking-wide flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-red-500 shrink-0" /> {king.rulersTradition.exu}
                              </span>
                            </div>
                            <div className="space-y-1.5 bg-black/70 p-5 rounded-2xl border border-zinc-800/90 hover:border-amber-500/30 transition-all">
                              <span className="text-xs font-mono uppercase tracking-widest text-purple-400/90 block font-bold">Pombagira Regente</span>
                              <span className="text-lg md:text-xl font-serif font-bold text-amber-300 tracking-wide flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-purple-500 shrink-0" /> {king.rulersTradition.pombagira}
                              </span>
                            </div>
                            <div className="space-y-1.5 bg-black/70 p-5 rounded-2xl border border-zinc-800/90 hover:border-amber-500/30 transition-all">
                              <span className="text-xs font-mono uppercase tracking-widest text-amber-400/90 block font-bold">Astrologia Sagrada</span>
                              <span className="text-lg md:text-xl font-serif font-bold text-amber-300 tracking-wide flex items-center gap-2">
                                {king.esotericCorrespondences.planet} ({king.esotericCorrespondences.day})
                              </span>
                            </div>
                          </div>
                          
                          <p className="text-xs font-mono text-stone-400 italic">
                            * {king.rulersTradition.note}
                          </p>
                        </div>

                        {/* SECTION 5: Tipos de Territórios, Portais e Mistérios */}
                        <div className="border-t border-zinc-800/80 pt-8 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-sm font-mono uppercase tracking-widest text-stone-200 flex items-center gap-2 font-bold">
                              <Map className="w-4 h-4 text-amber-500" />
                              {king.territoriesAndMysteries.title}
                            </h4>
                            <span className="text-xs font-mono text-amber-400 font-semibold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                              {king.territoriesAndMysteries.items.length} Tipologias & Territórios
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {king.territoriesAndMysteries.items.map((item, idx) => (
                              <div key={idx} className="bg-black/50 border border-zinc-800/80 hover:border-amber-500/40 rounded-2xl p-6 space-y-3 transition-colors flex flex-col justify-between">
                                <div className="space-y-2">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    {item.category && (
                                      <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 font-semibold">
                                        {item.category}
                                      </span>
                                    )}
                                    {item.badge && (
                                      <span className="text-[10px] font-mono uppercase font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/25">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-start gap-2">
                                    <FlamingSevenStar size={14} showBorder={false} className="mt-0.5 shrink-0" />
                                    <h5 className="text-base font-serif font-bold text-amber-300">
                                      {item.label}
                                    </h5>
                                  </div>
                                </div>
                                <p className="text-sm text-stone-300 font-serif leading-relaxed text-justify">
                                  {item.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* SECTION 6: Os 7 Povos Tradicionais (Codificação de 49 Povos) */}
                        <div className="pt-8 border-t border-zinc-800/80 space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-mono uppercase tracking-widest text-stone-200 flex items-center gap-2 font-bold">
                              <Users className="w-4 h-4 text-amber-500" />
                              Os 7 Povos do Reino (Codificação de 49 Povos)
                            </h4>
                            <span className="text-xs font-mono text-amber-400 font-semibold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                              7 Falanges
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 gap-4">
                            {king.peoples49.map((povo, idx) => (
                              <div key={idx} className="bg-black/60 p-6 rounded-2xl border border-zinc-800/80 hover:border-amber-500/40 space-y-2.5 transition-colors">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <h5 className="text-lg md:text-xl font-serif font-bold text-amber-300 tracking-wide flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 text-xs font-mono flex items-center justify-center border border-amber-500/30">
                                      {idx + 1}
                                    </span>
                                    {povo.name}
                                  </h5>
                                  {povo.rulers && (
                                    <span className="text-xs md:text-sm font-mono text-amber-200 font-bold bg-zinc-900/90 px-3 py-1.5 rounded-lg border border-amber-500/30 shadow-sm">
                                      Comando: {povo.rulers}
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm md:text-base text-stone-300 font-serif leading-relaxed">
                                  {povo.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* SECTION 7: A Interpenetração com os Outros Reinos (63 Povos) */}
                        <div className="pt-8 border-t border-zinc-800/80 space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-mono uppercase tracking-widest text-amber-400 flex items-center gap-2 font-bold">
                              <FlamingSevenStar size={16} showBorder={false} />
                              A Interpenetração dos Reinos (Codificação de 63 Povos)
                            </h4>
                            <span className="text-xs font-mono text-stone-400 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-800">
                              9 Povos
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                            {king.peoples63.map((p, idx) => (
                              <div key={idx} className="bg-black/50 p-3.5 rounded-xl border border-zinc-850 text-xs text-stone-300 font-serif flex items-center gap-2">
                                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                                  {idx + 1}
                                </span>
                                <span>{p}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* O conteúdo detalhado das caídas fica restrito ao fluxo do Tata. */}
                        {false && king.oracleCaidas7 && king.oracleCaidas7.length > 0 && (
                          <div className="pt-8 border-t border-zinc-800/80 space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <h4 className="text-sm font-mono uppercase tracking-widest text-amber-400 flex items-center gap-2 font-bold">
                                  <Dices className="w-4 h-4 text-amber-500" />
                                  As 7 Caídas Litúrgicas do Oráculo ({king.name})
                                </h4>
                                <p className="text-xs text-stone-400 font-mono mt-0.5">
                                  Como este Reino responde especificamente em cada uma das 7 posições do lançamento oracular
                                </p>
                              </div>
                              <span className="text-xs font-mono text-amber-400 font-semibold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                                7 Posições Oraculares
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {!planPermissions.canAccessSeventhCaidaInKingdoms ? (
                                <div className="bg-zinc-950/90 border border-red-900/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-xl md:col-span-2">
                                  <div className="w-12 h-12 rounded-full bg-red-950/60 border border-red-700/50 flex items-center justify-center">
                                    <Lock className="w-6 h-6 text-red-400" />
                                  </div>
                                  <div className="space-y-1.5 max-w-lg">
                                    <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 font-bold block">
                                      Fundamento Oracular das 7 Caídas Restrito (Planos Trimestral VIP e Anual 777)
                                    </span>
                                    <h5 className="text-xl font-serif font-bold text-amber-300">
                                      Estudo Oracular das 7 Caídas no {king.name}
                                    </h5>
                                    <p className="text-xs text-stone-400 leading-relaxed">
                                      Nos planos Semanal e Mensal o Oráculo e as chaves de caída permanecem bloqueados. Faça upgrade para o <strong>Plano Trimestral VIP (R$ 333)</strong> ou <strong>Plano Anual VIP Mestre (R$ 777 com Oráculo Completo)</strong>.
                                    </p>
                                  </div>
                                  <button
                                    onClick={() => setIsSubscriptionModalOpen(true)}
                                    className="px-5 py-2.5 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
                                  >
                                    <Lock className="w-3.5 h-3.5" /> Fazer Upgrade (Trimestral / Anual 777)
                                  </button>
                                </div>
                              ) : king.oracleCaidas7.map((caida) => {
                                const isCaidaLocked = false;
                                if (isCaidaLocked) {
                                  return (
                                    <div
                                      key={caida.caidaNumber}
                                      className="bg-zinc-950/90 border border-red-900/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-xl md:col-span-2"
                                    >
                                      <div className="w-12 h-12 rounded-full bg-red-950/60 border border-red-700/50 flex items-center justify-center">
                                        <Lock className="w-6 h-6 text-red-400" />
                                      </div>
                                      <div className="space-y-1.5 max-w-lg">
                                        <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 font-bold block">
                                          7ª Caída Bloqueada no Modo Gratuito (Prévia até 6 Caídas)
                                        </span>
                                        <h5 className="text-xl font-serif font-bold text-amber-300">
                                          7ª Caída: Ancestralidade, Raiz Espiritual & Coroa Mediúnica
                                        </h5>
                                        <p className="text-xs text-stone-400 leading-relaxed">
                                          A revelação da 7ª Caída (Raiz Ancestral, Herança de Sangue e Guardião de Coroa) e o estudo oracular profundo são exclusivos para assinantes.
                                        </p>
                                      </div>
                                      <button
                                        onClick={() => setIsSubscriptionModalOpen(true)}
                                        className="px-5 py-2.5 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
                                      >
                                        <Lock className="w-3.5 h-3.5" /> Desbloquear 7ª Caída & Oráculo Completo
                                      </button>
                                    </div>
                                  );
                                }
                                return (
                                <div 
                                  key={caida.caidaNumber} 
                                  className="bg-black/80 border border-zinc-800/90 hover:border-amber-500/50 rounded-2xl p-5 md:p-6 space-y-4 transition-all flex flex-col justify-between shadow-xl"
                                >
                                  <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-3">
                                      <div className="flex items-center gap-2.5">
                                        <span className="w-7 h-7 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-bold flex items-center justify-center border border-amber-500/40">
                                          {caida.caidaNumber}
                                        </span>
                                        <h5 className="text-lg font-serif font-bold text-amber-200">
                                          {caida.title}
                                        </h5>
                                      </div>
                                      <span className="text-[10px] font-mono uppercase text-amber-400/90 bg-zinc-900/90 px-2.5 py-1 rounded-lg border border-zinc-800">
                                        Caída {caida.caidaNumber}/7
                                      </span>
                                    </div>
                                    
                                    {caida.theme && (
                                      <div className="text-xs font-mono text-amber-300/90 bg-amber-950/20 px-3 py-1.5 rounded-lg border border-amber-900/30">
                                        <span className="text-stone-400 font-bold">Tema Litúrgico:</span> {caida.theme}
                                      </div>
                                    )}

                                    {/* Detailed Items list if present */}
                                    {caida.items && caida.items.length > 0 && (
                                      <div className="space-y-2 pt-1">
                                        {caida.items.map((item, itemIdx) => {
                                          const kLower = item.key.toLowerCase();
                                          const isPositive = kLower.includes("+") || kLower.includes("positivo") || kLower.includes("vitória") || kLower.includes("aberto");
                                          const isNegative = kLower.includes("−") || kLower.includes("-") || kLower.includes("tensão") || kLower.includes("negativo") || kLower.includes("derrota") || kLower.includes("fechado");
                                          const isSpiritual = kLower.includes("espiritual") || kLower.includes("invisível") || kLower.includes("cara");
                                          const isMaterial = kLower.includes("material") || kLower.includes("concreto") || kLower.includes("coroa");
                                          const isAdvice = kLower.includes("conselho") || kLower.includes("vencer") || kLower.includes("prescrição");

                                          let badgeClass = "bg-zinc-900/90 text-stone-300 border-zinc-750";
                                          let borderClass = "border-zinc-800";
                                          if (isPositive) {
                                            badgeClass = "bg-emerald-950/80 text-emerald-300 border-emerald-800/60";
                                            borderClass = "border-emerald-900/40 bg-emerald-950/10";
                                          } else if (isNegative) {
                                            badgeClass = "bg-rose-950/80 text-rose-300 border-rose-800/60";
                                            borderClass = "border-rose-900/40 bg-rose-950/10";
                                          } else if (isSpiritual) {
                                            badgeClass = "bg-purple-950/80 text-purple-300 border-purple-800/60";
                                            borderClass = "border-purple-900/40 bg-purple-950/10";
                                          } else if (isAdvice) {
                                            badgeClass = "bg-amber-950/80 text-amber-300 border-amber-800/60";
                                            borderClass = "border-amber-900/40 bg-amber-950/10";
                                          }

                                          return (
                                            <div key={itemIdx} className={`p-3 rounded-xl border ${borderClass} space-y-1 text-xs`}>
                                              <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${badgeClass}`}>
                                                {item.key}
                                              </span>
                                              <p className="text-stone-300 font-serif leading-relaxed pl-1 pt-0.5">
                                                {item.value}
                                              </p>
                                            </div>
                                          );
                                        })}
                                      </div>
                                    )}

                                    {/* Polaridade Aberta (+) */}
                                    {caida.positive && (
                                      <div className="bg-emerald-950/20 border border-emerald-800/40 rounded-xl p-3 space-y-1">
                                        <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold uppercase">
                                          <CheckCircle2 className="w-3.5 h-3.5" />
                                          <span>Quando Aberto / Favorável (+)</span>
                                        </div>
                                        <p className="text-xs text-stone-300 font-serif leading-relaxed">
                                          {caida.positive}
                                        </p>
                                      </div>
                                    )}

                                    {/* Polaridade Fechada (-) */}
                                    {caida.tension && (
                                      <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-3 space-y-1">
                                        <div className="flex items-center gap-1.5 text-rose-400 text-xs font-mono font-bold uppercase">
                                          <FlamingSevenStar size={14} showBorder={false} />
                                          <span>Quando Fechado / Bloqueio (-)</span>
                                        </div>
                                        <p className="text-xs text-stone-300 font-serif leading-relaxed">
                                          {caida.tension}
                                        </p>
                                      </div>
                                    )}
                                  </div>

                                  {/* Ação Espiritual / Litúrgica */}
                                  {caida.spiritualAction && (
                                    <div className="bg-amber-950/20 border border-amber-800/40 rounded-xl p-3 space-y-1 mt-1">
                                      <div className="flex items-center gap-1.5 text-amber-400 text-[11px] font-mono font-bold uppercase">
                                        <FlamingSevenStar size={14} showBorder={false} />
                                        <span>Ação Espiritual & Prescrição</span>
                                      </div>
                                      <p className="text-xs text-amber-100/90 font-serif leading-relaxed italic">
                                        {caida.spiritualAction}
                                      </p>
                                    </div>
                                  )}
                                </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* SECTION 9: Entidades Catalogadas do Reino */}
                        {(() => {
                          const kingdomKey = king.id === 'cruzeiro' ? 'cruzeiros' : king.id;
                          const kingdomEntities = ancestralEntities.filter(
                            ent => ent.primaryKingdom === kingdomKey || ent.primaryKingdom === king.id
                          );

                          if (kingdomEntities.length === 0) return null;

                          return (
                            <div className="pt-8 border-t border-zinc-800/80 space-y-4">
                              <div className="flex items-center justify-between">
                                <h4 className="text-sm font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center gap-2">
                                  <FlamingSevenStar size={16} showBorder={false} />
                                  Catalogação das Entidades e Chefes de Legião ({kingdomEntities.length})
                                </h4>
                                <button 
                                  onClick={() => {
                                    setEntityKingdomDataFilter(kingdomKey);
                                    setActiveTab("entities");
                                  }}
                                  className="text-xs text-amber-400 hover:underline font-mono font-semibold"
                                >
                                  Ver no Catálogo Geral →
                                </button>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {kingdomEntities.map(ent => {
                                  const isEntUnlocked = planPermissions.isEntityUnlocked(ent.id);
                                  if (!isEntUnlocked) {
                                    return (
                                      <div key={ent.id} className="p-6 bg-black/70 border border-red-900/40 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 shadow-xl min-h-[220px]">
                                        <Lock className="w-7 h-7 text-red-500" />
                                        <h5 className="text-lg font-serif font-bold text-stone-300">{ent.name}</h5>
                                        <p className="text-xs text-stone-400 max-w-xs leading-relaxed">
                                          {planPermissions.planId === "semanal"
                                            ? "O Plano Semanal libera apenas o Rei e a Rainha principais de cada Reino. Faça upgrade para o Mensal, Trimestral ou Anual 777 para liberar esta falange."
                                            : planPermissions.planId === "mensal"
                                            ? "Esta falange avançada é exclusiva dos planos Trimestral VIP (R$ 333) e Anual VIP Mestre (R$ 777)."
                                            : "Arquétipo, Raiz Ancestral, Voz Oracular e fundamentos de oferenda exclusivos para assinantes."}
                                        </p>
                                        <button
                                          onClick={() => setIsSubscriptionModalOpen(true)}
                                          className="px-4 py-2 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-bold transition-all"
                                        >
                                          Desbloquear Falange Completa
                                        </button>
                                      </div>
                                    );
                                  }
                                  return (
                                  <div key={ent.id} className="p-6 bg-black/80 border border-zinc-800/90 rounded-2xl space-y-3.5 hover:border-amber-500/50 transition-all shadow-xl">
                                    <div className="flex items-start justify-between gap-3">
                                      <h5 className="text-xl md:text-2xl font-serif font-bold text-amber-300 tracking-wide leading-tight">{ent.name}</h5>
                                      <span className={`text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-lg shrink-0 ${
                                        ent.type === 'exu' ? 'bg-red-950 text-red-300 border border-red-700/60 shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 'bg-purple-950 text-purple-200 border border-purple-700/60 shadow-[0_0_10px_rgba(168,85,247,0.2)]'
                                      }`}>
                                        {ent.type}
                                      </span>
                                    </div>
                                    <p className="text-sm md:text-base text-amber-200/90 italic font-serif border-l-2 border-amber-500/50 pl-3 my-1.5 font-medium">{ent.meaning}</p>
                                    <p className="text-sm md:text-base text-stone-200 leading-relaxed">{ent.description}</p>
                                    {(ent.personalityArchetype || ent.ancestralRootRole || ent.oracleVoice) && (
                                      <div className="space-y-2 bg-zinc-950/90 p-3.5 rounded-xl border border-amber-900/30 text-xs">
                                        {ent.personalityArchetype && (
                                          <div>
                                            <span className="text-amber-300 font-mono text-[10px] uppercase font-bold block">Arquétipo de Personalidade:</span>
                                            <span className="text-stone-200 leading-relaxed">{ent.personalityArchetype}</span>
                                          </div>
                                        )}
                                        {ent.ancestralRootRole && (
                                          <div>
                                            <span className="text-purple-300 font-mono text-[10px] uppercase font-bold block">Raiz Ancestral & Coroa:</span>
                                            <span className="text-stone-200 leading-relaxed">{ent.ancestralRootRole}</span>
                                          </div>
                                        )}
                                        {ent.oracleVoice && (
                                          <div className="pt-1 border-t border-zinc-900">
                                            <span className="text-red-400 font-mono text-[10px] uppercase font-bold block">Voz Oracular:</span>
                                            <span className="text-amber-200 font-serif italic">"{ent.oracleVoice}"</span>
                                          </div>
                                        )}
                                      </div>
                                    )}
                                    <div className="text-xs md:text-sm text-stone-300 space-y-2 pt-3 border-t border-zinc-900">
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        <div className="bg-zinc-950/80 p-2.5 rounded-lg border border-zinc-900">
                                          <span className="text-amber-400/90 font-mono text-[11px] uppercase font-bold block">Bebida:</span> 
                                          <span className="text-stone-200 font-medium">{ent.beverage}</span>
                                        </div>
                                        <div className="bg-zinc-950/80 p-2.5 rounded-lg border border-zinc-900">
                                          <span className="text-amber-400/90 font-mono text-[11px] uppercase font-bold block">Fumo:</span> 
                                          <span className="text-stone-200 font-medium">{ent.smoke}</span>
                                        </div>
                                      </div>
                                      <div className="bg-zinc-950/80 p-2.5 rounded-lg border border-zinc-900">
                                        <span className="text-amber-400/90 font-mono text-[11px] uppercase font-bold block">Oferendas:</span> 
                                        <span className="text-stone-200 font-medium">{ent.offerings}</span>
                                      </div>
                                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                        <span className="text-emerald-400/90 font-mono text-[11px] uppercase font-bold mr-1">Ervas:</span>
                                        {ent.herbs.map((herb, idx) => (
                                          <button
                                            key={idx}
                                            onClick={() => handleHerbClick(herb)}
                                            className="bg-emerald-950/70 text-emerald-200 border border-emerald-800/60 hover:border-emerald-400 hover:bg-emerald-900/80 text-xs px-2.5 py-1 rounded-lg font-medium transition-all shadow-sm"
                                          >
                                            {herb}
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })()}

                      </div>
                    );
                  })}
              </div>

              {/* O catálogo oracular completo fica restrito ao fluxo do Tata. */}
              {false && (!planPermissions.canAccessKingdomCombinations ? (
                <div id="section-21-combinations" className="bg-black border border-red-900/50 rounded-3xl p-8 md:p-12 shadow-2xl text-center space-y-5 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-red-950/60 border border-red-700/50 flex items-center justify-center">
                    <Lock className="w-8 h-8 text-red-400" />
                  </div>
                  <div className="space-y-2 max-w-xl">
                    <span className="text-[10px] font-mono tracking-widest text-red-400 font-bold bg-red-950/40 px-3 py-1 rounded-full border border-red-800/40 uppercase inline-block">
                      EXCLUSIVO TRIMESTRAL VIP (R$ 333) & ANUAL VIP 777 (R$ 777)
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-serif text-amber-300 font-bold">
                      Simulador de Cruzamentos & As 28 Matrizes Oraculares dos 7 Reinos
                    </h3>
                    <p className="text-sm text-stone-400 leading-relaxed">
                      O estudo completo dos 28 cruzamentos entre Búzios e Tridente (incluindo Arquétipo de Personalidade na 1ª Caída e Herança Ancestral na 7ª Caída) é restrito aos planos <strong>Trimestral VIP</strong> e <strong>Anual VIP 777</strong>.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubscriptionModalOpen(true)}
                    className="px-6 py-3 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
                  >
                    <Lock className="w-4 h-4" /> Desbloquear nos Planos Trimestral ou Anual 777
                  </button>
                </div>
              ) : (
              <div id="section-21-combinations" className="bg-black border border-amber-500/30 rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 uppercase inline-block mb-2">
                      SINTAXE DO ORÁCULO DE QUIMBANDA
                    </span>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-stone-100 font-bold">
                      {readingOrderGuide.title}
                    </h3>
                    <p className="text-sm text-amber-300/80 font-mono mt-1">
                      {readingOrderGuide.subtitle}
                    </p>
                  </div>
                  <div className="bg-zinc-950 border border-zinc-800 px-4 py-2 rounded-xl text-xs text-stone-300 font-mono flex items-center gap-2">
                    <span className="text-amber-500 font-bold text-sm">28</span>
                    <span>Cruzamentos & Matrizes Puras</span>
                  </div>
                </div>

                {/* Principle and Direction Explanation */}
                <div className="bg-zinc-950/70 p-5 rounded-2xl border border-zinc-850 space-y-3">
                  <p className="text-sm md:text-base text-stone-200 font-serif leading-relaxed">
                    {readingOrderGuide.principle}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    {readingOrderGuide.examples.map((ex, idx) => (
                      <div key={idx} className="bg-black/60 p-4 rounded-xl border border-zinc-800 space-y-1">
                        <span className="text-xs font-mono text-amber-400 font-bold block">
                          {ex.order}
                        </span>
                        <p className="text-xs text-stone-300 font-serif leading-relaxed">
                          {ex.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Combiner Selector */}
                <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 space-y-6">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center gap-2">
                    <Compass className="w-4 h-4 text-amber-500" />
                    Simulador Interativo de Cruzamento de Reinos
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Realm 1 (Origem) */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase text-stone-400 font-bold block">
                        Reino 1 (Origem / Búzios):
                      </label>
                      <select
                        value={comboK1}
                        onChange={(e) => setComboK1(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 text-stone-200 text-sm px-4 py-3 rounded-xl focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                      >
                        <option value="encruzilhada">Reino das Encruzilhadas (1)</option>
                        <option value="cruzeiro">Reino dos Cruzeiros (2)</option>
                        <option value="matas">Reino das Matas (3)</option>
                        <option value="cemiterio">Reino da Kalunga Pequena (Cemitério) (4)</option>
                        <option value="almas">Reino das Almas (5)</option>
                        <option value="lira">Reino da Lira (6)</option>
                        <option value="praia">Reino da Praia (Kalunga Grande) (7)</option>
                      </select>
                    </div>

                    {/* Realm 2 (Destino) */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono uppercase text-stone-400 font-bold block">
                        Reino 2 (Destino / Tridente):
                      </label>
                      <select
                        value={comboK2}
                        onChange={(e) => setComboK2(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 text-stone-200 text-sm px-4 py-3 rounded-xl focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
                      >
                        <option value="encruzilhada">Reino das Encruzilhadas (1)</option>
                        <option value="cruzeiro">Reino dos Cruzeiros (2)</option>
                        <option value="matas">Reino das Matas (3)</option>
                        <option value="cemiterio">Reino da Kalunga Pequena (Cemitério) (4)</option>
                        <option value="almas">Reino das Almas (5)</option>
                        <option value="lira">Reino da Lira (6)</option>
                        <option value="praia">Reino da Praia (Kalunga Grande) (7)</option>
                      </select>
                    </div>
                  </div>

                  {/* Active Combination Reveal Card */}
                  {activeCombo && (
                    <div className="bg-black p-6 md:p-8 rounded-2xl border border-amber-500/40 space-y-6 shadow-2xl">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
                        <div>
                          <span className="text-xs font-mono text-amber-400 uppercase font-bold tracking-wider block">
                            Fórmula do Cruzo:
                          </span>
                          <h4 className="text-2xl font-serif font-bold text-amber-300">
                            {activeCombo.title} = {activeCombo.formula}
                          </h4>
                        </div>
                        <span className="text-xs font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-1 rounded-full font-bold">
                          {comboK1 === comboK2 ? "Auto-Reforço do Reino" : `${comboK1.toUpperCase()} ➔ ${comboK2.toUpperCase()}`}
                        </span>
                      </div>

                      <p className="text-base text-stone-200 font-serif leading-relaxed">
                        {activeCombo.summary}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-emerald-950/20 border border-emerald-800/40 p-4 rounded-xl space-y-1">
                          <span className="text-xs font-mono uppercase text-emerald-400 font-bold block">
                            ✓ Manifestação Aberta / Favorável:
                          </span>
                          <p className="text-xs md:text-sm text-stone-300 font-serif leading-relaxed">
                            {activeCombo.positive}
                          </p>
                        </div>

                        <div className="bg-rose-950/20 border border-rose-800/40 p-4 rounded-xl space-y-1">
                          <span className="text-xs font-mono uppercase text-rose-400 font-bold block">
                            ✕ Manifestação Fechada / Bloqueio:
                          </span>
                          <p className="text-xs md:text-sm text-stone-300 font-serif leading-relaxed">
                            {activeCombo.tension}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-zinc-900">
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1">
                          <span className="text-xs font-mono uppercase text-rose-400 font-bold block flex items-center gap-1">
                            <Heart className="w-3.5 h-3.5" /> No Amor:
                          </span>
                          <p className="text-xs text-stone-300 font-serif leading-relaxed">
                            {activeCombo.love}
                          </p>
                        </div>

                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1">
                          <span className="text-xs font-mono uppercase text-amber-400 font-bold block flex items-center gap-1">
                            <Coins className="w-3.5 h-3.5" /> No Financeiro:
                          </span>
                          <p className="text-xs text-stone-300 font-serif leading-relaxed">
                            {activeCombo.financial}
                          </p>
                        </div>

                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1">
                          <span className="text-xs font-mono uppercase text-purple-400 font-bold block flex items-center gap-1">
                            <FlamingSevenStar size={14} showBorder={false} /> No Espiritual:
                          </span>
                          <p className="text-xs text-stone-300 font-serif leading-relaxed">
                            {activeCombo.spiritual}
                          </p>
                        </div>
                      </div>

                      {(activeCombo.personalityImpact || activeCombo.ancestralImpact) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-zinc-900">
                          {activeCombo.personalityImpact && (
                            <div className="bg-amber-950/20 p-4 rounded-xl border border-amber-800/40 space-y-1">
                              <span className="text-xs font-mono uppercase text-amber-300 font-bold block">
                                Arquétipo de Personalidade (1ª Caída):
                              </span>
                              <p className="text-xs md:text-sm text-stone-200 font-serif leading-relaxed">
                                {activeCombo.personalityImpact}
                              </p>
                            </div>
                          )}
                          {activeCombo.ancestralImpact && (
                            <div className="bg-purple-950/25 p-4 rounded-xl border border-purple-800/40 space-y-1">
                              <span className="text-xs font-mono uppercase text-purple-300 font-bold block">
                                Herança Ancestral & Raiz de Coroa (7ª Caída):
                              </span>
                              <p className="text-xs md:text-sm text-stone-200 font-serif leading-relaxed">
                                {activeCombo.ancestralImpact}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Complete Searchable Catalog of the 28 Combinations */}
                <div className="space-y-4 pt-4 border-t border-zinc-800">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-stone-300 font-bold flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-amber-500" />
                      Catálogo Integral de Combinações & Matrizes ({filteredCombinations.length})
                    </h4>
                    <div className="relative w-full sm:w-72">
                      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                      <input
                        type="text"
                        value={comboFilter}
                        onChange={(e) => setComboFilter(e.target.value)}
                        placeholder="Buscar por reino, tema ou fórmula..."
                        className="w-full bg-zinc-950 border border-zinc-800 text-stone-200 text-xs pl-9 pr-4 py-2 rounded-xl focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredCombinations.map((c) => (
                      <div
                        key={c.id}
                        className="bg-zinc-950 p-5 rounded-2xl border border-zinc-850 hover:border-amber-500/40 transition-colors space-y-3 flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <h5 className="text-base font-serif font-bold text-amber-300">
                              {c.title}
                            </h5>
                            <span className="text-[10px] font-mono text-stone-400 bg-black px-2 py-0.5 rounded border border-zinc-800">
                              {c.formula}
                            </span>
                          </div>
                          <p className="text-xs text-stone-300 font-serif leading-relaxed">
                            {c.summary}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-zinc-900 text-[11px] font-serif space-y-1.5">
                          <div>
                            <strong className="text-rose-400 font-mono text-[10px] uppercase block">Amor:</strong>
                            <span className="text-stone-300">{c.love}</span>
                          </div>
                          <div>
                            <strong className="text-amber-400 font-mono text-[10px] uppercase block">Financeiro:</strong>
                            <span className="text-stone-300">{c.financial}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
              ))}

            </div>
          );
        })()}
        {/* TAB 3: HERBS ENCYCLOPEDIA */}
        {activeTab === "herbs" && (
          <div id="tab-herbs-encyclopedia" className="space-y-8">
            {/* Header intro */}
            <div className="space-y-3 pb-2 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Guia de Ka'a · Fitologia Sagrada</p>
              <h2 className="font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>Ervas Sagradas</h2>
              <div className="mx-auto h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
              <p className="mx-auto max-w-3xl text-base italic leading-relaxed text-stone-200">
                Obra de referência profunda sobre a flora nativa, cipós, arbustos e árvores ritualísticas adaptadas na tradição Ypykuera da Quimbanda Ka'auna — energias, associações com os 7 Reinos, uso de banhos e defumações e precauções severas.
              </p>
            </div>

            {/* Filter controls block */}
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-4">
              {/* Top row: Search and energy filter */}
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-500" />
                  <input
                    type="text"
                    placeholder="Buscar erva por nome comum, científico ou família botânica..."
                    value={herbSearch}
                    onChange={(e) => setHerbSearch(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-all"
                  />
                </div>
                <div id="herb-filters" className="flex gap-2 w-full md:w-auto">
                  <select
                    value={herbEnergyFilter}
                    onChange={(e) => setHerbEnergyFilter(e.target.value)}
                    className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-stone-300 focus:outline-none focus:border-amber-500 transition-all cursor-pointer w-full md:w-48"
                  >
                    <option value="all">Todas as Energias</option>
                    <option value="Planta Quente">Plantas Quentes</option>
                    <option value="Planta Morna">Plantas Mornas</option>
                    <option value="Planta Fria">Plantas Frias</option>
                  </select>
                </div>
              </div>

              {/* Bottom row: Alphabet search bar! */}
              <div className="space-y-2">
                <div className="text-[10px] text-stone-500 uppercase tracking-wider font-mono">Índice Alfabético (A-Z)</div>
                <div className="flex flex-wrap gap-1.5 p-2 bg-zinc-950/80 rounded-lg border border-zinc-850 justify-center">
                  <button
                    onClick={() => { setSelectedHerbLetter("all"); }}
                    className={`px-3 py-1 text-xs rounded transition-all cursor-pointer ${selectedHerbLetter === "all" ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" : "text-stone-400 hover:text-stone-200 bg-zinc-900 border border-zinc-800/50"}`}
                  >
                    Todas
                  </button>
                  {alphabet.map((letter) => {
                    const hasHerbs = lettersWithHerbs.has(letter);
                    return (
                      <button
                        key={letter}
                        onClick={() => { setSelectedHerbLetter(letter); }}
                        className={`relative w-8 h-8 flex flex-col items-center justify-center text-xs rounded transition-all cursor-pointer ${
                          selectedHerbLetter === letter
                            ? "bg-amber-600/30 text-amber-200 border border-amber-500/50"
                            : hasHerbs
                            ? "bg-zinc-800 text-stone-100 border border-zinc-700/60 hover:bg-zinc-700 hover:text-white"
                            : "bg-zinc-900 text-stone-500 border border-zinc-800/45 hover:bg-zinc-850 hover:text-stone-400"
                        }`}
                      >
                        <span>{letter}</span>
                        {hasHerbs && (
                          <span className="absolute bottom-1 w-1 h-1 rounded-full bg-amber-500 animate-pulse" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Encyclopedia Core Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left sidebar: Matched herbs list */}
              <div className="lg:col-span-3 space-y-3">
                <div className="bg-zinc-900/60 p-4 border border-zinc-800 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[11px] font-semibold uppercase tracking-wider text-amber-500 font-mono">Catálogo ({filteredHerbs.length})</h3>
                    {selectedHerbLetter !== "all" && (
                      <button
                        onClick={() => setSelectedHerbLetter("all")}
                        className="text-[9px] text-amber-500 hover:underline cursor-pointer font-mono"
                      >
                        Limpar Filtro
                      </button>
                    )}
                  </div>
                  
                  <div className="space-y-1.5 max-h-[550px] overflow-y-auto pr-1">
                    {filteredHerbs.map((h) => {
                      const isFree = ["aroeira", "arruda", "alecrim"].includes(h.id);
                      const isLocked = !isSubscribed && !isFree;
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
                        className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer flex flex-col justify-between ${selectedHerbId === h.id ? "bg-amber-500/10 border-amber-500/40 text-amber-300" : "bg-zinc-950 border-zinc-900 hover:bg-zinc-800 text-stone-300"} ${isLocked ? "opacity-70" : ""}`}
                      >
                        <div className="flex justify-between items-start w-full gap-1">
                          <strong className="text-xs font-serif leading-tight flex items-center gap-1.5">
                            {isLocked && <Lock className="w-3 h-3 text-red-400" />}
                            {h.nomePopular}
                          </strong>
                          <span className={`text-[8.5px] px-1 py-0.2 rounded uppercase font-mono tracking-tight shrink-0 h-fit ${
                            h.classificacaoEnergia === "Planta Quente" ? "bg-red-500/10 border border-red-500/25 text-red-300" : 
                            h.classificacaoEnergia === "Planta Morna" ? "bg-yellow-500/10 border border-yellow-500/25 text-yellow-300" : 
                            "bg-cyan-500/10 border border-cyan-500/25 text-cyan-300"
                          }`}>{h.classificacaoEnergia.split(" ")[1]}</span>
                        </div>
                        <span className="text-[10px] text-stone-500 italic mt-1 font-mono line-clamp-1">{h.nomeCientifico}</span>
                      </button>
                    )})}

                    {filteredHerbs.length === 0 && (
                      <div className="text-center py-6 text-stone-600 italic text-[11px]">
                        Nenhuma planta carregada com este filtro.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right main panel: Ficha Completa */}
              <div className="lg:col-span-9 space-y-6">
                {activeHerb ? (
                  (() => {
                     const isFree = ["aroeira", "arruda", "alecrim"].includes(activeHerb.id);
                     const isLocked = !isSubscribed && !isFree;
                     
                     if (isLocked) {
                       return (
                          <div className="bg-zinc-900 border border-red-900/40 rounded-2xl p-12 text-center space-y-6 flex flex-col items-center justify-center relative overflow-hidden h-full min-h-[400px]">
                            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/80 z-0" />
                            <div className="w-20 h-20 bg-red-950/50 rounded-full flex items-center justify-center border border-red-900/30 relative z-10">
                              <Lock className="w-10 h-10 text-red-500" />
                            </div>
                            <div className="space-y-3 relative z-10 max-w-lg">
                              <h3 className="text-2xl font-serif text-amber-300">Conteúdo Restrito ({activeHerb.nomePopular})</h3>
                              <p className="text-sm text-stone-400 leading-relaxed">
                                A ficha completa de propriedades magísticas, usos ancestrais e banhos desta erva é exclusiva para membros ativos.
                              </p>
                              <button 
                                onClick={() => setIsSubscriptionModalOpen(true)}
                                className="mt-4 px-6 py-3 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-xl font-bold flex items-center gap-2 mx-auto transition-all"
                              >
                                <Lock className="w-4 h-4" /> Desbloquear Catálogo Completo
                              </button>
                            </div>
                          </div>
                       );
                     }

                     return (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-8">
                    
                    {/* Header Details */}
                    <div className="space-y-4 pb-6 border-b border-zinc-800">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-3xl font-serif text-stone-100">{activeHerb.nomePopular}</h3>
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono">Letra {activeHerb.letra}</span>
                            {isAdmin && (
                              <button
                                onClick={() => {
                                  const herbText = `${activeHerb.nomePopular} (${activeHerb.nomeCientifico})\nClassificação: ${activeHerb.classificacaoEnergia}\nOutros nomes: ${activeHerb.outrosNomes.join(", ")}\n\nUsos Espirituais:\n${activeHerb.usosEspirituais}\n\nUsos Mágicos:\n${activeHerb.usosMagicos}`;
                                  handleAdminCopy(herbText, `Ficha de ${activeHerb.nomePopular} copiada!`);
                                }}
                                className="px-2.5 py-1 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 rounded-lg text-xs font-mono text-amber-300 flex items-center gap-1 cursor-pointer"
                              >
                                <Copy className="w-3 h-3 text-amber-400" /> Copiar Erva (Admin)
                              </button>
                            )}
                          </div>
                          <span className="text-stone-400 italic font-mono text-sm block mt-1">{activeHerb.nomeCientifico}</span>
                          {activeHerb.outrosNomes.length > 0 && (
                            <span className="text-stone-500 text-xs mt-1 block">Outros nomes populares: {activeHerb.outrosNomes.join(", ")}</span>
                          )}
                        </div>

                        {/* Badges card */}
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 rounded bg-zinc-950 border border-zinc-850 text-xs font-mono text-stone-300">Família Botânica: <strong className="text-stone-100">{activeHerb.familiaBotanica}</strong></span>
                          <span className="px-3 py-1 rounded bg-zinc-950 border border-zinc-850 text-xs font-mono text-stone-300">Origem: <strong className="text-stone-100">{activeHerb.origem}</strong></span>
                        </div>
                      </div>

                      <div className="bg-zinc-950/80 p-4 rounded-xl border border-zinc-850 text-xs space-y-2">
                        <strong className="text-stone-500 uppercase tracking-widest font-mono text-[9px] block">Ocorrência e Biomas Brasileiros</strong>
                        <div className="flex flex-wrap gap-1.5">
                          {activeHerb.regioes.map((reg) => (
                            <span key={reg} className="bg-zinc-900 text-stone-400 px-2.5 py-0.5 rounded border border-zinc-800 font-mono text-[10px]">{reg}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Classificação Energética and Astrológica */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      
                      {/* Energy Card */}
                      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 flex flex-col space-y-2">
                        <span className="text-stone-500 text-[9px] uppercase font-mono tracking-wider">Classificação de Força</span>
                        <div className="flex items-center gap-2 border-b border-zinc-900 pb-1.5">
                          <span className={`w-3.5 h-3.5 rounded-full ${
                            activeHerb.classificacaoEnergia === "Planta Quente" ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.4)] animate-pulse" :
                            activeHerb.classificacaoEnergia === "Planta Morna" ? "bg-amber-500 shadow-[0_0_15px_rgba(234,179,8,0.2)]" : 
                            "bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                          }`} />
                          <strong className="text-stone-200 font-serif">{activeHerb.classificacaoEnergia}</strong>
                        </div>
                        <p className="text-[11px] text-stone-400 leading-relaxed">
                          {activeHerb.classificacaoEnergia === "Planta Quente" && "Propriedades ácidas, rudes e corrosivas. Indicada para ritos severos de contrafeição, quebras drásticas de demandas e banimentos agressivos na encruzilhada."}
                          {activeHerb.classificacaoEnergia === "Planta Morna" && "Vibração construtiva, equilibrada e de sustentação mediúnica. Usada em rituais atrativos de prosperidade, abertura de canais intelectuais ou recomposição energética áurica."}
                          {activeHerb.classificacaoEnergia === "Planta Fria" && "Atua na refrigeração e acalmamento direto de efervescências psíquicas densas, reordenamento do chakra da coroa e fomento de noites de sono tranquilizador."}
                        </p>
                      </div>

                      {/* Element Card */}
                      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 flex flex-col space-y-2">
                        <span className="text-stone-500 text-[9px] uppercase font-mono tracking-wider">Elementos Correspondentes</span>
                        <div className="flex flex-wrap gap-1.5 border-b border-zinc-900 pb-1.5">
                          {activeHerb.elementos.map((el) => (
                            <span key={el} className="bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] px-2 py-0.5 rounded font-mono font-semibold">{el}</span>
                          ))}
                        </div>
                        <p className="text-[11px] text-stone-400 leading-relaxed">
                          Fatores fundamentais que determinam como a planta se comunica no plano sutil. 
                          {activeHerb.elementos.includes("Fogo") && " O elemento Fogo traz calor, combatividade ativa e força agressiva."}
                          {activeHerb.elementos.includes("Terra") && " O elemento Terra proporciona aterramento firme, estrutura física e atração de riquezas."}
                          {activeHerb.elementos.includes("Água") && " O elemento Água rege a purificação emocional de feridas, as intuições e a calmaria mansa."}
                          {activeHerb.elementos.includes("Ar") && " O elemento Ar sintoniza as comunicações mentais, clareza intelectual e circulação sutil."}
                          {activeHerb.elementos.includes("Lua") && " A influência da Lua amplifica percepções oníricas e limpezas misteriosas de luto."}
                        </p>
                      </div>

                      {/* Planet Card */}
                      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 flex flex-col space-y-2">
                        <span className="text-stone-500 text-[9px] uppercase font-mono tracking-wider">Planeta Regente Principal</span>
                        <div className="flex items-center gap-2 border-b border-zinc-900 pb-1.5">
                          <FlamingSevenStar size={12} showBorder={false} className="shrink-0" />
                          <strong className="text-stone-200 font-serif text-[13px]">{activeHerb.planetaRegente}</strong>
                        </div>
                        <p className="text-[11px] text-stone-400 leading-relaxed">
                          {activeHerb.planetaRegente === "Marte" && "Planeta de guerra ativa, firmeza contra inimigos declarados e corte inflexível de magias agressivas de feitiçaria."}
                          {activeHerb.planetaRegente === "Lua" && "Regência de magnetismo pacificador, águas emocionais mansas, resgates ancestrais profundos e restauração de canais intuitivos do sono."}
                          {activeHerb.planetaRegente === "Saturno" && "Regência de estrutura severa, aterramento absoluto do corpo físico nas rochas das matas, banimento drástico e respeito à morte sã."}
                          {activeHerb.planetaRegente === "Júpiter" && "Influência de expansão majestosa das finanças, prosperidade rasteira abundante de fostão, generosidade social e boa fortuna."}
                          {activeHerb.planetaRegente === "Mercúrio" && "Regulador das pontes comunicativas com o além-túmulo, pontes intelectuais, clarividência controlada no transe sutil e profecia fluída."}
                          {activeHerb.planetaRegente === "Sol" && "Traz luz ativa contra depressões severas, resplendor físico e dissipação de poeiras psíquicas estagnadas."}
                        </p>
                      </div>

                    </div>

                    {/* Descrição Botânica & Partes Utilizadas */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-850 space-y-3 text-xs">
                        <h4 className="font-semibold text-stone-300 uppercase tracking-widest font-mono text-[9px] block text-amber-500">Morfologia e Ecologia Vegetal</h4>
                        <div className="space-y-1.5 text-stone-300 border-b border-zinc-900 pb-2.5">
                          <div><strong className="text-stone-500 font-mono text-[10px]">Estatura:</strong> {activeHerb.altura}</div>
                          <div><strong className="text-stone-500 font-mono text-[10px]">Hábito:</strong> {activeHerb.tipoDePlanta}</div>
                          <div><strong className="text-stone-500 font-mono text-[10px]">Ciclo Vital:</strong> {activeHerb.cicloDeVida}</div>
                        </div>
                        <p className="text-stone-400 leading-relaxed text-[11.5px] font-sans">{activeHerb.descricaoBotanica}</p>
                      </div>

                      <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-850 space-y-3 text-xs">
                        <h4 className="font-semibold text-stone-300 uppercase tracking-widest font-mono text-[9px] block text-amber-500">Mapeamento de Partes Utilizadas</h4>
                        <div className="grid grid-cols-3 gap-1.5 border-b border-zinc-900 pb-2.5">
                          {Object.entries(activeHerb.partes)
                            .filter(([key]) => key !== "detalhePartes")
                            .map(([key, value]) => (
                              <div
                                key={key}
                                className={`p-1.5 rounded border text-center text-[10px] font-mono ${
                                  value
                                    ? "bg-amber-950/20 border-amber-500/30 text-amber-300 font-bold"
                                    : "bg-zinc-900/40 border-zinc-850 text-stone-600 line-through"
                                }`}
                              >
                                {key.charAt(0).toUpperCase() + key.slice(1)}
                              </div>
                            ))}
                        </div>
                        <p className="text-stone-400 leading-relaxed text-[11px] italic"><strong className="text-stone-500 not-italic font-mono uppercase text-[9px] block">Instrução das Partes</strong> {activeHerb.partes.detalhePartes}</p>
                      </div>
                    </div>

                    {/* Usos Tradicionais e de Comunidades */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-amber-500 uppercase tracking-wider font-mono text-xs">Aplicações Tradicionais & Etnobotânica</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                          <span className="text-amber-500 font-mono uppercase text-[9px] tracking-wider font-bold">Usos Espirituais</span>
                          <p className="text-stone-300 leading-relaxed text-[11.5px]">{activeHerb.usosEspirituais}</p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                          <span className="text-amber-500 font-mono uppercase text-[9px] tracking-wider font-bold">Usos Mágicos</span>
                          <p className="text-stone-300 leading-relaxed text-[11.5px]">{activeHerb.usosMagicos}</p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                          <span className="text-amber-500 font-mono uppercase text-[9px] tracking-wider font-bold">Herança Indígena Originária & Pajelança</span>
                          <p className="text-stone-300 leading-relaxed text-[11.5px]">{activeHerb.usosIndigenas}</p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                          <span className="text-amber-500 font-mono uppercase text-[9px] tracking-wider font-bold">Fundamento na Quimbanda Ypykuéra & Terreiro</span>
                          <p className="text-stone-300 leading-relaxed text-[11.5px]">{activeHerb.usosAfroBrasileiros}</p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5 md:col-span-2">
                          <span className="text-amber-500 font-mono uppercase text-[9px] tracking-wider font-bold">Usos Populares e Sabedoria das Rezadeiras</span>
                          <p className="text-stone-300 leading-relaxed text-[11.5px]">{activeHerb.usosPopulares}</p>
                        </div>
                      </div>
                    </div>

                    {/* ALIANÇA COM OS 7 REINOS, POVOS E ENTIDADES */}
                    <div className="bg-zinc-950 p-5 rounded-xl border border-amber-900/40 space-y-4 text-xs">
                      <h4 className="font-semibold text-amber-500 uppercase tracking-widest font-mono text-[9px] flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-amber-500" />
                        Fundamentação Litúrgica: Os 7 Reinos, Povos e Entidades
                      </h4>
                      
                      <div className="grid grid-cols-1 gap-4 border-b border-zinc-900 pb-4">
                        <div className="space-y-1.5">
                          <span className="text-stone-500 text-[9px] font-mono uppercase block">Reinos de Atuação Ativa (Clique para estudar)</span>
                          <div className="flex flex-wrap gap-1.5">
                            {activeHerb.associacoes.reinos.map((r) => (
                              <button
                                key={r}
                                onClick={() => {
                                  const norm = r.toLowerCase();
                                  let kId = "encruzilhada";
                                  if (norm.includes("cruzeir")) kId = "cruzeiro";
                                  else if (norm.includes("mata")) kId = "matas";
                                  else if (norm.includes("cemit") || norm.includes("pequena")) kId = "cemiterio";
                                  else if (norm.includes("alma")) kId = "almas";
                                  else if (norm.includes("lira")) kId = "lira";
                                  else if (norm.includes("praia") || norm.includes("grande") || norm.includes("agua") || norm.includes("água")) kId = "praia";
                                  showKingdomDataDetails(kId);
                                }}
                                className="bg-zinc-900 text-stone-200 hover:bg-zinc-800 hover:text-amber-300 px-2.5 py-0.5 rounded border border-zinc-800 text-[10px] font-mono transition-all cursor-pointer"
                              >
                                {r}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2 border-b border-zinc-900">
                        <div className="space-y-1">
                          <span className="text-stone-500 text-[9px] font-mono uppercase block">Povos / Legiões de Atuação</span>
                          <p className="text-stone-300 leading-normal font-sans font-medium">{activeHerb.associacoes.falanges.join(", ")}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-stone-500 text-[9px] font-mono uppercase block">Entidades Regentes da Vibração</span>
                          <p className="text-stone-300 leading-normal font-sans font-medium">{activeHerb.associacoes.entidades.join(", ")}</p>
                        </div>
                      </div>

                      <div className="bg-zinc-900/50 p-4 rounded-lg border border-zinc-850/80 space-y-1.5">
                        <strong className="text-amber-500/90 text-[10px] uppercase tracking-wider font-mono font-bold block">Justificativa e Atributos de Correspondência Litúrgica</strong>
                        <p className="text-stone-300 text-[11.5px] leading-relaxed italic">{activeHerb.associacoes.explicacao}</p>
                      </div>
                    </div>

                    {/* Magia Positiva e Práticas Práticas */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-amber-500 uppercase tracking-wider font-mono text-xs">Propriedades Vibratórias nos Canais de Magia Positivas</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                          <span className="text-stone-200 font-bold font-serif text-[11px] block text-amber-500/80">Abertura de Caminhos</span>
                          <p className="text-stone-400 leading-normal text-[10.5px]">{activeHerb.magiaPositiva.aberturaCaminhos}</p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                          <span className="text-stone-200 font-bold font-serif text-[11px] block text-amber-500/80">Proteção e Contrafeitiço</span>
                          <p className="text-stone-400 leading-normal text-[10.5px]">{activeHerb.magiaPositiva.protecao}</p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                          <span className="text-stone-200 font-bold font-serif text-[11px] block text-amber-500/80">Prosperidade e Merecimento</span>
                          <p className="text-stone-400 leading-normal text-[10.5px]">{activeHerb.magiaPositiva.prosperidade}</p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                          <span className="text-stone-200 font-bold font-serif text-[11px] block text-amber-500/80">Alinhamento Amoroso</span>
                          <p className="text-stone-400 leading-normal text-[10.5px]">{activeHerb.magiaPositiva.amor}</p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                          <span className="text-stone-200 font-bold font-serif text-[11px] block text-amber-500/80">Equilíbrio de Justiça</span>
                          <p className="text-stone-400 leading-normal text-[10.5px]">{activeHerb.magiaPositiva.justica}</p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-1.5">
                          <span className="text-stone-200 font-bold font-serif text-[11px] block text-amber-500/80">Sustentação Mediúnica Base</span>
                          <p className="text-stone-400 leading-normal text-[10.5px]">{activeHerb.magiaPositiva.mediunidade}</p>
                        </div>
                      </div>
                    </div>

                    {/* Preparações Práticas e Alquimias de Ritos (Magia Negativa / Ações Práticas) */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-amber-500 uppercase tracking-wider font-mono text-xs">Preparos Alquímicos e Utilização Litúrgica</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-850 space-y-1.5">
                          <strong className="text-stone-200 text-[11px] font-serif block text-amber-400/95">Banho de Folhas Sagradas (Ka'ayîera)</strong>
                          <p className="text-stone-400 leading-relaxed text-[11px]">{activeHerb.magiaNegativa.banhos}</p>
                        </div>
                        <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-850 space-y-1.5">
                          <strong className="text-stone-200 text-[11px] font-serif block text-amber-400/95">Defumação de Descarrego Prático (îenitinga)</strong>
                          <p className="text-stone-400 leading-relaxed text-[11px]">{activeHerb.magiaNegativa.defumacoes}</p>
                        </div>
                        <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-850 space-y-1.5">
                          <strong className="text-stone-200 text-[11px] font-serif block text-amber-400/95">Confecção de Pó de Terreiro (Kuîgûara)</strong>
                          <p className="text-stone-400 leading-relaxed text-[11px]">{activeHerb.magiaNegativa.pos}</p>
                        </div>
                        <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-850 space-y-1.5">
                          <strong className="text-stone-200 text-[11px] font-serif block text-amber-400/95">Cozimentos Populares & Chás</strong>
                          <p className="text-stone-400 leading-relaxed text-[11px]">{activeHerb.magiaNegativa.chas}</p>
                        </div>
                      </div>
                    </div>

                    {/* Precauções e Segurança - CRITICAL FITOTOXICITY */}
                    <div className="bg-red-950/20 border border-red-900/60 p-6 rounded-xl space-y-4">
                      <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-red-400 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-red-500 animate-pulse" />
                        Segurança Médica, Toxicidade e Precauções Clínicas
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="space-y-1">
                          <span className="text-stone-500 font-mono text-[9px] uppercase">Estudo de Toxicidade</span>
                          <p className="text-stone-300 text-[11px] leading-relaxed">{activeHerb.precaucoes.toxicidade}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-stone-500 font-mono text-[9px] uppercase">Contraindicações Clínicas</span>
                          <p className="text-stone-300 text-[11px] leading-relaxed">{activeHerb.precaucoes.contraindicacoes}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-stone-500 font-mono text-[9px] uppercase">Risco Paternal (Gestantes e Lactantes)</span>
                          <p className="text-red-400/95 text-[11px] leading-relaxed font-bold">{activeHerb.precaucoes.riscoParaGestantes}</p>
                        </div>
                        <div className="space-y-1">
                          <span className="text-stone-500 font-mono text-[9px] uppercase">Segurança de Animais de Estimação</span>
                          <p className="text-stone-300 text-[11px] leading-relaxed">{activeHerb.precaucoes.riscoParaAnimais}</p>
                        </div>
                      </div>
                    </div>

                    {/* Simbolismo & Curiosidades */}
                    <div className="bg-zinc-950/40 border border-zinc-850 p-6 rounded-xl space-y-4">
                      <h4 className="text-xs font-bold font-serif uppercase tracking-wider text-amber-500">Mitos, Tradições Orais & Xilogravuras</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        <div className="space-y-1.5">
                          <span className="text-stone-500 font-mono text-[9px] uppercase block">Folclores e Lendas Regionais</span>
                          <p className="text-stone-400 leading-relaxed text-[10.5px]">{activeHerb.simbolismo.lendas}</p>
                        </div>
                        <div className="space-y-1.5">
                          <span className="text-stone-500 font-mono text-[9px] uppercase block">Curiosidades de Adaptação</span>
                          <p className="text-stone-400 leading-relaxed text-[10.5px]">{activeHerb.simbolismo.curiosidades}</p>
                        </div>
                        <div className="space-y-1.5">
                          <span className="text-stone-500 font-mono text-[9px] uppercase block">Referências Históricas do Brasil</span>
                          <p className="text-stone-400 leading-relaxed text-[10.5px]">{activeHerb.simbolismo.referenciasHistoricas}</p>
                        </div>
                      </div>
                    </div>

                  </div>
                    );
                  })()
                ) : (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center space-y-4 flex flex-col items-center justify-center">
                    <Leaf className="w-12 h-12 text-stone-700 animate-pulse" />
                    <div className="space-y-2">
                      <h3 className="text-xl font-serif text-stone-200">Planta de Associação não Definida</h3>
                      <p className="text-xs text-stone-400 max-w-md mx-auto leading-relaxed">
                        Nesta edição de referência preliminar da obra, as ervas iniciadas com a letra de busca <strong className="text-amber-500">"{selectedHerbLetter}"</strong> encontram-se indicadas como associação sagrada não definida empiricamente na tradição Ypykuera da Quimbanda Ka'auna.
                        Utilize o campo de busca acima ou filtre por outras letras de destaque para estudar as fichas ativas completas.
                      </p>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 4: LÍNGUAS ANCESTRAIS E DICIONÁRIO DA MACUMBA */}
        {activeTab === "tupi" && (
          <div id="tab-tupi-dictionary" className="space-y-8">
            {/* Header intro */}
            <div className="space-y-3 pb-2 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Língua da casa · Linguística &amp; Vocabulário Sacro</p>
              <h2 className="font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>Dicionário Ritual</h2>
              <div className="mx-auto h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
              <p className="mx-auto max-w-3xl text-base italic leading-relaxed text-stone-200">
                Estudo filológico e litúrgico dos termos sagrados do Tupi Antigo, línguas Bantu (Kimbundu, Kikongo, Umbundu), Yorùbá e do Vocabulário Ritual do Terreiro no Brasil.
              </p>
              <p>
                <span className="inline-flex items-center gap-2 rounded-full border border-red-500/50 bg-red-950/60 px-4 py-1.5 text-xs text-stone-200">
                  <strong className="text-red-200">{dictionaryData.length}</strong> Vocábulos Catalogados
                </span>
              </p>
            </div>

            {/* Filter controls block */}
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-4">
              {/* Top row: Search and Division filter */}
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-stone-500" />
                  <input
                    type="text"
                    placeholder="Buscar palavra, significado, grafia ancestral ou variação..."
                    value={dictSearch}
                    onChange={(e) => setDictSearch(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-xs text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-all"
                  />
                  {dictSearch && (
                    <button
                      onClick={() => setDictSearch("")}
                      className="absolute right-3 top-2.5 text-xs text-stone-500 hover:text-stone-300"
                    >
                      Limpar
                    </button>
                  )}
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                  <select
                    value={selectedDivision}
                    onChange={(e) => setSelectedDivision(e.target.value)}
                    className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-stone-300 focus:outline-none focus:border-amber-500 transition-all cursor-pointer w-full md:w-64"
                  >
                    <option value="all">Todas as Origens Linguísticas</option>
                    <option value="tupi">Tupi Antigo & Nativo</option>
                    <option value="bantu">Bantu, Kimbundu & Yorùbá</option>
                    <option value="brasil">Vocabulário Ritual & Macumba</option>
                  </select>
                </div>
              </div>

              {/* Bottom row: Alphabet index (A-Z) */}
              <div className="space-y-2">
                <div className="text-[10px] text-stone-500 uppercase tracking-wider font-mono">Índice Alfabético (A-Z)</div>
                <div className="flex flex-wrap gap-1.5 p-2 bg-zinc-950/80 rounded-lg border border-zinc-850 justify-center">
                  <button
                    onClick={() => setSelectedDictLetter("all")}
                    className={`px-3 py-1 text-xs rounded transition-all cursor-pointer ${
                      selectedDictLetter === "all"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : "text-stone-400 hover:text-stone-200 bg-zinc-900 border border-zinc-800/50"
                    }`}
                  >
                    Todas
                  </button>
                  {dictAlphabet.map((letter) => {
                    const hasWords = dictLettersWithWords.has(letter);
                    return (
                      <button
                        key={letter}
                        onClick={() => setSelectedDictLetter(letter)}
                        className={`relative w-8 h-8 flex flex-col items-center justify-center text-xs rounded transition-all cursor-pointer ${
                          selectedDictLetter === letter
                            ? "bg-amber-600/30 text-amber-200 border border-amber-500/50"
                            : hasWords
                            ? "bg-zinc-800 text-stone-100 border border-zinc-700/60 hover:bg-zinc-700 hover:text-white"
                            : "bg-zinc-900 text-stone-500 border border-zinc-800/45 hover:bg-zinc-850 hover:text-stone-400"
                        }`}
                      >
                        <span>{letter}</span>
                        {hasWords && (
                          <span className="absolute bottom-1 w-1 h-1 rounded-full bg-amber-500 animate-pulse" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Dictionary Core Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left sidebar: Matched word list */}
              <div className="lg:col-span-4 space-y-3">
                <div className="bg-zinc-900/60 p-4 border border-zinc-800 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[11px] font-semibold uppercase tracking-wider text-amber-500 font-mono">
                      Vocabulário ({filteredWords.length})
                    </h3>
                    {(selectedDictLetter !== "all" || dictSearch !== "" || selectedDivision !== "all") && (
                      <button
                        onClick={() => {
                          setSelectedDictLetter("all");
                          setDictSearch("");
                          setSelectedDivision("all");
                        }}
                        className="text-[9px] text-amber-500 hover:underline cursor-pointer font-mono"
                      >
                        Resetar Filtros
                      </button>
                    )}
                  </div>

                  <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
                    {filteredWords.map((w) => {
                      const isFreeWord = ["aba", "anhanga", "caramengua"].includes(w.id);
                      const isWordLocked = !isSubscribed && !isFreeWord;
                      return (
                      <button
                        key={w.id}
                        onClick={() => {
                          if (isWordLocked) {
                            setIsSubscriptionModalOpen(true);
                            return;
                          }
                          setSelectedWordId(w.id);
                        }}
                        className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer flex flex-col justify-between ${
                          activeWord?.id === w.id
                            ? "bg-amber-500/10 border-amber-500/40 text-amber-300"
                            : "bg-zinc-950 border-zinc-900 hover:bg-zinc-800 text-stone-300"
                        } ${isWordLocked ? "opacity-75" : ""}`}
                      >
                        <div className="flex justify-between items-start w-full gap-1">
                          <strong className="text-sm font-serif leading-tight flex items-center gap-1.5">
                            {isWordLocked && <Lock className="w-3 h-3 text-red-400 shrink-0" />}
                            {w.word}
                          </strong>
                          <span className="text-[9px] bg-zinc-900 border border-zinc-800 text-amber-400/90 px-1.5 py-0.5 rounded font-mono shrink-0">
                            {w.originLanguage.split(" ")[0]}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-stone-500 mt-1 font-mono">
                          <span className="italic">Grafia: {w.originalWriting}</span>
                          <span className="text-stone-400 font-serif line-clamp-1 max-w-[140px]">
                            {w.literalMeaning}
                          </span>
                        </div>
                      </button>
                      );
                    })}

                    {filteredWords.length === 0 && (
                      <div className="text-center py-8 text-stone-600 italic text-xs">
                        Nenhuma palavra encontrada com os filtros selecionados.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right main panel: Word Complete Etymological Sheet */}
              <div className="lg:col-span-8 space-y-6">
                {activeWord ? (
                  (!isSubscribed && !["aba", "anhanga", "caramengua"].includes(activeWord.id)) ? (
                    <div className="bg-zinc-900 border border-red-900/40 rounded-2xl p-12 text-center space-y-5 flex flex-col items-center justify-center min-h-[360px]">
                      <div className="w-16 h-16 bg-red-950/50 rounded-full flex items-center justify-center border border-red-800/40">
                        <Lock className="w-8 h-8 text-red-500" />
                      </div>
                      <div className="space-y-2 max-w-md">
                        <h3 className="text-2xl font-serif text-amber-300 font-bold">Vocábulo Restrito ({activeWord.word})</h3>
                        <p className="text-sm text-stone-400 leading-relaxed">
                          O estudo filológico completo, pronúncia fonética e fundamento ritual deste vocábulo sagrado são exclusivos para assinantes.
                        </p>
                      </div>
                      <button
                        onClick={() => setIsSubscriptionModalOpen(true)}
                        className="px-6 py-3 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
                      >
                        <Lock className="w-4 h-4" /> Desbloquear Dicionário Completo
                      </button>
                    </div>
                  ) : (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-8">
                    {/* Header Details */}
                    <div className="space-y-4 pb-6 border-b border-zinc-800">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3 className="text-3xl md:text-4xl font-serif text-stone-100">{activeWord.word}</h3>
                            <span className="text-xs font-bold px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono">
                              {activeWord.originLanguage}
                            </span>
                            {isAdmin && (
                              <button
                                onClick={() => {
                                  const wordText = `${activeWord.word} (${activeWord.originLanguage})\nGrafia: ${activeWord.originalWriting}\nPronúncia: ${activeWord.pronunciation}\nSentido Literal: ${activeWord.literalMeaning}\nSentido Cultural: ${activeWord.culturalMeaning}\nFundamento Espiritual: ${activeWord.spiritualMeaning}`;
                                  handleAdminCopy(wordText, `Vocábulo "${activeWord.word}" copiado!`);
                                }}
                                className="px-2.5 py-1 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 rounded-lg text-xs font-mono text-amber-300 flex items-center gap-1 cursor-pointer"
                              >
                                <Copy className="w-3 h-3 text-amber-400" /> Copiar Vocábulo (Admin)
                              </button>
                            )}
                          </div>
                          <p className="text-stone-400 italic font-mono text-sm mt-1">
                            Grafia Ancestral / Transcrição: <strong className="text-stone-200">{activeWord.originalWriting}</strong>
                          </p>
                          {activeWord.variations && activeWord.variations.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2 items-center">
                              <span className="text-[10px] text-stone-500 font-mono uppercase">Variações:</span>
                              {activeWord.variations.map((v, i) => (
                                <span key={i} className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-850 text-[10px] font-mono text-stone-300">
                                  {v}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Audio / Pronunciation Action Button */}
                        <div className="flex flex-col items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => playWordPronunciation(activeWord.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-mono transition-all cursor-pointer ${
                              playingWordAudioId === activeWord.id
                                ? "bg-amber-500 text-zinc-950 border-amber-400 font-bold scale-105 shadow-[0_0_15px_rgba(245,158,11,0.5)]"
                                : "bg-zinc-950 border-zinc-800 text-amber-400 hover:border-amber-500/50 hover:bg-zinc-900"
                            }`}
                          >
                            <Volume2 className={`w-4 h-4 ${playingWordAudioId === activeWord.id ? "animate-bounce" : ""}`} />
                            <span>{playingWordAudioId === activeWord.id ? "Ouvindo Pronúncia..." : "Pronúncia Fonética"}</span>
                          </button>
                          <span className="text-[9px] text-stone-500 font-mono">
                            {activeWord.pronunciation}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Phonetic & Audio Guide Section */}
                    {activeWord.phoneticGuide && (
                      <div className="bg-zinc-950 p-5 rounded-xl border border-amber-900/40 space-y-3">
                        <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                          <h4 className="font-semibold text-amber-500 uppercase tracking-widest font-mono text-[10px] flex items-center gap-1.5">
                            <Volume2 className="w-3.5 h-3.5 text-amber-500" />
                            Guia de Pronúncia Litúrgica e Articulação
                          </h4>
                          <span className="text-[10px] font-mono bg-zinc-900 px-2 py-0.5 rounded text-stone-400">
                            Separação: {activeWord.phoneticGuide.syllabicSeparation}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div className="space-y-1">
                            <span className="text-stone-500 font-mono text-[9px] uppercase block">Simulação de Áudio Fonético:</span>
                            <p className="text-amber-300 font-mono text-sm font-bold bg-zinc-900/60 p-2 rounded border border-zinc-850">
                              {activeWord.phoneticGuide.audioSimulatedText}
                            </p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-stone-500 font-mono text-[9px] uppercase block">Comparação com o Português:</span>
                            <p className="text-stone-300 text-[11px] leading-relaxed italic">
                              {activeWord.phoneticGuide.portugueseComparison}
                            </p>
                          </div>
                          <div className="space-y-1 md:col-span-2">
                            <span className="text-stone-500 font-mono text-[9px] uppercase block">Instruções de Articulação do Som:</span>
                            <p className="text-stone-300 text-[11px] leading-relaxed">
                              {activeWord.phoneticGuide.soundExplanation} — {activeWord.phoneticGuide.pronunciationSimulation}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Etymology & Meanings Grid */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-amber-500 uppercase tracking-wider font-mono text-xs">
                        Fundamentação Etimológica & Significados
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-2">
                          <span className="text-amber-400 font-mono text-[10px] uppercase font-bold block">
                            Significado Literal (Etimologia)
                          </span>
                          <p className="text-stone-200 leading-relaxed font-serif">
                            {activeWord.literalMeaning}
                          </p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-2">
                          <span className="text-amber-400 font-mono text-[10px] uppercase font-bold block">
                            Significado Cultural & Histórico
                          </span>
                          <p className="text-stone-300 leading-relaxed font-serif">
                            {activeWord.culturalMeaning}
                          </p>
                        </div>
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-2">
                          <span className="text-amber-400 font-mono text-[10px] uppercase font-bold block">
                            Significado Espiritual & Quimbanda
                          </span>
                          <p className="text-stone-300 leading-relaxed font-serif">
                            {activeWord.spiritualMeaning}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Context, Usage & Tradition Section */}
                    <div className="space-y-4 pt-4 border-t border-zinc-800">
                      <h4 className="font-semibold text-amber-500 uppercase tracking-wider font-mono text-xs">
                        Exemplos de Uso & Contexto Histórico
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-2">
                          <span className="text-stone-400 font-mono text-[10px] uppercase font-bold block">
                            Exemplos de Invocação / Frases Rituais:
                          </span>
                          <div className="space-y-1.5 font-serif italic text-stone-200">
                            {activeWord.examplesOfUse.map((ex, i) => (
                              <p key={i} className="pl-3 border-l-2 border-amber-500/40 text-[11px] leading-relaxed">
                                "{ex}"
                              </p>
                            ))}
                          </div>
                        </div>

                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-2">
                          <span className="text-stone-400 font-mono text-[10px] uppercase font-bold block">
                            Evolução do Vocábulo & Uso Contemporâneo:
                          </span>
                          <p className="text-stone-300 text-[11px] leading-relaxed font-serif">
                            {activeWord.wordEvolution}
                          </p>
                          <div className="pt-2 border-t border-zinc-900">
                            <span className="text-stone-500 font-mono text-[9px] uppercase block">No Brasil Atual:</span>
                            <p className="text-stone-400 text-[10.5px] leading-relaxed">{activeWord.currentUsageInBrazil}</p>
                          </div>
                        </div>

                        <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-2 md:col-span-2">
                          <span className="text-amber-400 font-mono text-[10px] uppercase font-bold block">
                            Relevância e Aplicação na Tradição Quimbanda:
                          </span>
                          <p className="text-stone-200 text-[11.5px] leading-relaxed font-serif italic">
                            {activeWord.relevanceToTradition}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Related Words & Documentation Sources */}
                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-850 space-y-3 text-xs">
                      {activeWord.relatedWords && activeWord.relatedWords.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-stone-500 font-mono text-[10px] uppercase">Palavras Relacionadas:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {activeWord.relatedWords.map((rel, i) => (
                              <button
                                key={i}
                                onClick={() => {
                                  setDictSearch(rel.split(" ")[0]);
                                }}
                                className="px-2 py-0.5 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-amber-500/40 text-amber-300 text-[10px] font-mono transition-colors cursor-pointer"
                              >
                                {rel}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="pt-2 border-t border-zinc-900 flex flex-wrap items-center justify-between text-[10px] font-mono text-stone-500 gap-2">
                        <span>Documentação Filológica: {activeWord.historicalSource}</span>
                        <span className="text-amber-500/70">Tradição Ka'auna</span>
                      </div>
                    </div>
                  </div>
                  )
                ) : (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center space-y-4 flex flex-col items-center justify-center">
                    <Volume2 className="w-12 h-12 text-stone-700 animate-pulse" />
                    <div className="space-y-2">
                      <h3 className="text-xl font-serif text-stone-200">Vocábulo não Encontrado</h3>
                      <p className="text-xs text-stone-400 max-w-md mx-auto leading-relaxed">
                        Nenhum termo coincide com a busca atual. Utilize os filtros de origem ou o índice alfabético para explorar o acervo completo.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "symbology" && (
          <>
          <div className="mb-8 space-y-3 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Pontos riscados</p>
            <h2 className="font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>Simbologia Sagrada</h2>
            <div className="mx-auto h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
            <p className="mx-auto max-w-2xl text-base italic text-stone-300">Os sinais que a casa risca na pemba e guarda na raiz.</p>
          </div>
          {!planPermissions.canAccessSymbology ? (
            <div className="bg-zinc-950 border border-red-900/50 rounded-3xl p-10 md:p-16 text-center space-y-6 flex flex-col items-center justify-center shadow-2xl">
              <div className="w-16 h-16 rounded-full bg-red-950/60 border border-red-700/50 flex items-center justify-center">
                <Lock className="w-8 h-8 text-red-400" />
              </div>
              <div className="space-y-2 max-w-xl">
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                  DISPONÍVEL A PARTIR DO PLANO SEMANAL (R$ 47,00)
                </span>
                <h3 className="text-2xl md:text-3xl font-serif text-amber-300 font-bold">
                  Simbologia, Pontos Riscados & Arte Ancestral
                </h3>
                <p className="text-sm text-stone-400 leading-relaxed">
                  O estudo dos 22 Símbolos Sagrados Ypykuéra, morfologia de Tridentes e leitura de Pontos Riscados é exclusivo para assinantes (liberado nos planos Semanal, Mensal, Trimestral e Anual 777).
                </p>
              </div>
              <button
                onClick={() => setIsSubscriptionModalOpen(true)}
                className="px-6 py-3 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
              >
                <Lock className="w-4 h-4" /> Assinar para Desbloquear Simbologia
              </button>
            </div>
          ) : (
            <SymbologySection
              isSubscribed={isSubscribed}
              isAdmin={isAdmin}
              onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
              onSelectKingdom={(kingId) => showKingdomDataDetails(kingId)}
              onAdminCopy={handleAdminCopy}
            />
          )}
          </>
        )}

        {activeTab === "lunar" && (
          <>
          <Moon3D />
          <LunarMagicSection
            isSubscribed={isSubscribed}
            isAdmin={isAdmin}
            canAccessFullLunar={planPermissions.canAccessLunar}
            onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
            onSelectKingdom={(kingId) => showKingdomDataDetails(kingId)}
            onAdminCopy={handleAdminCopy}
          />
          </>
        )}

        {activeTab === "jogo" && (
          <JogoView />
        )}

        {activeTab === "oracle" && (
          <div id="tab-oracle-reading" className="space-y-8 rounded-2xl border border-red-500/45 p-4 shadow-[0_30px_80px_rgba(0,0,0,.85)] md:p-8" style={{ background: "linear-gradient(165deg, rgba(28,6,4,.94), rgba(10,2,1,.96))" }}>
            <div className="space-y-3 px-4 pt-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Jogo sagrado</p>
              <h2 className="font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>Oráculo das 7 Caídas</h2>
              <div className="mx-auto h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
              <p className="mx-auto max-w-2xl text-base italic text-stone-300">Sete portas na terra: do primeiro sinal à revelação da coroa.</p>
            </div>
            {!planPermissions.canAccessOracle ? (
              <div className="bg-gradient-to-b from-red-950/40 via-zinc-950 to-black border-2 border-amber-500/50 rounded-3xl p-8 md:p-14 text-center space-y-6 flex flex-col items-center justify-center shadow-2xl">
                <div className="w-20 h-20 rounded-full bg-amber-500/15 border-2 border-amber-500/60 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.3)]">
                  <Lock className="w-10 h-10 text-amber-400" />
                </div>

                <div className="space-y-3 max-w-2xl">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-amber-300 font-bold bg-amber-500/20 px-4 py-1 rounded-full border border-amber-500/40 inline-block">
                    EXCLUSIVO DO PLANO ANUAL VIP MESTRE • R$ 777,00
                  </span>
                  <h2 className="text-3xl md:text-4xl font-serif text-amber-200 font-bold">
                    Oráculo Sagrado das 7 Caídas & Mesa de Jogo Interativa
                  </h2>
                  <p className="text-sm md:text-base text-stone-300 leading-relaxed">
                    O acesso ao <strong>Oráculo Sagrado de Quimbanda Ypykuéra</strong> (lançamento interativo dos 7 Búzios, Moeda Sagrada, Tridente Único de Ferro Forjado, 7ª Caída de Raiz Ancestral, Exame Cirúrgico Completo de cada Caída e Fundamento de Feitiçaria/Padê/Firmeza) não está incluído nos planos Semanal, Mensal ou Trimestral.
                  </p>
                  <div className="p-4 bg-black/80 border border-amber-500/30 rounded-2xl text-left space-y-2 text-xs text-stone-300 mt-2">
                    <div className="font-mono uppercase text-amber-400 font-bold text-[11px]">
                      O que você recebe no Plano Anual VIP Mestre (R$ 777,00):
                    </div>
                    <ul className="space-y-1.5">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span><strong>Oráculo Completo Desbloqueado por 365 dias:</strong> Todas as 7 Caídas, Raiz Ancestral, Personalidade e Modo Estudo</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span><strong>BÔNUS SAGRADO:</strong> 1 Jogo de Oráculo Completo Ao Vivo com o Tata Quimbanda Andyrá</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span><strong>100% de Todo o Acervo Liberado:</strong> Tratado, 7 Reinos, 28 Cruzamentos, Todas as Entidades, Ervas, Línguas e Lua/Astros</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => setIsSubscriptionModalOpen(true)}
                    className="px-8 py-4 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:brightness-110 text-black font-black rounded-2xl text-xs md:text-sm uppercase tracking-wider shadow-xl shadow-amber-500/20 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <FlamingSevenStar size={16} showBorder={false} />
                    Desbloquear Tudo no Plano Anual VIP (R$ 777,00)
                  </button>
                </div>
              </div>
            ) : (
              <OracleReading 
                hasSubscription={true}
                isAdmin={isAdmin}
                initialMode={oracleMode}
                onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
                onOpenTataStudio={() => setActiveTab("tata")}
              />
            )}
          </div>
        )}
        
        {activeTab === "entities" && (
          <div id="tab-entities" className="space-y-8">
            <div className="bg-black p-6 md:p-8 rounded-2xl border border-zinc-900 shadow-2xl">
              <div className="mb-6 space-y-3 border-b border-red-900/50 pb-6 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Catálogo da casa</p>
                <h2 className="font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>Exus e Pombagiras</h2>
                <div className="mx-auto h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
                <p className="mx-auto max-w-2xl text-base italic text-stone-300">
                  Catálogo detalhado de Exus e Pombagiras divididos rigorosamente pelos 7 Reinos, Falanges e Povos da Quimbanda.
                </p>
                <p>
                  <span className="inline-flex items-center gap-2 rounded-full border border-red-500/50 bg-red-950/60 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-red-200">
                    <FlamingSevenStar size={16} showBorder={false} />
                    Catálogo de Entidades Ancestrais
                  </span>
                </p>
              </div>

              {/* Search & Filters Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {/* Search Input */}
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                  <input
                    type="text"
                    value={entitySearchQuery}
                    onChange={(e) => setEntitySearchQuery(e.target.value)}
                    placeholder="Buscar por nome, oferenda, bebida ou erva..."
                    className="w-full bg-zinc-950 border border-zinc-800 text-stone-200 text-sm pl-9 pr-4 py-2.5 rounded-xl focus:outline-none focus:border-amber-500/50 transition-colors"
                  />
                  {entitySearchQuery && (
                    <button
                      onClick={() => setEntitySearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-500 hover:text-stone-300"
                    >
                      Limpar
                    </button>
                  )}
                </div>

                {/* Kingdom Filter */}
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-stone-500 shrink-0" />
                  <select
                    value={entityKingdomDataFilter}
                    onChange={(e) => setEntityKingdomDataFilter(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 text-stone-200 text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-amber-500/50 transition-colors"
                  >
                    <option value="all">Todos os Reinos (7 Reinos)</option>
                    <option value="lira">Reino da Lira</option>
                    <option value="almas">Reino das Almas</option>
                    <option value="cruzeiro">Reino dos Cruzeiros</option>
                    <option value="encruzilhada">Reino das Encruzilhadas</option>
                    <option value="matas">Reino das Matas</option>
                    <option value="praia">Reino da Kalunga Grande (Praia)</option>
                    <option value="cemiterio">Reino da Kalunga Pequena (Cemitério)</option>
                  </select>
                </div>

                {/* Type Filter */}
                <div className="flex bg-zinc-950 border border-zinc-800 p-1 rounded-xl">
                  <button
                    onClick={() => setEntityTypeFilter("all")}
                    className={`flex-1 py-1.5 px-3 text-xs font-medium rounded-lg transition-all ${
                      entityTypeFilter === "all"
                        ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                        : "text-stone-400 hover:text-stone-200"
                    }`}
                  >
                    Todos
                  </button>
                  <button
                    onClick={() => setEntityTypeFilter("exu")}
                    className={`flex-1 py-1.5 px-3 text-xs font-medium rounded-lg transition-all ${
                      entityTypeFilter === "exu"
                        ? "bg-red-500/20 text-red-400 border border-red-500/30"
                        : "text-stone-400 hover:text-stone-200"
                    }`}
                  >
                    Exus
                  </button>
                  <button
                    onClick={() => setEntityTypeFilter("pombagira")}
                    className={`flex-1 py-1.5 px-3 text-xs font-medium rounded-lg transition-all ${
                      entityTypeFilter === "pombagira"
                        ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                        : "text-stone-400 hover:text-stone-200"
                    }`}
                  >
                    Pombagiras
                  </button>
                </div>
              </div>

              {/* Entities Grid */}
              {(() => {
                const filtered = ancestralEntities.filter(ent => {
                  const unlocked = planPermissions.isEntityUnlocked(ent.id);
                  const q = entitySearchQuery.toLowerCase();
                  const matchesSearch =
                    entitySearchQuery === "" ||
                    ent.name.toLowerCase().includes(q) ||
                    (unlocked && (
                      ent.meaning.toLowerCase().includes(q) ||
                      ent.description.toLowerCase().includes(q) ||
                      ent.beverage.toLowerCase().includes(q) ||
                      ent.offerings.toLowerCase().includes(q) ||
                      ent.herbs.some(h => h.toLowerCase().includes(q))
                    ));

                  const matchesKingdom =
                    entityKingdomDataFilter === "all" ||
                    ent.primaryKingdom === entityKingdomDataFilter ||
                    ent.secondaryKingdoms.includes(entityKingdomDataFilter);

                  const matchesType =
                    entityTypeFilter === "all" ||
                    ent.type === entityTypeFilter;

                  return matchesSearch && matchesKingdom && matchesType;
                });

                if (filtered.length === 0) {
                  return (
                    <div className="text-center py-12 bg-zinc-950/50 rounded-xl border border-zinc-800">
                      <p className="text-stone-400 text-sm">Nenhuma entidade encontrada para os filtros selecionados.</p>
                      <button
                        onClick={() => {
                          setEntitySearchQuery("");
                          setEntityKingdomDataFilter("all");
                          setEntityTypeFilter("all");
                        }}
                        className="mt-3 text-xs text-amber-500 hover:underline"
                      >
                        Resetar filtros
                      </button>
                    </div>
                  );
                }

                return (
                  <div className="space-y-4">
                    {/* Banner informativo do nível de acesso às Entidades */}
                    {planPermissions.entityAccessLevel !== "total" && (
                      <div className="p-4 bg-amber-950/30 border border-amber-500/40 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div className="text-xs text-stone-200 space-y-0.5">
                          <span className="font-mono uppercase text-[10px] text-amber-400 font-bold block">
                            {planPermissions.planId === "semanal"
                              ? "Plano Semanal Ativo • 14 Soberanos Principais Liberados"
                              : planPermissions.planId === "mensal"
                              ? "Plano Mensal Ativo • Soberanos + Chefes Tradicionais Liberados (32 Guardiões)"
                              : "Modo Visitante • Apenas 1 Entidade de Amostra"}
                          </span>
                          <p className="text-stone-300">
                            {planPermissions.planId === "semanal"
                              ? "Você tem acesso aos 14 Reis e Rainhas principais de cada Reino. Para liberar os demais Chefes de Povo e todas as Falanges, faça upgrade para o Mensal, Trimestral VIP ou Anual 777."
                              : planPermissions.planId === "mensal"
                              ? "Para desbloquear 100% de todas as entidades e falanges dos 49 Povos, faça upgrade para o Plano Trimestral VIP (R$ 333) ou Anual VIP 777 (R$ 777)."
                              : "Assine para desbloquear os Soberanos dos 7 Reinos ou o Catálogo Integral de Entidades."}
                          </p>
                        </div>
                        <button
                          onClick={() => setIsSubscriptionModalOpen(true)}
                          className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl text-xs shrink-0 cursor-pointer"
                        >
                          Liberar Mais Entidades
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {filtered.map(ent => {
                      const isLocked = !planPermissions.isEntityUnlocked(ent.id);
                      
                      if (isLocked) {
                         return (
                            <div key={ent.id} className="p-6 bg-zinc-950 border border-red-900/40 rounded-2xl flex flex-col justify-center items-center space-y-4 text-center shadow-xl opacity-90 h-full min-h-[300px]">
                              <img
                                src={{ lira: "/reino_lira.jpg", almas: "/reino_almas.jpg", cruzeiro: "/reino_cruzeiro.jpg", cruzeiros: "/reino_cruzeiro.jpg", encruzilhada: "/reino_encruzilhada.jpg", matas: "/reino_matas.jpg", praia: "/reino_aguas.jpg", cemiterio: "/reino_cemiterio.jpg" }[ent.primaryKingdom] || "/reino_almas.jpg"}
                                alt=""
                                className="mb-2 h-36 w-full rounded-xl object-cover opacity-80 brightness-[.6] sepia-[.35]"
                              />
                              <Lock className="w-8 h-8 text-red-500 mb-2" />
                              <h4 className="text-xl md:text-2xl font-serif text-stone-300 font-bold leading-tight flex items-center justify-center gap-2">
                                {ent.name}
                              </h4>
                              <p className="text-xs text-stone-400 max-w-[280px] leading-relaxed">
                                {planPermissions.planId === "semanal"
                                  ? "No Plano Semanal estão liberados apenas os Reis e Rainhas principais de cada Reino. Faça upgrade para o Mensal, Trimestral ou Anual 777."
                                  : planPermissions.planId === "mensal"
                                  ? "Entidade restrita ao Catálogo Integral dos Planos Trimestral VIP (R$ 333) e Anual VIP 777 (R$ 777)."
                                  : "Catálogo exclusivo. Assine para liberar o fundamento de oferendas, fumo, bebida e ervas de culto."}
                              </p>
                              <button 
                                onClick={() => setIsSubscriptionModalOpen(true)}
                                className="px-4 py-2 mt-2 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 rounded-xl text-xs font-bold transition-all"
                              >
                                Desbloquear Entidade
                              </button>
                            </div>
                         );
                      }

                      const kingdomLabels: Record<string, string> = {
                        lira: "Reino da Lira",
                        almas: "Reino das Almas",
                        cruzeiros: "Reino dos Cruzeiros",
                        encruzilhada: "Reino das Encruzilhadas",
                        matas: "Reino das Matas",
                        praia: "Kalunga Grande (Praia)",
                        cemiterio: "Kalunga Pequena (Cemitério)"
                      };

                      return (
                        <div key={ent.id} className="p-6 md:p-8 bg-zinc-950/90 border border-zinc-800/90 rounded-2xl hover:border-amber-500/50 transition-all flex flex-col justify-between space-y-5 shadow-2xl relative overflow-hidden group">
                          <img
                            src={{ lira: "/reino_lira.jpg", almas: "/reino_almas.jpg", cruzeiro: "/reino_cruzeiro.jpg", cruzeiros: "/reino_cruzeiro.jpg", encruzilhada: "/reino_encruzilhada.jpg", matas: "/reino_matas.jpg", praia: "/reino_aguas.jpg", cemiterio: "/reino_cemiterio.jpg" }[ent.primaryKingdom] || "/reino_almas.jpg"}
                            alt=""
                            className="mb-2 h-44 w-full rounded-xl object-cover brightness-75 sepia-[.3]"
                          />
                          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div>
                            <div className="flex items-start justify-between gap-3 mb-3">
                              <h4 className="text-2xl md:text-3xl font-serif text-amber-300 font-bold tracking-wide leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                                {ent.name}
                              </h4>
                              <div className="flex items-center gap-2 shrink-0">
                                {isAdmin && (
                                  <button
                                    onClick={() => {
                                      const entText = `${ent.name} (${ent.type.toUpperCase()})\nReino Principal: ${kingdomLabels[ent.primaryKingdom] || ent.primaryKingdom}\nSignificado: ${ent.meaning}\n\nDescrição:\n${ent.description}\n\nOferenda: ${ent.offerings}\nBebida: ${ent.beverage}\nFumo: ${ent.smoke}\nErvas: ${ent.herbs.join(", ")}`;
                                      handleAdminCopy(entText, `Ficha de ${ent.name} copiada!`);
                                    }}
                                    className="p-1.5 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 rounded-lg text-amber-300 transition-colors cursor-pointer"
                                    title="Admin: Copiar ficha completa desta entidade"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                <span className={`text-xs font-mono font-bold uppercase tracking-wider px-3.5 py-1 rounded-lg border shrink-0 ${
                                  ent.type === 'exu'
                                    ? 'bg-red-950/90 text-red-300 border-red-700/60 shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                                    : 'bg-purple-950/90 text-purple-200 border-purple-700/60 shadow-[0_0_12px_rgba(168,85,247,0.25)]'
                                }`}>
                                  {ent.type}
                                </span>
                              </div>
                            </div>

                            <p className="text-base md:text-lg text-amber-100/95 font-serif italic border-l-2 border-amber-500/60 pl-3.5 py-0.5 mb-3 font-medium leading-snug">
                              {ent.meaning}
                            </p>

                            <p className="text-sm md:text-base text-stone-200 leading-relaxed font-sans">
                              {ent.description}
                            </p>

                            {(ent.personalityArchetype || ent.ancestralRootRole || ent.oracleVoice) && (
                              <div className="mt-4 space-y-2.5 bg-black/70 p-4 rounded-xl border border-amber-900/30 text-xs md:text-sm">
                                {ent.personalityArchetype && (
                                  <div>
                                    <span className="text-amber-300 font-mono text-[11px] uppercase tracking-wider font-bold block">Arquétipo de Personalidade:</span>
                                    <span className="text-stone-200 leading-relaxed">{ent.personalityArchetype}</span>
                                  </div>
                                )}
                                {ent.ancestralRootRole && (
                                  <div>
                                    <span className="text-purple-300 font-mono text-[11px] uppercase tracking-wider font-bold block">Atuação na Raiz Ancestral & Coroa:</span>
                                    <span className="text-stone-200 leading-relaxed">{ent.ancestralRootRole}</span>
                                  </div>
                                )}
                                {ent.oracleVoice && (
                                  <div className="pt-1.5 border-t border-zinc-900">
                                    <span className="text-red-400 font-mono text-[11px] uppercase tracking-wider font-bold block">Voz Oracular do Guardião:</span>
                                    <span className="text-amber-200 font-serif italic">"{ent.oracleVoice}"</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>

                          <div className="space-y-3 pt-4 border-t border-zinc-900 text-xs md:text-sm text-stone-300">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              <div className="bg-black/60 p-3 rounded-xl border border-zinc-900">
                                <span className="text-amber-400 font-mono text-[11px] uppercase tracking-wider font-bold block mb-1">Bebida Sagrada</span>
                                <span className="text-stone-100 font-medium">{ent.beverage}</span>
                              </div>
                              <div className="bg-black/60 p-3 rounded-xl border border-zinc-900">
                                <span className="text-amber-400 font-mono text-[11px] uppercase tracking-wider font-bold block mb-1">Fumo Ritual</span>
                                <span className="text-stone-100 font-medium">{ent.smoke}</span>
                              </div>
                            </div>

                            <div className="bg-black/60 p-3 rounded-xl border border-zinc-900">
                              <span className="text-amber-400 font-mono text-[11px] uppercase tracking-wider font-bold block mb-1">Oferendas & Firmatura</span>
                              <span className="text-stone-100 leading-relaxed font-medium">{ent.offerings}</span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              <span className="text-emerald-400 font-mono text-[11px] uppercase tracking-wider font-bold mr-1">Ervas:</span>
                              {ent.herbs.map((herb, idx) => (
                                <button
                                  key={idx}
                                  onClick={() => handleHerbClick(herb)}
                                  className="bg-emerald-950/80 text-emerald-200 border border-emerald-700/60 hover:border-emerald-400 hover:bg-emerald-900/80 text-xs px-3 py-1.5 rounded-lg font-semibold tracking-wide transition-all shadow-sm"
                                >
                                  {herb}
                                </button>
                              ))}
                            </div>

                            <div className="pt-2 flex items-center justify-between gap-2 border-t border-zinc-900/60">
                              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300 bg-amber-950/50 border border-amber-800/60 px-3 py-1 rounded-lg">
                                {kingdomLabels[ent.primaryKingdom] || ent.primaryKingdom}
                              </span>
                              {ent.secondaryKingdoms && ent.secondaryKingdoms.length > 0 && (
                                <span className="text-[11px] font-mono text-stone-400 italic">
                                  + {ent.secondaryKingdoms.length} cruzamento(s)
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {activeTab === "priesthood" && (
          <>
            <div className="mb-8 space-y-3 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Atendimento sacerdotal</p>
              <h2 className="font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>Consultas</h2>
              <div className="mx-auto h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
              <p className="mx-auto max-w-2xl text-base italic text-stone-300">Quem conduz o jogo e quem escuta a tua chegada.</p>
            </div>
            <div className="mb-10 rounded-xl border border-red-900/50 bg-black/70 p-6 text-left shadow-xl">
              <h3 className="mb-4 font-serif text-sm font-bold uppercase tracking-[.24em] text-red-400">Como funciona a consulta</h3>
              {[
                ["1 — Agende pelo WhatsApp", "com o Tata ou a Rosa"],
                ["2 — Jogo das 7 Caídas", "diagnóstico completo"],
                ["3 — Prontuário", "o que foi revelado, por escrito"],
                ["4 — Trabalho prescrito", "banhos, firmezas e acompanhamento"],
              ].map((r) => (
                <div key={r[0]} className="flex items-baseline justify-between gap-4 border-b border-dotted border-red-500/30 px-2 py-2.5 text-base text-stone-100">
                  <span>{r[0]}</span>
                  <span className="text-right text-sm italic text-stone-400">{r[1]}</span>
                </div>
              ))}
            </div>
            <div className="mb-10 grid gap-4 text-center sm:grid-cols-2 xl:grid-cols-4">
              {[
                { pl: "Semanal", pr: "R$ 47", pe: "Estudo Base — 7 dias de acesso aos fundamentos.", hot: false },
                { pl: "Mensal", pr: "R$ 147", pe: "Intermediário — 30 dias · lua, astros e chefes de legião.", hot: false },
                { pl: "Trimestral", pr: "R$ 333", pe: "Tudo Menos Oráculo — 90 dias · acervo completo de estudo.", hot: false },
                { pl: "Anual VIP 777", pr: "R$ 777", pe: "Acesso Total + Oráculo — 365 dias · tudo liberado, inclusive o jogo.", hot: true },
              ].map((p) => (
                <div key={p.pl} className={`rounded-xl border p-6 ${p.hot ? "border-red-400 bg-gradient-to-b from-red-950/80 to-black shadow-[0_0_34px_rgba(255,60,0,.3)]" : "border-red-900/50 bg-black/70"}`}>
                  <p className="font-serif text-[11px] uppercase tracking-[.24em] text-red-400">{p.pl}</p>
                  <p className="mt-3 font-serif text-3xl font-black text-white">{p.pr}</p>
                  <p className="mt-2 min-h-[48px] text-sm italic leading-relaxed text-stone-300">{p.pe}</p>
                  <button onClick={() => setIsSubscriptionModalOpen(true)} className="mt-4 border border-red-500/70 px-6 py-2.5 font-serif text-[11px] font-bold uppercase tracking-[.24em] text-red-200 transition hover:bg-red-950/80 hover:text-white">
                    Assinar
                  </button>
                </div>
              ))}
            </div>
            <PriesthoodAttendanceSection
              isAdmin={isAdmin}
              onOpenTataStudio={() => setActiveTab("tata")}
            />
          </>
        )}

        {activeTab === "tata" && (
          <div id="tab-tata" className="space-y-6 animate-in fade-in">
            <div className="space-y-3 px-4 pt-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[.5em] text-red-400">Gabinete sacerdotal</p>
              <h2 className="font-serif text-3xl font-bold text-white md:text-4xl" style={{ textShadow: "0 3px 18px #000" }}>Área do Tata</h2>
              <div className="mx-auto h-px w-56 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
              <p className="mx-auto max-w-2xl text-base italic text-stone-300">Consultas, prontuário e o livro completo da casa.</p>
            </div>
            {!planPermissions.canAccessTataStudio ? (
              <div className="bg-zinc-950 border-2 border-amber-500/40 rounded-3xl p-10 md:p-16 text-center space-y-6 flex flex-col items-center justify-center shadow-2xl">
                <div className="w-16 h-16 rounded-full bg-amber-500/15 border border-amber-500/50 flex items-center justify-center">
                  <Lock className="w-8 h-8 text-amber-400" />
                </div>
                <div className="space-y-2 max-w-lg">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                    ACESSO RESTRITO AO SACERDÓCIO • TATA QUIMBANDA ANDYRÁ
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif text-amber-200 font-bold">
                    Gabinete de Atendimento do Tata & Prontuário Oracular
                  </h3>
                  <p className="text-sm text-stone-400 leading-relaxed">
                    Esta área é de uso privado e exclusivo do Tata para lançamento de consultas ao vivo, edição de Ancestrais de Raiz, emissão de dossiês sacerdotais e gerenciamento de senhas.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => setIsAdminModalOpen(true)}
                    className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:brightness-110 text-black font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer"
                  >
                    Entrar com Senha Mestra do Tata
                  </button>
                  <button
                    onClick={() => setActiveTab("oracle")}
                    className="px-5 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-stone-300 font-semibold rounded-xl text-xs transition-all cursor-pointer"
                  >
                    Ir para a Aba do Oráculo
                  </button>
                </div>
              </div>
            ) : (
              <TataConsultationStudio
                isAdmin={isAdmin}
                onClose={() => setActiveTab("oracle")}
                onOpenAdminModal={() => setIsAdminModalOpen(true)}
              />
            )}
          </div>
        )}

      </main>

      {/* Outer elegant decorative app foot margin */}
      <footer id="quimbanda-footer-credits" className="relative z-10 border-t border-zinc-900 mt-12 py-8 bg-black text-center text-xs text-stone-500">
        <div className="flex justify-center gap-2 items-center text-[11px] text-amber-600/60 font-mono mb-2">
          <span>● ORIGINÁRIO</span>
          <span 
            onClick={() => setIsAdminModalOpen(true)} 
            className="cursor-pointer select-none text-sm tracking-[.35em] text-stone-300 hover:text-white transition-colors"
            title="Acesso"
          >
            KA'AUNA
          </span>
          <span>● 2026</span>
        </div>
        <p className="max-w-md mx-auto leading-relaxed text-[11px] font-serif">“O abismo canta, o corpo ressoa e o espírito desperta como veneno transformador na grande Teia.”</p>
        <div>
          <PWAInstallButton />
        </div>
      </footer>

      {/* Anti-Copy Protection (Disables copy, contextmenu, shortcuts & displays watermark for non-admins) */}
      {!isAdmin && (
        <AntiCopyProtection
          userEmail={subscription.userEmail}
          subscriberId={subscription.subscriberId}
          isAdmin={isAdmin}
        />
      )}

      {/* Subscription Plans & Pix Modal */}
      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
        subscription={subscription}
        onUpdateSubscription={updateSubscription}
      />

      {/* Admin Access Modal */}
      <AdminAccessModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onUpdateSubscription={updateSubscription}
        isAdmin={isAdmin}
        onOpenBookPdfModal={() => setIsBookPdfModalOpen(true)}
        onOpenTataConsultation={() => {
          setIsAdminModalOpen(false);
          setActiveTab("tata");
        }}
      />

      {/* Exclusive Admin Complete Book & Grimoire PDF Generator Modal */}
      {isAdmin && (
        <AdminBookPdfModal
          isOpen={isBookPdfModalOpen}
          onClose={() => setIsBookPdfModalOpen(false)}
        />
      )}
    </div>
  );
}
