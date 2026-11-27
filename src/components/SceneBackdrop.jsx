import React from 'react';

export function ClientPortrait({ seed, mood }) {
  if (seed === 'marcus') {
    return (
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-cyan-500/40 bg-slate-900 shadow-lg shrink-0">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <linearGradient id="bgMarcus" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#083344" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>
          <rect width="120" height="120" fill="url(#bgMarcus)" />
          {/* Rain streaks behind window */}
          <line x1="20" y1="10" x2="10" y2="50" stroke="#22d3ee" strokeOpacity="0.2" strokeWidth="1.5" />
          <line x1="95" y1="15" x2="85" y2="60" stroke="#22d3ee" strokeOpacity="0.2" strokeWidth="1.5" />
          {/* Suit & Tie */}
          <path d="M22 120 C25 90, 95 90, 98 120 Z" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <polygon points="60,88 53,102 60,120 67,102" fill="#06b6d4" opacity="0.8" />
          {/* Head & Hair */}
          <ellipse cx="60" cy="56" rx="22" ry="26" fill="#e2b49a" />
          <path d="M38 50 C38 26, 82 26, 82 50 C78 36, 42 36, 38 50 Z" fill="#1e293b" />
          {/* Eyes looking nervous */}
          <ellipse cx="51" cy="54" rx="3.5" ry="2.5" fill="#0f172a" />
          <ellipse cx="69" cy="54" rx="3.5" ry="2.5" fill="#0f172a" />
          <path d="M46 48 L55 50" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          <path d="M74 48 L65 50" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
          {/* Sweat drop */}
          <path d="M78 44 C80 48, 81 51, 78 53 C75 51, 76 48, 78 44 Z" fill="#38bdf8" className="animate-pulse" />
          {/* Tense mouth */}
          <path d="M53 69 Q60 66 67 69" stroke="#7c2d12" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
        <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 ring-2 ring-slate-950 animate-ping" />
      </div>
    );
  }

  if (seed === 'elena') {
    return (
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-amber-500/40 bg-slate-900 shadow-lg shrink-0">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <linearGradient id="bgElena" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#451a03" />
              <stop offset="100%" stopColor="#090d16" />
            </linearGradient>
          </defs>
          <rect width="120" height="120" fill="url(#bgElena)" />
          {/* Candle glow */}
          <circle cx="95" cy="30" r="18" fill="#f59e0b" opacity="0.16" />
          {/* Dress & Fur collar */}
          <path d="M24 120 C28 92, 92 92, 96 120 Z" fill="#1c1917" stroke="#b45309" strokeWidth="1.5" />
          {/* Long hair */}
          <path d="M34 52 C32 24, 88 24, 86 52 L90 96 L30 96 Z" fill="#29150e" />
          {/* Face */}
          <ellipse cx="60" cy="56" rx="20" ry="25" fill="#f1c6b1" />
          {/* Sharp eyes & red lips */}
          <ellipse cx="52" cy="53" rx="3.5" ry="2" fill="#1c1917" />
          <ellipse cx="68" cy="53" rx="3.5" ry="2" fill="#1c1917" />
          <path d="M47 48 L56 49" stroke="#29150e" strokeWidth="1.8" />
          <path d="M73 48 L64 49" stroke="#29150e" strokeWidth="1.8" />
          <path d="M54 68 Q60 71 66 68" stroke="#be123c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
        <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-slate-950" />
      </div>
    );
  }

  return (
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border-2 border-rose-500/40 bg-slate-900 shadow-lg shrink-0">
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <linearGradient id="bgVictor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4c0519" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <rect width="120" height="120" fill="url(#bgVictor)" />
        {/* Coat */}
        <path d="M18 120 C22 88, 98 88, 102 120 Z" fill="#111827" stroke="#9f1239" strokeWidth="1.5" />
        <polygon points="60,88 52,120 68,120" fill="#e11d48" opacity="0.85" />
        {/* Silver hair & Stern face */}
        <ellipse cx="60" cy="55" rx="22" ry="26" fill="#d6a58d" />
        <path d="M37 48 C37 24, 83 24, 83 48 C77 35, 43 35, 37 48 Z" fill="#cbd5e1" />
        {/* Glasses */}
        <rect x="44" y="49" width="13" height="8" rx="2" fill="none" stroke="#f8fafc" strokeWidth="1.5" />
        <rect x="63" y="49" width="13" height="8" rx="2" fill="none" stroke="#f8fafc" strokeWidth="1.5" />
        <line x1="57" y1="53" x2="63" y2="53" stroke="#f8fafc" strokeWidth="1.5" />
        <line x1="52" y1="70" x2="68" y2="70" stroke="#450a0a" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-slate-950 animate-pulse" />
    </div>
  );
}

export function SceneBackdrop({ sceneType }) {
  if (sceneType === 'RAINY_PORT') {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Dark Harbor Night Sky & Silhouette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030b17] via-[#071926] to-[#020617]" />
        {/* Distant Harbor Lights & Cranes SVG */}
        <svg className="absolute bottom-0 left-0 w-full h-72 opacity-25" viewBox="0 0 1200 300" preserveAspectRatio="none">
          <rect x="0" y="230" width="1200" height="70" fill="#04101a" />
          {/* Harbor cranes */}
          <path d="M120 230 L150 90 L260 60 M150 90 L180 230" stroke="#38bdf8" strokeWidth="3" fill="none" />
          <path d="M880 230 L910 80 L1040 50 M910 80 L940 230" stroke="#38bdf8" strokeWidth="3" fill="none" />
          {/* Containers */}
          <rect x="280" y="195" width="90" height="35" fill="#0c4a6e" />
          <rect x="380" y="180" width="110" height="50" fill="#075985" />
          <rect x="700" y="190" width="100" height="40" fill="#0c4a6e" />
          {/* Blinking beacon lights */}
          <circle cx="260" cy="60" r="4" fill="#ef4444" className="animate-ping" />
          <circle cx="1040" cy="50" r="4" fill="#ef4444" className="animate-ping" />
        </svg>
        {/* Office Venetian Blinds Shadow & Rain */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'repeating-linear-gradient(180deg, rgba(0,0,0,0.85) 0px, rgba(0,0,0,0.85) 6px, transparent 6px, transparent 22px)'
          }}
        />
        <div className="absolute top-12 right-16 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl animate-flicker" />
      </div>
    );
  }

  if (sceneType === 'NOIR_GALLERY') {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#120b05] via-[#1c1208] to-[#050403]" />
        {/* Warm Desk Lamp & Gallery Archways */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1200 700" preserveAspectRatio="none">
          <path d="M100 700 L100 220 A140 140 0 0 1 380 220 L380 700" stroke="#f59e0b" strokeWidth="2" fill="none" />
          <path d="M820 700 L820 220 A140 140 0 0 1 1100 220 L1100 700" stroke="#f59e0b" strokeWidth="2" fill="none" />
          {/* Framed empty painting spot */}
          <rect x="510" y="140" width="180" height="130" stroke="#d97706" strokeWidth="3" strokeDasharray="8 6" fill="none" />
        </svg>
        <div className="absolute -top-10 left-1/3 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl animate-flicker" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#14040a] via-[#1b0710] to-[#03050a]" />
      {/* Midnight Train Window & Passing City Lights */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 1200 700" preserveAspectRatio="none">
        <rect x="60" y="90" width="1080" height="320" rx="28" stroke="#fb7185" strokeWidth="3" fill="none" />
        <line x1="600" y1="90" x2="600" y2="410" stroke="#fb7185" strokeWidth="2" />
        {/* Speeding light streaks outside train window */}
        <line x1="120" y1="210" x2="480" y2="210" stroke="#fda4af" strokeWidth="2" strokeDasharray="40 90" />
        <line x1="680" y1="280" x2="1080" y2="280" stroke="#f59e0b" strokeWidth="2" strokeDasharray="60 110" />
      </svg>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-rose-600/15 blur-3xl animate-flicker" />
    </div>
  );
}
