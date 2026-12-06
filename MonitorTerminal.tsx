import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Flame, KeyRound, ShieldAlert } from 'lucide-react';
import { DOSE_CONTENT } from '../../game/data';
import {
  AI_GRANDMA_PROMPTS,
  countUnlockedRaw,
  DOSE_TO_RAW,
  evaluateAiRebuttal,
  parseDoseTrigger,
  verifyBackdoorKey,
  verifyContradiction,
  verifyTerminalLogin,
} from '../../game/rules';
import type {
  ChatMessage,
  DoseCode,
  EndingType,
  GameProgressState,
  MonitorPhase,
  SiteId,
} from '../../game/types';
import { soundEngine } from '../../utils/sound';

interface MonitorTerminalProps {
  progress: GameProgressState;
  onLoginSuccess: () => void;
  onStrikeMatch: (dose: DoseCode) => void;
  onSetMonitorPhase: (phase: MonitorPhase) => void;
  onUnlockRaw: (rawKey: 'raw1' | 'raw2' | 'raw3' | 'raw4') => void;
  onUpdateAiState: (
    aiPhase: number,
    aiBroken: boolean,
    aiChat: ChatMessage[],
    unlockRaw4: boolean,
  ) => void;
  onTriggerEnding: (ending: EndingType) => void;
  onUnlockVault: () => void;
  onNavigate: (site: SiteId) => void;
}

export function MonitorTerminal({
  progress,
  onLoginSuccess,
  onStrikeMatch,
  onSetMonitorPhase,
  onUnlockRaw,
  onUpdateAiState,
  onTriggerEnding,
  onUnlockVault,
  onNavigate,
}: MonitorTerminalProps) {
  const [loginId, setLoginId] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const [triggerInput, setTriggerInput] = useState('');
  const [triggerError, setTriggerError] = useState('');
  const [verifyInput, setVerifyInput] = useState('');
  const [verifyFeedback, setVerifyFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const [backdoorInput, setBackdoorInput] = useState('');
  const [backdoorError, setBackdoorError] = useState('');

  const [secondsLeft, setSecondsLeft] = useState(180);
  const timerRef = useRef<number | null>(null);

  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const activeDoseContent = progress.activeDose ? DOSE_CONTENT[progress.activeDose] : null;
  const realityDoseContent = progress.lastRealityDose
    ? DOSE_CONTENT[progress.lastRealityDose]
    : null;

  useEffect(() => {
    if (progress.monitorPhase !== 'illusion') {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    setSecondsLeft(180);
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          soundEngine.playFlameOut();
          onSetMonitorPhase('blackout');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [progress.monitorPhase, progress.activeDose, onSetMonitorPhase]);

  useEffect(() => {
    if (progress.monitorPhase !== 'blackout') return;
    const t = window.setTimeout(() => {
      onSetMonitorPhase('reality');
    }, 1150);
    return () => window.clearTimeout(t);
  }, [progress.monitorPhase, onSetMonitorPhase]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [progress.aiChat.length]);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (verifyTerminalLogin(loginId, loginPass)) {
      setLoginError('');
      soundEngine.playSuccess();
      onLoginSuccess();
    } else {
      soundEngine.playError();
      setLoginError('AUTH_FAILED: 識別コードまたはパスフレーズが一致しません。');
    }
  };

  const handleStrike = (e: FormEvent) => {
    e.preventDefault();
    const parsed = parseDoseTrigger(triggerInput);
    if (!parsed) {
      soundEngine.playError();
      setTriggerError('ERROR: 無効なトリガーコードです。');
      return;
    }
    setTriggerError('');
    setVerifyFeedback(null);
    setVerifyInput('');
    soundEngine.playMatchStrike();
    onStrikeMatch(parsed);
  };

  const handleQuickStrike = (code: DoseCode) => {
    setTriggerError('');
    setVerifyFeedback(null);
    setVerifyInput('');
    soundEngine.playMatchStrike();
    onStrikeMatch(code);
  };

  const handleExtinguish = () => {
    soundEngine.playFlameOut();
    onSetMonitorPhase('blackout');
  };

  const handleVerifyContradiction = (e: FormEvent) => {
    e.preventDefault();
    if (!realityDoseContent) return;
    if (verifyContradiction(realityDoseContent.code, verifyInput)) {
      soundEngine.playSuccess();
      onUnlockRaw(DOSE_TO_RAW[realityDoseContent.code]);
      setVerifyFeedback({ ok: true, text: `${realityDoseContent.rawTitle} を抽出しました。` });
    } else {
      soundEngine.playError();
      setVerifyFeedback({ ok: false, text: '不一致：検証に失敗しました。' });
    }
  };

  const handleAiSend = (e: FormEvent) => {
    e.preventDefault();
    if (progress.aiBroken || !chatInput.trim()) return;
    const userText = chatInput.trim();
    setChatInput('');

    const existingChat: ChatMessage[] =
      progress.aiChat.length > 0
        ? progress.aiChat
        : [{ id: 'init-0', sender: 'ai', text: AI_GRANDMA_PROMPTS[0] }];

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: userText,
    };

    const result = evaluateAiRebuttal(progress.aiPhase, userText);
    const nextMessages: ChatMessage[] = [
      ...existingChat,
      userMsg,
      {
        id: `a-${Date.now() + 1}`,
        sender: result.broken ? 'system' : 'ai',
        text: result.aiReply,
      },
    ];

    if (result.followUpPrompt) {
      nextMessages.push({
        id: `f-${Date.now() + 2}`,
        sender: 'ai',
        text: result.followUpPrompt,
      });
    }

    if (result.matched) {
      soundEngine.playSuccess();
    } else {
      soundEngine.playError();
    }

    onUpdateAiState(result.nextPhase, result.broken, nextMessages, result.broken);
  };

  const handleOpenBackdoor = (e: FormEvent) => {
    e.preventDefault();
    if (verifyBackdoorKey(backdoorInput)) {
      setBackdoorError('');
      soundEngine.playSuccess();
      onUnlockVault();
    } else {
      soundEngine.playError();
      setBackdoorError('ACCESS_DENIED: 認証キーが一致しません。');
    }
  };

  /* 1. LOGIN SCREEN */
  if (!progress.terminalLoggedIn || progress.monitorPhase === 'login') {
    return (
      <div className="min-h-screen bg-[#060a10] text-slate-200 px-4 py-12 flex flex-col items-center justify-center">
        <div className="w-full max-w-lg border border-cyan-900/60 bg-[#0b131e] p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-mono-tabular text-cyan-400">
              HOSHI-AKARI INTRANET · /monitor/MP-04
            </p>
            <h1 className="text-xl font-bold text-white mt-1">
              遠隔記憶モニタリング端末 認証
            </h1>
            <p className="text-xs text-slate-400 mt-2">
              第4研究棟 地下2階 低温臨床ユニット管理システム
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="term-id" className="block text-xs font-mono-tabular text-slate-300 mb-1.5">
                被験者識別コード
              </label>
              <input
                id="term-id"
                type="text"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="識別コード"
                className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#04070c] border border-slate-700 text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label htmlFor="term-pass" className="block text-xs font-mono-tabular text-slate-300 mb-1.5">
                認証パスフレーズ
              </label>
              <input
                id="term-pass"
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="パスフレーズ"
                className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#04070c] border border-slate-700 text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-400 font-mono-tabular">{loginError}</p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 text-sm font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer"
            >
              接続
            </button>
          </form>

          <div className="pt-3 border-t border-slate-800 text-right">
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-xs font-mono-tabular text-slate-400 hover:text-white"
            >
              回線を切断して戻る
            </a>
          </div>
        </div>
      </div>
    );
  }

  /* 2. BLACKOUT CURTAIN */
  if (progress.monitorPhase === 'blackout') {
    return (
      <div className="min-h-screen bg-black text-red-500 flex flex-col items-center justify-center px-6 text-center font-mono-tabular">
        <div className="text-xl sm:text-2xl font-bold tracking-widest mb-3">
          FLAME EXTINGUISHED
        </div>
        <p className="text-xs sm:text-sm text-slate-400 max-w-md">
          薬効減衰による幻影信号遮断。監視モニターへ強制復帰します。
        </p>
      </div>
    );
  }

  /* 3. WARM ILLUSION MODE (180s COUNTDOWN) */
  if (progress.monitorPhase === 'illusion' && activeDoseContent) {
    const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const secs = String(secondsLeft % 60).padStart(2, '0');
    const pct = Math.max(0, (secondsLeft / 180) * 100);
    const messagesToShow: ChatMessage[] =
      progress.aiChat.length > 0
        ? progress.aiChat
        : [{ id: 'init-0', sender: 'ai', text: AI_GRANDMA_PROMPTS[0] }];

    return (
      <div className="min-h-screen bg-[#190e06] text-amber-50 px-4 sm:px-6 py-8 font-serif-editorial">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="border border-amber-800/80 bg-[#261509] p-4 sm:p-5 flex items-center gap-4">
            <div
              aria-hidden="true"
              className="w-6 h-9 shrink-0 rounded-t-full rounded-b-lg bg-gradient-to-t from-red-600 via-amber-400 to-yellow-200 animate-flame shadow-[0_0_18px_rgba(245,158,11,0.7)]"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-mono-tabular mb-2">
                <span className="text-amber-300 truncate">{activeDoseContent.subtitle}</span>
                <span className="text-amber-200 font-bold text-base shrink-0">
                  {minutes}:{secs}
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#120903] border border-amber-900 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-600 via-amber-500 to-yellow-200 transition-[width] duration-1000 linear"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>

          <article className="border border-amber-900/80 bg-[#241409] p-6 sm:p-8 space-y-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-amber-100">
              {activeDoseContent.title}
            </h1>

            {activeDoseContent.imageUrl && (
              <div className="overflow-hidden border border-amber-900/70 bg-[#120903]">
                <img
                  src={activeDoseContent.imageUrl}
                  alt={activeDoseContent.imageAlt ?? activeDoseContent.title}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
            )}

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-amber-50/95">
              {activeDoseContent.illusionParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {activeDoseContent.flashbackGlitch && (
              <div className="p-4 border border-cyan-500/60 bg-slate-950/90 text-cyan-200 text-sm font-mono-tabular leading-relaxed">
                {activeDoseContent.flashbackGlitch}
              </div>
            )}

            {activeDoseContent.illusionDiagram && (
              <div className="border border-dashed border-amber-600/70 bg-[#140b04] p-4 sm:p-5 space-y-2">
                <div className="text-xs font-mono-tabular text-amber-400">
                  {activeDoseContent.illusionDiagramTitle}
                </div>
                <pre className="text-xs sm:text-sm font-mono-tabular text-amber-100 whitespace-pre-wrap leading-relaxed">
                  {activeDoseContent.illusionDiagram}
                </pre>
              </div>
            )}

            {activeDoseContent.num === 4 && (
              <div className="border border-amber-700/80 bg-[#160b04] p-5 space-y-4 font-sans">
                <div className="text-xs font-mono-tabular text-amber-300">
                  SYNTHETIC AUDIO ENGINE · SAE_v4.2
                </div>

                <div className="max-h-72 overflow-y-auto space-y-3 p-3 bg-[#0f0702] border border-amber-900/60">
                  {messagesToShow.map((m) => (
                    <div
                      key={m.id}
                      className={`p-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        m.sender === 'user'
                          ? 'bg-cyan-950/40 border border-cyan-800/60 text-cyan-100 ml-8'
                          : m.sender === 'system'
                          ? 'bg-emerald-950/60 border border-emerald-500 text-emerald-200 font-mono-tabular text-xs'
                          : 'bg-amber-950/50 border border-amber-800/60 text-amber-100 mr-8'
                      }`}
                    >
                      <div className="text-[11px] font-mono-tabular opacity-75 mb-1">
                        {m.sender === 'user'
                          ? 'MP-04'
                          : m.sender === 'system'
                          ? 'SYSTEM OVERFLOW'
                          : 'SAE_v4.2'}
                      </div>
                      {m.text}
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                {!progress.aiBroken ? (
                  <form onSubmit={handleAiSend} className="flex flex-col sm:flex-row gap-2">
                    <label htmlFor="ai-rebuttal-input" className="sr-only">
                      応答を入力
                    </label>
                    <input
                      id="ai-rebuttal-input"
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="応答を入力..."
                      className="flex-1 min-w-0 px-3 py-2 text-sm bg-[#0b0502] border border-amber-800 text-amber-50 focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer whitespace-nowrap"
                    >
                      送信
                    </button>
                  </form>
                ) : (
                  <div className="p-3 bg-emerald-950/50 border border-emerald-600 text-emerald-200 text-xs font-mono-tabular">
                    [RAW_DATA_04.part EXTRACTED]
                  </div>
                )}

                <div className="pt-2 border-t border-amber-900/50 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onTriggerEnding('BAD_A')}
                    className="px-4 py-2 text-xs font-semibold border border-red-700 bg-red-950/50 text-red-200 hover:bg-red-800 hover:text-white cursor-pointer"
                  >
                    記憶消去および安楽処置への同意書にサインする
                  </button>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-amber-900/60 flex justify-end font-sans">
              <button
                type="button"
                onClick={handleExtinguish}
                className="px-4 py-2 text-xs sm:text-sm font-semibold border border-amber-600 bg-amber-950/60 text-amber-200 hover:bg-amber-500 hover:text-slate-950 transition-colors cursor-pointer whitespace-nowrap"
              >
                シグナルを遮断してモニターへ戻る
              </button>
            </div>
          </article>
        </div>
      </div>
    );
  }

  /* 4. COLD REALITY MEDICAL MONITOR */
  const rawCollectedCount = countUnlockedRaw(progress.rawUnlocked);
  const rawItems: { key: 'raw1' | 'raw2' | 'raw3' | 'raw4'; title: string; summary: string }[] = [
    {
      key: 'raw1',
      title: DOSE_CONTENT['1845-STOVE-04'].rawTitle,
      summary: DOSE_CONTENT['1845-STOVE-04'].rawSummary,
    },
    {
      key: 'raw2',
      title: DOSE_CONTENT['ROAST-B2-774'].rawTitle,
      summary: DOSE_CONTENT['ROAST-B2-774'].rawSummary,
    },
    {
      key: 'raw3',
      title: DOSE_CONTENT['TREE-STAR-019'].rawTitle,
      summary: DOSE_CONTENT['TREE-STAR-019'].rawSummary,
    },
    {
      key: 'raw4',
      title: DOSE_CONTENT['GRANDMA-SAE-004'].rawTitle,
      summary: DOSE_CONTENT['GRANDMA-SAE-004'].rawSummary,
    },
  ];

  return (
    <div className="min-h-screen bg-[#060a10] text-slate-200 px-4 sm:px-6 py-8 flex flex-col">
      <div className="flex-1 max-w-6xl w-full mx-auto space-y-6">
        {/* Top Vitals Strip */}
        <div className="grid sm:grid-cols-4 gap-3 font-mono-tabular">
          <div className="border border-slate-800 bg-[#0b121c] p-4">
            <div className="text-[11px] text-slate-400">TARGET SUBJECT</div>
            <div className="text-lg font-bold text-white mt-1">MP-04 · 柊 灯里</div>
          </div>
          <div className="border border-slate-800 bg-[#0b121c] p-4">
            <div className="text-[11px] text-slate-400">UNIT-04 ROOM TEMP</div>
            <div className="text-lg font-bold text-cyan-400 mt-1">4.2 °C</div>
          </div>
          <div className="border border-slate-800 bg-[#0b121c] p-4">
            <div className="text-[11px] text-slate-400">SKIN TEMP / STRIKES</div>
            <div className="text-lg font-bold text-red-400 mt-1">
              24.7 °C · {progress.strikeCount}回点火
            </div>
          </div>
          <div className="border border-slate-800 bg-[#0b121c] p-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-[11px] text-slate-400">ECG WAVEFORM</div>
              <div className="text-sm font-semibold text-emerald-400 mt-1">54 BPM</div>
            </div>
            <svg viewBox="0 0 100 32" className="w-24 h-8 stroke-emerald-400 fill-none" aria-hidden="true">
              <polyline
                strokeWidth="2"
                points="0,18 18,18 24,14 30,20 36,4 42,28 48,18 68,18 74,15 80,18 100,18"
              />
            </svg>
          </div>
        </div>

        {/* Mundane Facility Telemetry Log */}
        <div className="border border-slate-800 bg-[#0b121c] p-4 text-xs font-mono-tabular text-slate-400 flex flex-wrap justify-between gap-3">
          <span>MP-01 [COMPLETED] · MP-02 [COMPLETED] · MP-03 [ARCHIVED_1012] · MP-04 [ACTIVE]</span>
          <span>空調冷却循環: 14.2 L/min · 警備巡回最終記録: 03:45</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <section className="border border-slate-800 bg-[#0b121c] p-6 space-y-5">
            <div className="flex items-center gap-2 text-amber-400">
              <Flame className="w-5 h-5" aria-hidden="true" />
              <h2 className="text-base font-bold text-white">
                投与トリガー実行（APC-1845）
              </h2>
            </div>

            <form onSubmit={handleStrike} className="space-y-3">
              <label htmlFor="dose-trigger-input" className="block text-xs font-mono-tabular text-slate-400">
                トリガーコード
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="dose-trigger-input"
                  type="text"
                  value={triggerInput}
                  onChange={(e) => setTriggerInput(e.target.value)}
                  placeholder="トリガーコード"
                  className="flex-1 min-w-0 px-3 py-2 text-sm font-mono-tabular bg-[#04070c] border border-slate-700 text-white focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer whitespace-nowrap"
                >
                  点火
                </button>
              </div>
              {triggerError && (
                <p className="text-xs font-mono-tabular text-red-400">{triggerError}</p>
              )}
            </form>

            {progress.unlockedTriggers.length > 0 && (
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <div className="text-xs font-mono-tabular text-slate-400">
                  履歴トリガー：
                </div>
                <div className="flex flex-wrap gap-2">
                  {progress.unlockedTriggers.map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleQuickStrike(code)}
                      className="px-3 py-1.5 text-xs font-mono-tabular border border-amber-700/70 bg-amber-950/30 text-amber-200 hover:bg-amber-500 hover:text-slate-950 cursor-pointer"
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>

          <section className="border border-slate-800 bg-[#0b121c] p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-white">
                生データ領域
              </h2>
              <span className="text-sm font-mono-tabular text-emerald-400 font-bold">
                {rawCollectedCount} / 4
              </span>
            </div>

            <div className="space-y-2">
              {rawItems.map((item) => {
                const ok = progress.rawUnlocked[item.key];
                return (
                  <div
                    key={item.key}
                    className={`p-3 border text-xs ${
                      ok
                        ? 'border-emerald-800 bg-emerald-950/25 text-emerald-100'
                        : 'border-slate-800 bg-[#060a10] text-slate-500'
                    }`}
                  >
                    <div className="font-mono-tabular font-semibold">
                      {ok ? `[EXTRACTED] ${item.title}` : `[LOCKED] ${item.title}`}
                    </div>
                    {ok && <div className="mt-1 text-emerald-300/90">{item.summary}</div>}
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleOpenBackdoor}
              className="pt-4 border-t border-slate-800 space-y-2"
            >
              <label
                htmlFor="backdoor-key-input"
                className="flex items-center gap-1.5 text-xs font-mono-tabular text-emerald-400"
              >
                <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                <span>CORE VAULT 接続認証</span>
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="backdoor-key-input"
                  type="text"
                  value={backdoorInput}
                  onChange={(e) => setBackdoorInput(e.target.value)}
                  placeholder="認証キー"
                  className="flex-1 min-w-0 px-3 py-2 text-sm font-mono-tabular bg-[#04070c] border border-slate-700 text-white focus:outline-none focus:border-emerald-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold border border-emerald-600 bg-emerald-950/50 text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 cursor-pointer whitespace-nowrap"
                >
                  接続
                </button>
              </div>
              {backdoorError && (
                <p className="text-xs font-mono-tabular text-red-400">{backdoorError}</p>
              )}
            </form>
          </section>
        </div>

        <section className="border border-slate-800 bg-[#0b121c] p-6 space-y-5">
          <div className="flex items-center gap-2 text-cyan-400">
            <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            <h2 className="text-base font-bold text-white">
              臨床試験レポート（電子カルテ）
            </h2>
          </div>

          {!realityDoseContent ? (
            <p className="text-sm font-mono-tabular text-slate-500">
              [NO ACTIVE REPORT] トリガー実行後に記録が更新されます。
            </p>
          ) : (
            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-3 p-4 bg-[#060a10] border border-slate-800 text-xs font-mono-tabular">
                <div>
                  <span className="text-slate-400">実施日時：</span>
                  {realityDoseContent.realityMeta.datetime}
                </div>
                <div>
                  <span className="text-slate-400">担当医師：</span>
                  {realityDoseContent.realityMeta.doctor}
                </div>
                <div>
                  <span className="text-slate-400">収容区画：</span>
                  {realityDoseContent.realityMeta.location}
                </div>
                <div>
                  <span className="text-slate-400">生体実測：</span>
                  {realityDoseContent.realityMeta.vitals}
                </div>
                <div className="sm:col-span-2">
                  <span className="text-slate-400">処置薬剤：</span>
                  {realityDoseContent.realityMeta.drug}
                </div>
              </div>

              <div className="space-y-2 text-sm text-slate-200 leading-relaxed">
                {realityDoseContent.realityFindings.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              {realityDoseContent.realityDiagram && (
                <pre className="p-4 bg-[#060a10] border border-slate-800 text-xs font-mono-tabular text-cyan-200 whitespace-pre-wrap leading-relaxed">
                  {realityDoseContent.realityDiagram}
                </pre>
              )}

              {realityDoseContent.num < 4 && !progress.rawUnlocked[realityDoseContent.rawId] && (
                <div className="pt-4 border-t border-slate-800">
                  <form onSubmit={handleVerifyContradiction} className="space-y-3">
                    <label
                      htmlFor="contradiction-input"
                      className="block text-xs sm:text-sm font-medium text-cyan-300"
                    >
                      {realityDoseContent.verifyPrompt}
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        id="contradiction-input"
                        type="text"
                        value={verifyInput}
                        onChange={(e) => setVerifyInput(e.target.value)}
                        placeholder="照合値"
                        className="flex-1 min-w-0 px-3 py-2 text-sm font-mono-tabular bg-[#04070c] border border-slate-700 text-white focus:outline-none focus:border-cyan-400"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 text-sm font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer whitespace-nowrap"
                      >
                        検証
                      </button>
                    </div>
                    {verifyFeedback && (
                      <p
                        className={`text-xs font-mono-tabular ${
                          verifyFeedback.ok ? 'text-emerald-300' : 'text-red-400'
                        }`}
                      >
                        {verifyFeedback.text}
                      </p>
                    )}
                  </form>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      <footer className="max-w-6xl w-full mx-auto pt-6 mt-6 border-t border-slate-900 text-xs font-mono-tabular text-slate-500 flex justify-between">
        <span>HOSHI-AKARI INTERNAL MONITORING SYSTEM</span>
        <a
          href="#/search"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('search');
          }}
          className="text-slate-400 hover:text-white"
        >
          セッション切断
        </a>
      </footer>
    </div>
  );
}
