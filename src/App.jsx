import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  ShieldAlert,
  DollarSign,
  Cpu,
  Users,
  Briefcase,
  Play,
  RotateCcw,
  CheckCircle2,
  Flame,
  Sparkles,
  ChevronRight,
  Lock,
  BookOpen,
  MessageSquareQuote,
  Link2,
  Unlink,
  Search,
  AlertTriangle
} from 'lucide-react';
import { CASES, UPGRADES, PROLOGUE_STORY } from './cases';
import { ClientPortrait, ThreeInvestigationStage } from './components/ThreeStage';

const playTone = (freq = 440, type = 'sine', duration = 0.08, vol = 0.04) => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
};

export default function App() {
  const [bankBalance, setBankBalance] = useState(15000);
  const [heatLevel, setHeatLevel] = useState(10);
  const [completedCases, setCompletedCases] = useState([]);
  const [ownedUpgrades, setOwnedUpgrades] = useState([]);

  const [showStoryModal, setShowStoryModal] = useState(true);
  const [storyTab, setStoryTab] = useState('CASE');

  const [activeCaseIndex, setActiveCaseIndex] = useState(0);

  // V1.3: Clues start UNDISCOVERED (empty array) — player must walk in 3D space to find them!
  const [discoveredClues, setDiscoveredClues] = useState([]);
  const [recentlyFoundToast, setRecentlyFoundToast] = useState(null);

  // V1.3: Deduction Board — player manually selects a discovered clue and links it to an action!
  const [activeClueId, setActiveClueId] = useState(null);
  const [clueLinks, setClueLinks] = useState({}); // { [clueId]: actionId }

  const [phase, setPhase] = useState('PLANNING');
  const [simLogs, setSimLogs] = useState([]);
  const [simStep, setSimStep] = useState(0);
  const [currentSuspicion, setCurrentSuspicion] = useState(0);
  const [caseOutcome, setCaseOutcome] = useState(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const currentCase = CASES[activeCaseIndex];

  const handleDiscoverClue = useCallback(
    (clueId) => {
      setDiscoveredClues((prev) => {
        if (prev.includes(clueId)) return prev;
        const found = currentCase.clues.find((c) => c.id === clueId);
        if (found) {
          playTone(620, 'triangle', 0.14, 0.06);
          setRecentlyFoundToast(found);
          setActiveClueId((curr) => curr || clueId);
          setTimeout(() => {
            setRecentlyFoundToast((t) => (t?.id === clueId ? null : t));
          }, 3200);
        }
        return [...prev, clueId];
      });
    },
    [currentCase]
  );

  const getActionCost = (action) => {
    let cost = action.cost;
    if (action.category === 'TECH' && ownedUpgrades.includes('deepfake_suite')) {
      cost = Math.round(cost * 0.75);
    }
    return cost;
  };

  // Manual deduction linking: connect activeClueId <-> actionId
  const linkActionToActiveClue = (actionId) => {
    if (phase !== 'PLANNING' || !activeClueId) return;
    playTone(540, 'triangle', 0.08, 0.05);
    setClueLinks((prev) => {
      const next = { ...prev };
      // If this clue was already linked to this action, unlink it
      if (next[activeClueId] === actionId) {
        delete next[activeClueId];
        return next;
      }
      // Ensure one action isn't reused across two different clues simultaneously
      Object.keys(next).forEach((k) => {
        if (next[k] === actionId) delete next[k];
      });
      next[activeClueId] = actionId;
      return next;
    });
  };

  const unlinkClue = (clueId) => {
    if (phase !== 'PLANNING') return;
    playTone(300, 'sine', 0.06, 0.04);
    setClueLinks((prev) => {
      const next = { ...prev };
      delete next[clueId];
      return next;
    });
  };

  const totalSpent = useMemo(() => {
    return Object.values(clueLinks).reduce((sum, actId) => {
      const act = currentCase.actions.find((a) => a.id === actId);
      return sum + (act ? getActionCost(act) : 0);
    }, 0);
  }, [clueLinks, currentCase, ownedUpgrades]);

  const projectedProfit = currentCase.payout - totalSpent;
  const maxAllowedSuspicion = ownedUpgrades.includes('dirty_cop') ? 115 : 100;

  const buyUpgrade = (upgrade) => {
    if (bankBalance < upgrade.cost || ownedUpgrades.includes(upgrade.id)) return;
    playTone(680, 'sine', 0.15, 0.06);
    setBankBalance((b) => b - upgrade.cost);
    setOwnedUpgrades((prev) => [...prev, upgrade.id]);
  };

  const executeAlibiPlan = () => {
    playTone(440, 'sawtooth', 0.12, 0.05);
    const logs = [];
    let suspicion = Math.round(heatLevel * 0.4);

    logs.push({
      type: 'INFO',
      title: 'BẮT ĐẦU ĐỐI CHẤT HỒ SƠ',
      detail: `Nghi ngờ nền từ Độ Nhiệt văn phòng: +${suspicion}%`,
      delta: suspicion
    });

    currentCase.clues.forEach((clue) => {
      const isFound = discoveredClues.includes(clue.id);
      const linkedActionId = clueLinks[clue.id];
      const linkedAction = currentCase.actions.find((a) => a.id === linkedActionId);

      if (!isFound) {
        suspicion += clue.severity;
        logs.push({
          type: 'FAIL',
          title: `BỎ SÓT HIỆN TRƯỜNG: ${clue.title}`,
          detail: `Bạn chưa tìm ra dấu vết này trong không gian 3D! Cảnh sát thu giữ nguyên vẹn (+${clue.severity}%)`,
          delta: clue.severity
        });
      } else if (!linkedAction) {
        suspicion += clue.severity;
        logs.push({
          type: 'FAIL',
          title: `CHƯA XỬ LÝ: ${clue.title}`,
          detail: `Đã tìm thấy manh mối lúc ${clue.time} nhưng chưa ghép phương án ngụy tạo (+${clue.severity}%)`,
          delta: clue.severity
        });
      } else if (linkedAction.validForClue !== clue.id) {
        const wrongPenalty = clue.severity + 20;
        suspicion += wrongPenalty;
        logs.push({
          type: 'CRITICAL',
          title: `GHÉP SAI LOGIC: ${clue.title}`,
          detail: `Dùng "${linkedAction.name}" cho "${clue.title}" là hoàn toàn phi lý! (+${wrongPenalty}%)`,
          delta: wrongPenalty
        });
      } else {
        suspicion += linkedAction.risk;
        logs.push({
          type: 'SUCCESS',
          title: `KHỚP MẮT XÍCH: ${clue.title}`,
          detail: `${linkedAction.name} → ${linkedAction.forgedTag} (+${linkedAction.risk}% rủi ro)`,
          delta: linkedAction.risk
        });
      }
    });

    currentCase.logicRules.forEach((rule) => {
      if (rule.check(clueLinks)) {
        suspicion += rule.penalty;
        logs.push({
          type: 'CRITICAL',
          title: 'LỖ HỔNG DÒNG THỜI GIAN!',
          detail: `${rule.interrogationLog} (+${rule.penalty}%)`,
          delta: rule.penalty
        });
      }
    });

    if (projectedProfit < 0) {
      logs.push({
        type: 'WARN',
        title: 'THÂM HỤT NGÂN SÁCH',
        detail: `Lỗ $${Math.abs(projectedProfit).toLocaleString()} so với tiền hợp đồng.`
      });
    }

    setSimLogs(logs);
    setSimStep(0);
    setCurrentSuspicion(0);
    setPhase('INTERROGATION');
  };

  useEffect(() => {
    if (phase !== 'INTERROGATION') return;

    if (simStep < simLogs.length) {
      const timer = setTimeout(() => {
        const entry = simLogs[simStep];
        if (entry.delta) setCurrentSuspicion((prev) => prev + entry.delta);
        playTone(entry.type === 'CRITICAL' || entry.type === 'FAIL' ? 180 : 520, 'sine', 0.12, 0.05);
        setSimStep((s) => s + 1);
      }, 850);
      return () => clearTimeout(timer);
    } else {
      const endTimer = setTimeout(() => {
        const passed = currentSuspicion < maxAllowedSuspicion && projectedProfit >= 0;
        const heatDelta = passed ? currentCase.heatGain : currentCase.heatGain + 10;

        if (passed) {
          playTone(660, 'triangle', 0.25, 0.07);
          setBankBalance((b) => b + projectedProfit);
          if (!completedCases.includes(currentCase.id)) {
            setCompletedCases((prev) => [...prev, currentCase.id]);
          }
        } else {
          playTone(140, 'sawtooth', 0.35, 0.08);
        }

        setHeatLevel((h) => Math.min(100, h + heatDelta));
        setCaseOutcome({
          passed,
          finalSuspicion: currentSuspicion,
          profit: projectedProfit,
          heatDelta,
          epilogue: passed ? currentCase.aftermathSuccess : currentCase.aftermathFail,
          reason:
            currentSuspicion >= maxAllowedSuspicion
              ? `Kịch bản bị bóc mẽ (${currentSuspicion}% / ${maxAllowedSuspicion}% nghi ngờ).`
              : projectedProfit < 0
              ? 'Chi phí vượt quá tiền hợp đồng!'
              : 'Hồ sơ hoàn hảo — Khách hàng thoát tội & thanh toán đủ.'
        });
        setPhase('RESULT');
      }, 800);
      return () => clearTimeout(endTimer);
    }
  }, [phase, simStep, simLogs, currentSuspicion, maxAllowedSuspicion, projectedProfit]);

  const resetCase = (index = activeCaseIndex, openCaseStory = false) => {
    setActiveCaseIndex(index);
    setDiscoveredClues([]);
    setActiveClueId(null);
    setClueLinks({});
    setRecentlyFoundToast(null);
    setPhase('PLANNING');
    setSimLogs([]);
    setSimStep(0);
    setCurrentSuspicion(0);
    setCaseOutcome(null);
    if (openCaseStory) {
      setStoryTab('CASE');
      setShowStoryModal(true);
    }
  };

  const reduceHeat = () => {
    if (bankBalance < 5000 || heatLevel <= 0) return;
    playTone(580, 'sine', 0.12);
    setBankBalance((b) => b - 5000);
    setHeatLevel((h) => Math.max(0, h - 15));
  };

  const getCategoryIcon = (cat) => {
    if (cat === 'TECH') return <Cpu className="w-3.5 h-3.5 text-cyan-400" />;
    if (cat === 'HUMAN') return <Users className="w-3.5 h-3.5 text-amber-400" />;
    return <Briefcase className="w-3.5 h-3.5 text-rose-400" />;
  };

  const activeClueObj = currentCase.clues.find((c) => c.id === activeClueId);

  return (
    <div className="min-h-screen flex flex-col relative noir-vignette bg-slate-950">
      {/* TOP HUD */}
      <header className="relative z-20 border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-sm sm:text-base tracking-widest text-slate-100">
                  ALIBI INC.
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  V1.3 • THREE.JS
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-400">{currentCase.sceneLabel}</div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            {CASES.map((c, idx) => {
              const isDone = completedCases.includes(c.id);
              const isActive = idx === activeCaseIndex;
              return (
                <button
                  key={c.id}
                  onClick={() => resetCase(idx, true)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs flex items-center gap-1.5 transition border ${
                    isActive
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  <span>{c.id}</span>
                </button>
              );
            })}
            <button
              onClick={() => {
                setStoryTab('CASE');
                setShowStoryModal(true);
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-amber-500/35 text-amber-300 font-mono text-xs flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Hồ Sơ Vụ Án</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="bg-slate-900/90 border border-slate-800 px-3 py-1 rounded-lg flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <span className="font-mono font-bold text-sm text-emerald-400">
                ${bankBalance.toLocaleString()}
              </span>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded-lg flex items-center gap-1.5">
              <Flame className={`w-4 h-4 ${heatLevel > 60 ? 'text-rose-500 animate-pulse' : 'text-orange-400'}`} />
              <span className="font-mono font-bold text-xs text-orange-300">{heatLevel}%</span>
              <button
                onClick={reduceHeat}
                disabled={bankBalance < 5000 || heatLevel === 0}
                className="ml-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-slate-200 border border-slate-700"
              >
                -$5k
              </button>
            </div>

            <button
              onClick={() => setShowUpgradeModal(true)}
              className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{ownedUpgrades.length}/{UPGRADES.length}</span>
            </button>
          </div>
        </div>
      </header>

      {/* TOAST WHEN DISCOVERING A NEW 3D CLUE */}
      {recentlyFoundToast && (
        <div className="fixed bottom-5 right-5 z-40 max-w-sm bg-slate-900/95 border-2 border-amber-400 rounded-2xl p-3.5 shadow-2xl backdrop-blur-md animate-bounce">
          <div className="font-mono text-[10px] font-bold text-amber-400">
            🔍 PHÁT HIỆN MANH MỐI MỚI ({recentlyFoundToast.time})
          </div>
          <div className="font-bold text-sm text-white mt-0.5">{recentlyFoundToast.title}</div>
          <div className="text-xs text-slate-300 mt-0.5">{recentlyFoundToast.shortHint}</div>
        </div>
      )}

      {/* MAIN WORKSPACE */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT: THREE.JS 3D INVESTIGATION STAGE + CLIENT BRIEF (6 cols) */}
        <section className="lg:col-span-6 space-y-4">
          <ThreeInvestigationStage
            currentCase={currentCase}
            discoveredClues={discoveredClues}
            clueLinks={clueLinks}
            hasScannerUpgrade={ownedUpgrades.includes('scanner_lens')}
            onDiscoverClue={handleDiscoverClue}
          />

          {/* Client & Investigation Mission */}
          <div className="bg-slate-900/85 border border-white/10 rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center gap-3.5">
              <ClientPortrait seed={currentCase.client.avatarSeed} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold text-sm text-white truncate">
                    {currentCase.client.name} •{' '}
                    <span className="text-xs font-normal text-amber-300">{currentCase.client.role}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-400 shrink-0">
                    +${currentCase.payout.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs italic text-slate-300 mt-1">{currentCase.client.quote}</p>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/90 border border-amber-500/20 text-xs text-slate-300 flex items-start gap-2">
              <Search className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{currentCase.investigationBrief}</span>
            </div>
          </div>
        </section>

        {/* RIGHT: DEDUCTION & LOGIC LINKING BOARD (6 cols) */}
        <section className="lg:col-span-6 space-y-4">
          {/* STEP 1: DISCOVERED CLUES SLOTS */}
          <div className="bg-slate-900/85 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <Link2 className="w-4 h-4" />
                1. Sổ Tay Manh Mối ({discoveredClues.length}/{currentCase.clues.length} đã tìm)
              </span>
              <span className="text-[10px] font-mono text-slate-400">{currentCase.routeSummary}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {currentCase.clues.map((clue, idx) => {
                const isFound = discoveredClues.includes(clue.id);
                const isSelected = activeClueId === clue.id;
                const linkedActId = clueLinks[clue.id];
                const linkedAct = currentCase.actions.find((a) => a.id === linkedActId);

                if (!isFound) {
                  return (
                    <div
                      key={clue.id}
                      className="p-3 rounded-xl border border-dashed border-slate-700 bg-slate-950/60 flex items-center gap-2.5 text-slate-500"
                    >
                      <Lock className="w-4 h-4 shrink-0 text-slate-600" />
                      <div>
                        <div className="font-mono text-[11px] font-bold">MANH MỐI ẨN #0{idx + 1}</div>
                        <div className="text-[11px]">Đi lại gần trong khung 3D để soi tìm</div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={clue.id}
                    onClick={() => phase === 'PLANNING' && setActiveClueId(clue.id)}
                    className={`cursor-pointer p-3 rounded-xl border-2 transition ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-400 shadow-lg shadow-amber-500/10'
                        : linkedAct
                        ? 'bg-emerald-950/35 border-emerald-500/45'
                        : 'bg-slate-950/85 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold">
                        {clue.time} • {clue.code}
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-mono font-bold text-amber-300">ĐANG CHỌN</span>
                      )}
                    </div>
                    <div className="font-bold text-xs text-white">{clue.title}</div>
                    <p className="text-[11px] text-slate-300 mt-0.5">{clue.shortHint}</p>

                    {/* Linked Action Slot */}
                    <div className="mt-2 pt-2 border-t border-white/10">
                      {linkedAct ? (
                        <div className="flex items-center justify-between gap-1 bg-emerald-500/15 border border-emerald-500/35 px-2 py-1 rounded-lg">
                          <span className="text-[10px] font-mono text-emerald-300 truncate">
                            🔗 {linkedAct.name}
                          </span>
                          {phase === 'PLANNING' && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                unlinkClue(clue.id);
                              }}
                              className="text-slate-400 hover:text-rose-400"
                              title="Gỡ liên kết"
                            >
                              <Unlink className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className="text-[10px] font-mono text-amber-400/90">
                          {isSelected
                            ? '👉 Chọn 1 phương án bên dưới để ghép nối'
                            : '⚠ Chưa ghép phương án xử lý'}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 2: ACTION POOL FOR MANUAL LOGIC LINKING */}
          {phase === 'PLANNING' && (
            <div className="bg-slate-900/85 border border-white/10 rounded-2xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
                  2. Kho Nghiệp Vụ Ngụy Tạo
                </span>
                <span className="text-[11px] font-mono text-amber-300">
                  {activeClueObj
                    ? `Đang ghép cho: [${activeClueObj.time}] ${activeClueObj.title}`
                    : 'Hãy tìm & bấm chọn 1 manh mối ở trên'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                {currentCase.actions.map((action) => {
                  const linkedToClueId = Object.keys(clueLinks).find((k) => clueLinks[k] === action.id);
                  const linkedToClue = currentCase.clues.find((c) => c.id === linkedToClueId);
                  const isLinkedToCurrent = activeClueId && clueLinks[activeClueId] === action.id;
                  const finalCost = getActionCost(action);

                  return (
                    <button
                      key={action.id}
                      onClick={() => linkActionToActiveClue(action.id)}
                      disabled={!activeClueId}
                      className={`text-left p-3 rounded-xl border transition flex flex-col justify-between disabled:opacity-45 ${
                        isLinkedToCurrent
                          ? 'bg-emerald-500/20 border-emerald-400 shadow-lg'
                          : linkedToClue
                          ? 'bg-slate-900 border-amber-500/50'
                          : 'bg-slate-950/80 border-slate-800 hover:border-cyan-500/60'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-1.5">
                            {getCategoryIcon(action.category)}
                            <span className="text-[10px] font-mono text-slate-400">{action.category}</span>
                          </div>
                          <span className="font-mono font-bold text-xs text-emerald-400">
                            -${finalCost.toLocaleString()}
                          </span>
                        </div>
                        <div className="font-bold text-xs sm:text-sm text-slate-100">{action.name}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{action.shortDesc}</div>
                      </div>
                      <div className="mt-2 pt-1.5 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
                        <span className="text-amber-300 truncate max-w-[68%]">
                          {linkedToClue ? `Đã nối: ${linkedToClue.code}` : 'Chưa gắn manh mối'}
                        </span>
                        <span className="text-orange-400">+{action.risk}% rủi ro</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-5 font-mono">
                  <div>
                    <div className="text-[10px] text-slate-400">CHI PHÍ</div>
                    <div className="text-xs font-bold text-rose-400">-${totalSpent.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">LÃI RÒNG</div>
                    <div
                      className={`text-sm font-bold ${
                        projectedProfit >= 0 ? 'text-emerald-400' : 'text-rose-500'
                      }`}
                    >
                      {projectedProfit >= 0 ? '+' : ''}${projectedProfit.toLocaleString()}
                    </div>
                  </div>
                </div>

                <button
                  onClick={executeAlibiPlan}
                  disabled={discoveredClues.length === 0}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Đưa Ra Đối Chất
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: INTERROGATION & VERDICT */}
          {(phase === 'INTERROGATION' || phase === 'RESULT') && (
            <div className="bg-slate-900/90 border border-white/10 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-amber-400">PHÒNG THẨM VẤN TRỰC TIẾP</span>
                <span
                  className={`font-bold ${
                    currentSuspicion >= maxAllowedSuspicion ? 'text-rose-500' : 'text-emerald-400'
                  }`}
                >
                  NGHI NGỜ: {currentSuspicion}% / {maxAllowedSuspicion}%
                </span>
              </div>

              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className={`h-full transition-all duration-500 ${
                    currentSuspicion >= maxAllowedSuspicion
                      ? 'bg-rose-500'
                      : currentSuspicion > 60
                      ? 'bg-orange-500'
                      : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(100, (currentSuspicion / maxAllowedSuspicion) * 100)}%` }}
                />
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {simLogs.slice(0, simStep).map((log, i) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-lg border text-xs ${
                      log.type === 'CRITICAL' || log.type === 'FAIL'
                        ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                        : log.type === 'SUCCESS'
                        ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
                        : 'bg-slate-950 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="font-mono font-bold">{log.title}</div>
                    <div className="opacity-90 text-[11px] mt-0.5">{log.detail}</div>
                  </div>
                ))}
              </div>

              {phase === 'RESULT' && caseOutcome && (
                <div
                  className={`p-4 rounded-xl border-2 ${
                    caseOutcome.passed
                      ? 'bg-emerald-950/50 border-emerald-400/60'
                      : 'bg-rose-950/50 border-rose-500/60'
                  }`}
                >
                  <div
                    className={`inline-block px-3 py-1 rounded border-2 font-mono font-extrabold text-sm tracking-widest mb-2 animate-stamp ${
                      caseOutcome.passed
                        ? 'border-emerald-400 text-emerald-300'
                        : 'border-rose-500 text-rose-400'
                    }`}
                  >
                    {caseOutcome.passed ? 'CASE CLOSED • THOÁT TỘI' : 'EXPOSED • BỊ LẬT TẨY'}
                  </div>

                  <p className="text-xs text-slate-200">{caseOutcome.reason}</p>
                  <p className="text-xs italic text-amber-200/90 mt-1.5 bg-black/30 p-2.5 rounded-lg">
                    “{caseOutcome.epilogue}”
                  </p>

                  <div className="mt-3 flex items-center gap-4 text-xs font-mono">
                    <span className="text-emerald-400 font-bold">
                      Thu về: {caseOutcome.passed ? `+$${caseOutcome.profit.toLocaleString()}` : '$0'}
                    </span>
                    <span className="text-orange-400">Heat: +{caseOutcome.heatDelta}%</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      onClick={() => {
                        // Keep discovered clues so player doesn't have to re-walk if they only failed logic linking
                        setPhase('PLANNING');
                        setSimLogs([]);
                        setSimStep(0);
                        setCurrentSuspicion(0);
                        setCaseOutcome(null);
                      }}
                      className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono text-xs font-bold flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Sửa Lại Logic
                    </button>
                    <button
                      onClick={() => resetCase(activeCaseIndex, false)}
                      className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-bold"
                    >
                      Chơi Lại Từ Đầu
                    </button>
                    {caseOutcome.passed && activeCaseIndex < CASES.length - 1 && (
                      <button
                        onClick={() => resetCase(activeCaseIndex + 1, true)}
                        className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs font-bold flex items-center gap-1.5"
                      >
                        Vụ Tiếp Theo <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {/* STORY / BRIEFING MODAL */}
      {showStoryModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/35 rounded-2xl max-w-lg w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setStoryTab('CASE')}
                  className={`px-3 py-1 rounded-lg font-mono text-xs font-bold ${
                    storyTab === 'CASE' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Hồ Sơ {currentCase.id}
                </button>
                <button
                  onClick={() => setStoryTab('PROLOGUE')}
                  className={`px-3 py-1 rounded-lg font-mono text-xs font-bold ${
                    storyTab === 'PROLOGUE' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Cách Chơi & Cốt Truyện
                </button>
              </div>
              <button
                onClick={() => setShowStoryModal(false)}
                className="text-xs font-mono text-slate-400 hover:text-white"
              >
                BỎ QUA ✕
              </button>
            </div>

            {storyTab === 'PROLOGUE' ? (
              <div className="space-y-3">
                <div>
                  <h3 className="font-mono font-bold text-base text-amber-300">{PROLOGUE_STORY.title}</h3>
                  <p className="text-xs text-slate-400 italic">{PROLOGUE_STORY.subtitle}</p>
                </div>
                {PROLOGUE_STORY.chapters.map((ch, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="font-mono text-[10px] font-bold text-amber-400 mb-1">{ch.tag}</div>
                    <p className="text-xs text-slate-200 leading-relaxed">{ch.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <ClientPortrait seed={currentCase.client.avatarSeed} />
                  <div>
                    <div className="text-[10px] font-mono text-amber-400">{currentCase.codename}</div>
                    <h3 className="font-bold text-base text-white">{currentCase.client.name}</h3>
                    <div className="text-xs text-slate-400">{currentCase.client.role}</div>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {currentCase.storyBeats.map((beat, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="font-mono text-[10px] font-bold text-cyan-400 flex items-center gap-1 mb-1">
                        <MessageSquareQuote className="w-3 h-3" /> {beat.speaker}
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">{beat.line}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => setShowStoryModal(false)}
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider"
            >
              Bước Vào Hiện Trường Three.js 3D →
            </button>
          </div>
        </div>
      )}

      {/* UPGRADE MODAL */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-mono font-bold text-sm text-amber-400 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> NÂNG CẤP TRANG BỊ ĐIỀU TRA
              </h3>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="text-slate-400 hover:text-white font-mono text-xs px-2 py-1 rounded bg-slate-800"
              >
                ĐÓNG
              </button>
            </div>

            <div className="space-y-2.5">
              {UPGRADES.map((upg) => {
                const owned = ownedUpgrades.includes(upg.id);
                const canAfford = bankBalance >= upg.cost;
                return (
                  <div
                    key={upg.id}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-[10px] font-mono text-amber-400 font-bold">{upg.tag}</div>
                      <div className="font-bold text-sm text-slate-100">{upg.name}</div>
                      <p className="text-xs text-slate-400">{upg.desc}</p>
                    </div>
                    {owned ? (
                      <span className="px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-400 font-mono text-xs font-bold shrink-0">
                        ĐÃ CÓ
                      </span>
                    ) : (
                      <button
                        onClick={() => buyUpgrade(upg)}
                        disabled={!canAfford}
                        className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-mono text-xs font-bold shrink-0 flex items-center gap-1"
                      >
                        {!canAfford && <Lock className="w-3 h-3" />}
                        ${upg.cost.toLocaleString()}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
