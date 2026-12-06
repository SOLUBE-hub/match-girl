import { useState, type FormEvent } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { ENDING_TEXTS } from '../../game/data';
import { verifyBlogLock } from '../../game/rules';
import type { SiteId } from '../../game/types';

interface PhosphorBlogSiteProps {
  blogUnlocked: boolean;
  trueEndCleared: boolean;
  onUnlockBlog: () => void;
  onNavigate: (site: SiteId) => void;
}

export function PhosphorBlogSite({
  blogUnlocked,
  trueEndCleared,
  onUnlockBlog,
  onNavigate,
}: PhosphorBlogSiteProps) {
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState('');

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (verifyBlogLock(passInput)) {
      setPassError('');
      onUnlockBlog();
    } else {
      setPassError('合言葉が一致しません。');
    }
  };

  return (
    <div className="bg-[#f7f4ed] text-stone-900 min-h-screen flex flex-col font-serif-editorial">
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10 space-y-10">
        <header className="border-b border-stone-300 pb-6">
          <p className="text-xs font-mono-tabular text-stone-500">
            phosphor-girl.me/matches · phosphor_girl
          </p>
          <h1 className="text-3xl font-bold text-stone-900 mt-2">燐寸箱の隅っこ</h1>
          <p className="text-sm text-stone-600 mt-1">
            誰も買わない古いデータと、おばあちゃんの思い出を置いています。
          </p>
        </header>

        {trueEndCleared && (
          <section className="bg-emerald-50 border border-emerald-300 p-6 space-y-3">
            <div className="text-xs font-mono-tabular text-emerald-800">
              2027年1月14日 · 更新済み
            </div>
            <h2 className="text-xl font-bold text-emerald-950">
              夜明けのあとで（本当にありがとうございました）
            </h2>
            <p className="text-sm text-emerald-900 leading-relaxed">
              {ENDING_TEXTS.TRUE.epilogueBody}
            </p>
          </section>
        )}

        {/* Diary Entries (with unrelated everyday posts) */}
        <section className="space-y-6">
          <h2 className="text-lg font-bold text-stone-800 border-b border-stone-300 pb-2">
            日記一覧
          </h2>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年12月28日 03:18</div>
            <h3 className="text-lg font-bold text-stone-900">タイトルなし</h3>
            <p className="text-sm leading-relaxed text-stone-700 font-mono-tabular">
              わたしの なまえは あかり / ここは ふゆの そとより さむいのに せんせいは あったかいでしょうって いう / １８０びょうだけ てつの すとーぶの まえに すわれる / でも ひが きえると また まっくらで つめたい べっど / おねがい つぎの ばしょへ きて わたしの きおくを みて
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年12月15日 02:45</div>
            <h3 className="text-lg font-bold text-stone-900">地下2階で見たもの（緊急下書き公開）</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              もう時間がない。さっき夜間警備の隙を突いて地下2階のデータ室に入った。見てしまった。佐伯陽翔さん（MP-03）は退所なんてしていない。10月12日に低温実験中の光刺激処置で亡くなっていた。しかも『M.A.T.C.H.』は緩和ケアの薬じゃない。「幸福な幻影で不都合な記憶を焼き切る薬」だった。盗み出した生データは、下の『売れないマッチ』に100円の無意味な素材データのフリをして分割アップロードした。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年11月15日</div>
            <h3 className="text-lg font-bold text-stone-900">おばあちゃんの遺品と「1845」</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              去年（2025年）の大晦日、12月31日に急死したおばあちゃん（柊紗枝）。整理していたら、星灯製薬の古いノートが出てきた。表紙に何度も書かれていたのは『APC-1845』。おばあちゃんが小さい頃によく読み聞かせてくれた『マッチ売りの少女』が発表された年と同じ数字だ。「灯里、あの子はね、自分の身を守るためじゃなくて、本当に大切なものを『思い出す』ためにマッチを擦ったのよ」っておばあちゃんは言ってた。12月31日に何が起きたのか、自分の目で確かめてくる。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年11月09日</div>
            <h3 className="text-lg font-bold text-stone-900">冬の洗濯物が乾かない</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              アパートの北向きベランダは11月に入ると午後2時で完全に日陰になる。厚手のパーカーだけ毎回生乾きになるので、昨日コインランドリーの乾燥機に300円溶かした。早く春になってほしい。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年11月03日</div>
            <h3 className="text-lg font-bold text-stone-900">喫茶店のシナモントースト</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              美大の近くの古い純喫茶で初めてシナモントーストを頼んでみた。厚切りの食パンにバターがじゅわっと染みてて、課題の締め切り前なのに思わず長居してしまった。次はブレンドも頼もう。
            </p>
          </article>

          <article className="bg-white border border-stone-300 p-6 space-y-2">
            <div className="text-xs font-mono-tabular text-stone-500">2026年10月28日</div>
            <h3 className="text-lg font-bold text-stone-900">制作課題の色彩構成が決まらない</h3>
            <p className="text-sm leading-relaxed text-stone-700">
              教授に「画面の明度差が単調すぎる」と指摘された。確かに、温かい色の中に冷たい影を混ぜないと光って引き立たない。週末までにエスキース3案出し直し。
            </p>
          </article>
        </section>

        {/* Locked Shelf */}
        <section className="bg-white border border-stone-300 p-6 sm:p-8 space-y-5 font-sans">
          <div className="flex items-center justify-between gap-3 border-b border-stone-200 pb-4">
            <div>
              <h2 className="text-lg font-bold text-stone-900">
                非公開出品棚
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                自作デジタル素材アーカイブ
              </p>
            </div>
            {blogUnlocked ? (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <Unlock className="w-4 h-4" aria-hidden="true" />
                <span>解除済み</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500">
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>閲覧制限</span>
              </span>
            )}
          </div>

          {!blogUnlocked ? (
            <form onSubmit={handleUnlock} className="space-y-3 max-w-md">
              <label htmlFor="blog-unlock-input" className="block text-xs font-medium text-stone-700">
                パスワードを入力
              </label>
              <div className="flex gap-2">
                <input
                  id="blog-unlock-input"
                  type="text"
                  value={passInput}
                  onChange={(e) => setPassInput(e.target.value)}
                  placeholder="パスワード"
                  className="flex-1 min-w-0 px-3 py-2 text-sm font-mono-tabular border border-stone-300 bg-stone-50 text-stone-900 focus:outline-none focus:border-stone-700"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold bg-stone-900 text-white hover:bg-stone-700 cursor-pointer whitespace-nowrap"
                >
                  送信
                </button>
              </div>
              {passError && <p className="text-xs text-red-600">{passError}</p>}
            </form>
          ) : (
            <div className="space-y-4">
              {/* Unrelated Art Asset */}
              <div className="p-4 border border-stone-200 bg-stone-50 space-y-1">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>素材A：cafe_cup_icon_16px.png</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <p className="text-xs text-stone-600">
                  Web課題用に描いたコーヒーカップのドット絵アイコン。背景透過PNG。
                </p>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-50 space-y-2">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>出品01：match_01_warmth.png</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <p className="text-xs text-stone-700">
                  「並んだASCII文字コードを読んで。そこが私に繋がる『覗き窓』の場所。」
                </p>
                <pre className="p-2.5 bg-stone-900 text-amber-200 text-xs font-mono-tabular overflow-x-auto">
                  Palette_Raw: [47, 109, 111, 110, 105, 116, 111, 114, 47, 77, 80, 45, 48, 52]
                </pre>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-50 space-y-2">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>出品02：match_02_feast.txt</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <pre className="p-3 bg-stone-900 text-stone-100 text-xs font-mono-tabular leading-relaxed overflow-x-auto">
{`[Log_Access_Memo]
1行目：P いらないものばかり
2行目：H ひとりぼっちの夜
3行目：O おばあちゃんの声
4行目：S さむくてふるえる指
5行目：P ぴかぴかの嘘の部屋
6行目：H ほんとうのことは地下に
7行目：O おわりが近づいている
8行目：R れいどちかくの氷の部屋
※システムログイン認証キーは「左端の頭文字を上から順に」`}
                </pre>
              </div>

              {/* Unrelated Art Asset 2 */}
              <div className="p-4 border border-stone-200 bg-stone-50 space-y-1">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>素材B：winter_paper_texture_pack.zip</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <p className="text-xs text-stone-600">
                  画用紙のスキャンテクスチャ3枚セット（300dpi / グレースケール）。
                </p>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-50 space-y-2">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>出品03：match_03_starlight.csv</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <pre className="p-3 bg-stone-900 text-cyan-200 text-xs font-mono-tabular leading-relaxed overflow-x-auto">
{`index,label,value_code,note
01,year_anchor,1845,公式発表の数字を見ろ
02,cipher_A,19,A=1 B=2 C=3 ... Z=26
03,cipher_B,20,一番最初の幻影で私を温める「鉄の＿＿＿」
04,cipher_C,15,英語5文字
05,cipher_D,22,
06,cipher_E,05,
07,subject_no,04,私の番号`}
                </pre>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-50 space-y-1.5">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>出品04：match_04_voice.log</span>
                  <span>100円 · 購入数 0</span>
                </div>
                <p className="text-xs font-mono-tabular text-stone-700 leading-relaxed">
                  [00:08]「……あれ？ おばあちゃん……？ なんで、死んだはずなのに……」
                  <br />
                  [00:14]『――大丈夫よ、灯里。もうすぐ温かくなるからね――』
                  <br />
                  [00:24]（180秒タイムアウト警報音：ピーーーッ）
                </p>
              </div>

              <div className="p-4 border border-stone-200 bg-stone-100 space-y-2">
                <div className="flex justify-between text-xs font-mono-tabular text-stone-500">
                  <span>出品05：bundle_05_dawn.enc</span>
                  <span>{trueEndCleared ? 'OPENED' : 'LOCKED'}</span>
                </div>
                <p className="text-xs text-stone-600">
                  {trueEndCleared
                    ? ENDING_TEXTS.TRUE.epilogueBody
                    : 'ファイルが暗号化されています。'}
                </p>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-stone-300 bg-white font-sans">
        <div className="max-w-4xl mx-auto px-6 py-4 text-xs text-stone-500 flex justify-between">
          <span>燐寸箱の隅っこ</span>
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('search');
            }}
            className="text-stone-700 hover:underline"
          >
            KAGAMI検索へ戻る
          </a>
        </div>
      </footer>
    </div>
  );
}
