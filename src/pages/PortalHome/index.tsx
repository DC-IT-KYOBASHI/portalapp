import { Link } from 'react-router-dom'
import WeatherWidget from '../../components/WeatherWidget'
import { AppIcon } from '../../components/AppIcon'
import { API_BASE_URL } from '../../config'
import { PORTAL_APPS, resolveBaseHref } from '../../data/portalApps'

const HOME_GRID_APPS = PORTAL_APPS.filter((app) => app.showInHomeGrid)

export default function PortalHome() {
  return (
    <div className="w-full space-y-6 animation-fade-in">
      {/* 大阪市のお天気ミニウィジェット */}
      <WeatherWidget />

      <div>
        <h2 className="text-xl font-bold mb-4 text-body pl-2">アプリ一覧</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOME_GRID_APPS.map((app) => {
            const badgeColor =
              app.cardColor ?? 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/20'
            const bgTint = badgeColor.split(' ')[0]
            const cardClassName = `glass-panel rounded-3xl p-6 flex flex-col items-start transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group border border-white/50 dark:border-white/15 ${bgTint}`
            const externalHref = app.externalPath ? resolveBaseHref(app.externalPath) : ''
            const cardContent = (
              <>
                <div className="flex justify-between items-start w-full mb-4">
                  <div className={`p-3.5 rounded-2xl border ${badgeColor} group-hover:scale-105 transition-transform`}>
                    <AppIcon name={app.icon} className="w-8 h-8" />
                  </div>
                  {externalHref && (
                    <span
                      aria-hidden="true"
                      className="text-sm font-bold text-muted group-hover:text-body transition-colors"
                    >
                      ↗
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {app.title}
                  {externalHref && <span className="sr-only">（新しいタブで開く）</span>}
                </h3>
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {app.description}
                </p>
              </>
            )

            return externalHref ? (
              <a
                key={app.id}
                href={externalHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClassName}
              >
                {cardContent}
              </a>
            ) : (
              <Link key={app.id} to={app.path || '/'} className={cardClassName}>
                {cardContent}
              </Link>
            )
          })}

          {/* 不具合・要望フォーム リンク */}
          <Link
            to="/feedback"
            className="glass-panel rounded-3xl p-6 flex flex-col items-start transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group border border-teal-500/30 dark:border-teal-500/20 bg-teal-500/5"
          >
            <div className="mb-4 p-3.5 rounded-2xl border border-teal-500/20 bg-teal-500/10 text-teal-600 dark:text-teal-400 group-hover:scale-105 transition-transform origin-left">
              <AppIcon name="feedback" className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2.5 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
              不具合報告・ご要望
            </h3>
            <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              システム情報部へ、アプリの不具合や新しい機能の要望を直接送ることができます。
            </p>
          </Link>

          {/* システム情報部 総合ポータル カード（常に最後尾に固定） */}
          <a
            href={API_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel rounded-3xl p-6 flex flex-col items-start transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group border border-blue-500/30 dark:border-blue-500/20 bg-blue-500/5 relative overflow-hidden"
          >
            <div className="flex justify-between items-start w-full mb-4">
              <div className="p-3.5 rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-blue-400 group-hover:scale-105 transition-transform origin-left">
                <AppIcon name="building" className="w-8 h-8" />
              </div>
              <span className="text-xs bg-blue-500/10 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200 border border-blue-500/25 px-2.5 py-0.5 rounded-md font-bold">
                内部NW専用
              </span>
            </div>
            <h3 className="text-xl font-bold mb-2.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              システム情報部 総合ポータル
            </h3>
            <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
              メンバー専用・アプリデータ管理（※内部NW専用・要パスワード）
            </p>
          </a>
        </div>
      </div>
    </div>
  )
}
