import type { SiteId } from '../../game/types';

interface YodakaBbsSiteProps {
  onNavigate: (site: SiteId) => void;
}

export function YodakaBbsSite({ onNavigate }: YodakaBbsSiteProps) {
  const posts = [
    {
      no: '01',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/10(土) 02:14:09',
      id: 'k8LmP2x',
      body: '1週間監禁で35万〜50万ってマジ？ CMSIのサイト見たら国の認定ついてるし安全なんかね？',
    },
    {
      no: '02',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/10(土) 02:19:41',
      id: 'T9pQm11',
      body: '前スレで話題になってた都内のジェネリック風邪薬の通院モニターは普通に2万だったぞ。やっぱ入院系は単価違うな',
    },
    {
      no: '03',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/10(土) 03:04:12',
      id: 'vB7kLp0',
      body: '俺BMI26で健康食品のすら落とされたわ。痩せてないと通らんのかここ',
    },
    {
      no: '04',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/11(日) 01:02:44',
      id: 'a99RstQ',
      body: '先月MP-02枠で参加したけど普通に快適だったぞ。変なブログ見てビビってる奴多すぎ。あかりんとかいう子のブログ通りホテル並みだったわ。',
    },
    {
      no: '05',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/11(日) 01:18:55',
      id: 'mQ2wEr8',
      body: '>>04 飯どんな感じ？ コンビニ弁当とか？ Wi-Fiは動画見れるくらい速度出る？',
    },
    {
      no: '06',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/11(日) 02:40:10',
      id: 'Z3xCv5n',
      body: '採血何回くらいあるんだろうな。血管細いから毎回看護師にグリグリされて青あざになるの勘弁してほしいんだが',
    },
    {
      no: '07',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/13(火) 23:55:02',
      id: 'p0LkMn4',
      body: 'ここって埼玉の方の研究所だよな？ 最寄り駅から送迎バス出るんか？',
    },
    {
      no: '08',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/15(木) 04:12:33',
      id: 'Qw8As2d',
      body: '関係ないけどさっきから急に寒くなったな。もう冬物出さないと無理だわ',
    },
    {
      no: '09',
      name: 'Matchbox_03',
      date: '2026/10/18(日) 03:45:11',
      id: 'S_REN03',
      body: '騙されるな。工作員が沸いてる。\n俺の弟（佐伯 陽翔、登録番号 MP-03）が10月10日から星灯製薬の第4研究棟に入ったきり帰ってこない。\n10月12日に会社から「本人の意思で深夜に途中退所し、連絡が取れなくなった」と電話が来たが、弟のスマホのGPSは10月12日午前3時10分を最後に第4研究棟の地下で止まったままだ。財布も靴も家に置いていったわけがない。',
    },
    {
      no: '10',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/18(日) 03:51:08',
      id: 'jU6yH4t',
      body: '>>09 釣りならもうちょっとマシな設定考えろよ。警察行けよ警察',
    },
    {
      no: '11',
      name: 'Matchbox_03',
      date: '2026/10/18(日) 03:58:20',
      id: 'S_REN03',
      body: '>>10 警察には届出を出したが「成人の自発的帰宅途中の音信不通」扱いだ。会社が出してきた退所書類の署名は本人の筆跡と微妙に違う。',
    },
    {
      no: '12',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/18(日) 04:01:22',
      id: 'a99RstQ',
      body: '>>09 妄想乙。CMSIの報告書見ろよ、脱落者も事故者もゼロって書いてあんだろ。通報すんぞ。',
    },
    {
      no: '13',
      name: 'Matchbox_03',
      date: '2026/10/18(日) 04:15:50',
      id: 'S_REN03',
      body: '>>12 よく計算してみろ。登録4名で完了2名、継続1名なら「1名」どこへ消えたんだよ。',
    },
    {
      no: '14',
      name: '名無しさん＠深夜の実験台',
      date: '2026/10/25(日) 01:33:14',
      id: 'N8bVc1x',
      body: 'なんか物騒になってきたな…俺は大人しく渋谷の目薬テストにしとくわ',
    },
    {
      no: '15',
      name: '名無しさん＠深夜の実験台',
      date: '2026/11/02(月) 03:20:49',
      id: 'K4jHg9f',
      body: 'そういえば報酬の振り込みって月末締め翌月15日？ 急ぎで金要るんだが',
    },
    {
      no: '16',
      name: '名無しさん＠深夜の実験台',
      date: '2026/11/10(火) 02:11:03',
      id: 'P2oIu7y',
      body: '年末年始の長期入院バイトとかないんかね。実家帰りたくないんだが',
    },
    {
      no: '17',
      name: '通りすがりのあかり',
      date: '2026/11/16(水) 23:50:19',
      id: 'Ph0sphor',
      body: '>>09 佐伯さん、私の祖母（元・研究員の柊紗枝）も去年末の大晦日に不審な死に方をしました。\n会社側は私と同じ名前「あかり」の偽ブログを作って検索結果を埋め尽くしていますが、私は今週、別ルートから第4枠（MP-04）として潜入します。\nもし私が戻らなくなったら、「私が祖母と一番好きだった童話の材料（燐＝マッチ）」の英語で検索してください。私の個人ドメインの出品ページに、見つけた証拠をすべて「誰も買わないゴミデータ」に見せかけて置いておきます。',
    },
    {
      no: '18',
      name: '名無しさん＠深夜の実験台',
      date: '2026/11/17(木) 01:05:38',
      id: 'R5tGb8n',
      body: '>>17 あかりん本人かと思ったら別人で草。厨二病設定流行ってんのかこのスレ',
    },
    {
      no: '19',
      name: '[削除済みレス - 管理人により削除]',
      date: '2026/12/22(火) 02:33:01',
      id: 'DELETED',
      deleted: true,
      body: '[この書き込みは管理者権限により削除されました]',
    },
    {
      no: '20',
      name: 'Matchbox_03',
      date: '2026/12/23(水) 01:12:40',
      id: 'S_REN03',
      body: '>>19 おい、さっき一瞬だけ書き込まれたの見たやついるか！？\n文字化けだらけだったけど、URLの断片と鍵のメモが書いてあったぞ。管理人が30秒で消したが、キャッシュから復元できた部分だけ貼る。\n\n--- [>>19 キャッシュ残骸] ---\nさむい 180びょう きえる 助けて\nurl: https://[燐の英語]-girl.me/matches\n合言葉は「祖母の命日(4桁)」と「私の被験者番号(2桁)」を繋いだ6文字\n※ただし私の番号は MP- の後ろの数字だけ\n-----------------------------',
    },
    {
      no: '21',
      name: '名無しさん＠深夜の実験台',
      date: '2026/12/24(水) 03:44:12',
      id: 'W1qAz9x',
      body: 'クリスマスイブにこんな板見てる奴おる？ 俺はこれから深夜のコンビニ夜勤や',
    },
    {
      no: '22',
      name: '名無しさん＠深夜の実験台',
      date: '2026/12/27(日) 02:18:59',
      id: 'L7kJh3g',
      body: '年末の育毛剤モニター落ちたわ。薄毛じゃないとダメとか言われたんだが',
    },
    {
      no: '23',
      name: '名無しさん＠深夜の実験台',
      date: '2026/12/30(水) 04:01:15',
      id: 'E6rTy2u',
      body: 'このスレまだ伸びてて草。てかスレ番1845って縁起でもねえ番号だな',
    },
    {
      no: '24',
      name: 'Matchbox_03',
      date: '2026/12/31(木) 22:40:05',
      id: 'S_REN03',
      body: '誰か見てる奴がいるなら頼む。俺はIPを焼かれて会社の端末にアクセスできなくなった。\n今日が大晦日だ。年が明ける前に、彼女が売ろうとしていた「売れないマッチ」の中身を解読してくれ。',
    },
  ];

  return (
    <div className="bg-[#18181b] text-stone-200 min-h-screen flex flex-col">
      <main className="flex-1 py-8 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto border border-stone-700 bg-[#222226] p-5 sm:p-8 space-y-6">
          <header className="border-b border-stone-700 pb-4">
            <div className="text-xs font-mono-tabular text-stone-400">
              夜鷹ちゃんねる · 治験・裏バイト情報板 · thread/1845
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-stone-100 mt-1">
              【高額・闇】星灯製薬 第4研究棟『APC-1845』って実際どうなの？ Part.4
            </h1>
          </header>

          <div className="space-y-3.5">
            {posts.map((post) => (
              <article
                key={post.no}
                className={`p-4 border text-sm leading-relaxed ${
                  post.deleted
                    ? 'border-red-900/60 bg-red-950/20 text-red-300/80'
                    : 'border-stone-700/70 bg-[#1c1c20] text-stone-300'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-stone-400 mb-2">
                  <span className="font-bold text-stone-200">{post.no}</span>
                  <span>:</span>
                  <span className="text-emerald-400">{post.name}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>ID:{post.id}</span>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                  {post.body}
                </pre>
              </article>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-stone-800 bg-[#141417]">
        <div className="max-w-4xl mx-auto px-6 py-4 text-xs text-stone-500 flex justify-between">
          <span>夜鷹ちゃんねる 匿名掲示板システム</span>
          <a
            href="#/search"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('search');
            }}
            className="text-stone-300 hover:underline"
          >
            KAGAMI検索へ戻る
          </a>
        </div>
      </footer>
    </div>
  );
}
