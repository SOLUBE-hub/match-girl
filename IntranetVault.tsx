import { useState, type FormEvent } from 'react';
import { FileText, ShieldCheck } from 'lucide-react';
import { countUnlockedRaw, resolveVaultExecution } from '../../game/rules';
import type { EndingType, GameProgressState, SiteId, VaultDestination } from '../../game/types';
import { soundEngine } from '../../utils/sound';

interface IntranetVaultProps {
  progress: GameProgressState;
  onMergeBundle: () => void;
  onTriggerEnding: (ending: EndingType) => void;
  onNavigate: (site: SiteId) => void;
}

export function IntranetVault({
  progress,
  onMergeBundle,
  onTriggerEnding,
  onNavigate,
}: IntranetVaultProps) {
  const [docTab, setDocTab] = useState<'order' | 'fable' | 'readme' | 'shift' | 'hvac' | 'menu'>('shift');
  const [destination, setDestination] = useState<VaultDestination>('CMSI');
  const [overrideCode, setOverrideCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const rawCount = countUnlockedRaw(progress.rawUnlocked);

  const handleMerge = () => {
    soundEngine.playSuccess();
    onMergeBundle();
    setErrorMsg('');
  };

  const handleExecuteOverride = (e: FormEvent) => {
    e.preventDefault();
    const res = resolveVaultExecution(
      progress.rawUnlocked,
      progress.bundleMerged,
      destination,
      overrideCode,
    );
    if (res.status === 'ENDING' && res.ending) {
      if (res.ending === 'TRUE') {
        soundEngine.playSuccess();
      } else {
        soundEngine.playFlameOut();
      }
      onTriggerEnding(res.ending);
      return;
    }
    soundEngine.playError();
    setErrorMsg(res.message);
  };

  const tabs: { id: typeof docTab; label: string }[] = [
    { id: 'shift', label: '2027_01_警備シフト.csv' },
    { id: 'hvac', label: '空調設備点検連絡先.txt' },
    { id: 'menu', label: '社員食堂1月献立表.pdf' },
    { id: 'order', label: 'EXEC_ORDER_DOSE05.pdf' },
    { id: 'fable', label: 'ETF_PROJECT_FABLE_MASTER.csv' },
    { id: 'readme', label: 'SAE_PRIVATE_VAULT_README.txt' },
  ];

  return (
    <div className="min-h-screen bg-[#040907] text-slate-200 px-4 sm:px-6 py-8 flex flex-col">
      <div className="flex-1 max-w-5xl w-full mx-auto space-y-6">
        <header className="border border-emerald-700/70 bg-[#071510] p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular text-emerald-400">
            <span>ROOT ACCESS · HS-004 BACKDOOR</span>
            <span>DOSE-05 SCHEDULED: 2027-01-01 05:00:00</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            星灯製薬 社内イントラネット ＆ 機密アーカイブ
          </h1>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs font-mono-tabular text-slate-300">
              生データ：{rawCount} / 4 · パッケージ状態：
              <strong className={progress.bundleMerged ? 'text-emerald-400' : 'text-amber-300'}>
                {progress.bundleMerged ? 'TRUTH_BUNDLE_1845 生成済' : '未統合'}
              </strong>
            </span>
            <a
              href="#/monitor/MP-04"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('monitor');
              }}
              className="text-xs font-mono-tabular text-slate-400 hover:text-white underline"
            >
              監視端末 MP-04 へ戻る
            </a>
          </div>
        </header>

        {/* File Directory Tabs (Mix of Mundane Corporate Files and Secret Docs) */}
        <section className="border border-slate-800 bg-[#08100d] p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setDocTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono-tabular border cursor-pointer ${
                  docTab === t.id
                    ? 'border-emerald-500 bg-emerald-950/60 text-emerald-200'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          {docTab === 'shift' && (
            <pre className="text-xs font-mono-tabular text-slate-400 leading-relaxed overflow-x-auto">
{`date,shift,area,officer_id,notes
2026-12-31,NIGHT,B1_LOBBY,SEC-04,異常なし
2026-12-31,NIGHT,B2_ENTRANCE,SEC-09,第4棟B2扉電磁ロック維持
2027-01-01,EARLY,GATE_NORTH,SEC-02,正月警備配置
2027-01-01,DAY,B1_LOBBY,SEC-05,通常巡回`}
            </pre>
          )}

          {docTab === 'hvac' && (
            <pre className="text-xs font-mono-tabular text-slate-400 leading-relaxed overflow-x-auto">
{`【埼玉中央研究所 空調保守連絡網】
・第1〜第3研究棟 一般空調：東都空調メンテナンス株式会社 (内線 4102)
・第4研究棟 B2低温ユニット：特殊冷凍機保守班 (直通 8891 / 氷室主任承認制)
・年末年始緊急連絡は管理部宿直室まで。`}
            </pre>
          )}

          {docTab === 'menu' && (
            <pre className="text-xs font-mono-tabular text-slate-400 leading-relaxed overflow-x-auto">
{`【品川本社・埼玉研究所 社員食堂 2027年1月第1週メニュー】
01/04(月)：新春雑煮定食 / 鶏の照り焼き / ほうれん草のお浸し
01/05(火)：白身魚のフライ / 豚汁定食 / カレーライス
01/06(水)：ハンバーグデミソース / 味噌ラーメン
※12/29〜01/03は食堂休業となります。`}
            </pre>
          )}

          {docTab === 'order' && (
            <div className="space-y-3 text-sm leading-relaxed text-slate-200">
              <div className="text-xs font-mono-tabular text-red-400">
                送信元：HS-001 黒川 朔太郎 → 宛先：HS-019 氷室 怜司（2026年12月31日 21:00）
              </div>
              <p>
                被験者MP-04（故・柊紗枝の孫娘）が外部へ放流したデータの残骸を嗅ぎ回るアクセスが検知されている。これ以上、昨年末の紗枝の件や10月のMP-03（佐伯）の件を掘り返されるわけにはいかない。
              </p>
              <p>
                <strong>2027年1月1日 午前05時00分</strong>をもって、最終プロトコル『Dose-05：最後のひと束』を実行せよ。全4段階の幻影を限界出力で一斉照射し、彼女に「愛する祖母と天国へ昇る幸福な幻」を見せたまま前頭葉を焼灼し、「心不全による穏やかな自然死」として処理すること。CMSIの承認記録およびブログ『あかりん』の工作は財団側で調整済みだ。
              </p>
            </div>
          )}

          {docTab === 'fable' && (
            <div className="space-y-4">
              <p className="text-xs font-mono-tabular text-emerald-300">
                ETERNAL TALE FOUNDATION（E.T.F.）― 総合実験企画『Project: NEVEREND』一覧
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono-tabular">
                  <thead>
                    <tr className="border-b border-slate-700 text-slate-400">
                      <th className="py-2 px-2">コード</th>
                      <th className="py-2 px-2">童話</th>
                      <th className="py-2 px-2">偽装企業</th>
                      <th className="py-2 px-2">偽装官公庁 / 広報</th>
                      <th className="py-2 px-2">裏の実態</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    <tr>
                      <td className="py-2 px-2">FABLE-01</td>
                      <td className="py-2 px-2 font-sans">白雪姫</td>
                      <td className="py-2 px-2 font-sans">白雪ライフラボ</td>
                      <td className="py-2 px-2 font-sans">CMSI 第1班</td>
                      <td className="py-2 px-2 font-sans">仮死状態維持・臓器保存</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-2">FABLE-03</td>
                      <td className="py-2 px-2 font-sans">赤ずきん</td>
                      <td className="py-2 px-2 font-sans">赤頭巾システムズ</td>
                      <td className="py-2 px-2 font-sans">CMSI 第3班</td>
                      <td className="py-2 px-2 font-sans">都市監視網による認知誘導</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-2">FABLE-05</td>
                      <td className="py-2 px-2 font-sans">ヘンゼルとグレーテル</td>
                      <td className="py-2 px-2 font-sans">菓子の家栄養研究所</td>
                      <td className="py-2 px-2 font-sans">CMSI 第5班</td>
                      <td className="py-2 px-2 font-sans">小児の依存形成・誘導</td>
                    </tr>
                    <tr className="bg-emerald-950/40 text-emerald-200">
                      <td className="py-2 px-2">FABLE-07</td>
                      <td className="py-2 px-2 font-sans">マッチ売りの少女</td>
                      <td className="py-2 px-2 font-sans">星灯製薬(株)</td>
                      <td className="py-2 px-2 font-sans">CMSI 第7班 / あかりん</td>
                      <td className="py-2 px-2 font-sans">記憶焼灼・犯罪隠蔽</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {docTab === 'readme' && (
            <div className="space-y-3 text-sm leading-relaxed text-emerald-100">
              <div className="text-xs font-mono-tabular text-emerald-400">
                作成者：HS-004 柊 紗枝（2025年12月30日 最終更新）
              </div>
              <p>
                監視端末（MP-04）で回収した4つの改ざん前生データ（RAW_DATA_01〜04）をここで統合すれば、完全告発パッケージ『TRUTH_BUNDLE_1845』が完成する。
              </p>
              <p>
                ただし、標準の「CMSI（厚生医療安全情報センター）」は奴ら自身の仮面。必ず独立報道・司法検察合同ホットラインを選ぶこと。
              </p>
              <p>
                午前5時の焼灼命令を無効化し全機密データを外へ弾き飛ばすオーバーライドコードは、この果てしない物語の終演（幕切れ／カーテンコール）を意味する英語2語と、この薬が奪った童話の発表年4桁を繋いだもの。
              </p>
            </div>
          )}
        </section>

        {/* Final Execution Console */}
        <section className="border border-slate-800 bg-[#08100d] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <h2 className="text-base font-bold text-white">
              TRUTH_BUNDLE_1845 ＆ Dose-05 制御コンソール
            </h2>
            <button
              type="button"
              onClick={handleMerge}
              disabled={progress.bundleMerged}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border cursor-pointer ${
                progress.bundleMerged
                  ? 'border-emerald-700 bg-emerald-950/50 text-emerald-300 cursor-default'
                  : 'border-emerald-500 bg-emerald-500 text-slate-950 hover:bg-emerald-400'
              }`}
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {progress.bundleMerged
                  ? 'TRUTH_BUNDLE_1845 統合完了'
                  : `生データを統合 (${rawCount}/4)`}
              </span>
            </button>
          </div>

          <form onSubmit={handleExecuteOverride} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="vault-dest" className="block text-xs font-mono-tabular text-slate-300 mb-1.5">
                  送信先
                </label>
                <select
                  id="vault-dest"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value as VaultDestination)}
                  className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#040907] border border-slate-700 text-white focus:outline-none focus:border-emerald-400"
                >
                  <option value="CMSI">
                    A. 厚生医療安全情報センター（CMSI）公的通報窓口
                  </option>
                  <option value="MEDIA">
                    B. 独立報道機関・司法検察合同ホットライン
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="vault-override" className="block text-xs font-mono-tabular text-slate-300 mb-1.5">
                  オーバーライドコード
                </label>
                <input
                  id="vault-override"
                  type="text"
                  value={overrideCode}
                  onChange={(e) => setOverrideCode(e.target.value)}
                  placeholder="コードを入力"
                  className="w-full px-3 py-2 text-sm font-mono-tabular bg-[#040706] border border-slate-700 text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-mono-tabular text-red-400">{errorMsg}</p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                DOSE-05 オーバーライド実行
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playFlameOut();
                  onTriggerEnding('BAD_A');
                }}
                className="px-4 py-2.5 text-xs font-semibold border border-red-700 bg-red-950/40 text-red-300 hover:bg-red-800 hover:text-white transition-colors cursor-pointer"
              >
                DOSE-05 通常執行
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
