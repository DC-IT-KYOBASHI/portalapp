import type { AppIconName } from '../components/AppIcon'

export interface PortalAppDefinition {
  readonly id: string
  /** ホーム画面カードに表示する正式タイトル */
  readonly title: string
  /** ヘッダーメニューに表示する短縮名 */
  readonly menuLabel: string
  /** ホーム画面カードに表示する説明文 */
  readonly description?: string
  readonly icon: AppIconName
  /** ヘッダーメニューのアイコン色 */
  readonly menuIconColor: string
  /** ホーム画面カードのバッジ・背景スタイル */
  readonly cardColor?: string
  /** SPA内部ルート（例: '/weather'） */
  readonly path?: string
  /** 外部/静的ファイルへの相対パス（BASE_URL に結合して別タブ遷移） */
  readonly externalPath?: string
  /** ホーム画面の「アプリ一覧」カードに表示するか */
  readonly showInHomeGrid?: boolean
}

/**
 * ポータル内のアプリ・ナビゲーション定義（単一データソース）
 * 新しいアプリを追加する場合は、この配列へ 1 要素追記するだけで
 * 「Header メニュー」と「PortalHome カード一覧」の両方に自動反映されます。
 */
export const PORTAL_APPS: readonly PortalAppDefinition[] = [
  {
    id: 'home',
    title: 'ホーム',
    menuLabel: 'ホーム',
    icon: 'home',
    menuIconColor: 'text-slate-600 dark:text-slate-300',
    path: '/',
    showInHomeGrid: false,
  },
  {
    id: 'weather',
    title: 'お天気・気圧・防災情報',
    menuLabel: 'お天気・防災',
    description:
      '大阪市のリアルタイム気象情報、気圧変化、発令中の警報・注意報、週間天気予報を確認できます。',
    icon: 'weather',
    menuIconColor: 'text-sky-600 dark:text-sky-400',
    cardColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20',
    path: '/weather',
    showInHomeGrid: true,
  },
  {
    id: 'pomodoro',
    title: 'ポモドーロタイマー',
    menuLabel: 'ポモドーロ',
    description:
      '複数のタスクを並行管理できる、作業集中タイマー。就労訓練の模擬業務やタイムマネジメントに。',
    icon: 'timer',
    menuIconColor: 'text-red-600 dark:text-red-400',
    cardColor: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20',
    path: '/pomodoro',
    showInHomeGrid: true,
  },
  {
    id: 'prompts',
    title: 'AIプロンプト逆引き辞典',
    menuLabel: 'プロンプト辞典',
    description:
      'やりたい事からAIへの効果的な指示出し（プロンプト）を検索・コピーできる辞典アプリです。',
    icon: 'prompts',
    menuIconColor: 'text-purple-600 dark:text-purple-400',
    cardColor: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    path: '/prompts',
    showInHomeGrid: true,
  },
  {
    id: 'certifications',
    title: '資格学習ナビ',
    menuLabel: '資格学習ナビ',
    description:
      'IT資格や簿記・MOSなどの公式概要、申し込みページ、無料過去問・学習サイトをまとめて確認できます。',
    icon: 'certifications',
    menuIconColor: 'text-emerald-600 dark:text-emerald-400',
    cardColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    path: '/certifications',
    showInHomeGrid: true,
  },
  {
    id: 'airregi',
    title: 'エアレジCSV統合（経理・オフィスコンビニ用）',
    menuLabel: 'エアレジCSV統合',
    description:
      '単日ごとのエアレジ売上CSV（最大12ファイル）を、スマート利益管理アプリ取込用の日別統合CSVへブラウザ内のみで変換します。',
    icon: 'airregi',
    menuIconColor: 'text-orange-600 dark:text-orange-400',
    cardColor: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
    externalPath: 'airregi-csv/index.html',
    showInHomeGrid: true,
  },
  {
    id: 'portfolios',
    title: 'ポートフォリオ一覧',
    menuLabel: 'ポートフォリオ一覧',
    description:
      '事業所で制作したWebアプリやサイトなどのポートフォリオ作品をサムネイル・リンク付きで紹介しています。',
    icon: 'portfolios',
    menuIconColor: 'text-indigo-600 dark:text-indigo-400',
    cardColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    path: '/portfolios',
    showInHomeGrid: true,
  },
  {
    id: 'manual',
    title: '使い方マニュアル',
    menuLabel: '使い方マニュアル',
    description:
      'ポータルサイトの基本操作と各アプリの使い方を画面キャプチャ付きでわかりやすく解説しています。',
    icon: 'manual',
    menuIconColor: 'text-cyan-700 dark:text-cyan-400',
    cardColor: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/20',
    path: '/manual',
    showInHomeGrid: true,
  },
  {
    id: 'feedback',
    title: '不具合報告・ご要望',
    menuLabel: '不具合報告・要望',
    icon: 'feedback',
    menuIconColor: 'text-teal-600 dark:text-teal-400',
    path: '/feedback',
    showInHomeGrid: false,
  },
  {
    id: 'changelog',
    title: '更新履歴',
    menuLabel: '更新履歴',
    icon: 'changelog',
    menuIconColor: 'text-slate-600 dark:text-slate-300',
    path: '/changelog',
    showInHomeGrid: false,
  },
]

export function resolveBaseHref(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`
}
