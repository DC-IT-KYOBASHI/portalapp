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
export const MANUAL_UPDATED_AT = '2026-12-02'

export const manualBasicTips: readonly ManualBasicTip[] = [
  {
    icon: 'sparkles',
    title: 'タイトルを押すとホームに戻る',
    description:
      '左上の「DCITエキスパート京橋オフィス アプリ集」を押すと、いつでもトップ画面へ戻れます。',
  },
  {
    icon: 'moon',
    title: '画面の明るさ（ダークモード）切替',
    description:
      '右上の月／太陽アイコンから、目が疲れにくい暗い画面（ダークモード）と明るい画面をワンクリックで切り替えられます。',
  },
  {
    icon: 'menu',
    title: 'メニューから全画面へジャンプ',
    description:
      'ホーム画面に戻らなくても、右上のメニューボタンから別のアプリや「更新履歴」へ直接移動できます。',
  },
  {
    icon: 'corner-up-left',
    title: 'ホームに戻る ／ 右下の ↑ ボタン',
    description:
      '各画面の左上からホームへ戻れます。ページを下にスクロールすると、右下に一番上へ戻るボタンが出ます。',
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
      '気象庁の公式情報をもとに、大阪市の今の気温・気圧・湿度・風、出ている警報や注意報、これからの時間別・週間天気を確認できます。体調管理や通勤前のチェックに便利です。',
    route: '/weather',
    actionLabel: 'お天気・防災ページを開く',
    points: [
      'ホーム画面の上部にあるミニ天気欄を見るだけでも、気温・気圧・警報の有無がひと目で分かります。',
      'ミニ天気欄の「詳細 →」またはカードを押すと、時間ごとの天気や週間予報まで詳しく確認できます。',
    ],
    screenshot: '03_weather.webp',
    screenshotAlt: 'お天気・気圧・防災情報ページの画面',
    caption: '大阪市の今の天気・気圧・警報／注意報・週間予報をまとめて確認できます',
    keywords: ['天気', '気圧', '気温', '警報', '注意報', '台風', '雨', '大阪', '防災'],
  },
  {
    id: 'pomodoro',
    icon: 'timer',
    title: 'ポモドーロタイマー',
    quickNeed: '時間を区切って集中して作業したい',
    summary:
      '「25分集中して5分休む」のように時間を区切って取り組める作業タイマーです。複数の予定を並べて管理できるので、訓練課題や模擬業務の時間管理に役立ちます。',
    route: '/pomodoro',
    actionLabel: 'ポモドーロタイマーを開く',
    steps: [
      '右上の「+ 追加」ボタンを押して、作業カードを増やします（不要なカードは右上の閉じるボタンで消せます）。',
      '作業名を入力し、時間を変えたいときは左上の設定ボタンから作業時間・休憩時間（分）を調整します。',
      '「START」でカウント開始、終了するとお知らせが出ます。「RESET」で元の時間に戻せます。',
    ],
    note: {
      icon: 'lock',
      title: '入力した作業内容の保存について',
      body: '作業名や時間設定は、今お使いのパソコン／スマホのブラウザの中にだけ保存されます（外へ送信されません）。別のパソコンやシークレットウィンドウでは引き継がれません。',
    },
    screenshot: '04_pomodoro.webp',
    screenshotAlt: 'ポモドーロタイマーの画面',
    caption: '複数の作業カードを並べて管理できる集中タイマー',
    keywords: ['タイマー', '集中', '休憩', '時間管理', 'ポモドーロ', 'タスク', '25分'],
  },
  {
    id: 'prompts',
    icon: 'prompts',
    title: 'AIプロンプト逆引き辞典',
    quickNeed: 'AI（ChatGPT・Gemini等）への聞き方を探したい',
    summary:
      'ChatGPT や Gemini などのAIに「どうお願いすればいいか」をまとめたお手本集です。やりたいことから探して、ワンクリックでコピーしてそのまま使えます。',
    route: '/prompts',
    actionLabel: 'AIプロンプト逆引き辞典を開く',
    steps: [
      '左のカテゴリ（文章作成・コーディング等）を選ぶか、上の検索欄にキーワードを入れて探します。',
      '使いたいカードをクリックすると、目的・そのまま使える文章・コツの画面が開きます。',
      'コピーボタンを押して ChatGPT や Gemini などの入力欄に貼り付け、「[〇〇]」の部分を自分の内容に書き換えて送信します。',
    ],
    screenshot: '05_prompts.webp',
    screenshotAlt: 'AIプロンプト逆引き辞典の画面',
    caption: 'カテゴリや検索欄から目的に合うAIへの指示文を探せます',
    keywords: ['AI', 'ChatGPT', 'Gemini', 'プロンプト', 'コピー', '文章', '要約', 'コーディング'],
  },
  {
    id: 'certifications',
    icon: 'certifications',
    title: '資格学習ナビ',
    quickNeed: '資格の公式サイトや無料過去問を探したい',
    summary:
      'ITパスポート・基本情報技術者・日商簿記・MOS・Python3認定試験・G検定・DS検定などについて、公式サイト・受験申し込み先・無料で使える過去問サイトを1画面にまとめています。',
    route: '/certifications',
    actionLabel: '資格学習ナビを開く',
    steps: [
      '左の分野（IPA・情報処理、オフィス・事務・会計 など）または上の検索欄で資格を探します。',
      'カードの「公式概要ページ」「受験申し込み案内」「無料学習サイト・過去問演習」を押すと新しいタブで開きます。',
      '画面上部の「〇年〇月〇日時点の情報です」を確認し、最新の受験料・日程は必ず公式ページでもご確認ください。',
    ],
    screenshot: '06_certifications.webp',
    screenshotAlt: '資格学習ナビの画面',
    caption: '各資格の公式ページ・申込先・無料過去問サイトへそのまま移動できます',
    keywords: ['資格', '過去問', 'ITパスポート', '基本情報', '簿記', 'MOS', 'Python', 'G検定', 'DS検定', '受験料'],
  },
  {
    id: 'portfolios',
    icon: 'portfolios',
    title: 'ポートフォリオ一覧',
    quickNeed: '事業所のみんなが作った作品を見てみたい',
    summary:
      '事業所で制作したWebアプリやWebサイトなどの作品を、トップ画面の画像・紹介文・リンク付きで紹介しています。学習の参考や成果物の紹介にぜひご覧ください。',
    route: '/portfolios',
    actionLabel: 'ポートフォリオ一覧を開く',
    points: [
      '上の検索欄に作品名・制作者名・使用技術（React、PHP など）を入れるとすぐに見つかります。',
      '各カードの「公開サイトを見る」や「GitHubを見る」から実際の作品を確認できます。',
      '自分の作品を載せたいときは、「作品名」「表示してほしいニックネーム（本名不可）」「公開URL」を添えてシステム情報部または支援員へご相談ください。',
    ],
    screenshot: '07_portfolios.webp',
    screenshotAlt: 'ポートフォリオ一覧の画面',
    caption: '事業所で制作されたポートフォリオ作品を画像付きで紹介しています',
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
      'エアレジから出した日ごとの売上CSVファイル（最大12ファイル）を、まとめて1つの日別CSVに変換する業務ツールです。※一般の訓練では使わなくて大丈夫です。',
    externalPath: 'airregi-csv/index.html',
    actionLabel: 'エアレジCSV統合を開く（新しいタブ）',
    steps: [
      'ホームまたはメニューから「エアレジCSV統合」を開きます（新しいタブで開きます）。',
      '画面のファイル選択エリアに、まとめたい単日CSVファイルをドラッグ＆ドロップ（または選択）します。',
      '画面に表示された集計結果を確認し、「統合CSVを保存」ボタンを押してダウンロードします。',
      '終わったら左上の「← ポータルトップへ戻る」からホーム画面へ戻れます。',
    ],
    note: {
      icon: 'shield-check',
      title: '安心設計＆オフライン保存用（単一HTML版）',
      body: '選んだCSVファイルの中身はブラウザ内だけで変換され、外部送信・保存は一切ありません。また、ページ下部の「ローカル保存用HTMLをダウンロード」から単一HTML版を保存すれば、ネット未接続のパソコンでもオフライン利用できます。',
    },
    screenshot: '08_airregi_csv.webp',
    screenshotAlt: 'エアレジCSV統合ツールの画面',
    caption: '選んだCSVをパソコンの中だけで安全に1ファイルへまとめられます',
    keywords: ['エアレジ', 'CSV', '売上', '経理', 'オフィスコンビニ', '統合', '変換'],
  },
  {
    id: 'feedback',
    icon: 'feedback',
    title: '不具合報告・ご要望',
    quickNeed: '不具合を見つけた／改善アイデアを送りたい',
    summary:
      '「ボタンが動かない」「表示が崩れている」といった不具合の連絡や、「こんな機能があると嬉しい」というご要望をシステム情報部へ直接送れるフォームです。',
    route: '/feedback',
    actionLabel: '不具合報告・ご要望を開く',
    steps: [
      '「不具合の報告」または「機能のご要望」のどちらかを選びます。',
      '件名（タイトル）と詳しい内容を入力し、「システム情報部へ送信する」を押します。',
    ],
    note: {
      icon: 'file-text',
      title: '送信時のお願い',
      body: 'お名前・連絡先・パスワードなどの個人情報や機密情報は書かずに送信してください。送られた内容はシステム情報部が確認します。',
    },
    screenshot: '09_feedback.webp',
    screenshotAlt: '不具合報告・ご要望フォームの画面',
    caption: '不具合の連絡や新機能のアイデアを気軽に送れます',
    keywords: ['不具合', 'バグ', '要望', '問い合わせ', 'フォーム', '連絡'],
  },
  {
    id: 'changelog',
    icon: 'changelog',
    title: '更新履歴',
    quickNeed: '最近のアップデート内容を知りたい',
    summary:
      'ポータルサイトに新しく追加された機能や改善内容を、バージョンごとに新しい順で確認できます。右上のメニューボタンからいつでも開けます。',
    route: '/changelog',
    actionLabel: '更新履歴を開く',
    screenshot: '10_changelog.webp',
    screenshotAlt: '更新履歴ページの画面',
    caption: 'いつ何が新しくなったかを新しい順で確認できます',
    keywords: ['更新履歴', 'アップデート', 'バージョン', '新機能', '変更履歴'],
  },
]

export const faqItems: readonly ManualFaqItem[] = [
  {
    id: 'faq-internal-nw',
    q: '「内部NW専用」と赤い枠が付いたボタンを押したら「アクセスできません（403）」と出ました',
    a: '「内部NW専用」と書かれたボタンは、事業所の支援員・システム情報部だけが使う管理画面への入口です。一般の利用では使わないため、ブラウザの「戻る」ボタンで元の画面へ戻ってください。',
    keywords: ['403', '内部NW専用', 'アクセスできません', 'エラー', '管理画面'],
  },
  {
    id: 'faq-stale-cache',
    q: '画面の表示が古いままだったり、修正が反映されていないように見えます',
    a: 'ブラウザに古い画面データが残っていることがあります。パソコンの場合はキーボードの「Ctrl」キーを押しながら「F5」キーを押してください（Macは Command + Shift + R、スマホは画面を下に引っ張って再読み込み）。',
    keywords: ['古い', '反映されない', '更新', 'Ctrl', 'F5', '再読み込み'],
  },
  {
    id: 'faq-fallback',
    q: '画面の上部に「サーバーとの通信に失敗したため、アプリ内蔵の標準データを表示しています」と出ました',
    a: 'サーバーが一時的に混雑しているときやメンテナンス中でも閲覧できるよう、標準データを自動で表示する安心機能です。そのまま閲覧して問題ありません（少し時間をおいて再読み込みすると最新情報に戻ります）。',
    keywords: ['通信に失敗', '標準データ', 'エラー', 'メンテナンス'],
  },
  {
    id: 'faq-contact',
    q: '自分のポートフォリオを載せたいときや、使い方が分からないときはどうすればいいですか？',
    a: 'ポータル内の「不具合報告・ご要望」フォームから送るか、事業所のシステム情報部メンバー・支援員までお気軽にお声がけください。',
    keywords: ['ポートフォリオ', '掲載', '相談', '問い合わせ', '使い方'],
  },
]
