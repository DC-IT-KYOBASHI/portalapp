import { Link } from 'react-router-dom'
import BackToHomeButton from '../../components/BackToHomeButton'
import { APP_CONFIG } from '../../config'

interface QuickGuideItem {
  id: string
  need: string
  icon: string
  appName: string
  badge?: string
}

interface AppGuideSection {
  id: string
  icon: string
  title: string
  audienceTag?: string
  summary: string
  route?: string
  externalHref?: string
  actionLabel?: string
  steps?: string[]
  points?: string[]
  note?: {
    title: string
    body: string
  }
  screenshot: string
  screenshotAlt: string
  caption: string
}

const baseManualImg = (file: string) => `${import.meta.env.BASE_URL}manual/${file}`

const quickGuides: QuickGuideItem[] = [
  { id: 'weather', need: '今日の天気・気圧・警報を確認したい', icon: '⛅', appName: 'お天気・気圧・防災情報' },
  { id: 'pomodoro', need: '時間を区切って集中して作業したい', icon: '🍅', appName: 'ポモドーロタイマー' },
  { id: 'prompts', need: 'AI（ChatGPT・Gemini等）への聞き方を探したい', icon: '🤖', appName: 'AIプロンプト逆引き辞典' },
  { id: 'certifications', need: '資格の公式サイトや無料過去問を探したい', icon: '🎓', appName: '資格学習ナビ' },
  { id: 'portfolios', need: '事業所のみんなが作った作品を見てみたい', icon: '💼', appName: 'ポートフォリオ一覧' },
  { id: 'airregi', need: 'エアレジの売上CSVを1つにまとめたい', icon: '🧾', appName: 'エアレジCSV統合', badge: '経理・コンビニ担当向け' },
  { id: 'feedback', need: '不具合を見つけた／改善アイデアを送りたい', icon: '📮', appName: '不具合報告・ご要望' },
  { id: 'changelog', need: '最近のアップデート内容を知りたい', icon: '📝', appName: '更新履歴' },
]

const appGuides: AppGuideSection[] = [
  {
    id: 'weather',
    icon: '⛅',
    title: 'お天気・気圧・防災情報',
    summary:
      '気象庁の公式情報をもとに、大阪市の今の気温・気圧・湿度・風、出ている警報や注意報、これからの時間別・週間天気を確認できます。体調管理や通勤前のチェックに便利です。',
    route: '/weather',
    actionLabel: 'お天気・防災ページを開く',
    points: [
      'ホーム画面の上部にあるミニ天気欄を見るだけでも、気温・気圧・警報の有無がひと目で分かります。',
      'ミニ天気欄の「詳細 →」またはカードを押すと、時間ごとの天気や週間予報まで詳しく確認できます。',
    ],
    screenshot: '03_weather.png',
    screenshotAlt: 'お天気・気圧・防災情報ページの画面',
    caption: '大阪市の今の天気・気圧・警報／注意報・週間予報をまとめて確認できます',
  },
  {
    id: 'pomodoro',
    icon: '🍅',
    title: 'ポモドーロタイマー',
    summary:
      '「25分集中して5分休む」のように時間を区切って取り組める作業タイマーです。複数の予定を並べて管理できるので、訓練課題や模擬業務の時間管理に役立ちます。',
    route: '/pomodoro',
    actionLabel: 'ポモドーロタイマーを開く',
    steps: [
      '右上の「+ 追加」ボタンを押して、作業カードを増やします（不要なカードは「✕」で消せます）。',
      '作業名を入力し、時間を変えたいときは「⚙」ボタンから作業時間・休憩時間（分）を調整します。',
      '「START」でカウント開始、終了するとお知らせが出ます。「RESET」で元の時間に戻せます。',
    ],
    note: {
      title: '🔒 入力した作業内容の保存について',
      body: '作業名や時間設定は、今お使いのパソコン／スマホのブラウザの中にだけ保存されます（外へ送信されません）。別のパソコンやシークレットウィンドウでは引き継がれません。',
    },
    screenshot: '04_pomodoro.png',
    screenshotAlt: 'ポモドーロタイマーの画面',
    caption: '複数の作業カードを並べて管理できる集中タイマー',
  },
  {
    id: 'prompts',
    icon: '🤖',
    title: 'AIプロンプト逆引き辞典',
    summary:
      'ChatGPT や Gemini などのAIに「どうお願いすればいいか」をまとめたお手本集です。やりたいことから探して、ワンクリックでコピーしてそのまま使えます。',
    route: '/prompts',
    actionLabel: 'AIプロンプト逆引き辞典を開く',
    steps: [
      '左のカテゴリ（文章作成・コーディング等）を選ぶか、上の検索欄にキーワードを入れて探します。',
      '使いたいカードをクリックすると、目的・そのまま使える文章・コツの画面が開きます。',
      'コピーボタンを押して ChatGPT や Gemini などの入力欄に貼り付け、`[〇〇]` の部分を自分の内容に書き換えて送信します。',
    ],
    screenshot: '05_prompts.png',
    screenshotAlt: 'AIプロンプト逆引き辞典の画面',
    caption: 'カテゴリや検索欄から目的に合うAIへの指示文を探せます',
  },
  {
    id: 'certifications',
    icon: '🎓',
    title: '資格学習ナビ',
    summary:
      'ITパスポート・基本情報技術者・日商簿記・MOS・Python3認定試験・G検定・DS検定などについて、公式サイト・受験申し込み先・無料で使える過去問サイトを1画面にまとめています。',
    route: '/certifications',
    actionLabel: '資格学習ナビを開く',
    steps: [
      '左の分野（IPA・情報処理、オフィス・事務・会計 など）または上の検索欄で資格を探します。',
      'カードの「🏛️ 公式概要ページ」「📝 受験申し込み案内」「📚 無料学習・過去問サイト」を押すと新しいタブで開きます。',
      '画面上部の「📅 〇年〇月〇日時点の情報です」を確認し、最新の受験料・日程は必ず公式ページでもご確認ください。',
    ],
    screenshot: '06_certifications.png',
    screenshotAlt: '資格学習ナビの画面',
    caption: '各資格の公式ページ・申込先・無料過去問サイトへそのまま移動できます',
  },
  {
    id: 'portfolios',
    icon: '💼',
    title: 'ポートフォリオ一覧',
    summary:
      '事業所で制作したWebアプリやWebサイトなどの作品を、トップ画面の画像・紹介文・リンク付きで紹介しています。学習の参考や成果物の紹介にぜひご覧ください。',
    route: '/portfolios',
    actionLabel: 'ポートフォリオ一覧を開く',
    points: [
      '上の検索欄に作品名・制作者名・使用技術（React、PHP など）を入れるとすぐに見つかります。',
      '各カードの「🌐 公開サイトを見る」や「🐙 GitHubを見る」から実際の作品を確認できます。',
      '自分の作品を載せたいときは、「作品名」「表示してほしいニックネーム（本名不可）」「公開URL」を添えてシステム情報部または支援員へご相談ください。',
    ],
    screenshot: '07_portfolios.png',
    screenshotAlt: 'ポートフォリオ一覧の画面',
    caption: '事業所で制作されたポートフォリオ作品を画像付きで紹介しています',
  },
  {
    id: 'airregi',
    icon: '🧾',
    title: 'エアレジCSV統合',
    audienceTag: '経理・オフィスコンビニ担当向け',
    summary:
      'エアレジから出した日ごとの売上CSVファイル（最大12ファイル）を、まとめて1つの日別CSVに変換する業務ツールです。※一般の訓練では使わなくて大丈夫です。',
    externalHref: `${import.meta.env.BASE_URL}airregi-csv/index.html`,
    actionLabel: 'エアレジCSV統合を開く（新しいタブ）',
    steps: [
      'ホームまたはメニューから「🧾 エアレジCSV統合」を開きます（新しいタブで開きます）。',
      '画面のファイル選択エリアに、まとめたい単日CSVファイルをドラッグ＆ドロップ（または選択）します。',
      '画面に表示された集計結果を確認し、「CSVを保存」ボタンを押してダウンロードします。',
      '終わったら左上の「← ポータルトップへ戻る」からホーム画面へ戻れます。',
    ],
    note: {
      title: '🛡️ 安心設計（パソコンの中だけで処理）',
      body: '選んだCSVファイルの中身は、お使いのパソコンのブラウザ内だけで変換されます。インターネット上へ送信されたり、サーバーへ保存されたりすることは一切ありません。',
    },
    screenshot: '08_airregi_csv.png',
    screenshotAlt: 'エアレジCSV統合ツールの画面',
    caption: '選んだCSVをパソコンの中だけで安全に1ファイルへまとめられます',
  },
  {
    id: 'feedback',
    icon: '📮',
    title: '不具合報告・ご要望',
    summary:
      '「ボタンが動かない」「表示が崩れている」といった不具合の連絡や、「こんな機能があると嬉しい」というご要望をシステム情報部へ直接送れるフォームです。',
    route: '/feedback',
    actionLabel: '不具合報告・ご要望を開く',
    steps: [
      '「🐛 不具合の報告」または「💡 機能のご要望」のどちらかを選びます。',
      '件名（タイトル）と詳しい内容を入力し、「システム情報部へ送信する」を押します。',
    ],
    note: {
      title: '📝 送信時のお願い',
      body: 'お名前・連絡先・パスワードなどの個人情報や機密情報は書かずに送信してください。送られた内容はシステム情報部が確認します。',
    },
    screenshot: '09_feedback.png',
    screenshotAlt: '不具合報告・ご要望フォームの画面',
    caption: '不具合の連絡や新機能のアイデアを気軽に送れます',
  },
  {
    id: 'changelog',
    icon: '📝',
    title: '更新履歴',
    summary:
      'ポータルサイトに新しく追加された機能や改善内容を、バージョンごとに新しい順で確認できます。右上のメニュー（☰）からいつでも開けます。',
    route: '/changelog',
    actionLabel: '更新履歴を開く',
    screenshot: '10_changelog.png',
    screenshotAlt: '更新履歴ページの画面',
    caption: 'いつ何が新しくなったかを新しい順で確認できます',
  },
]

const faqItems = [
  {
    q: '「内部NW専用」と赤い枠が付いたボタンを押したら「アクセスできません（403）」と出ました',
    a: '「内部NW専用」と書かれたボタンは、事業所の支援員・システム情報部だけが使う管理画面への入口です。一般の利用では使わないため、ブラウザの「戻る」ボタンで元の画面へ戻ってください。',
  },
  {
    q: '画面の表示が古いままだったり、修正が反映されていないように見えます',
    a: 'ブラウザに古い画面データが残っていることがあります。パソコンの場合はキーボードの「Ctrl」キーを押しながら「F5」キーを押してください（Macは Command + Shift + R、スマホは画面を下に引っ張って再読み込み）。',
  },
  {
    q: '画面の上部に「サーバーとの通信に失敗したため、アプリ内蔵の標準データを表示しています」と出ました',
    a: 'サーバーが一時的に混雑しているときやメンテナンス中でも閲覧できるよう、標準データを自動で表示する安心機能です。そのまま閲覧して問題ありません（少し時間をおいて再読み込みすると最新情報に戻ります）。',
  },
  {
    q: '自分のポートフォリオを載せたいときや、使い方が分からないときはどうすればいいですか？',
    a: 'ポータル内の「📮 不具合報告・ご要望」フォームから送るか、事業所のシステム情報部メンバー・支援員までお気軽にお声がけください。',
  },
]

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export default function UserManual() {
  return (
    <div className="w-full animation-fade-in pb-12 space-y-10">
      {/* ヘッダー */}
      <div className="space-y-5">
        <BackToHomeButton className="mb-2" />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
              📘 使い方マニュアル
            </h1>
            <p className="opacity-75 mt-2 leading-relaxed">
              {APP_CONFIG.PORTAL_NAME}（{APP_CONFIG.VERSION}）の使い方を、実際の画面付きでわかりやすくまとめています。アカウント登録やログインは不要です。
            </p>
            <p className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-500/10 border border-slate-500/20 opacity-85 mt-3">
              <span aria-hidden="true">📅</span>
              <span>
                2026年12月1日時点の内容です（機能の追加・改善にあわせて、画面や内容は随時更新されます）
              </span>
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20 w-fit shrink-0">
            利用者向け・ログイン不要
          </span>
        </div>

        {/* やりたいことから探す（早見表） */}
        <nav
          aria-label="やりたいことから探す早見表"
          className="glass-panel rounded-3xl p-5 sm:p-6 border border-white/40 dark:border-white/10 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="text-sm font-black tracking-tight">🧭 やりたいことから探す（クリックで説明へ移動）</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => scrollToSection('manual-basics')}
                className="px-3 py-1 rounded-xl text-xs font-bold bg-blue-500/10 text-blue-700 dark:text-blue-300 hover:bg-blue-500/20 transition-colors"
              >
                ✨ まず基本操作を見る
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('manual-faq')}
                className="px-3 py-1 rounded-xl text-xs font-bold bg-black/5 dark:bg-white/10 hover:bg-blue-500/15 transition-colors"
              >
                ❓ 困ったとき（FAQ）
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {quickGuides.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(`manual-${item.id}`)}
                className="text-left p-3 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-blue-500/10 border border-transparent hover:border-blue-500/20 transition-colors flex items-center justify-between gap-3 group"
              >
                <span className="text-xs sm:text-sm opacity-85 leading-snug">{item.need}</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-300 shrink-0">
                  <span aria-hidden="true">{item.icon}</span>
                  <span>{item.appName}</span>
                  {item.badge && (
                    <span className="hidden sm:inline text-[10px] px-1.5 py-0.5 rounded bg-orange-500/15 text-orange-700 dark:text-orange-300">
                      担当用
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* セクション1：基本構成と共通操作 */}
      <section
        id="manual-basics"
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-white/10 space-y-6 scroll-mt-6"
      >
        <div>
          <h2 className="text-2xl font-black tracking-tight mb-2">1. 画面の見方と基本操作</h2>
          <p className="text-sm opacity-80 leading-relaxed">
            パソコンでもスマートフォンでも同じURLから使えます。よく使う方はブラウザの「お気に入り（ブックマーク）」へ登録しておくとすぐ開けます。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <figure className="space-y-2">
            <img
              src={baseManualImg('01_home.png')}
              alt="ポータルホーム画面"
              width={1280}
              height={800}
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto rounded-2xl border border-black/10 dark:border-white/15 shadow-sm bg-white"
            />
            <figcaption className="text-xs opacity-65 text-center">
              ポータルホーム画面（上の天気欄と各アプリのカードが並んでいます）
            </figcaption>
          </figure>

          <figure className="space-y-2">
            <img
              src={baseManualImg('02_menu.png')}
              alt="ヘッダーメニューを開いた状態"
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-2xl border border-black/10 dark:border-white/15 shadow-sm bg-white"
            />
            <figcaption className="text-xs opacity-65 text-center">
              右上の「☰」ボタンを押すと、すべての画面へすぐ移動できます
            </figcaption>
          </figure>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <li className="p-4 rounded-2xl bg-black/5 dark:bg-white/5">
            <strong className="block mb-1">✨ タイトルを押すとホームに戻る</strong>
            <span className="opacity-80">左上の「DCITエキスパート京橋オフィス アプリ集」を押すと、いつでもトップ画面へ戻れます。</span>
          </li>
          <li className="p-4 rounded-2xl bg-black/5 dark:bg-white/5">
            <strong className="block mb-1">🌙 / ☀️ 画面の明るさ（ダークモード）切替</strong>
            <span className="opacity-80">目が疲れにくい暗い画面（ダークモード）と明るい画面をワンクリックで切り替えられます。</span>
          </li>
          <li className="p-4 rounded-2xl bg-black/5 dark:bg-white/5">
            <strong className="block mb-1">☰ メニューから全画面へジャンプ</strong>
            <span className="opacity-80">ホーム画面に戻らなくても、メニューから別のアプリや「📝 更新履歴」へ直接移動できます。</span>
          </li>
          <li className="p-4 rounded-2xl bg-black/5 dark:bg-white/5">
            <strong className="block mb-1">← ホームに戻る ／ 右下の ↑ ボタン</strong>
            <span className="opacity-80">各画面の左上からホームへ戻れます。ページを下にスクロールすると、右下に一番上へ戻るボタンが出ます。</span>
          </li>
        </ul>
      </section>

      {/* セクション2：各アプリの使い方 */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black tracking-tight pl-2">2. 各アプリの使い方</h2>

        {appGuides.map((sec) => (
          <article
            key={sec.id}
            id={`manual-${sec.id}`}
            className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-white/10 space-y-5 scroll-mt-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-xl font-black flex items-center gap-2.5">
                  <span aria-hidden="true" className="text-2xl">
                    {sec.icon}
                  </span>
                  <span>{sec.title}</span>
                </h3>
                {sec.audienceTag && (
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-700 dark:text-orange-300 border border-orange-500/20">
                    {sec.audienceTag}
                  </span>
                )}
              </div>
              {sec.route && sec.actionLabel && (
                <Link
                  to={sec.route}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-300 hover:bg-blue-500/20 border border-blue-500/20 transition-colors w-fit shrink-0"
                >
                  {sec.actionLabel} →
                </Link>
              )}
              {sec.externalHref && sec.actionLabel && (
                <a
                  href={sec.externalHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-orange-500/10 text-orange-700 dark:text-orange-300 hover:bg-orange-500/20 border border-orange-500/20 transition-colors w-fit shrink-0"
                >
                  {sec.actionLabel} ↗
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm opacity-85 leading-relaxed">{sec.summary}</p>

                {sec.steps && (
                  <ol className="space-y-2.5 text-sm">
                    {sec.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-300 text-xs font-black shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="opacity-85 leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                )}

                {sec.points && (
                  <ul className="space-y-2 text-sm list-disc pl-5 opacity-85 leading-relaxed">
                    {sec.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                )}

                {sec.note && (
                  <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-xs leading-relaxed space-y-1">
                    <p className="font-bold text-teal-800 dark:text-teal-300">{sec.note.title}</p>
                    <p className="opacity-85">{sec.note.body}</p>
                  </div>
                )}
              </div>

              <figure className="lg:col-span-7 space-y-2">
                <img
                  src={baseManualImg(sec.screenshot)}
                  alt={sec.screenshotAlt}
                  width={1280}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto rounded-2xl border border-black/10 dark:border-white/15 shadow-sm bg-white"
                />
                <figcaption className="text-xs opacity-65 text-center">{sec.caption}</figcaption>
              </figure>
            </div>
          </article>
        ))}
      </div>

      {/* セクション3：よくある質問（FAQ） */}
      <section
        id="manual-faq"
        aria-labelledby="manual-faq-heading"
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-white/10 space-y-4 scroll-mt-6"
      >
        <h2 id="manual-faq-heading" className="text-2xl font-black tracking-tight">
          3. 困ったとき・よくある質問（FAQ）
        </h2>
        <div className="space-y-3">
          {faqItems.map((item, idx) => (
            <details
              key={idx}
              className="group rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 overflow-hidden"
            >
              <summary className="list-none cursor-pointer p-4 font-bold text-sm flex items-center gap-2.5 select-none hover:bg-black/5 dark:hover:bg-white/5 transition-colors [&::-webkit-details-marker]:hidden">
                <span
                  aria-hidden="true"
                  className="inline-block text-xs text-blue-600 dark:text-blue-400 transition-transform motion-reduce:transition-none group-open:rotate-90 shrink-0"
                >
                  ▶
                </span>
                <span>{item.q}</span>
              </summary>
              <div className="px-4 pb-4 pl-9 text-sm opacity-85 leading-relaxed">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
