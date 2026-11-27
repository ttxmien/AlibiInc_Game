import React, { useState, useMemo, useEffect } from 'react';
import {
  ShieldAlert,
  DollarSign,
  Clock,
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
  FolderOpen,
  BookOpen,
  MessageSquareQuote
} from 'lucide-react';
import { CASES, UPGRADES, PROLOGUE_STORY } from './cases';
import { ClientPortrait, Interactive3DStage } from './components/Scene3D';
import ClueFolder from './components/ClueFolder';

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

  // Story modal state (opens on start so the player gets the full narrative hook, skippable anytime)
  const [showStoryModal, setShowStoryModal] = useState(true);
  const [storyTab, setStoryTab] = useState('CASE'); // 'PROLOGUE' | 'CASE'

  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [flippedClues, setFlippedClues] = useState(['c1_toll']);
  const [selectedActions, setSelectedActions] = useState([]);
  const [phase, setPhase] = useState('PLANNING');
  const [simLogs, setSimLogs] = useState([]);
  const [simStep, setSimStep] = useState(0);
  const [currentSuspicion, setCurrentSuspicion] = useState(0);
  const [caseOutcome, setCaseOutcome] = useState(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const currentCase = CASES[activeCaseIndex];

  const getActionCost = (action) => {
    let cost = action.cost;
    if (action.category === 'TECH' && ownedUpgrades.includes('deepfake_suite')) {
      cost = Math.round(cost * 0.75);
    }
    if (action.category === 'PHYSICAL' && ownedUpgrades.includes('elite_cleaners')) {
      cost = Math.round(cost * 0.8);
    }
    return cost;
  };

  const totalSpent = useMemo(() => {
    return selectedActions.reduce((sum, id) => {
      const act = currentCase.actions.find((a) => a.id === id);
      return sum + (act ? getActionCost(act) : 0);
    }, 0);
  }, [selectedActions, currentCase, ownedUpgrades]);

  const projectedProfit = currentCase.payout - totalSpent;
  const maxAllowedSuspicion = ownedUpgrades.includes('dirty_cop') ? 115 : 100;

  const toggleFlipClue = (clueId) => {
    playTone(390, 'sine', 0.05, 0.03);
    setFlippedClues((prev) =>
      prev.includes(clueId) ? prev.filter((id) => id !== clueId) : [...prev, clueId]
    );
  };

  const flipAllClues = () => {
    playTone(480, 'triangle', 0.08, 0.04);
    const allIds = currentCase.clues.map((c) => c.id);
    setFlippedClues((prev) => (prev.length === allIds.length ? [] : allIds));
  };

  const toggleAction = (actionId) => {
    if (phase !== 'PLANNING') return;
    const act = currentCase.actions.find((a) => a.id === actionId);
    if (act && !flippedClues.includes(act.targetsClue)) {
      setFlippedClues((prev) => [...prev, act.targetsClue]);
    }
    playTone(selectedActions.includes(actionId) ? 310 : 560, 'triangle', 0.07);
    setSelectedActions((prev) =>
      prev.includes(actionId) ? prev.filter((id) => id !== actionId) : [...prev, actionId]
    );
  };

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
      title: 'BẮT ĐẦU ĐỐI CHẤT',
      detail: `Nghi ngờ nền từ Độ Nhiệt công ty: +${suspicion}%`,
      delta: suspicion
    });

    currentCase.clues.forEach((clue) => {
      const covering = currentCase.actions.filter(
        (a) => a.targetsClue === clue.id && selectedActions.includes(a.id)
      );

      if (covering.length === 0) {
        suspicion += clue.severity;
        logs.push({
          type: 'FAIL',
          title: `LỘ MANH MỐI: ${clue.title}`,
          detail: `Bỏ sót bằng chứng lúc ${clue.time} (+${clue.severity}%)`,
          delta: clue.severity
        });
      } else {
        const riskPenalty = covering.reduce((acc, a) => acc + a.risk, 0);
        suspicion += riskPenalty;
        logs.push({
          type: 'SUCCESS',
          title: `ĐÃ CHE ĐẬY: ${clue.title}`,
          detail: `${covering.map((a) => a.name).join(' + ')} (+${riskPenalty}% rủi ro)`,
          delta: riskPenalty
        });
      }
    });

    currentCase.logicRules.forEach((rule) => {
      if (rule.check(selectedActions)) {
        suspicion += rule.penalty;
        logs.push({
          type: 'CRITICAL',
          title: 'BỊ BẮT LỖI LOGIC!',
          detail: `${rule.interrogationLog} (+${rule.penalty}%)`,
          delta: rule.penalty
        });
      }
    });

    if (projectedProfit < 0) {
      logs.push({
        type: 'WARN',
        title: 'THÂM HỤT NGÂN SÁCH',
        detail: `Lỗ $${Math.abs(projectedProfit).toLocaleString()} so với giá hợp đồng.`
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
        const heatDelta = passed
          ? Math.max(4, currentCase.heatGain - (ownedUpgrades.includes('elite_cleaners') ? 5 : 0))
          : currentCase.heatGain + 10;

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
    setFlippedClues([CASES[index].clues[0].id]);
    setSelectedActions([]);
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

  return (
    <div className="min-h-screen flex flex-col relative noir-vignette bg-slate-950">
      {/* TOP HUD */}
      <header className="relative z-20 border-b border-white/10 bg-slate-950/85 backdrop-blur-md">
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
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  V1.2 • 3D
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-400">{currentCase.sceneLabel}</div>
            </div>
          </div>

          {/* Case Switcher + Story Button */}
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
              <span>Cốt Truyện</span>
            </button>
          </div>

          {/* Bank, Heat, Upgrades */}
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

      {/* MAIN STAGE */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT COLUMN: 3D STAGE + CLIENT + FLIPPABLE FOLDERS (6 cols) */}
        <section className="lg:col-span-6 space-y-4">
          <Interactive3DStage
            currentCase={currentCase}
            clues={currentCase.clues}
            selectedActions={selectedActions}
            actions={currentCase.actions}
            onSelectClue={(clueId) => {
              if (!flippedClues.includes(clueId)) toggleFlipClue(clueId);
            }}
          />

          {/* Compact Client & Story Hook Strip */}
          <div className="bg-slate-900/85 border border-white/10 rounded-2xl p-3.5 flex items-center gap-3.5">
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
              <p className="text-xs italic text-slate-300 mt-1 line-clamp-2">{currentCase.client.quote}</p>
            </div>
          </div>

          {/* 3D Flippable Evidence Folders */}
          <div className="bg-slate-900/75 border border-white/10 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <FolderOpen className="w-4 h-4" />
                Hồ Sơ Manh Mối ({flippedClues.length}/{currentCase.clues.length} đã lật)
              </div>
              <button
                onClick={flipAllClues}
                className="text-[11px] font-mono text-slate-400 hover:text-amber-300 underline"
              >
                {flippedClues.length === currentCase.clues.length ? 'Úp tất cả' : 'Lật tất cả'}
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {currentCase.clues.map((clue) => {
                const covering = currentCase.actions.filter(
                  (a) => a.targetsClue === clue.id && selectedActions.includes(a.id)
                );
                return (
                  <ClueFolder
                    key={clue.id}
                    clue={clue}
                    isFlipped={flippedClues.includes(clue.id)}
                    onFlip={toggleFlipClue}
                    isCovered={covering.length > 0}
                    forgedText={covering.map((a) => a.forgedTag).join(' + ')}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: TIMELINE + ACTION CARDS + INTERROGATION (6 cols) */}
        <section className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900/80 border border-white/10 rounded-2xl p-3.5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" />
                Trục Thời Gian
              </span>
              <span className="text-[10px] font-mono text-slate-400">{currentCase.routeSummary}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {currentCase.clues.map((c) => {
                const covering = currentCase.actions.filter(
                  (a) => a.targetsClue === c.id && selectedActions.includes(a.id)
                );
                const covered = covering.length > 0;
                return (
                  <div
                    key={c.id}
                    onClick={() => toggleFlipClue(c.id)}
                    className={`cursor-pointer p-2 rounded-xl border transition flex items-center gap-2.5 ${
                      covered
                        ? 'bg-emerald-950/35 border-emerald-500/40'
                        : 'bg-rose-950/25 border-rose-500/35 hover:border-rose-400'
                    }`}
                  >
                    <span
                      className={`px-1.5 py-0.5 rounded font-mono text-[11px] font-bold shrink-0 ${
                        covered ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      {c.time}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-100 truncate">{c.title}</div>
                      <div
                        className={`text-[10px] font-mono truncate ${
                          covered ? 'text-emerald-400' : 'text-rose-400/90'
                        }`}
                      >
                        {covered ? covering.map((a) => a.forgedTag).join(' | ') : c.place}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {phase === 'PLANNING' && (
            <div className="bg-slate-900/80 border border-white/10 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                  Phương Án Ngụy Tạo
                </span>
                <span className="text-[11px] font-mono text-slate-400">Chọn các bước khớp logic</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                {currentCase.actions.map((action) => {
                  const isSelected = selectedActions.includes(action.id);
                  const finalCost = getActionCost(action);
                  const targetClue = currentCase.clues.find((c) => c.id === action.targetsClue);

                  return (
                    <button
                      key={action.id}
                      onClick={() => toggleAction(action.id)}
                      className={`text-left p-3 rounded-xl border transition flex flex-col justify-between ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-400 shadow-lg shadow-amber-500/10'
                          : 'bg-slate-950/75 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-1.5">
                            {getCategoryIcon(action.category)}
                            <span className="text-[10px] font-mono text-slate-400">{targetClue?.code}</span>
                          </div>
                          <span className="font-mono font-bold text-xs text-emerald-400">
                            -${finalCost.toLocaleString()}
                          </span>
                        </div>
                        <div className="font-bold text-xs sm:text-sm text-slate-100">{action.name}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{action.shortDesc}</div>
                      </div>
                      <div className="mt-2 pt-1.5 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
                        <span className="text-slate-400 truncate max-w-[70%]">{targetClue?.title}</span>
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
                  disabled={selectedActions.length === 0}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Đưa Ra Đối Chất
                </button>
              </div>
            </div>
          )}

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
                      onClick={() => resetCase(activeCaseIndex, false)}
                      className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-bold flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Thử Lại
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
                    storyTab === 'CASE'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Cốt Truyện {currentCase.id}
                </button>
                <button
                  onClick={() => setStoryTab('PROLOGUE')}
                  className={`px-3 py-1 rounded-lg font-mono text-xs font-bold ${
                    storyTab === 'PROLOGUE'
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  Mở Đầu Alibi Inc.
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
              Vào Không Gian 3D & Lập Kế Hoạch →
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
                <Sparkles className="w-4 h-4" /> NÂNG CẤP VĂN PHÒNG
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
