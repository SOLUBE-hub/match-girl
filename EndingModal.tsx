import { ENDING_TEXTS } from '../game/data';
import type { EndingType } from '../game/types';

interface EndingModalProps {
  ending: EndingType;
  strikeCount: number;
  rawCount: number;
  onContinueExplore: () => void;
  onRestart: () => void;
}

export function EndingModal({
  ending,
  strikeCount,
  rawCount,
  onContinueExplore,
  onRestart,
}: EndingModalProps) {
  const data = ENDING_TEXTS[ending];
  const isTrue = ending === 'TRUE';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ending-heading"
      className="fixed inset-0 z-50 bg-black/90 overflow-y-auto px-4 py-10 flex items-center justify-center"
    >
      <div
        className={`w-full max-w-2xl border p-6 sm:p-10 space-y-6 ${
          isTrue
            ? 'border-emerald-700 bg-[#07110d] text-slate-100'
            : ending === 'BAD_A'
            ? 'border-amber-800 bg-[#1a0f07] text-amber-50'
            : 'border-red-900 bg-[#120709] text-slate-100'
        }`}
      >
        <div className="space-y-2 border-b border-white/10 pb-4">
          <div
            className={`text-xs font-mono-tabular font-bold ${
              isTrue
                ? 'text-emerald-400'
                : ending === 'BAD_A'
                ? 'text-amber-400'
                : 'text-red-400'
            }`}
          >
            {data.badge}
          </div>
          <h2
            id="ending-heading"
            className="font-serif-editorial text-2xl sm:text-3xl font-bold"
            style={{ textWrap: 'balance' }}
          >
            {data.title}
          </h2>
          <p className="text-xs font-mono-tabular opacity-75">{data.subtitle}</p>
        </div>

        <div className="space-y-4 text-sm sm:text-base leading-relaxed font-serif-editorial">
          {data.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {data.epilogueBody && (
          <div className="p-4 border border-emerald-700/60 bg-emerald-950/30 space-y-1.5">
            <div className="text-xs font-mono-tabular text-emerald-300">
              {data.epilogueTitle}
            </div>
            <p className="text-sm text-emerald-100">{data.epilogueBody}</p>
          </div>
        )}

        {/* Mastery / Progress Metrics */}
        <div className="grid grid-cols-2 gap-3 pt-2 font-mono-tabular text-xs">
          <div className="p-3 border border-white/10 bg-black/30">
            <div className="opacity-65">抽出済み生データ</div>
            <div className="text-lg font-bold mt-0.5">{rawCount} / 4</div>
          </div>
          <div className="p-3 border border-white/10 bg-black/30">
            <div className="opacity-65">マッチ点火回数</div>
            <div className="text-lg font-bold mt-0.5">{strikeCount} 回</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onContinueExplore}
            className="px-5 py-2.5 text-sm font-semibold border border-slate-500 bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
          >
            {isTrue ? '後日談のブログを見る' : '直前の端末へ戻る'}
          </button>
          <button
            type="button"
            data-start="true"
            onClick={onRestart}
            className="px-5 py-2.5 text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer"
          >
            最初からやり直す
          </button>
        </div>
      </div>
    </div>
  );
}
