import type { WeatherWarningItem } from '../types'
import { AppIcon } from '../../../components/AppIcon'

interface Props {
  warnings: WeatherWarningItem[]
  headlineText?: string
}

export default function WarningAlertBanner({ warnings, headlineText }: Props) {
  const specials = warnings.filter((w) => w.type === 'special')
  const alerts = warnings.filter((w) => w.type === 'warning')
  const advisories = warnings.filter((w) => w.type === 'advisory')

  const hasAnyWarning = warnings.length > 0

  return (
    <div className="glass-panel p-5 rounded-3xl border border-white/40 dark:border-white/10 shadow-md">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <AppIcon name="alert-triangle" className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          <h3 className="font-bold text-lg">大阪市 気象警報・注意報 発表状況</h3>
        </div>
        <span className="text-sm text-muted">気象庁 発表</span>
      </div>

      {/* 気象庁の見出し文があれば表示 */}
      {headlineText && (
        <p className="text-sm font-bold text-body mb-3 bg-black/5 dark:bg-white/5 p-3 rounded-xl border border-black/5 dark:border-white/10 flex items-start gap-2">
          <AppIcon name="megaphone" className="w-4 h-4 mt-0.5 text-sky-600 dark:text-sky-400" />
          <span>{headlineText}</span>
        </p>
      )}

      {!hasAnyWarning ? (
        <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl text-emerald-800 dark:text-emerald-200">
          <AppIcon name="check-circle" className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <div>
            <div className="text-base font-bold">現在、大阪市に発表されている警報・注意報はありません。</div>
            <div className="text-sm mt-0.5">安全な気象状況です。</div>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {/* 特別警報 */}
          {specials.length > 0 && (
            <div className="p-3.5 bg-purple-500/15 border border-purple-500/40 rounded-2xl">
              <div className="text-sm font-bold text-purple-800 dark:text-purple-200 mb-1.5 flex items-center gap-1.5">
                <span className="animate-ping w-2 h-2 rounded-full bg-purple-500 inline-block"></span>
                <span>【特別警報】ただちに身の安全を確保してください</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {specials.map((w, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-purple-600 text-white text-sm font-extrabold shadow-sm"
                  >
                    {w.name} ({w.status})
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 警報 */}
          {alerts.length > 0 && (
            <div className="p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-2xl">
              <div className="text-sm font-bold text-rose-800 dark:text-rose-200 mb-1.5 flex items-center gap-1.5">
                <AppIcon name="alert-circle" className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <span>【警報】重大な災害に警戒してください</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {alerts.map((w, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-rose-500 text-white text-sm font-bold shadow-sm"
                  >
                    {w.name} ({w.status})
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 注意報 */}
          {advisories.length > 0 && (
            <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl">
              <div className="text-sm font-bold text-amber-900 dark:text-amber-200 mb-1.5 flex items-center gap-1.5">
                <AppIcon name="alert-triangle" className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>【注意報】気象災害にご注意ください</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {advisories.map((w, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/30 text-sm font-bold"
                  >
                    {w.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 気象庁公式ページへの直接リンク */}
      <div className="mt-4 pt-3 border-t border-black/5 dark:border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <span className="text-xs text-muted">※ 気象庁が発表するリアルタイムの防災気象情報です。</span>
        <a
          href="https://www.jma.go.jp/bosai/#pattern=forecast&area_type=class20s&area_code=2710000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 dark:text-blue-300 hover:underline bg-blue-500/10 px-3.5 py-1.5 rounded-xl border border-blue-500/20 transition-all hover:bg-blue-500/20"
        >
          <AppIcon name="globe" className="w-4 h-4" />
          <span>気象庁公式「大阪市の防災情報」を開く</span>
          <span aria-hidden="true" className="text-xs">↗</span>
        </a>
      </div>
    </div>
  )
}
