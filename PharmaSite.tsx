import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { SiteId } from '../../game/types';

interface PharmaSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function PharmaSite({ onNavigate }: PharmaSiteProps) {
  const [tab, setTab] = useState<'top' | 'products' | 'research' | 'news' | 'company'>('top');
  const [showSource, setShowSource] = useState(false);

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
      {/* Corporate Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setTab('top')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap cursor-pointer"
          >
            星灯製薬株式会社
          </button>
          <nav className="flex flex-wrap items-center gap-3 sm:gap-5 text-sm font-medium">
            <button
              type="button"
              onClick={() => setTab('top')}
              className={`py-1.5 whitespace-nowrap cursor-pointer ${
                tab === 'top' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ホーム
            </button>
            <button
              type="button"
              onClick={() => setTab('products')}
              className={`py-1.5 whitespace-nowrap cursor-pointer ${
                tab === 'products' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              市販・医療用製品
            </button>
            <button
              type="button"
              onClick={() => setTab('research')}
              className={`py-1.5 whitespace-nowrap cursor-pointer ${
                tab === 'research' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              研究開発
            </button>
            <button
              type="button"
              onClick={() => setTab('news')}
              className={`py-1.5 whitespace-nowrap cursor-pointer ${
                tab === 'news' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              IR・お知らせ
            </button>
            <button
              type="button"
              onClick={() => setTab('company')}
              className={`py-1.5 whitespace-nowrap cursor-pointer ${
                tab === 'company' ? 'text-blue-900 border-b-2 border-blue-900' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              会社概要・採用
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 space-y-8">
        {tab === 'top' && (
          <>
            <section className="bg-white border border-slate-200 p-8">
              <p className="text-xs text-slate-500 mb-2">
                Hoshiakari Pharmaceutical Co., Ltd.
              </p>
              <h1 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-slate-900 mb-4 leading-snug">
                すべての夜に、あたたかな灯りを。
              </h1>
              <p className="text-base text-slate-700 leading-relaxed max-w-2xl">
                一般的な鎮痛・消炎外用剤から終末期緩和ケアの次世代創薬まで、確かな品質と安全性で医療現場を支えています。
              </p>
            </section>

            {/* Unrelated Financial & ESG Highlights */}
            <section className="grid sm:grid-cols-3 gap-4">
              <div className="bg-white border border-slate-200 p-5">
                <div className="text-xs text-slate-500">2026年3月期 売上高</div>
                <div className="text-2xl font-bold font-mono-tabular text-slate-900 mt-1">
                  148.2 億円
                </div>
                <div className="text-xs text-slate-600 mt-1">前年同期比 +6.4%（外用剤部門好調）</div>
              </div>
              <div className="bg-white border border-slate-200 p-5">
                <div className="text-xs text-slate-500">環境目標（SDGs）</div>
                <div className="text-2xl font-bold font-mono-tabular text-slate-900 mt-1">
                  -30%
                </div>
                <div className="text-xs text-slate-600 mt-1">2030年までの包装プラスチック削減目標</div>
              </div>
              <div className="bg-white border border-slate-200 p-5">
                <div className="text-xs text-slate-500">健康経営推進</div>
                <div className="text-xl font-bold text-slate-900 mt-1">
                  優良法人2026認定
                </div>
                <div className="text-xs text-slate-600 mt-1">品川本社・埼玉工場 連続受賞</div>
              </div>
            </section>

            <section className="bg-white border border-slate-200 p-8 space-y-4">
              <h2 className="text-xl font-bold text-slate-900">
                代表メッセージ：耐え難い苦痛から、人類の記憶と尊厳を守る
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                人は最期の瞬間に至るまで、幸福であるべきです。私たちが開発を進める新薬『APC-1845（愛称：M.A.T.C.H.）』は、患者様の大切な思い出を傷つけることなく、身体的な苦痛信号のみを優しく遮断する画期的な緩和医療ソリューションです。
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                寒く孤独な病室で震える夜を終わらせ、すべての患者様に穏やかな春をお届けすること。それが、私たち星灯製薬の揺るぎない使命です。
              </p>
              <p className="pt-2 text-sm font-semibold text-slate-900">
                代表取締役社長 黒川 朔太郎（社員ID: HS-001）
              </p>
            </section>

            <section className="bg-white border border-slate-200 p-6 space-y-3 text-sm">
              <h2 className="font-bold text-slate-900">年末年始のお客様相談室 休業案内</h2>
              <p className="text-slate-600">
                誠に勝手ながら、2026年12月29日（火）〜2027年1月4日（月）は一般医薬品お薬相談室（0120-XXX-845）を休業いたします。緊急の副作用報告は主治医または最寄りの医療機関へご相談ください。
              </p>
            </section>
          </>
        )}

        {tab === 'products' && (
          <section className="bg-white border border-slate-200 p-8 space-y-6">
            <h1 className="text-2xl font-bold text-slate-900">市販・医療用製品一覧</h1>
            <div className="divide-y divide-slate-200 text-sm">
              <div className="py-4">
                <div className="font-bold text-slate-900">ホシアカリ温感シップEX（第2類医薬品）</div>
                <p className="text-slate-600 mt-1">
                  肩こり・腰痛・筋肉痛に穏やかな温感刺激を与える経皮吸収型鎮痛消炎貼付剤。全国ドラッグストアにて販売中。
                </p>
              </div>
              <div className="py-4">
                <div className="font-bold text-slate-900">アレルガード点鼻薬S（第2類医薬品）</div>
                <p className="text-slate-600 mt-1">
                  スギ・ヒノキ花粉など季節性アレルギー性鼻炎によるくしゃみ・鼻づまりを緩和する持続性スプレー剤。
                </p>
              </div>
              <div className="py-4">
                <div className="font-bold text-slate-900">イチョウエース錠G（胃腸薬）</div>
                <p className="text-slate-600 mt-1">
                  食べ過ぎ・胃もたれ・胸やけに作用する健胃消化薬。3種の消化酵素と生薬成分を配合。
                </p>
              </div>
              <div className="py-4">
                <div className="font-bold text-slate-900">リラクゼアイ点眼液（第3類医薬品）</div>
                <p className="text-slate-600 mt-1">
                  VDT作業に伴う眼精疲労・かすみ目をケアするビタミンB12配合の一般用点眼薬。
                </p>
              </div>
            </div>
          </section>
        )}

        {tab === 'research' && (
          <section className="bg-white border border-slate-200 p-8 space-y-6">
            <h1 className="text-2xl font-bold text-slate-900">研究開発パイプライン</h1>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-500">
                    <th className="py-2 px-2">開発コード</th>
                    <th className="py-2 px-2">領域</th>
                    <th className="py-2 px-2">対象疾患</th>
                    <th className="py-2 px-2">段階</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2.5 px-2 font-mono-tabular">HS-201</td>
                    <td className="py-2.5 px-2">外用鎮痛</td>
                    <td className="py-2.5 px-2">変形性膝関節症</td>
                    <td className="py-2.5 px-2">第III相（国内）</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2 font-mono-tabular">HS-410</td>
                    <td className="py-2.5 px-2">代謝・神経</td>
                    <td className="py-2.5 px-2">糖尿病性末梢神経障害</td>
                    <td className="py-2.5 px-2">第I相（国内）</td>
                  </tr>
                  <tr className="bg-slate-50 font-semibold">
                    <td className="py-2.5 px-2 font-mono-tabular">APC-1845</td>
                    <td className="py-2.5 px-2">緩和医療</td>
                    <td className="py-2.5 px-2">難治性末期疼痛（愛称：M.A.T.C.H.）</td>
                    <td className="py-2.5 px-2">第II相特別臨床</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2 font-mono-tabular">HS-508</td>
                    <td className="py-2.5 px-2">デジタル医療</td>
                    <td className="py-2.5 px-2">睡眠時無呼吸サポート連携</td>
                    <td className="py-2.5 px-2">基礎研究</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-200 pt-6 space-y-3 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">
                APC-1845（M.A.T.C.H.：Memory-sparing Analgesic Therapy for Chronic Harmony）
              </h2>
              <p>
                主任管理医師：氷室 怜司（HS-019）。末梢神経の過剰な興奮を抑えると同時に大脳辺縁系へ穏やかな温感シグナルを誘導する。第4研究棟には、薬剤安定性保持および特殊基礎代謝計測用の恒温保管庫および特殊寒冷順応試験区画（4.0°C〜4.5°C精密制御）を設置しています。
              </p>
              <div className="bg-slate-100 border border-slate-200 p-4 text-xs text-slate-600 font-mono-tabular space-y-1">
                <div>遠隔モニタリング接続規定：被験者識別コード（MP-01〜MP-99）および規定トリガー入力が必要</div>
                <div>トリガー書式：[開発コード数字4桁]-[連想対象英大文字5文字]-[被験者番号2桁]</div>
              </div>
            </div>
          </section>
        )}

        {tab === 'news' && (
          <section className="bg-white border border-slate-200 p-8 space-y-4">
            <h1 className="text-2xl font-bold text-slate-900">IR・お知らせ一覧</h1>
            <div className="divide-y divide-slate-200 text-sm">
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年12月24日 · お知らせ</div>
                <h2 className="font-semibold text-slate-900">年末年始休業（12/29〜1/4）のご案内</h2>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年12月20日 · IR情報</div>
                <h2 className="font-semibold text-slate-900">
                  厚生医療安全情報センター（CMSI）による「令和8年度 優良治験実施機関」認定更新のお知らせ
                </h2>
                <p className="text-slate-600">
                  認定番号：<span className="font-mono-tabular">CMSI-2026-07-1845</span>
                </p>
                <a
                  href="#/cmsi"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('cmsi');
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
                >
                  <span>CMSI認定確認ポータル</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年11月12日 · 決算</div>
                <h2 className="font-semibold text-slate-900">2027年3月期 第2四半期決算短信の公表</h2>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年11月04日 · 学会</div>
                <h2 className="font-semibold text-slate-900">第31回 日本緩和医療学会学術大会へのブース出展のご報告</h2>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年10月15日 · 施設</div>
                <h2 className="font-semibold text-slate-900">
                  第4研究棟 地下第2区画 空調および映像記録サーバー定期メンテナンス完了のご報告
                </h2>
                <p className="text-slate-600">
                  なお、10月12日深夜に発生した一部モニタリング機器の誤作動（被験者No.03の早期退所に伴う通信切断）については正常復旧しております。
                </p>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年09月18日 · お知らせ</div>
                <h2 className="font-semibold text-slate-900">品川本社ビル 受変電設備法定点検に伴う電話一時停止のお知らせ</h2>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年05月01日 · 環境</div>
                <h2 className="font-semibold text-slate-900">クールビズ実施のお知らせ（5月1日〜10月31日）</h2>
              </article>
              <article className="py-4 space-y-1">
                <div className="text-xs text-slate-500 font-mono-tabular">2026年01月05日 · 訃報</div>
                <h2 className="font-semibold text-slate-900">
                  当社元・基礎神経薬理学 主任研究員 柊 紗枝（ID: HS-004）逝去のお知らせ
                </h2>
                <p className="text-slate-600">
                  柊 紗枝 儀、2025年12月31日深夜、持病の悪化（急性心不全）により自宅にて永眠いたしました。故人が担当していたAPC-1845初期研究データは、すべて現行プロジェクトへ適正に引き継がれております。
                </p>
              </article>
            </div>
          </section>
        )}

        {tab === 'company' && (
          <section className="bg-white border border-slate-200 p-8 space-y-6 text-sm">
            <h1 className="text-2xl font-bold text-slate-900">会社概要・採用情報</h1>
            <dl className="grid sm:grid-cols-2 gap-4 border-t border-b border-slate-200 py-5">
              <div>
                <dt className="text-xs text-slate-500">商号</dt>
                <dd className="font-semibold mt-0.5">星灯製薬株式会社</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">設立</dt>
                <dd className="font-semibold mt-0.5">2016年4月1日</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">資本金</dt>
                <dd className="font-semibold mt-0.5">8億5,000万円</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">従業員数</dt>
                <dd className="font-semibold mt-0.5">312名（2026年4月現在）</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">本社所在地</dt>
                <dd className="mt-0.5">〒140-0002 東京都品川区東品川2-X-XX</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">研究拠点</dt>
                <dd className="mt-0.5">埼玉中央研究所（第1〜第4研究棟）※第4研究棟は一般立入禁止</dd>
              </div>
            </dl>
            <div>
              <h2 className="font-bold text-slate-900 mb-2">2027年度 新卒採用</h2>
              <p className="text-slate-600">
                MR職、品質管理職、一般事務職のエントリーを受け付けております。選考スケジュールは採用マイページにてご案内いたします。
              </p>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>© 2026 Hoshiakari Pharmaceutical Co., Ltd.</span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setShowSource((v) => !v)}
                className="hover:underline font-mono-tabular cursor-pointer"
              >
                {showSource ? 'HTMLソースを閉じる' : 'ページソース (DOM)'}
              </button>
              <a
                href="#/search"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('search');
                }}
                className="text-blue-800 hover:underline"
              >
                KAGAMI検索へ戻る
              </a>
            </div>
          </div>

          {showSource && (
            <pre className="bg-slate-900 text-emerald-300 p-4 text-xs font-mono-tabular overflow-x-auto leading-relaxed">
{`<!-- 
  [SYSTEM_NOTE / HS-001]: 
  故・柊紗枝(HS-004)の個人ローカル端末の残骸パスを完全抹消すること。
  特に彼女が私用記録に残していた「1845年」「大晦日の夜明け(1231)」に関する暗号キーの露出に注意。
-->`}
            </pre>
          )}
        </div>
      </footer>
    </div>
  );
}
