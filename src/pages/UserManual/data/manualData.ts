import type { ManualIconName } from '../components/ManualIcon'

export interface ManualBasicTip {
  readonly icon: ManualIconName
  readonly title: string
  readonly description: string
}

export interface ManualNote {
  readonly icon?: ManualIconName
  readonly title: string
  readonly body: string
}

export interface AppGuideSection {
  readonly id: string
  readonly icon: ManualIconName
  readonly title: string
  readonly quickNeed: string
  readonly quickBadge?: string
  readonly audienceTag?: string
  readonly summary: string
  readonly route?: string
  readonly externalPath?: string
  readonly actionLabel?: string
  readonly steps?: readonly string[]
  readonly points?: readonly string[]
  readonly note?: ManualNote
  readonly screenshot: string
  readonly screenshotAlt: string
  readonly caption: string
  readonly keywords: readonly string[]
}

export interface ManualFaqItem {
  readonly id: string
  readonly q: string
  readonly a: string
  readonly keywords: readonly string[]
}

/** マニュアル内容の基準日（YYYY-MM-DD） */
export const MANUAL_UPDATED_AT = '2026-12-04'

export const manualBasicTips: readonly ManualBasicTip[] = [
  {
    icon: 'sparkles',
    title: 'タイトルからホームへ戻る',
    description:
      '左上の「DCITエキスパート京橋オフィス アプリ集」を押すと、トップ画面へ戻れます。',
  },
  {
    icon: 'moon',
    title: '画面の明るさ切替（ダークモード）',
    description:
      '右上の月／太陽アイコンから、ライト表示とダーク表示を切り替えられます。',
  },
  {
    icon: 'menu',
    title: 'メニューから各画面へ移動',
    description:
      '右上のメニューボタンから、別のアプリや「更新履歴」へ直接移動できます。',
  },
  {
    icon: 'corner-up-left',
    title: 'ホームに戻る ／ ページ上部へ戻る',
    description:
      '各画面の左上からホームへ戻れます。下にスクロールすると、右下にページ上部へ戻るボタンが表示されます。',
  },
]

/**
 * 各アプリの使い方ガイド（早見表・検索・セクション本文の単一データソース）
 * 新しいアプリを追加する場合は、この配列へ 1 要素追記するだけで
 * 「やりたいことから探す（早見表）」「検索対象」「使い方カード」に自動反映されます。
 */
export const appGuides: readonly AppGuideSection[] = [
  {
    id: 'weather',
    icon: 'weather',
    title: 'お天気・気圧・防災情報',
    quickNeed: '今日の天気・気圧・警報を確認したい',
    summary:
      '気象庁のデータをもとに、大阪市の気温・気圧・湿度・風、警報・注意報、時間別・週間予報を表示します。',
    route: '/weather',
    actionLabel: 'お天気・防災ページを開く',
    points: [
      'ホーム上部の天気欄で、現在の気温・気圧・警報の有無を確認できます。',
      '「詳細 →」またはカードを押すと、時間別・週間予報を確認できます。',
    ],
    screenshot: '03_weather.webp',
    screenshotAlt: 'お天気・気圧・防災情報ページの画面',
    caption: '大阪市の天気・気圧・警報・注意報・週間予報',
    keywords: ['天気', '気圧', '気温', '警報', '注意報', '台風', '雨', '大阪', '防災'],
  },
  {
    id: 'pomodoro',
    icon: 'timer',
    title: 'ポモドーロタイマー',
    quickNeed: '時間を区切って作業したい',
    summary:
      '作業と休憩の時間を区切って管理するタイマーです。複数の作業カードを並べて管理できます。',
    route: '/pomodoro',
    actionLabel: 'ポモドーロタイマーを開く',
    steps: [
      '右上の「+ 追加」ボタンで作業カードを追加します（不要なカードは右上の閉じるボタンで削除できます）。',
      '作業名を入力し、必要に応じて左上の設定ボタンから作業時間・休憩時間（分）を変更します。',
      '「START」で計測を開始し、終了時に通知されます。「RESET」で初期時間に戻ります。',
    ],
    note: {
      icon: 'lock',
      title: 'データの保存先について',
      body: '作業名や時間設定は利用中のブラウザ内にのみ保存され、外部へ送信されません。別の端末やシークレットウィンドウには引き継がれません。',
    },
    screenshot: '04_pomodoro.webp',
    screenshotAlt: 'ポモドーロタイマーの画面',
    caption: 'ポモドーロタイマー画面',
    keywords: ['タイマー', '集中', '休憩', '時間管理', 'ポモドーロ', 'タスク', '25分'],
  },
  {
    id: 'prompts',
    icon: 'prompts',
    title: 'AIプロンプト逆引き辞典',
    quickNeed: 'AI（ChatGPT・Gemini等）への指示文を探したい',
    summary:
      'ChatGPT・GeminiなどのAI向け指示文（プロンプト）をまとめた一覧です。目的に合う項目を探し、コピーして利用できます。',
    route: '/prompts',
    actionLabel: 'AIプロンプト逆引き辞典を開く',
    steps: [
      '左のカテゴリ（文章作成・コーディング等）を選ぶか、検索欄にキーワードを入力して探します。',
      'カードを押すと、目的・プロンプト本文・使い方のポイントが表示されます。',
      'コピーボタンを押してAIの入力欄に貼り付け、「[〇〇]」の部分を書き換えて送信します。',
    ],
    screenshot: '05_prompts.webp',
    screenshotAlt: 'AIプロンプト逆引き辞典の画面',
    caption: 'AIプロンプト逆引き辞典画面',
    keywords: ['AI', 'ChatGPT', 'Gemini', 'プロンプト', 'コピー', '文章', '要約', 'コーディング'],
  },
  {
    id: 'certifications',
    icon: 'certifications',
    title: '資格学習ナビ',
    quickNeed: '資格の公式サイトや無料過去問を探したい',
    summary:
      'ITパスポート・基本情報技術者・日商簿記・MOS・Python3認定試験・G検定・DS検定などの公式サイト・申込先・無料過去問サイトをまとめています。',
    route: '/certifications',
    actionLabel: '資格学習ナビを開く',
    steps: [
      '左の分野（IPA・情報処理、オフィス・事務・会計 など）または検索欄で資格を探します。',
      'カードの「公式概要ページ」「受験申し込み案内」「無料学習サイト・過去問演習」を押すと、新しいタブで開きます。',
      '画面上部の情報基準日を確認し、最新の受験料・試験日程は公式ページで確認してください。',
    ],
    screenshot: '06_certifications.webp',
    screenshotAlt: '資格学習ナビの画面',
    caption: '資格学習ナビ画面',
    keywords: ['資格', '過去問', 'ITパスポート', '基本情報', '簿記', 'MOS', 'Python', 'G検定', 'DS検定', '受験料'],
  },
  {
    id: 'portfolios',
    icon: 'portfolios',
    title: 'ポートフォリオ一覧',
    quickNeed: '事業所で制作された作品を見たい',
    summary:
      '事業所で制作されたWebアプリ・Webサイトを、画像・紹介文・リンク付きで掲載しています。',
    route: '/portfolios',
    actionLabel: 'ポートフォリオ一覧を開く',
    points: [
      '検索欄に作品名・制作者名・使用技術（React、PHP など）を入力して絞り込めます。',
      '各カードの「公開サイトを見る」「GitHubを見る」から作品を確認できます。',
      '掲載を希望する場合は、作品名・公開用ニックネーム（本名不可）・公開URLをシステム情報部または支援員へ伝えてください。',
    ],
    screenshot: '07_portfolios.webp',
    screenshotAlt: 'ポートフォリオ一覧の画面',
    caption: 'ポートフォリオ一覧画面',
    keywords: ['ポートフォリオ', '作品', '制作物', 'GitHub', '公開サイト', 'ニックネーム'],
  },
  {
    id: 'airregi',
    icon: 'airregi',
    title: 'エアレジCSV統合',
    quickNeed: 'エアレジの売上CSVを1つにまとめたい',
    quickBadge: '担当用',
    audienceTag: '経理・オフィスコンビニ担当向け',
    summary:
      'エアレジから出力した日ごとの売上CSVファイル（最大12ファイル）を、1つの日別CSVに変換する業務ツールです。',
    externalPath: 'airregi-csv/index.html',
    actionLabel: 'エアレジCSV統合を開く（新しいタブ）',
    steps: [
      'ホームまたはメニューから「エアレジCSV統合」を開きます（新しいタブで開きます）。',
      'ファイル選択エリアに、単日CSVファイルをドラッグ＆ドロップまたは選択します。',
      '集計結果を確認し、「統合CSVを保存」ボタンを押してダウンロードします。',
      '完了後、左上の「← ポータルトップへ戻る」からホーム画面へ戻れます。',
    ],
    note: {
      icon: 'shield-check',
      title: 'データ処理とオフライン版について',
      body: '選択したCSVデータはブラウザ内でのみ処理され、外部へ送信・保存されません。ページ下部の「ローカル保存用HTMLをダウンロード」から単一HTML版を保存すると、オフライン環境でも利用できます。',
    },
    screenshot: '08_airregi_csv.webp',
    screenshotAlt: 'エアレジCSV統合ツールの画面',
    caption: 'エアレジCSV統合ツール画面',
    keywords: ['エアレジ', 'CSV', '売上', '経理', 'オフィスコンビニ', '統合', '変換'],
  },
  {
    id: 'feedback',
    icon: 'feedback',
    title: '不具合報告・ご要望',
    quickNeed: '不具合の報告や機能要望を送りたい',
    summary:
      '不具合の報告や機能追加の要望を、システム情報部へ送信するフォームです。',
    route: '/feedback',
    actionLabel: '不具合報告・ご要望を開く',
    steps: [
      '「不具合の報告」または「機能のご要望」を選びます。',
      '件名（タイトル）と詳細内容を入力し、「システム情報部へ送信する」を押します。',
    ],
    note: {
      icon: 'file-text',
      title: '送信時の注意',
      body: '氏名・連絡先・パスワードなどの個人情報や機密情報は記入しないでください。',
    },
    screenshot: '09_feedback.webp',
    screenshotAlt: '不具合報告・ご要望フォームの画面',
    caption: '不具合報告・ご要望フォーム画面',
    keywords: ['不具合', 'バグ', '要望', '問い合わせ', 'フォーム', '連絡'],
  },
  {
    id: 'changelog',
    icon: 'changelog',
    title: '更新履歴',
    quickNeed: '最近の更新内容を確認したい',
    summary:
      'ポータルサイトの機能追加や修正内容を、バージョンごとに新しい順で確認できます。',
    route: '/changelog',
    actionLabel: '更新履歴を開く',
    screenshot: '10_changelog.webp',
    screenshotAlt: '更新履歴ページの画面',
    caption: '更新履歴画面',
    keywords: ['更新履歴', 'アップデート', 'バージョン', '新機能', '変更履歴'],
  },
]

export const faqItems: readonly ManualFaqItem[] = [
  {
    id: 'faq-internal-nw',
    q: '「内部NW専用」ボタンを押すと「アクセスできません（403）」と表示される',
    a: '「内部NW専用」ボタンは事業所内の管理画面への入口です。一般利用では使用しないため、ブラウザの「戻る」で元の画面へ戻ってください。',
    keywords: ['403', '内部NW専用', 'アクセスできません', 'エラー', '管理画面'],
  },
  {
    id: 'faq-stale-cache',
    q: '画面の表示が古いまま、または修正が反映されていない',
    a: 'ブラウザに古いデータが残っている場合があります。Windowsは Ctrl + F5、Macは Command + Shift + R、スマートフォンは再読み込みを実行してください。',
    keywords: ['古い', '反映されない', '更新', 'Ctrl', 'F5', '再読み込み'],
  },
  {
    id: 'faq-fallback',
    q: '「サーバーとの通信に失敗したため、アプリ内蔵の標準データを表示しています」と表示される',
    a: '通信が不安定な場合やメンテナンス中でも閲覧できるよう、内蔵の標準データを表示しています。しばらくしてから再読み込みすると最新情報に戻ります。',
    keywords: ['通信に失敗', '標準データ', 'エラー', 'メンテナンス'],
  },
  {
    id: 'faq-contact',
    q: 'ポートフォリオの掲載依頼や操作の質問をしたい',
    a: '「不具合報告・ご要望」フォームから連絡するか、システム情報部または支援員へ相談してください。',
    keywords: ['ポートフォリオ', '掲載', '相談', '問い合わせ', '使い方'],
  },
]
