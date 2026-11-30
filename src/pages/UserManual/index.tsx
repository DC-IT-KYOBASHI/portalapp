import { Link } from 'react-router-dom'
import BackToHomeButton from '../../components/BackToHomeButton'
import { APP_CONFIG } from '../../config'

interface AppGuideSection {
  id: string
  icon: string
  title: string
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

const appGuides: AppGuideSection[] = [
  {
    id: 'weather',
    icon: '⛅',
    title: 'お天気・気圧・防災情報',
    summary:
      '気象庁の公式オープンデータをもとに、大阪市の現在気温・気圧・湿度・風向風速、発令中の警報／注意報、時間別・週間天気予報を確認できます。体調管理や通勤時の確認に役立ちます。',
    route: '/weather',
    actionLabel: 'お天気・防災ページを開く',
    points: [
      'ホーム上部のミニウィジェットから最新の気温・気圧・警報有無をひと目で確認できます。',
      'ウィジェットをクリックすると詳細な実況・警報／注意報・週間予報画面へ移動します。',
    ],
    screenshot: '03_weather.png',
    screenshotAlt: 'お天気・気圧・防災情報ページの画面',
    caption: '大阪市のリアルタイム気象情報・警報／注意報・週間予報',
  },
  {
    id: 'pomodoro',
    icon: '🍅',
    title: 'ポモドーロタイマー',
    summary:
      '「25分集中＋5分休憩」などのポモドーロ・テクニックを使って、複数タスクを並行管理できる作業タイマーです。就労訓練の模擬業務やタイムマネジメントに活用できます。',
    route: '/pomodoro',
    actionLabel: 'ポモドーロタイマーを開く',
    steps: [
      '画面上部の「+ 追加」ボタンから新しいタスクカードを追加します。',
      'タスク名を入力し、必要に応じて「⚙」ボタンから作業時間・休憩時間（分）を変更します。',
      '「START」で計測開始、終了時はアラートでお知らせします。「RESET」で初期時間へ戻せます。',
    ],
    note: {
      title: '🔒 データの保存先について',
      body: 'タスク名や時間設定は、ご利用中の端末ブラウザ内（localStorage）にのみ保存され、外部サーバーへ送信されることはありません。',
    },
    screenshot: '04_pomodoro.png',
    screenshotAlt: 'ポモドーロタイマーの画面',
    caption: '複数タスクを並行管理できるポモドーロタイマー',
  },
  {
    id: 'prompts',
    icon: '🤖',
    title: 'AIプロンプト逆引き辞典',
    summary:
      'ChatGPT や Gemini などの生成AIへ効果的に指示を出すためのプロンプト集です。「やりたいこと」から検索し、ワンクリックでコピーして活用できます。',
    route: '/prompts',
    actionLabel: 'AIプロンプト逆引き辞典を開く',
    steps: [
      '左側のカテゴリ（文章作成・コーディング・アイデア出し等）または検索欄にキーワードを入力して絞り込みます。',
      '気になるカードをクリックすると、目的・プロンプト本文・解説の詳細画面が開きます。',
      'コピーボタンで本文をコピーし、お使いの生成AIチャットへ貼り付けて利用してください。',
    ],
    screenshot: '05_prompts.png',
    screenshotAlt: 'AIプロンプト逆引き辞典の画面',
    caption: 'カテゴリ絞り込み・キーワード検索に対応したプロンプト辞典',
  },
  {
    id: 'certifications',
    icon: '🎓',
    title: '資格学習ナビ',
    summary:
      'ITパスポート・基本情報技術者・日商簿記・MOS・Python3認定試験・G検定・DS検定などの公式概要ページ、受験申し込みページ、無料過去問・学習サイトを一覧でまとめています。',
    route: '/certifications',
    actionLabel: '資格学習ナビを開く',
    points: [
      'ページ上部に「📅 YYYY年M月D日時点の情報です」と情報基準日が表示されます。最新の受験料・試験要項は必ず各資格の公式概要ページもあわせてご確認ください。',
      'カード内の「🏛️ 公式概要」「📝 受験申し込み案内」「📚 無料学習・過去問サイト」ボタンから別タブで直接開けます。',
    ],
    screenshot: '06_certifications.png',
    screenshotAlt: '資格学習ナビの画面',
    caption: '分野別絞り込みと公式・申込・無料過去問サイトへのダイレクトリンク',
  },
  {
    id: 'portfolios',
    icon: '💼',
    title: 'ポートフォリオ一覧',
    summary:
      '事業所で制作したWebアプリやWebサイトなどのポートフォリオ作品を、サムネイル画像・概要・リンク付きで紹介しています。',
    route: '/portfolios',
    actionLabel: 'ポートフォリオ一覧を開く',
    points: [
      '検索欄に作品タイトル・制作者名・使用技術（React、PHP 等）を入力するとリアルタイムに絞り込めます。',
      '各カードの「🌐 公開サイトを見る」「🐙 GitHubを見る」ボタンから作品を確認できます。',
      'ご自身の作品を掲載したい場合は、ニックネーム／イニシャル表記の希望と公開URLを添えてシステム情報部または支援員までご相談ください。',
    ],
    screenshot: '07_portfolios.png',
    screenshotAlt: 'ポートフォリオ一覧の画面',
    caption: 'サムネイル・公開サイト・GitHubリンク付きのポートフォリオ紹介画面',
  },
  {
    id: 'airregi',
    icon: '🧾',
    title: 'エアレジCSV統合（経理・オフィスコンビニ用）',
    summary:
      '経理部・オフィスコンビニ業務向けに、エアレジから出力した複数の単日売上CSV（最大12ファイル）を日別統合CSVへ自動変換する専用ツールです。',
    externalHref: `${import.meta.env.BASE_URL}airregi-csv/index.html`,
    actionLabel: 'エアレジCSV統合を開く（新しいタブ）',
    steps: [
      'ホームまたはメニューから「🧾 エアレジCSV統合」を開きます（新しいタブで起動します）。',
      'ファイル選択エリアへ単日売上CSVをドラッグ＆ドロップ（または選択）します。',
      'プレビュー集計を確認し、「CSVを保存」ボタンから統合済みファイルをダウンロードします。',
      '作業終了後は左上の「← ポータルトップへ戻る」からホームへ戻れます。',
    ],
    note: {
      title: '🛡️ プライバシー保護（ブラウザ内完結）',
      body: '選択したCSVデータはブラウザのメモリ内だけで処理され、外部サーバーへの送信やブラウザ保存は一切行われません。',
    },
    screenshot: '08_airregi_csv.png',
    screenshotAlt: 'エアレジCSV統合ツールの画面',
    caption: 'ブラウザ内のみで完結するエアレジ売上CSV統合ツール',
  },
  {
    id: 'feedback',
    icon: '📮',
    title: '不具合報告・ご要望',
    summary:
      'アプリの不具合を見つけた場合や「こんな機能が欲しい」というアイデアがある場合に、システム情報部へ直接送信できるフォームです。',
    route: '/feedback',
    actionLabel: '不具合報告・ご要望を開く',
    steps: [
      '「🐛 不具合の報告」または「💡 機能のご要望」を選択します。',
      '件名（タイトル）と詳細内容を入力し、「システム情報部へ送信する」をクリックします。',
    ],
    screenshot: '09_feedback.png',
    screenshotAlt: '不具合報告・ご要望フォームの画面',
    caption: '不具合や改善要望をシステム情報部へ直接送れるフォーム',
  },
  {
    id: 'changelog',
    icon: '📝',
    title: '更新履歴',
    summary:
      'ポータルサイトに追加された新機能や改善・不具合修正の履歴をバージョン別（vX.Y.Z）に時系列で確認できます。右上のメニュー（☰）からいつでも開けます。',
    route: '/changelog',
    actionLabel: '更新履歴を開く',
    screenshot: '10_changelog.png',
    screenshotAlt: '更新履歴ページの画面',
    caption: 'バージョンごとのアップデート履歴タイムライン',
  },
]

const faqItems = [
  {
    q: '「内部NW専用」と書かれたボタンを押したらエラー（403 Forbidden）が表示されました',
    a: '「内部NW専用」のリンクは支援員・システム情報部向けの管理画面です。一般利用時は使用しませんので、ブラウザの戻るボタンまたはポータルURLからホーム画面へ戻ってください。',
  },
  {
    q: '画面の表示が古い・修正が反映されていないように見えます',
    a: 'ブラウザに古いキャッシュが残っている場合があります。PCの場合は「Ctrl + F5」（Macは Cmd + Shift + R）で再読み込みをお試しください。',
  },
  {
    q: '「サーバーとの通信に失敗したため、アプリ内蔵の標準データを表示しています」と出ました',
    a: '一時的な通信障害やメンテナンス中でも最低限の情報を閲覧できるよう、アプリ内蔵の標準データを自動表示する仕組みです。少し時間をおいてから再読み込みしてください。',
  },
  {
    q: '自分のポートフォリオを掲載したい・アプリの使い方を相談したいときは？',
    a: 'ポータル内の「📮 不具合報告・ご要望」フォームから送信いただくか、事業所のシステム情報部・支援員までお気軽にお声がけください。',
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
      <div className="space-y-4">
        <BackToHomeButton className="mb-2" />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
              📘 使い方マニュアル
            </h1>
            <p className="opacity-75 mt-2 leading-relaxed">
              {APP_CONFIG.PORTAL_NAME}（{APP_CONFIG.VERSION}）の基本操作と各アプリの使い方を画面付きで解説しています。
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20 w-fit shrink-0">
            利用者向けガイド（ログイン不要）
          </span>
        </div>

        {/* 目次ナビゲーション */}
        <nav
          aria-label="マニュアル目次"
          className="glass-panel rounded-3xl p-5 border border-white/40 dark:border-white/10"
        >
          <p className="text-xs font-bold opacity-60 mb-3 tracking-wider">📑 目次（クリックで該当セクションへ移動）</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => scrollToSection('manual-basics')}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-black/5 dark:bg-white/10 hover:bg-blue-500/15 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
            >
              ✨ 基本操作
            </button>
            {appGuides.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(`manual-${sec.id}`)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-black/5 dark:bg-white/10 hover:bg-blue-500/15 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
              >
                {sec.icon} {sec.title.replace('（経理・オフィスコンビニ用）', '')}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('manual-faq')}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-black/5 dark:bg-white/10 hover:bg-blue-500/15 hover:text-blue-600 dark:hover:text-blue-300 transition-colors"
            >
              ❓ よくある質問
            </button>
          </div>
        </nav>
      </div>

      {/* セクション1：基本構成と共通操作 */}
      <section
        id="manual-basics"
        className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/40 dark:border-white/10 space-y-6 scroll-mt-6"
      >
        <div>
          <h2 className="text-2xl font-black tracking-tight mb-2">1. 画面の基本構成と共通操作</h2>
          <p className="text-sm opacity-80 leading-relaxed">
            PC・スマートフォンどちらのブラウザからもログイン不要で利用できます。よく使う方はブラウザのブックマーク（お気に入り）へ登録しておくと便利です。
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
              ポータルホーム画面（お天気ミニウィジェットと各アプリ一覧）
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
              右上の「☰」ボタンから全画面へ素早く移動できます
            </figcaption>
          </figure>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <li className="p-4 rounded-2xl bg-black/5 dark:bg-white/5">
            <strong className="block mb-1">✨ ロゴクリックでホームへ</strong>
            <span className="opacity-80">左上のタイトルをクリックすると、どの画面からでもトップへ戻れます。</span>
          </li>
          <li className="p-4 rounded-2xl bg-black/5 dark:bg-white/5">
            <strong className="block mb-1">🌙 / ☀️ ダークモード切替</strong>
            <span className="opacity-80">画面の明るさに合わせてライト表示とダーク表示をワンクリックで切り替えられます。</span>
          </li>
          <li className="p-4 rounded-2xl bg-black/5 dark:bg-white/5">
            <strong className="block mb-1">☰ ナビゲーションメニュー</strong>
            <span className="opacity-80">ホーム・全アプリ・更新履歴へいつでも直接ジャンプできます。</span>
          </li>
          <li className="p-4 rounded-2xl bg-black/5 dark:bg-white/5">
            <strong className="block mb-1">← ホームに戻る / ↑ トップへ</strong>
            <span className="opacity-80">各画面の左上に戻りリンク、スクロール時は右下にトップへ戻るボタンが出ます。</span>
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
              <h3 className="text-xl font-black flex items-center gap-2.5">
                <span aria-hidden="true" className="text-2xl">
                  {sec.icon}
                </span>
                <span>{sec.title}</span>
              </h3>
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
                  <ol className="space-y-2 text-sm">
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
          3. よくある質問（FAQ）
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
