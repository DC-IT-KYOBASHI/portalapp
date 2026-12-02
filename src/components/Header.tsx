import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { API_BASE_URL, APP_CONFIG } from '../config'
import { AppIcon, type AppIconName } from './AppIcon'

/**
 * 【共通コンポーネント】 アプリ全画面共通ヘッダー
 * 
 * ダークモードの切り替え機能と、各アプリ画面へのナビゲーションリンク（スマホ時はハンバーガーメニュー）を提供します。
 * 
 * [新しいアプリを追加した際のメニュー登録方法]
 * 1. 新しい画面のコンポーネントを作成し、App.tsxの `<Routes>` に追加する。
 * 2. 下記の `menuItems` 配列に、新しい画面の名前・パス（URL）・アイコン名を追加する。
 *    （例: { name: '日報ジェネレーター', path: '/nippo', icon: 'file-text' }）
 * これだけで、PC版のリンクとスマホ版のハンバーガーメニューの両方に自動的に追加されます。
 */
export default function Header() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  // 現在のURLパスを取得（アクティブなメニューをハイライトするために使用）
  const location = useLocation()

  // --- ダークモードの切り替え処理 ---
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDarkMode])

  // --- ナビゲーションメニューの定義 ---
  // アプリが増えたら、ここに要素を追加するだけで自動的にメニューが拡張されます
  const menuItems: Array<{ name: string; icon: AppIconName; iconColor: string; path?: string; href?: string }> = [
    { name: 'ホーム', path: '/', icon: 'home', iconColor: 'text-slate-600 dark:text-slate-300' },
    { name: 'お天気・防災', path: '/weather', icon: 'weather', iconColor: 'text-sky-600 dark:text-sky-400' },
    { name: 'ポモドーロ', path: '/pomodoro', icon: 'timer', iconColor: 'text-red-600 dark:text-red-400' },
    { name: 'プロンプト辞典', path: '/prompts', icon: 'prompts', iconColor: 'text-purple-600 dark:text-purple-400' },
    { name: '資格学習ナビ', path: '/certifications', icon: 'certifications', iconColor: 'text-emerald-600 dark:text-emerald-400' },
    { name: 'エアレジCSV統合', href: `${import.meta.env.BASE_URL}airregi-csv/index.html`, icon: 'airregi', iconColor: 'text-orange-600 dark:text-orange-400' },
    { name: 'ポートフォリオ一覧', path: '/portfolios', icon: 'portfolios', iconColor: 'text-indigo-600 dark:text-indigo-400' },
    { name: '使い方マニュアル', path: '/manual', icon: 'manual', iconColor: 'text-cyan-700 dark:text-cyan-400' },
    { name: '不具合報告・要望', path: '/feedback', icon: 'feedback', iconColor: 'text-teal-600 dark:text-teal-400' },
    { name: '更新履歴', path: '/changelog', icon: 'changelog', iconColor: 'text-slate-600 dark:text-slate-300' },
  ]

  // メニューを開閉する関数
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  // 画面遷移時にスマホメニューを自動で閉じる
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
            <span className="hidden sm:inline">
              {APP_CONFIG.PORTAL_NAME}
            </span>
            <span className="sm:hidden">DCITアプリ集</span>
          </Link>
          <span className="shrink-0 whitespace-nowrap bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-200 text-xs font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-teal-200 dark:border-teal-800">
            {APP_CONFIG.VERSION}
          </span>
        </div>

        {/* 右側：ボタン類（PC・スマホ問わず常にハンバーガーメニューを表示） */}
        <div className="flex gap-1 sm:gap-4 items-center shrink-0">
          
          {/* ダークモード切り替えボタン */}
          <button
            type="button"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 text-slate-700 dark:text-amber-300 transition-colors"
            aria-label={isDarkMode ? 'ライトモードに切り替え' : 'ダークモードに切り替え'}
            aria-pressed={isDarkMode}
          >
            <AppIcon name={isDarkMode ? 'sun' : 'moon'} className="w-5 h-5" />
          </button>

          {/* ハンバーガーボタン（常に表示） */}
          <button
            onClick={toggleMenu}
            className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex flex-col justify-center gap-1.5 w-10 h-10"
            aria-label="メニューを開く"
          >
            {/* 3本線（メニューが開いているときはXになるアニメーション） */}
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </div>

      {/* ドロップダウンメニュー（開いているときのみ表示） */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 p-4 glass-panel rounded-2xl flex flex-col gap-2 shadow-2xl border border-slate-200/50 dark:border-slate-700/50 animation-fade-in">
          <div className="text-xs font-bold text-slate-500 mb-2 px-2 uppercase tracking-widest">Menu</div>
          {menuItems.map((item) =>
            item.href ? (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-xl font-bold flex items-center justify-between transition-colors hover:bg-slate-100 dark:hover:bg-white/5"
              >
                <span className="flex items-center gap-3">
                  <AppIcon name={item.icon} className={`w-5 h-5 ${item.iconColor}`} />
                  {item.name}
                  <span className="sr-only">（新しいタブで開く）</span>
                </span>
                <span aria-hidden="true" className="text-xs opacity-50">
                  ↗
                </span>
              </a>
            ) : (
              <Link
                key={item.path}
                to={item.path || '/'}
                className={`p-3 rounded-xl font-bold flex items-center gap-3 transition-colors
                  ${location.pathname === item.path 
                    ? 'bg-teal-500/10 text-teal-600 dark:text-teal-400' 
                    : 'hover:bg-slate-100 dark:hover:bg-white/5'
                  }`}
              >
                <AppIcon
                  name={item.icon}
                  className={`w-5 h-5 ${location.pathname === item.path ? 'text-current' : item.iconColor}`}
                />
                {item.name}
              </Link>
            )
          )}
          
          <div className="h-px w-full bg-slate-200 dark:bg-slate-700 my-2"></div>
          
          {/* 裏側の管理画面へのリンク */}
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
        </div>
      )}
    </header>
  )
}
