import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { API_BASE_URL, APP_CONFIG } from '../config'
import { PORTAL_APPS, resolveBaseHref } from '../data/portalApps'
import { AppIcon } from './AppIcon'

/**
 * 【共通コンポーネント】 アプリ全画面共通ヘッダー
 *
 * ダークモードの切り替え機能と、各アプリ画面へのナビゲーションリンクを提供します。
 * メニュー項目は `src/config/apps.ts` の `PORTAL_APPS` から自動生成されます。
 */
export default function Header() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="relative w-full mb-8 z-40">
      <div className="glass-panel w-full flex justify-between items-center gap-2 px-3 sm:px-6 py-3 sm:py-4 rounded-2xl">
        {/* 左側：サイトロゴとバージョン情報 */}
        <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
          <Link
            to="/"
            className="text-base sm:text-xl md:text-2xl font-bold tracking-normal sm:tracking-wide flex items-center gap-1.5 sm:gap-3 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap"
          >
            <AppIcon
              name="sparkles"
              className="w-5 h-5 sm:w-7 sm:h-7 text-amber-500 dark:text-amber-400"
            />
            <span className="hidden sm:inline">{APP_CONFIG.PORTAL_NAME}</span>
            <span className="sm:hidden">DCITアプリ集</span>
          </Link>
          <span className="shrink-0 whitespace-nowrap bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200 text-xs font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-teal-200 dark:border-teal-800">
            {APP_CONFIG.VERSION}
          </span>
        </div>

        {/* 右側：テーマ切替・メニューボタン */}
        <div className="flex gap-1 sm:gap-4 items-center shrink-0">
          <button
            type="button"
            onClick={() => setIsDarkMode((prev) => !prev)}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-slate-700 dark:text-amber-300 transition-colors"
            aria-label={isDarkMode ? 'ライトモードに切り替え' : 'ダークモードに切り替え'}
            aria-pressed={isDarkMode}
          >
            <AppIcon name={isDarkMode ? 'sun' : 'moon'} className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex flex-col justify-center gap-1.5 w-10 h-10"
            aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            aria-expanded={isMenuOpen}
          >
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* ドロップダウンメニュー */}
      {isMenuOpen && (
        <nav
          aria-label="アプリナビゲーション"
          className="absolute top-full left-0 right-0 mt-2 p-4 glass-panel rounded-2xl flex flex-col gap-2 shadow-2xl border border-slate-200/50 dark:border-slate-700/50 animation-fade-in"
        >
          <div className="text-xs font-bold text-slate-500 mb-2 px-2 uppercase tracking-widest">
            Menu
          </div>
          {PORTAL_APPS.map((item) =>
            item.externalPath ? (
              <a
                key={item.id}
                href={resolveBaseHref(item.externalPath)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-xl font-bold flex items-center justify-between transition-colors hover:bg-slate-100 dark:hover:bg-white/5"
              >
                <span className="flex items-center gap-3">
                  <AppIcon name={item.icon} className={`w-5 h-5 ${item.menuIconColor}`} />
                  {item.menuLabel}
                  <span className="sr-only">（新しいタブで開く）</span>
                </span>
                <span aria-hidden="true" className="text-xs opacity-50">
                  ↗
                </span>
              </a>
            ) : (
              <Link
                key={item.id}
                to={item.path || '/'}
                className={`p-3 rounded-xl font-bold flex items-center gap-3 transition-colors ${
                  location.pathname === item.path
                    ? 'bg-teal-500/10 text-teal-600 dark:text-teal-400'
                    : 'hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <AppIcon
                  name={item.icon}
                  className={`w-5 h-5 ${location.pathname === item.path ? 'text-current' : item.menuIconColor}`}
                />
                {item.menuLabel}
              </Link>
            )
          )}

          <div className="h-px w-full bg-slate-200 dark:bg-slate-700 my-2" />

          {/* 管理画面へのリンク */}
          <a
            href={API_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 flex items-center justify-between gap-2 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <AppIcon
                name="building"
                className="w-5 h-5 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform"
              />
              <span className="text-base font-bold">システム情報部 総合ポータル</span>
            </div>
            <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 px-2.5 py-0.5 rounded font-bold shrink-0">
              内部NW専用
            </span>
          </a>
        </nav>
      )}
    </header>
  )
}
