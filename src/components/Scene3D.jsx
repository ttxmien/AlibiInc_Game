import React, { useState, useEffect, useRef } from 'react';
import { Move, Rotate3d, Compass, Sparkles } from 'lucide-react';

export function ClientPortrait({ seed }) {
  if (seed === 'marcus') {
    return (
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 border-cyan-500/40 bg-slate-900 shadow-lg shrink-0">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <linearGradient id="bgMarcus" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#083344" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>
          <rect width="120" height="120" fill="url(#bgMarcus)" />
          <path d="M22 120 C25 90, 95 90, 98 120 Z" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <polygon points="60,88 53,102 60,120 67,102" fill="#06b6d4" opacity="0.8" />
          <ellipse cx="60" cy="56" rx="22" ry="26" fill="#e2b49a" />
          <path d="M38 50 C38 26, 82 26, 82 50 C78 36, 42 36, 38 50 Z" fill="#1e293b" />
          <ellipse cx="51" cy="54" rx="3.5" ry="2.5" fill="#0f172a" />
          <ellipse cx="69" cy="54" rx="3.5" ry="2.5" fill="#0f172a" />
          <path d="M78 44 C80 48, 81 51, 78 53 C75 51, 76 48, 78 44 Z" fill="#38bdf8" className="animate-pulse" />
          <path d="M53 69 Q60 66 67 69" stroke="#7c2d12" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (seed === 'elena') {
    return (
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 border-amber-500/40 bg-slate-900 shadow-lg shrink-0">
        <svg viewBox="0 0 120 120" className="w-full h-full">
          <defs>
            <linearGradient id="bgElena" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#451a03" />
              <stop offset="100%" stopColor="#090d16" />
            </linearGradient>
          </defs>
          <rect width="120" height="120" fill="url(#bgElena)" />
          <path d="M24 120 C28 92, 92 92, 96 120 Z" fill="#1c1917" stroke="#b45309" strokeWidth="1.5" />
          <path d="M34 52 C32 24, 88 24, 86 52 L90 96 L30 96 Z" fill="#29150e" />
          <ellipse cx="60" cy="56" rx="20" ry="25" fill="#f1c6b1" />
          <ellipse cx="52" cy="53" rx="3.5" ry="2" fill="#1c1917" />
          <ellipse cx="68" cy="53" rx="3.5" ry="2" fill="#1c1917" />
          <path d="M54 68 Q60 71 66 68" stroke="#be123c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 border-rose-500/40 bg-slate-900 shadow-lg shrink-0">
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <linearGradient id="bgVictor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4c0519" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>
        <rect width="120" height="120" fill="url(#bgVictor)" />
        <path d="M18 120 C22 88, 98 88, 102 120 Z" fill="#111827" stroke="#9f1239" strokeWidth="1.5" />
        <polygon points="60,88 52,120 68,120" fill="#e11d48" opacity="0.85" />
        <ellipse cx="60" cy="55" rx="22" ry="26" fill="#d6a58d" />
        <path d="M37 48 C37 24, 83 24, 83 48 C77 35, 43 35, 37 48 Z" fill="#cbd5e1" />
        <rect x="44" y="49" width="13" height="8" rx="2" fill="none" stroke="#f8fafc" strokeWidth="1.5" />
        <rect x="63" y="49" width="13" height="8" rx="2" fill="none" stroke="#f8fafc" strokeWidth="1.5" />
        <line x1="57" y1="53" x2="63" y2="53" stroke="#f8fafc" strokeWidth="1.5" />
        <line x1="52" y1="70" x2="68" y2="70" stroke="#450a0a" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function Interactive3DStage({ currentCase, clues, selectedActions, actions, onSelectClue }) {
  // Character 3D position on floor plane (x, z) and facing yaw
  const [charPos, setCharPos] = useState({ x: 0, z: 35, yaw: 0, walking: false });
  // Camera 3D tilt & yaw
  const [camRot, setCamRot] = useState({ pitch: 12, yaw: -12 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const walkTimeoutRef = useRef(null);

  const moveBy = (dx, dz) => {
    setCharPos((prev) => {
      const nx = Math.max(-130, Math.min(130, prev.x + dx));
      const nz = Math.max(-65, Math.min(75, prev.z + dz));
      const nyaw = Math.round((Math.atan2(dx, dz) * 180) / Math.PI);
      return { x: nx, z: nz, yaw: nyaw, walking: true };
    });
    if (walkTimeoutRef.current) clearTimeout(walkTimeoutRef.current);
    walkTimeoutRef.current = setTimeout(() => {
      setCharPos((p) => ({ ...p, walking: false }));
    }, 220);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      const step = 18;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') moveBy(-step, 0);
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') moveBy(step, 0);
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') moveBy(0, -step);
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') moveBy(0, step);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handlePointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    setCamRot((prev) => ({
      yaw: Math.max(-35, Math.min(35, prev.yaw + dx * 0.25)),
      pitch: Math.max(-8, Math.min(24, prev.pitch - dy * 0.2))
    }));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const handleFloorClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width - 0.5) * 240;
    const relY = ((e.clientY - rect.top) / rect.height - 0.5) * 120;
    const dx = Math.max(-130, Math.min(130, relX)) - charPos.x;
    const dz = Math.max(-65, Math.min(75, relY)) - charPos.z;
    const nyaw = Math.round((Math.atan2(dx, dz) * 180) / Math.PI);
    setCharPos({
      x: Math.max(-130, Math.min(130, relX)),
      z: Math.max(-65, Math.min(75, relY)),
      yaw: nyaw,
      walking: true
    });
    if (walkTimeoutRef.current) clearTimeout(walkTimeoutRef.current);
    walkTimeoutRef.current = setTimeout(() => {
      setCharPos((p) => ({ ...p, walking: false }));
    }, 350);
  };

  const themeAccent =
    currentCase.sceneType === 'RAINY_PORT'
      ? 'border-cyan-500/35 from-cyan-950/50 via-slate-950 to-slate-950'
      : currentCase.sceneType === 'NOIR_GALLERY'
      ? 'border-amber-500/35 from-amber-950/45 via-stone-950 to-slate-950'
      : 'border-rose-500/35 from-rose-950/45 via-slate-950 to-slate-950';

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={`relative rounded-2xl border bg-gradient-to-b ${themeAccent} overflow-hidden shadow-2xl select-none`}
    >
      {/* Top Bar: 3D Camera & Movement Controls */}
      <div className="relative z-20 px-3.5 py-2 bg-slate-950/70 backdrop-blur-md border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <div className="flex items-center gap-2 text-amber-300 font-bold">
          <Rotate3d className="w-4 h-4" />
          <span>KHÔNG GIAN 3D: {currentCase.codename}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="hidden sm:inline">Kéo chuột xoay góc • WASD / Bấm sàn di chuyển</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCamRot({ pitch: 12, yaw: -12 });
              setCharPos({ x: 0, z: 35, yaw: 0, walking: false });
            }}
            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
          >
            Reset 3D
          </button>
        </div>
      </div>

      {/* 3D PERSPECTIVE VIEWPORT */}
      <div className="h-64 sm:h-72 w-full flex items-center justify-center perspective-1200 cursor-grab active:cursor-grabbing">
        <div
          className="relative w-[340px] sm:w-[460px] h-[190px] preserve-3d transition-transform duration-150 ease-out"
          style={{
            transform: `rotateX(${camRot.pitch}deg) rotateY(${camRot.yaw}deg)`
          }}
        >
          {/* 3D FLOOR GRID */}
          <div
            onClick={handleFloorClick}
            className="absolute inset-0 rounded-xl border border-white/15 bg-slate-900/65 preserve-3d"
            style={{
              transform: 'rotateX(72deg) translateZ(-40px)',
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
              backgroundSize: '32px 32px'
            }}
          />

          {/* 3D BACK WALL PANEL */}
          <div
            className="absolute inset-x-6 top-2 h-24 rounded-lg border border-white/10 bg-slate-950/75 flex items-center justify-between px-6 preserve-3d"
            style={{
              transform: 'translateZ(-75px) translateY(-28px)'
            }}
          >
            <span className="font-mono text-[10px] tracking-widest text-slate-400">
              SECTOR // {currentCase.id}
            </span>
            <span className="font-mono text-[10px] text-amber-400/90">
              {currentCase.client.name.toUpperCase()}
            </span>
          </div>

          {/* 3D EVIDENCE NODES FLOATING IN SPACE */}
          {clues.map((clue) => {
            const covered = actions.some((a) => a.targetsClue === clue.id && selectedActions.includes(a.id));
            return (
              <button
                key={clue.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectClue(clue.id);
                }}
                style={{
                  transform: `translate3d(${clue.pos3D.x}px, ${clue.pos3D.y - 20}px, ${clue.pos3D.z}px) rotateY(${-camRot.yaw}deg)`
                }}
                className={`absolute left-1/2 top-1/2 -ml-10 -mt-5 px-2.5 py-1 rounded-lg border font-mono text-[10px] font-bold shadow-lg transition-transform hover:scale-110 preserve-3d ${
                  covered
                    ? 'bg-emerald-950/90 border-emerald-400 text-emerald-300'
                    : 'bg-rose-950/90 border-rose-400 text-rose-200 animate-pulse'
                }`}
                title={`Bấm để lật manh mối ${clue.code}`}
              >
                <div>{clue.time}</div>
                <div className="text-[9px] opacity-85">{covered ? '✓ OK' : clue.code.replace('EVIDENCE ', '')}</div>
              </button>
            );
          })}

          {/* MOVABLE 3D AGENT / CLIENT CHARACTER */}
          <div
            style={{
              transform: `translate3d(${charPos.x}px, ${charPos.z * 0.35 - 12}px, ${charPos.z}px)`
            }}
            className="absolute left-1/2 top-1/2 -ml-7 -mt-12 w-14 h-20 preserve-3d transition-transform duration-150 pointer-events-none"
          >
            {/* Ground shadow */}
            <div
              className="w-12 h-4 rounded-full bg-black/60 blur-[2px] mx-auto mt-16"
              style={{ transform: 'rotateX(75deg)' }}
            />
            {/* 3D Character Body & Head */}
            <div
              className="relative -mt-16 flex flex-col items-center preserve-3d transition-transform duration-150"
              style={{
                transform: `rotateY(${charPos.yaw}deg) translateY(${charPos.walking ? '-5px' : '0px'})`
              }}
            >
              {/* Head */}
              <div className="w-7 h-7 rounded-full bg-amber-200 border border-amber-400 shadow-md flex items-center justify-center">
                <div className="flex gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-slate-900" />
                  <span className="w-1 h-1 rounded-full bg-slate-900" />
                </div>
              </div>
              {/* Trenchcoat Torso */}
              <div className="w-9 h-9 -mt-0.5 rounded-t-lg bg-slate-800 border border-amber-400/60 shadow-xl flex items-center justify-center">
                <span className="w-1.5 h-5 bg-amber-400/80 rounded-full" />
              </div>
              {/* Animated Legs */}
              <div className="flex gap-2 -mt-0.5">
                <div
                  className={`w-2 h-4 bg-slate-950 rounded-b transition-transform ${
                    charPos.walking ? 'rotate-12' : ''
                  }`}
                />
                <div
                  className={`w-2 h-4 bg-slate-950 rounded-b transition-transform ${
                    charPos.walking ? '-rotate-12' : ''
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ON-SCREEN D-PAD FOR EASY MOVEMENT */}
      <div className="px-3.5 py-2 bg-slate-950/75 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
        <span className="text-slate-400 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-amber-400" />
          Vị trí 3D: ({Math.round(charPos.x)}, {Math.round(charPos.z)})
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              moveBy(0, -18);
            }}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            ↑
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              moveBy(-18, 0);
            }}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            ←
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              moveBy(0, 18);
            }}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            ↓
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              moveBy(18, 0);
            }}
            className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
