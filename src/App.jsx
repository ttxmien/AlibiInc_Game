import React, { useState, useMemo, useEffect } from 'react';
import {
  ShieldAlert,
  DollarSign,
  Clock,
  Eye,
  EyeOff,
  Cpu,
  Users,
  Briefcase,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Flame,
  Award,
  MapPin,
  FileText,
  Sparkles,
  ChevronRight,
  Lock
} from 'lucide-react';
import { CASES, UPGRADES } from './cases';

// Simple Web Audio API synthesizer for tactile UI clicks & tension effects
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
  } catch (e) {
    // Ignore audio context blocks before user interaction
  }
};

export default function App() {
  // Agency persistent meta-state
  const [bankBalance, setBankBalance] = useState(15000);
  const [heatLevel, setHeatLevel] = useState(10);
  const [completedCases, setCompletedCases] = useState([]);
  const [ownedUpgrades, setOwnedUpgrades] = useState([]);

  // Active case state
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [selectedActions, setSelectedActions] = useState([]);
  const [phase, setPhase] = useState('PLANNING'); // PLANNING | INTERROGATION | RESULT
  const [simLogs, setSimLogs] = useState([]);
  const [simStep, setSimStep] = useState(0);
  const [currentSuspicion, setCurrentSuspicion] = useState(0);
  const [caseOutcome, setCaseOutcome] = useState(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const currentCase = CASES[activeCaseIndex];

  // Calculate discounted cost based on owned upgrades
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

  // Toggle action selection
  const toggleAction = (actionId) => {
    if (phase !== 'PLANNING') return;
    playTone(selectedActions.includes(actionId) ? 320 : 540, 'triangle', 0.07);
    setSelectedActions((prev) =>
      prev.includes(actionId) ? prev.filter((id) => id !== actionId) : [...prev, actionId]
    );
  };

  // Buy agency upgrade
  const buyUpgrade = (upgrade) => {
    if (bankBalance < upgrade.cost || ownedUpgrades.includes(upgrade.id)) return;
    playTone(680, 'sine', 0.15, 0.06);
    setBankBalance((b) => b - upgrade.cost);
    setOwnedUpgrades((prev) => [...prev, upgrade.id]);
  };

  // Evaluate alibi & run step-by-step interrogation simulation
  const executeAlibiPlan = () => {
    playTone(440, 'sawtooth', 0.12, 0.05);
    const logs = [];
    let suspicion = Math.round(heatLevel * 0.4); // Base suspicion from agency heat

    logs.push({
      type: 'INFO',
      title: 'KHỞI ĐỘNG THẨM VẤN',
      detail: `Thanh tra bắt đầu đối chiếu hồ sơ. Mức nghi ngờ nền từ độ "Nhiệt" của công ty bạn: +${suspicion}%`,
      delta: suspicion
    });

    // 1. Check each clue to see if covered
    currentCase.clues.forEach((clue) => {
      const coveringActions = currentCase.actions.filter(
        (a) => a.targetsClue === clue.id && selectedActions.includes(a.id)
      );

      if (coveringActions.length === 0) {
        suspicion += clue.severity;
        logs.push({
          type: 'FAIL',
          title: `LỖ HỔNG CHỨNG CỨ: ${clue.title}`,
          detail: `Cảnh sát thu thập nguyên vẹn manh mối tại ${clue.location} (${clue.time}). Không có phương án che đậy! (+${clue.severity}% Nghi ngờ)`,
          delta: clue.severity
        });
      } else {
        const riskPenalty = coveringActions.reduce((acc, a) => acc + a.risk, 0);
        suspicion += riskPenalty;
        logs.push({
          type: 'SUCCESS',
          title: `ĐÃ VÔ HIỆU HÓA: ${clue.title}`,
          detail: `Sử dụng "${coveringActions.map((a) => a.name).join(' + ')}". Rủi ro kỹ thuật để lại: +${riskPenalty}% Nghi ngờ.`,
          delta: riskPenalty
        });
      }
    });

    // 2. Check cross-timeline logic rules
    currentCase.logicRules.forEach((rule) => {
      if (rule.check(selectedActions)) {
        suspicion += rule.penalty;
        logs.push({
          type: 'CRITICAL',
          title: 'PHÁT HIỆN MÂU THUẪN LOGIC!',
          detail: `${rule.interrogationLog} (+${rule.penalty}% Nghi ngờ)`,
          delta: rule.penalty
        });
      }
    });

    // 3. Budget check
    if (projectedProfit < 0) {
      logs.push({
        type: 'WARN',
        title: 'CẢNH BÁO TÀI CHÍNH',
        detail: `Chi phí vận hành vượt quá hợp đồng ($${Math.abs(projectedProfit).toLocaleString()} lỗ).`
      });
    }

    setSimLogs(logs);
    setSimStep(0);
    setCurrentSuspicion(0);
    setPhase('INTERROGATION');
  };

  // Animate interrogation log steps
  useEffect(() => {
    if (phase !== 'INTERROGATION') return;

    if (simStep < simLogs.length) {
      const timer = setTimeout(() => {
        const entry = simLogs[simStep];
        if (entry.delta) {
          setCurrentSuspicion((prev) => prev + entry.delta);
        }
        if (entry.type === 'CRITICAL' || entry.type === 'FAIL') {
          playTone(180, 'sawtooth', 0.2, 0.06);
        } else {
          playTone(520, 'sine', 0.08, 0.04);
        }
        setSimStep((s) => s + 1);
      }, 950);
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
          reason:
            currentSuspicion >= maxAllowedSuspicion
              ? `Thanh tra đã bóc mẽ kịch bản ngoại phạm (Nghi ngờ đạt ${currentSuspicion}% / ${maxAllowedSuspicion}%).`
              : projectedProfit < 0
              ? 'Phi vụ thất bại về mặt tài chính: Công ty bù lỗ vượt ngân sách hợp đồng!'
              : 'Kịch bản hoàn hảo! Cảnh sát khép lại hồ sơ và khách hàng đã thanh toán đủ.'
        });
        setPhase('RESULT');
      }, 900);
      return () => clearTimeout(endTimer);
    }
  }, [phase, simStep, simLogs, currentSuspicion, maxAllowedSuspicion, projectedProfit]);

  const resetCase = (index = activeCaseIndex) => {
    setActiveCaseIndex(index);
    setSelectedActions([]);
    setPhase('PLANNING');
    setSimLogs([]);
    setSimStep(0);
    setCurrentSuspicion(0);
    setCaseOutcome(null);
  };

  const reduceHeat = () => {
    if (bankBalance < 5000 || heatLevel <= 0) return;
    playTone(580, 'sine', 0.12);
    setBankBalance((b) => b - 5000);
    setHeatLevel((h) => Math.max(0, h - 15));
  };

  // Merge original clues & forged timeline events for visual timeline board
  const timelineEvents = useMemo(() => {
    const items = currentCase.clues.map((c) => {
      const coveredBy = currentCase.actions.filter(
        (a) => a.targetsClue === c.id && selectedActions.includes(a.id)
      );
      return {
        id: c.id,
        time: c.time,
        place: c.location,
        label: c.title,
        isCovered: coveredBy.length > 0,
        forgedText: coveredBy.map((a) => a.createsTimeline.event).join(' | ')
      };
    });
    return items.sort((a, b) => a.time.localeCompare(b.time));
  }, [currentCase, selectedActions]);

  const getCategoryBadge = (cat) => {
    switch (cat) {
      case 'TECH':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <Cpu className="w-3 h-3" /> CÔNG NGHỆ
          </span>
        );
      case 'HUMAN':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <Users className="w-3 h-3" /> NHÂN SỰ
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30">
            <Briefcase className="w-3 h-3" /> VẬT LÝ
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* TOP AGENCY COMMAND BAR */}
      <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-mono font-bold text-base sm:text-lg tracking-wider text-slate-100">
                  THE ALIBI ARCHITECT
                </h1>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                  v1.0
                </span>
              </div>
              <p className="text-xs text-slate-400">Công ty Tư vấn Khủng hoảng & Kiến tạo Ngoại phạm</p>
            </div>
          </div>

          {/* AGENCY METRICS */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            {/* Bank Balance */}
            <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="text-[10px] font-mono text-slate-400 uppercase">Quỹ Công Ty</div>
                <div className="font-mono font-bold text-sm text-emerald-400">
                  ${bankBalance.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Agency Heat */}
            <div className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg flex items-center gap-2.5">
              <Flame className={`w-4 h-4 ${heatLevel > 60 ? 'text-rose-500 animate-pulse' : 'text-orange-400'}`} />
              <div>
                <div className="text-[10px] font-mono text-slate-400 uppercase">Độ Nhiệt (Heat)</div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-sm text-orange-300">{heatLevel}%</span>
                  <button
                    onClick={reduceHeat}
                    disabled={bankBalance < 5000 || heatLevel === 0}
                    title="Chi $5,000 để rửa dấu vết, giảm 15% Heat"
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 border border-slate-700 transition"
                  >
                    -15% ($5k)
                  </button>
                </div>
              </div>
            </div>

            {/* Upgrades Button */}
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="px-3 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 font-mono text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <Sparkles className="w-4 h-4" />
              Nâng Cấp ({ownedUpgrades.length}/{UPGRADES.length})
            </button>
          </div>
        </div>
      </header>

      {/* CASE SELECTOR TABS */}
      <div className="border-b border-slate-800/80 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-mono text-slate-500 mr-2 shrink-0">HỒ SƠ HỢP ĐỒNG:</span>
          {CASES.map((c, idx) => {
            const isDone = completedCases.includes(c.id);
            const isActive = idx === activeCaseIndex;
            return (
              <button
                key={c.id}
                onClick={() => resetCase(idx)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs flex items-center gap-2 shrink-0 border transition ${
                  isActive
                    ? 'bg-slate-800 border-amber-500/60 text-amber-300 shadow-sm'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <FileText className="w-3.5 h-3.5" />
                )}
                <span>
                  {c.id}: {c.codename}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN WORKSPACE */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: CASE BRIEFING & EXPOSED CLUES (5 cols) */}
        <section className="lg:col-span-5 space-y-5">
          {/* Client Briefing Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 shadow-lg">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                ĐỘ KHÓ: {currentCase.difficulty}
              </span>
              <span className="font-mono text-sm font-bold text-emerald-400">
                Hợp đồng: +${currentCase.payout.toLocaleString()}
              </span>
            </div>

            <h2 className="text-lg font-bold text-slate-100 mb-1">{currentCase.codename}</h2>
            <p className="text-xs font-mono text-slate-400 mb-3">Khách hàng: {currentCase.client}</p>
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-lg border border-slate-800/80">
              {currentCase.briefing}
            </p>

            {/* Map Coordinates Reference */}
            <div className="mt-4 pt-3 border-t border-slate-800/80">
              <div className="text-[11px] font-mono text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" /> Tọa độ & Khoảng cách thực tế
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {currentCase.mapLocations.map((loc) => (
                  <div
                    key={loc.id}
                    className="flex items-center justify-between text-xs bg-slate-950/50 px-2.5 py-1.5 rounded border border-slate-800/60"
                  >
                    <span className="text-slate-300">{loc.name}</span>
                    <span className="font-mono text-slate-500">{loc.coords}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Exposed Clues List */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Eye className="w-4 h-4 text-rose-400" />
                Manh Mối Cảnh Sát Đang Nắm ({currentCase.clues.length})
              </h3>
            </div>

            <div className="space-y-3">
              {currentCase.clues.map((clue) => {
                const isCovered = currentCase.actions.some(
                  (a) => a.targetsClue === clue.id && selectedActions.includes(a.id)
                );
                return (
                  <div
                    key={clue.id}
                    className={`p-3.5 rounded-lg border transition ${
                      isCovered
                        ? 'bg-emerald-950/20 border-emerald-500/40'
                        : 'bg-rose-950/15 border-rose-500/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {clue.time} — {clue.title}
                      </span>
                      {isCovered ? (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                          <EyeOff className="w-3 h-3" /> ĐÃ CHE ĐẬY
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                          NGUY HIỂM +{clue.severity}%
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400 mb-1">Địa điểm: {clue.location}</div>
                    <p className="text-xs text-slate-300">{clue.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: TIMELINE BOARD, ACTIONS & SIMULATION (7 cols) */}
        <section className="lg:col-span-7 space-y-5">
          {/* Interactive Timeline Board */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Bảng Dòng Thời Gian Ngoại Phạm (Timeline Reconstruction)
              </h3>
              <span className="text-[11px] font-mono text-slate-400">
                Kiểm tra kỹ tính đồng bộ thời gian & địa điểm!
              </span>
            </div>

            <div className="relative pl-4 border-l-2 border-slate-700 space-y-3">
              {timelineEvents.map((ev) => (
                <div key={ev.id} className="relative">
                  <div
                    className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full ${
                      ev.isCovered ? 'bg-emerald-400 ring-4 ring-emerald-500/20' : 'bg-rose-500 ring-4 ring-rose-500/20'
                    }`}
                  />
                  <div className="bg-slate-950/70 border border-slate-800/90 rounded-lg p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="font-mono text-xs font-bold text-amber-300 mr-2">[{ev.time}]</span>
                      <span className="text-xs font-semibold text-slate-200">{ev.label}</span>
                      <div className="text-xs mt-0.5">
                        {ev.isCovered ? (
                          <span className="text-emerald-400 font-mono">↳ Kịch bản mới: {ev.forgedText}</span>
                        ) : (
                          <span className="text-rose-400/90 font-mono">↳ Thực tế phơi bày tại: {ev.place}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PHASE 1: PLANNING - ACTION CARDS */}
          {phase === 'PLANNING' && (
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
                    Triển Khai Nghiệp Vụ (Chọn Phương Án)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Cân đối chi phí để có lãi, đồng thời bịt kín mọi mâu thuẫn logic giữa các mốc giờ.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
                {currentCase.actions.map((action) => {
                  const isSelected = selectedActions.includes(action.id);
                  const finalCost = getActionCost(action);
                  const targetClue = currentCase.clues.find((c) => c.id === action.targetsClue);

                  return (
                    <button
                      key={action.id}
                      onClick={() => toggleAction(action.id)}
                      className={`text-left p-3.5 rounded-xl border transition flex flex-col justify-between ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-400 shadow-md shadow-amber-500/5'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          {getCategoryBadge(action.category)}
                          <span className="font-mono font-bold text-sm text-emerald-400">
                            -${finalCost.toLocaleString()}
                          </span>
                        </div>
                        <div className="font-semibold text-sm text-slate-100 mb-1">{action.name}</div>
                        <p className="text-xs text-slate-400 leading-relaxed mb-2.5">{action.desc}</p>
                      </div>

                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-slate-400 truncate max-w-[65%]">
                          Xử lý: <strong className="text-slate-300">{targetClue?.title}</strong>
                        </span>
                        <span className="text-orange-400">Rủi ro: +{action.risk}%</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Financial & Execute Footer */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Doanh Thu HĐ</div>
                    <div className="font-mono font-bold text-sm text-slate-200">
                      +${currentCase.payout.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Chi Phí Đã Chọn</div>
                    <div className="font-mono font-bold text-sm text-rose-400">
                      -${totalSpent.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase">Lợi Nhuận Ròng Dự Kiến</div>
                    <div
                      className={`font-mono font-bold text-base ${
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
                  className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition shadow-lg shadow-amber-500/20"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Nộp Hồ Sơ & Đối Chất
                </button>
              </div>
            </div>
          )}

          {/* PHASE 2 & 3: INTERROGATION & RESULT */}
          {(phase === 'INTERROGATION' || phase === 'RESULT') && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Phòng Thẩm Vấn — Kiểm Định Kịch Bản
                </h3>
                <span className="font-mono text-xs text-slate-400">
                  Ngưỡng thất bại: {maxAllowedSuspicion}%
                </span>
              </div>

              {/* Suspicion Progress Bar */}
              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-slate-300">Mức Độ Nghi Ngờ Của Thanh Tra</span>
                  <span
                    className={`font-bold ${
                      currentSuspicion >= maxAllowedSuspicion
                        ? 'text-rose-500'
                        : currentSuspicion > 60
                        ? 'text-orange-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {currentSuspicion}% / {maxAllowedSuspicion}%
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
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
              </div>

              {/* Live Interrogation Feed */}
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {simLogs.slice(0, simStep).map((log, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-lg border text-xs ${
                      log.type === 'CRITICAL' || log.type === 'FAIL'
                        ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                        : log.type === 'SUCCESS'
                        ? 'bg-emerald-950/25 border-emerald-500/30 text-emerald-200'
                        : 'bg-slate-950 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="font-mono font-bold mb-0.5">{log.title}</div>
                    <div className="opacity-90 leading-relaxed">{log.detail}</div>
                  </div>
                ))}
              </div>

              {/* Final Outcome Banner */}
              {phase === 'RESULT' && caseOutcome && (
                <div
                  className={`p-4 rounded-xl border ${
                    caseOutcome.passed
                      ? 'bg-emerald-950/40 border-emerald-500/50'
                      : 'bg-rose-950/40 border-rose-500/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {caseOutcome.passed ? (
                      <Award className="w-7 h-7 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-7 h-7 text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <h4
                        className={`font-mono font-bold text-base ${
                          caseOutcome.passed ? 'text-emerald-300' : 'text-rose-300'
                        }`}
                      >
                        {caseOutcome.passed ? 'PHI VỤ THÀNH CÔNG — HỒ SƠ KHÉP LẠI' : 'PHI VỤ THẤT BẠI — LỘ DẤU VẾT'}
                      </h4>
                      <p className="text-xs text-slate-200 mt-1 leading-relaxed">{caseOutcome.reason}</p>

                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-mono">
                        <span className={caseOutcome.passed ? 'text-emerald-400' : 'text-slate-400'}>
                          Lợi nhuận nhận được:{' '}
                          <strong>{caseOutcome.passed ? `+$${caseOutcome.profit.toLocaleString()}` : '$0'}</strong>
                        </span>
                        <span className="text-orange-400">
                          Độ Nhiệt tăng: <strong>+{caseOutcome.heatDelta}%</strong>
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-3">
                        <button
                          onClick={() => resetCase(activeCaseIndex)}
                          className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-semibold flex items-center gap-1.5 transition"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Chơi Lại Vụ Này
                        </button>

                        {caseOutcome.passed && activeCaseIndex < CASES.length - 1 && (
                          <button
                            onClick={() => resetCase(activeCaseIndex + 1)}
                            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs font-bold flex items-center gap-1.5 transition"
                          >
                            Hợp Đồng Tiếp Theo
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {/* UPGRADES MODAL */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-mono font-bold text-base text-amber-400 flex items-center gap-2">
                <Sparkles className="w-5 h-5" /> Nâng Cấp Hạ Tầng Công Ty
              </h3>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="text-slate-400 hover:text-slate-200 font-mono text-xs px-2 py-1 rounded bg-slate-800"
              >
                ĐÓNG [ESC]
              </button>
            </div>

            <div className="space-y-3 mb-5">
              {UPGRADES.map((upg) => {
                const owned = ownedUpgrades.includes(upg.id);
                const canAfford = bankBalance >= upg.cost;
                return (
                  <div
                    key={upg.id}
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-bold text-sm text-slate-100">{upg.name}</div>
                      <p className="text-xs text-slate-400 mt-0.5">{upg.desc}</p>
                    </div>
                    {owned ? (
                      <span className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 font-mono text-xs font-bold shrink-0">
                        ĐÃ SỞ HỮU
                      </span>
                    ) : (
                      <button
                        onClick={() => buyUpgrade(upg)}
                        disabled={!canAfford}
                        className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-mono text-xs font-bold shrink-0 flex items-center gap-1 transition"
                      >
                        {!canAfford && <Lock className="w-3 h-3" />}
                        ${upg.cost.toLocaleString()}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="text-xs font-mono text-slate-400 text-right">
              Quỹ hiện tại: <span className="text-emerald-400 font-bold">${bankBalance.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
