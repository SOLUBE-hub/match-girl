import { useEffect } from 'react';
import titleMatchKeyart from '../assets/images/title_match_keyart_1796299143048.jpg';

interface TitleScreenProps {
  hasSavedProgress: boolean;
  onStartNew: () => void;
  onContinue: () => void;
}

export function TitleScreen({
  hasSavedProgress,
  onStartNew,
  onContinue,
}: TitleScreenProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (hasSavedProgress) {
          onContinue();
        } else {
          onStartNew();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasSavedProgress, onContinue, onStartNew]);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#070b11] text-slate-100 flex items-center">
      <img
        src={titleMatchKeyart}
        alt="雪の夜の古い病院の中庭と一本の燃えるマッチ"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#06090f] via-[#06090f]/82 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#06090f] via-transparent to-[#06090f]/60"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-12 py-16 flex flex-col justify-between min-h-screen">
        <div className="pt-4">
          <p className="text-xs font-mono-tabular tracking-widest text-amber-300/80">
            2026.12.31 · CASE 07
          </p>
        </div>

        <div className="max-w-xl my-auto py-12">
          <div className="flex items-center gap-4 mb-6">
            <svg
              viewBox="0 0 48 48"
              className="w-12 h-12 shrink-0"
              aria-hidden="true"
            >
              <rect x="22" y="20" width="4" height="24" rx="1" fill="#d6b48c" />
              <ellipse cx="24" cy="18" rx="4" ry="5" fill="#991b1b" />
              <path
                d="M24 3 C29 9 30 15 24 20 C18 15 19 9 24 3 Z"
                fill="#f59e0b"
              />
              <path
                d="M24 8 C26.5 11.5 27 15 24 18 C21 15 21.5 11.5 24 8 Z"
                fill="#fef08a"
              />
            </svg>
            <h1
              className="font-serif-editorial text-4xl sm:text-6xl font-bold tracking-wider text-amber-50"
              style={{ textWrap: 'balance' }}
            >
              M.A.T.C.H.
            </h1>
          </div>

          <p className="font-serif-editorial text-xl sm:text-2xl text-slate-200 mb-4 leading-relaxed">
            ― 果てしない物語の幕切れ ―
          </p>
          <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-md mb-10">
            2026年大晦日。ネットの片隅に遺された不審な治験の痕跡から、真実を辿る記録調査が始まる。
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {hasSavedProgress ? (
              <>
                <button
                  type="button"
                  data-start="true"
                  onClick={onContinue}
                  className="px-7 py-3.5 bg-amber-500 text-slate-950 font-semibold text-sm tracking-wide hover:bg-amber-400 transition-colors focus-visible:outline-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  調査を再開する
                </button>
                <button
                  type="button"
                  onClick={onStartNew}
                  className="px-6 py-3.5 border border-slate-600 bg-slate-900/70 text-slate-200 font-medium text-sm hover:border-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  最初から始める
                </button>
              </>
            ) : (
              <button
                type="button"
                data-start="true"
                onClick={onStartNew}
                className="px-8 py-3.5 bg-amber-500 text-slate-950 font-semibold text-sm tracking-wide hover:bg-amber-400 transition-colors focus-visible:outline-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                調査を開始する
              </button>
            )}
          </div>
        </div>

        <footer className="pb-2">
          <p className="text-xs text-slate-400 font-mono-tabular">
            Enter / Space で開始 · M 消音 · Esc 一時停止
          </p>
        </footer>
      </div>
    </main>
  );
}
