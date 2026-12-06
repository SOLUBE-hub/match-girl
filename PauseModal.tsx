interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onReturnTitle: () => void;
}

export function PauseModal({
  onResume,
  onRestart,
  onReturnTitle,
}: PauseModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-heading"
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-4"
    >
      <div className="w-full max-w-sm border border-slate-700 bg-[#0b111a] text-slate-100 p-6 space-y-5">
        <div>
          <p className="text-xs font-mono-tabular text-slate-400">PAUSED</p>
          <h2 id="pause-heading" className="text-xl font-bold mt-1">
            調査を一時停止しています
          </h2>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onResume}
            className="w-full py-2.5 text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer"
          >
            調査を再開する
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="w-full py-2.5 text-sm font-medium border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 cursor-pointer"
          >
            進行をリセットしてやり直す
          </button>
          <button
            type="button"
            onClick={onReturnTitle}
            className="w-full py-2.5 text-sm font-medium border border-slate-800 bg-transparent text-slate-400 hover:text-white cursor-pointer"
          >
            タイトル画面へ戻る
          </button>
        </div>
      </div>
    </div>
  );
}
