import type { SiteId } from '../../game/types';

interface CmsiSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function CmsiSite({ onNavigate }: CmsiSiteProps) {
  const companies = [
    ['CMSI-2026-01-1402', '大東京製薬株式会社', 'DT-302（高血圧治療配合錠）', '一般審査第2班', '継続中'],
    ['CMSI-2026-01-1812', '白雪ライフラボ株式会社', 'SW-1812（睡眠導入剤『APPLE』）', '特別審査第1班 (E.T.F.)', '承認・継続中'],
    ['CMSI-2026-02-0911', 'さくら医療機器株式会社', 'SK-90（植込み型血糖測定器）', '医療機器審査班', '承認済'],
    ['CMSI-2026-03-1697', '赤頭巾システムズ株式会社', 'RH-1697（行動追跡AI『WOLF』）', '特別審査第3班 (E.T.F.)', '承認・継続中'],
    ['CMSI-2026-04-2204', '富士見バイオテック株式会社', 'FB-114（抗アレルギー内服液）', '一般審査第1班', '第III相移行'],
    ['CMSI-2026-05-1812', '菓子の家栄養研究所', 'HG-1812（代謝抑制剤『CRUMB』）', '特別審査第5班 (E.T.F.)', '承認・継続中'],
    ['CMSI-2026-06-3109', '関西臨床検査センター', 'KC-08（早期腎機能スクリーニング）', '一般審査第4班', '承認済'],
    ['CMSI-2026-07-1845', '星灯製薬株式会社', 'APC-1845（緩和ケア『M.A.T.C.H.』）', '特別審査第7班 (E.T.F.)', '優良認定'],
    ['CMSI-2026-08-4412', '東邦メディカル株式会社', 'TM-77（眼科用洗浄保存液）', '一般審査第2班', '承認済'],
  ];

  return (
    <div className="bg-[#f3f6fa] text-slate-900 min-h-screen flex flex-col">
      <header className="bg-[#1b365d] text-white">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <div className="text-xs text-blue-200 mb-1">
            Center for Medical Safety Information
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            厚生医療安全情報センター（CMSI）
          </h1>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 space-y-8">
        {/* Mundane Public Health Notices */}
        <section className="bg-white border border-slate-300 p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900">新着行政通知・医薬品安全情報</h2>
          <ul className="divide-y divide-slate-200 text-xs sm:text-sm text-slate-700">
            <li className="py-2 flex flex-wrap justify-between gap-2">
              <span>年末年始における後発医薬品（ジェネリック）の供給状況と在庫照会について</span>
              <span className="font-mono-tabular text-slate-500">2026/12/25</span>
            </li>
            <li className="py-2 flex flex-wrap justify-between gap-2">
              <span>令和8年度冬季 インフルエンザ予防接種副反応疑い報告集計（11月分）</span>
              <span className="font-mono-tabular text-slate-500">2026/12/18</span>
            </li>
            <li className="py-2 flex flex-wrap justify-between gap-2">
              <span>医療用麻薬の院内適正管理マニュアル改訂に関する通知（医政発1024第3号）</span>
              <span className="font-mono-tabular text-slate-500">2026/11/30</span>
            </li>
            <li className="py-2 flex flex-wrap justify-between gap-2">
              <span>医療従事者向け安全管理e-ラーニング冬季講習の受講期限延長について</span>
              <span className="font-mono-tabular text-slate-500">2026/11/10</span>
            </li>
          </ul>
        </section>

        {/* Full Registry Table */}
        <section className="bg-white border border-slate-300 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">
            令和8年度 承認治験・特別臨床試験 実施機関一覧
          </h2>
          <p className="text-xs text-slate-600 mb-4">
            当センター審査データベースに登録された公開対象案件（抜粋）です。
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-mono-tabular">
              <thead>
                <tr className="border-b-2 border-slate-300 bg-slate-100 text-slate-700">
                  <th className="py-2.5 px-3">承認番号</th>
                  <th className="py-2.5 px-3">実施法人</th>
                  <th className="py-2.5 px-3">治験コード / 名称</th>
                  <th className="py-2.5 px-3">審査担当部門</th>
                  <th className="py-2.5 px-3">ステータス</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {companies.map(([num, corp, code, dept, status]) => (
                  <tr
                    key={num}
                    className={num === 'CMSI-2026-07-1845' ? 'bg-blue-50/70 font-semibold' : ''}
                  >
                    <td className="py-2.5 px-3">{num}</td>
                    <td className="py-2.5 px-3 font-sans">{corp}</td>
                    <td className="py-2.5 px-3">{code}</td>
                    <td className="py-2.5 px-3">{dept}</td>
                    <td className="py-2.5 px-3 font-sans">{status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Raw Statistics without Hint Box */}
        <section className="bg-white border border-slate-300 p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900">
            個別安全性報告書：星灯製薬『APC-1845』第II相臨床試験
          </h2>

          <div className="grid sm:grid-cols-5 gap-3 text-center font-mono-tabular">
            <div className="border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs text-slate-500 font-sans">登録被験者総数</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">4名</div>
              <div className="text-[11px] text-slate-500 mt-0.5">MP-01〜04</div>
            </div>
            <div className="border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs text-slate-500 font-sans">試験完了（退所）</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">2名</div>
              <div className="text-[11px] text-slate-500 mt-0.5">MP-01, MP-02</div>
            </div>
            <div className="border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs text-slate-500 font-sans">試験継続中</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">1名</div>
              <div className="text-[11px] text-slate-500 mt-0.5">MP-04</div>
            </div>
            <div className="border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs text-slate-500 font-sans">重篤有害事象</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">0名</div>
            </div>
            <div className="border border-slate-200 bg-slate-50 p-3">
              <div className="text-xs text-slate-500 font-sans">途中脱落・不能</div>
              <div className="text-2xl font-bold text-slate-900 mt-1">0名</div>
            </div>
          </div>

          <div className="text-sm text-slate-700 leading-relaxed border-t border-slate-200 pt-4">
            <strong>CMSI公式見解：</strong> 一部匿名掲示板等において「被験者の失踪」「低温室への監禁」等の悪質なデマが流布されておりますが、当センターの厳正な監査により安全性に一切の問題はないことが確認されています。
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-300 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-3">
          <span>
            運営：一般財団法人 厚生医療安全情報センター ／ Infrastructure by{' '}
            <strong className="font-mono-tabular text-slate-700">E.T.F. Core Services</strong>
          </span>
          <div className="flex items-center gap-4">
            <a
              href="#/hoshiakari"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('pharma');
              }}
              className="text-blue-900 hover:underline"
            >
              星灯製薬公式サイト
            </a>
            <a
              href="#/search"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('search');
              }}
              className="text-blue-900 hover:underline"
            >
              KAGAMI検索へ戻る
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
