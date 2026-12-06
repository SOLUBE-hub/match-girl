/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { EndingModal } from './components/EndingModal';
import { PauseModal } from './components/PauseModal';
import { TitleScreen } from './components/TitleScreen';
import { AkarinBlogSite } from './components/sites/AkarinBlogSite';
import { CmsiSite } from './components/sites/CmsiSite';
import { IntranetVault } from './components/sites/IntranetVault';
import { MonitorTerminal } from './components/sites/MonitorTerminal';
import { PharmaSite } from './components/sites/PharmaSite';
import { PhosphorBlogSite } from './components/sites/PhosphorBlogSite';
import { SearchPortal } from './components/sites/SearchPortal';
import { YodakaBbsSite } from './components/sites/YodakaBbsSite';
import {
  countUnlockedRaw,
  createInitialProgress,
  getSiteUrlHash,
  resolveSiteFromLocation,
  SITE_TITLES,
  verifyBackdoorKey,
} from './game/rules';
import type {
  AppScreenState,
  ChatMessage,
  DoseCode,
  EndingType,
  GameProgressState,
  MonitorPhase,
  SiteId,
} from './game/types';
import { soundEngine } from './utils/sound';

const SAVE_STORAGE_KEY = 'match_webarg_save_v2';

function loadSavedProgress(): { progress: GameProgressState; hasSave: boolean } {
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return { progress: createInitialProgress(), hasSave: false };
    const parsed = JSON.parse(raw) as Partial<GameProgressState>;
    return {
      progress: { ...createInitialProgress(), ...parsed },
      hasSave: true,
    };
  } catch {
    return { progress: createInitialProgress(), hasSave: false };
  }
}

export default function App() {
  const [initial] = useState(() => loadSavedProgress());
  const [progress, setProgress] = useState<GameProgressState>(() => {
    if (typeof window !== 'undefined') {
      const locSite = resolveSiteFromLocation(window.location.hash, window.location.pathname);
      if (locSite) {
        return { ...initial.progress, currentSite: locSite };
      }
    }
    return initial.progress;
  });
  const [hasSave, setHasSave] = useState<boolean>(initial.hasSave);

  const [screenState, setScreenState] = useState<AppScreenState>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const locSite = resolveSiteFromLocation(window.location.hash, window.location.pathname);
      if (params.get('autostart') === '1' || locSite !== null) {
        return 'playing';
      }
    }
    return 'title';
  });

  const [muted, setMuted] = useState(false);
  const [vaultGateKey, setVaultGateKey] = useState('');
  const [vaultGateError, setVaultGateError] = useState('');

  useEffect(() => {
    document.body.dataset.state = screenState;
  }, [screenState]);

  useEffect(() => {
    if (screenState === 'playing') {
      document.title = SITE_TITLES[progress.currentSite];
    } else {
      document.title = 'M.A.T.C.H. — 果てしない物語の幕切れ —';
    }
  }, [screenState, progress.currentSite]);

  useEffect(() => {
    if (screenState === 'title') return;
    try {
      localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(progress));
      setHasSave(true);
    } catch {
      // Ignore storage quota errors
    }
  }, [progress, screenState]);

  // Real browser history (back/forward) support across separate site pages
  useEffect(() => {
    const onLocationChange = () => {
      const site = resolveSiteFromLocation(window.location.hash, window.location.pathname);
      if (site) {
        setProgress((prev) => ({ ...prev, currentSite: site }));
        setScreenState((prev) => (prev === 'title' ? 'playing' : prev));
      } else if (!window.location.hash) {
        setScreenState('title');
      }
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.muted = next;
      return next;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT';

      if (e.key === 'Escape') {
        if (screenState === 'playing') {
          setScreenState('paused');
        } else if (screenState === 'paused') {
          setScreenState('playing');
        }
        return;
      }

      if (isTyping) return;

      if ((e.key === 'p' || e.key === 'P') && screenState === 'playing') {
        setScreenState('paused');
      } else if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screenState, toggleMute]);

  const navigateToSite = useCallback((site: SiteId) => {
    soundEngine.playClick();
    const nextHash = getSiteUrlHash(site);
    if (typeof window !== 'undefined' && window.location.hash !== nextHash) {
      window.history.pushState({ site }, '', nextHash);
    }
    window.scrollTo({ top: 0 });
    setProgress((prev) => ({
      ...prev,
      currentSite: site,
    }));
  }, []);

  const handleStartNew = useCallback(() => {
    const fresh = createInitialProgress();
    setProgress(fresh);
    if (typeof window !== 'undefined') {
      window.history.pushState({ site: 'search' }, '', getSiteUrlHash('search'));
    }
    setScreenState('playing');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    soundEngine.playClick();
  }, []);

  const handleContinue = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { site: progress.currentSite },
        '',
        getSiteUrlHash(progress.currentSite),
      );
    }
    setScreenState(progress.ending ? 'gameover' : 'playing');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    soundEngine.playClick();
  }, [progress.currentSite, progress.ending]);

  const handleTriggerEnding = useCallback((ending: EndingType) => {
    setProgress((prev) => ({
      ...prev,
      ending,
      trueEndCleared: prev.trueEndCleared || ending === 'TRUE',
      monitorPhase: prev.monitorPhase === 'illusion' ? 'reality' : prev.monitorPhase,
    }));
    setScreenState('gameover');
  }, []);

  const handleContinueFromEnding = useCallback(() => {
    setProgress((prev) => {
      const targetSite: SiteId = prev.ending === 'TRUE' ? 'phosphor' : 'monitor';
      if (typeof window !== 'undefined') {
        window.history.pushState({ site: targetSite }, '', getSiteUrlHash(targetSite));
      }
      return {
        ...prev,
        ending: null,
        currentSite: targetSite,
        monitorPhase: prev.terminalLoggedIn ? 'reality' : 'login',
      };
    });
    setScreenState('playing');
  }, []);

  if (screenState === 'title') {
    return (
      <TitleScreen
        hasSavedProgress={hasSave}
        onStartNew={handleStartNew}
        onContinue={handleContinue}
      />
    );
  }

  return (
    <div className="min-h-screen">
      {progress.currentSite === 'search' && <SearchPortal onNavigate={navigateToSite} />}

      {progress.currentSite === 'pharma' && <PharmaSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'cmsi' && <CmsiSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'akarin' && <AkarinBlogSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'yodaka' && <YodakaBbsSite onNavigate={navigateToSite} />}

      {progress.currentSite === 'phosphor' && (
        <PhosphorBlogSite
          blogUnlocked={progress.blogUnlocked}
          trueEndCleared={progress.trueEndCleared}
          onUnlockBlog={() => {
            soundEngine.playSuccess();
            setProgress((prev) => ({ ...prev, blogUnlocked: true }));
          }}
          onNavigate={navigateToSite}
        />
      )}

      {progress.currentSite === 'monitor' && (
        <MonitorTerminal
          progress={progress}
          onLoginSuccess={() =>
            setProgress((prev) => ({
              ...prev,
              terminalLoggedIn: true,
              monitorPhase: 'reality',
            }))
          }
          onStrikeMatch={(dose: DoseCode) =>
            setProgress((prev) => ({
              ...prev,
              monitorPhase: 'illusion',
              activeDose: dose,
              lastRealityDose: dose,
              strikeCount: prev.strikeCount + 1,
              unlockedTriggers: prev.unlockedTriggers.includes(dose)
                ? prev.unlockedTriggers
                : [...prev.unlockedTriggers, dose],
            }))
          }
          onSetMonitorPhase={(phase: MonitorPhase) =>
            setProgress((prev) => ({ ...prev, monitorPhase: phase }))
          }
          onUnlockRaw={(rawKey) =>
            setProgress((prev) => ({
              ...prev,
              rawUnlocked: { ...prev.rawUnlocked, [rawKey]: true },
            }))
          }
          onUpdateAiState={(
            aiPhase: number,
            aiBroken: boolean,
            aiChat: ChatMessage[],
            unlockRaw4: boolean,
          ) =>
            setProgress((prev) => ({
              ...prev,
              aiPhase,
              aiBroken,
              aiChat,
              rawUnlocked: unlockRaw4
                ? { ...prev.rawUnlocked, raw4: true }
                : prev.rawUnlocked,
            }))
          }
          onTriggerEnding={handleTriggerEnding}
          onUnlockVault={() => {
            if (typeof window !== 'undefined') {
              window.history.pushState({ site: 'vault' }, '', getSiteUrlHash('vault'));
            }
            window.scrollTo({ top: 0 });
            setProgress((prev) => ({
              ...prev,
              vaultUnlocked: true,
              currentSite: 'vault',
            }));
          }}
          onNavigate={navigateToSite}
        />
      )}

      {progress.currentSite === 'vault' &&
        (progress.vaultUnlocked ? (
          <IntranetVault
            progress={progress}
            onMergeBundle={() =>
              setProgress((prev) => ({ ...prev, bundleMerged: true }))
            }
            onTriggerEnding={handleTriggerEnding}
            onNavigate={navigateToSite}
          />
        ) : (
          <div className="min-h-screen bg-[#040907] text-slate-200 px-4 py-16 flex items-center justify-center">
            <div className="w-full max-w-md border border-red-900/70 bg-[#0b1210] p-6 space-y-4">
              <div className="text-xs font-mono-tabular text-red-400">
                403 ACCESS DENIED · ROOT AUTH REQUIRED
              </div>
              <h1 className="text-lg font-bold text-white">
                社内イントラネットVault 認証要求
              </h1>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (verifyBackdoorKey(vaultGateKey)) {
                    setVaultGateError('');
                    soundEngine.playSuccess();
                    setProgress((prev) => ({ ...prev, vaultUnlocked: true }));
                  } else {
                    soundEngine.playError();
                    setVaultGateError('認証キーが一致しません。');
                  }
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  value={vaultGateKey}
                  onChange={(e) => setVaultGateKey(e.target.value)}
                  placeholder="認証キー"
                  className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#040706] border border-slate-700 text-white"
                />
                {vaultGateError && (
                  <p className="text-xs text-red-400 font-mono-tabular">{vaultGateError}</p>
                )}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer"
                  >
                    解除
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateToSite('search')}
                    className="px-3 py-2 text-xs border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
                  >
                    戻る
                  </button>
                </div>
              </form>
            </div>
          </div>
        ))}

      {screenState === 'paused' && (
        <PauseModal
          onResume={() => setScreenState('playing')}
          onRestart={handleStartNew}
          onReturnTitle={() => {
            if (typeof window !== 'undefined') {
              window.history.pushState({}, '', window.location.pathname + window.location.search);
            }
            setScreenState('title');
          }}
        />
      )}

      {screenState === 'gameover' && progress.ending && (
        <EndingModal
          ending={progress.ending}
          strikeCount={progress.strikeCount}
          rawCount={countUnlockedRaw(progress.rawUnlocked)}
          onContinueExplore={handleContinueFromEnding}
          onRestart={handleStartNew}
        />
      )}
    </div>
  );
}
