import { API_BASE_URL } from '../config'
import { AppIcon, type AppIconName } from './AppIcon'

interface AdminEditLinkProps {
  module: string
  label: string
}

/**
 * 内部NW専用の管理画面（CMS）編集ページへの共通リンクボタン
 */
export function AdminEditLink({ module, label }: AdminEditLinkProps) {
  return (
    <a
      href={`${API_BASE_URL}?module=${encodeURIComponent(module)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 px-3 py-2 rounded-lg transition-colors font-bold w-fit border border-blue-500/20"
    >
      <AppIcon name="pencil" className="w-4 h-4" />
      <span>{label}</span>
      <span className="text-xs bg-red-500/10 text-red-600 dark:text-red-300 px-2 py-0.5 rounded ml-1 border border-red-500/20">
        内部NW専用
      </span>
    </a>
  )
}

interface ApiFallbackBannerProps {
  error: string
  fallbackSource?: string
}

/**
 * API通信失敗時に内蔵データへフォールバック表示していることを伝える共通バナー
 */
export function ApiFallbackBanner({
  error,
  fallbackSource = 'アプリ内蔵の標準データ',
}: ApiFallbackBannerProps) {
  return (
    <div
      role="status"
      className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center gap-3 text-sm font-bold"
    >
      <AppIcon name="alert-triangle" className="w-5 h-5" />
      <span>
        サーバーとの通信に失敗したため、{fallbackSource}を表示しています。（{error}）
      </span>
    </div>
  )
}

interface LoadingStateCardProps {
  iconColorClass?: string
  message?: string
}

/**
 * データ取得中の共通ローディングカード
 */
export function LoadingStateCard({
  iconColorClass = 'text-blue-600 dark:text-blue-400',
  message = 'データを読み込み中...',
}: LoadingStateCardProps) {
  return (
    <div className="glass-panel rounded-3xl p-12 flex flex-col items-center justify-center opacity-70">
      <AppIcon name="loader" className={`w-10 h-10 animate-spin mb-4 ${iconColorClass}`} />
      <p className="font-bold">{message}</p>
    </div>
  )
}

interface EmptyStateCardProps {
  icon: AppIconName
  title: string
  hint: string
}

/**
 * 検索・絞り込み結果が0件のときの共通エンプティステートカード
 */
export function EmptyStateCard({ icon, title, hint }: EmptyStateCardProps) {
  return (
    <div className="glass-panel rounded-3xl p-12 flex flex-col items-center justify-center opacity-60">
      <AppIcon name={icon} className="w-10 h-10 text-muted mb-4" />
      <p className="font-bold">{title}</p>
      <p className="text-sm mt-2">{hint}</p>
    </div>
  )
}
