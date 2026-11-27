import React from 'react';
import {
  Camera,
  Ticket,
  Radio,
  KeyRound,
  Dna,
  CreditCard,
  FileWarning,
  Image as ImageIcon,
  Eye,
  EyeOff,
  Sparkles,
  Lock
} from 'lucide-react';

const getEvidenceVisual = (type) => {
  switch (type) {
    case 'CCTV':
      return { icon: Camera, label: 'BĂNG GHI HÌNH', stamp: 'CAMERA' };
    case 'TICKET':
      return { icon: Ticket, label: 'VÉ TRẠM THU PHÍ', stamp: 'E-PASS' };
    case 'SIGNAL':
      return { icon: Radio, label: 'TÍN HIỆU SÓNG', stamp: 'GPS / BTS' };
    case 'DNA':
      return { icon: Dna, label: 'MẪU PHÁP Y', stamp: 'BIO-LAB' };
    case 'FINANCE':
      return { icon: CreditCard, label: 'SAO KÊ TÀI CHÍNH', stamp: 'NGÂN HÀNG' };
    case 'PHOTO':
      return { icon: ImageIcon, label: 'ẢNH CHỤP LÉN', stamp: 'BÁO CHÍ' };
    case 'DOCUMENT':
      return { icon: FileWarning, label: 'SỔ NIÊM PHONG', stamp: 'HỒ SƠ' };
    default:
      return { icon: KeyRound, label: 'VẬT CHỨNG', stamp: 'TANG VẬT' };
  }
};

export default function ClueFolder({ clue, index, isFlipped, onFlip, isCovered, forgedText }) {
  const visual = getEvidenceVisual(clue.evidenceType);
  const IconComp = visual.icon;

  return (
    <div
      onClick={() => onFlip(clue.id)}
      className="group cursor-pointer perspective-1000 h-44 select-none"
      title={isFlipped ? 'Bấm để úp lại hồ sơ' : 'Bấm để lật mở manh mối mật'}
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 preserve-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* FRONT OF FOLDER: SEALED CLASSIFIED DOSSIER */}
        <div
          className={`absolute inset-0 backface-hidden rounded-xl border-2 p-4 flex flex-col justify-between shadow-xl transition-all ${
            isCovered
              ? 'bg-emerald-950/60 border-emerald-500/50'
              : 'bg-[#1c1917]/95 border-amber-700/50 group-hover:border-amber-400 group-hover:-translate-y-1'
          }`}
        >
          {/* Top Manila Tab */}
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 font-mono text-[10px] font-bold tracking-widest text-amber-300">
              {clue.code}
            </span>
            <span className="font-mono text-xs font-bold text-slate-400">{clue.time}</span>
          </div>

          {/* Center Stamp & Icon */}
          <div className="flex flex-col items-center justify-center my-1">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center border mb-1.5 transition ${
                isCovered
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                  : 'bg-rose-500/15 border-rose-500/40 text-rose-400 group-hover:scale-110'
              }`}
            >
              {isCovered ? <EyeOff className="w-5 h-5" /> : <IconComp className="w-5 h-5" />}
            </div>
            <div className="font-mono text-xs font-bold tracking-wider text-slate-200">
              {visual.label}
            </div>
          </div>

          {/* Bottom Prompt */}
          <div className="flex items-center justify-between text-[11px] font-mono pt-1.5 border-t border-slate-800">
            {isCovered ? (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> ĐÃ XỬ LÝ
              </span>
            ) : (
              <span className="text-rose-400 font-bold">NGUY HIỂM +{clue.severity}%</span>
            )}
            <span className="text-amber-300/90 group-hover:underline flex items-center gap-1">
              <Lock className="w-3 h-3" /> Lật hồ sơ ↻
            </span>
          </div>
        </div>

        {/* BACK OF FOLDER: REVEALED EVIDENCE PHOTO & NOTES */}
        <div
          className={`absolute inset-0 backface-hidden rotate-y-180 rounded-xl border-2 p-3.5 flex flex-col justify-between shadow-2xl ${
            isCovered
              ? 'bg-emerald-950/90 border-emerald-400 text-emerald-100'
              : 'paper-texture border-amber-600 text-slate-900'
          }`}
        >
          <div className="flex items-center justify-between gap-1">
            <span
              className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                isCovered
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                  : 'bg-rose-600/15 border-rose-700/40 text-rose-800'
              }`}
            >
              {clue.time} • {visual.stamp}
            </span>
            <Eye className={`w-3.5 h-3.5 ${isCovered ? 'text-emerald-300' : 'text-slate-600'}`} />
          </div>

          <div>
            <div className="font-bold text-xs sm:text-sm leading-tight mb-1">{clue.title}</div>
            <p className={`text-xs leading-snug ${isCovered ? 'text-emerald-200' : 'text-slate-700'}`}>
              {clue.shortHint}
            </p>
          </div>

          <div
            className={`text-[10px] font-mono pt-1.5 border-t ${
              isCovered ? 'border-emerald-500/30 text-emerald-300' : 'border-stone-400/50 text-stone-700'
            }`}
          >
            {isCovered ? `✓ Kịch bản giả: ${forgedText}` : `📍 ${clue.place}`}
          </div>
        </div>
      </div>
    </div>
  );
}
