import { useState, type FormEvent } from 'react';
import { Search } from 'lucide-react';
import { resolveSiteFromPathOrUrl } from '../../game/rules';
import type { SiteId } from '../../game/types';

interface SearchPortalProps {
  onNavigate: (site: SiteId) => void;
}

interface SearchResultItem {
  id: string;
  title: string;
  displayUrl: string;
  snippet: string;
  targetSite?: SiteId;
  unrelatedNote?: string;
}

const PUBLIC_RESULTS: SearchResultItem[] = [
  {
    id: 'res-pharma',
    title: '星灯製薬株式会社 | 公式サイト - 緩和医療と未来の創薬',
    displayUrl: 'https://hoshiakari-pharma.jp/',
    snippet:
      '難治性疼痛および緩和ケア領域に特化した創薬ベンチャー。新薬APC-1845の開発状況、IR情報、2027年度新卒採用情報を掲載しています。',
    targetSite: 'pharma',
  },
  {
    id: 'res-cmsi',
    title: '令和8年度 承認治験機関一覧 - 厚生医療安全情報センター（CMSI）',
    displayUrl: 'https://cmsi-gov-check.org/approved/apc1845',
    snippet:
      '公的第三者審査データベース。星灯製薬株式会社（APC-1845）、白雪ライフラボ、大東京製薬など指定臨床試験の安全性報告書を公開中。',
    targetSite: 'cmsi',
  },
  {
    id: 'res-filler-1',
    title: '【2026年最新】関東圏の治験バイトおすすめ比較・報酬相場まとめ',
    displayUrl: 'https://chiken-hikaku.example.jp/kanto/2026',
    snippet:
      '通院タイプから入院タイプまで、ジェネリック医薬品や健康食品モニターの協力費相場・参加条件（BMI・喫煙歴）をわかりやすく解説。',
    unrelatedNote: '※外部アーカイブページのため現在閲覧できません（410 Gone）',
  },
  {
    id: 'res-akarin',
    title: 'あかりん＠ゆるふわ治験ライフ | 【神バイト】泊まるだけで35万円!?',
    displayUrl: 'https://akarin-chiken.blog.jp/',
    snippet:
      '前から噂になってた星灯製薬さんの特別治験モニター（APC-1845）行ってきた♡ お部屋はホテルみたいで快適すぎた話！',
    targetSite: 'akarin',
  },
  {
    id: 'res-filler-2',
    title: '星灯製薬株式会社の評判・口コミ・年収（転職会議アーカイブ）',
    displayUrl: 'https://tenshoku-kuchikomi.example.jp/company/88412',
    snippet:
      '品川区東品川の本社は比較的穏やかな社風。ただし第4研究棟の配属スタッフは守秘義務契約が厳しく、社内でも立ち入りが制限されているとの声も。',
    unrelatedNote: '※会員登録が必要なスレッドです（閲覧権限なし）',
  },
  {
    id: 'res-yodaka',
    title: '【高額・闇】星灯製薬 第4研究棟『APC-1845』って実際どうなの？ Part.4',
    displayUrl: 'https://yodaka-bbs.net/thread/1845',
    snippet:
      '20: Matchbox_03 2026/12/23(水) 01:12:40 >>19 おい、さっき一瞬だけ書き込まれたの見たやついるか！？ キャッシュから復元できた部分だけ貼る。',
    targetSite: 'yodaka',
  },
];

export function SearchPortal({ onNavigate }: SearchPortalProps) {
  const [query, setQuery] = useState('星灯製薬 治験');
  const [statusMessage, setStatusMessage] = useState('');
  const [extraResults, setExtraResults] = useState<SearchResultItem[]>([]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const raw = query.trim();
    if (!raw) return;

    // Direct URL or path match navigates straight to that separate page
    const direct = resolveSiteFromPathOrUrl(raw);
    if (direct && direct !== 'search') {
      setStatusMessage('');
      onNavigate(direct);
      return;
    }

    const lower = raw.toLowerCase();
    const found: SearchResultItem[] = [];

    if (lower.includes('phosphor') || lower.includes('燐寸箱') || lower.includes('柊灯里')) {
      found.push({
        id: 'found-phosphor',
        title: '燐寸箱の隅っこ - phosphor_girl',
        displayUrl: 'https://phosphor-girl.me/matches',
        snippet:
          '誰も買わない古いデータと、おばあちゃんの思い出を置いています。2026年12月15日 地下2階で見たもの…',
        targetSite: 'phosphor',
      });
    }

    if (lower.includes('mp-04') || lower.includes('monitor')) {
      found.push({
        id: 'found-monitor',
        title: 'HOSHI-AKARI INTRANET // REMOTE MONITOR [MP-04]',
        displayUrl: 'https://intranet.hoshiakari-pharma.jp/monitor/MP-04',
        snippet: '第4研究棟 地下2階（B2）遠隔生体・記憶モニタリング端末ログイン画面。',
        targetSite: 'monitor',
      });
    }

    if (lower.includes('vault') || lower.includes('eternal-tale')) {
      found.push({
        id: 'found-vault',
        title: 'CORE INTRANET VAULT - ETERNAL TALE FOUNDATION',
        displayUrl: 'https://core.hoshiakari-pharma.jp/eternal-tale/vault',
        snippet: 'Restricted Access (Root Authentication Required).',
        targetSite: 'vault',
      });
    }

    if (found.length > 0) {
      setExtraResults(found);
      setStatusMessage(`「${raw}」に一致するページが見つかりました。`);
      return;
    }

    // Filter public results if searching general keywords
    setExtraResults([]);
    setStatusMessage(`「${raw}」の検索結果を表示しています。`);
  };

  const displayList =
    extraResults.length > 0 ? [...extraResults, ...PUBLIC_RESULTS] : PUBLIC_RESULTS;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Realistic Minimalist Search Header */}
      <header className="border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              setExtraResults([]);
              setStatusMessage('');
              setQuery('星灯製薬 治験');
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            KAGAMI SEARCH
          </a>

          <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2">
            <label htmlFor="kagami-search-input" className="sr-only">
              検索キーワードまたはURLを入力
            </label>
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="kagami-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="キーワードまたはURLを入力"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-full text-slate-900 focus:outline-none focus:border-blue-700"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-medium bg-slate-900 text-white rounded-full hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              検索
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="text-xs text-slate-500 font-mono-tabular">
          {statusMessage || '約 1,420 件の検索結果（0.28 秒）'}
        </div>

        <div className="space-y-7">
          {displayList.map((item) => (
            <article key={item.id} className="max-w-2xl space-y-1">
              <div className="text-xs text-slate-500 font-mono-tabular truncate">
                {item.displayUrl}
              </div>
              {item.targetSite ? (
                <h2>
                  <a
                    href={item.displayUrl}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.targetSite!);
                    }}
                    className="text-lg font-medium text-blue-800 hover:underline cursor-pointer"
                  >
                    {item.title}
                  </a>
                </h2>
              ) : (
                <h2 className="text-lg font-medium text-slate-700">{item.title}</h2>
              )}
              <p className="text-sm text-slate-600 leading-relaxed">{item.snippet}</p>
              {item.unrelatedNote && (
                <p className="text-xs text-slate-400">{item.unrelatedNote}</p>
              )}
            </article>
          ))}
        </div>

        {/* Unrelated Footer Noise */}
        <footer className="border-t border-slate-200 pt-6 mt-12 text-xs text-slate-400 flex flex-wrap gap-4">
          <span>日本 · 東京</span>
          <span>プライバシー</span>
          <span>利用規約</span>
          <span>広告掲載について</span>
        </footer>
      </main>
    </div>
  );
}
