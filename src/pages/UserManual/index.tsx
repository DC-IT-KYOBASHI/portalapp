import { useMemo, useState } from 'react'
import BackToHomeButton from '../../components/BackToHomeButton'
import SearchInput from '../../components/SearchInput'
import { APP_CONFIG } from '../../config'
import { resolveBaseHref } from '../../data/portalApps'
import { formatJapaneseDate } from '../../utils/date'
import {
  MANUAL_UPDATED_AT,
  appGuides,
  faqItems,
  manualBasicTips,
  type AppGuideSection,
  type ManualFaqItem,
} from './data/manualData'
import ManualFaqSection from './components/ManualFaqSection'
import ManualGuideCard from './components/ManualGuideCard'
import { ManualIcon } from './components/ManualIcon'
import ManualScreenshot from './components/ManualScreenshot'

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId)
  if (!el) return
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
}

function matchesBasicSection(query: string): boolean {
  if (!query) return true
  const baseText = [
    '画面の見方',
    '基本操作',
    'ホーム画面',
    'お気に入り',
    'ブックマーク',
    'メニュー',
    'ダークモード',
    ...manualBasicTips.flatMap((tip) => [tip.title, tip.description]),
  ]
    .join(' ')
    .toLowerCase()
  return baseText.includes(query)
}

function matchesGuide(section: AppGuideSection, query: string): boolean {
  if (!query) return true
  const searchable = [
    section.title,
    section.quickNeed,
    section.audienceTag ?? '',
    section.summary,
    ...(section.steps ?? []),
    ...(section.points ?? []),
    section.note?.title ?? '',
    section.note?.body ?? '',
    ...section.keywords,
  ]
    .join(' ')
    .toLowerCase()
  return searchable.includes(query)
}

function matchesFaq(item: ManualFaqItem, query: string): boolean {
  if (!query) return true
  const searchable = [item.q, item.a, ...item.keywords].join(' ').toLowerCase()
  return searchable.includes(query)
}

export default function UserManual() {
  const [searchQuery, setSearchQuery] = useState('')
  const normalizedQuery = searchQuery.trim().toLowerCase()
  const isSearching = normalizedQuery.length > 0

  const showBasics = useMemo(
    () => matchesBasicSection(normalizedQuery),
    [normalizedQuery]
  )
  const filteredGuides = useMemo(
    () => appGuides.filter((section) => matchesGuide(section, normalizedQuery)),
    [normalizedQuery]
  )
  const filteredFaqItems = useMemo(
    () => faqItems.filter((item) => matchesFaq(item, normalizedQuery)),
    [normalizedQuery]
  )

  const totalMatches =
    (showBasics ? 1 : 0) + filteredGuides.length + filteredFaqItems.length
  const userManualPdfUrl = resolveBaseHref('manual/01_portal_user_manual.pdf')

  return (
    <div className="w-full animation-fade-in pb-12 space-y-10">
      {/* ヘッダー */}
      <div className="space-y-5">
        <BackToHomeButton className="mb-2" />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
              <ManualIcon name="manual" className="w-8 h-8 text-cyan-700 dark:text-cyan-400" />
              <span>使い方マニュアル</span>
            </h1>
            <p className="text-base text-body mt-2 leading-relaxed">
              {APP_CONFIG.PORTAL_NAME}（{APP_CONFIG.VERSION}
              ）の使い方を、実際の画面付きでわかりやすくまとめています。アカウント登録やログインは不要です。
            </p>
            <p className="inline-flex items-center gap-2 text-sm font-bold px-3.5 py-1.5 rounded-xl bg-slate-500/10 border border-slate-500/20 text-body mt-3">
              <ManualIcon name="calendar" className="w-4 h-4 text-slate-600 dark:text-slate-300" />
              <span>
                {formatJapaneseDate(MANUAL_UPDATED_AT)}
                時点の内容です（機能の追加・改善にあわせて、画面や内容は随時更新されます）
              </span>
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold px-3.5 py-1.5 rounded-xl bg-teal-500/10 text-teal-700 dark:text-teal-300 border border-teal-500/20 w-fit shrink-0">
            利用者向け・ログイン不要
          </span>
        </div>

        {/* PDF版マニュアル閲覧案内 */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 border border-blue-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ManualIcon name="file-text" className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <span>PDF版マニュアル（印刷・保存用）</span>
            </p>
            <p className="text-sm text-body leading-relaxed">
              このページと同じ内容を、印刷やオフライン確認に便利なPDF形式でも閲覧できます。
            </p>
          </div>
          <a
            href={userManualPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white transition-colors shrink-0"
          >
            <ManualIcon name="file-text" className="w-4 h-4" />
            <span>PDF版マニュアルを開く（PDF・別タブ）</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* マニュアル内キーワード検索 */}
        <div className="space-y-2.5">
          <SearchInput
            id="manual-search"
            label="マニュアル内の機能やFAQをキーワード検索"
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="例: タイマー、過去問、エアレジ、403、ダークモード..."
          />
          {isSearching && (
            <div
              role="status"
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-2 px-1 text-sm font-bold text-muted"
            >
              <span>
                「{searchQuery.trim()}」の検索結果：基本操作 {showBasics ? 1 : 0} 件 ／ アプリ{' '}
                {filteredGuides.length} 件 ／ FAQ {filteredFaqItems.length} 件
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-black/5 dark:bg-white/10 hover:bg-blue-500/15 text-blue-700 dark:text-blue-300 transition-colors"
              >
                <ManualIcon name="x" className="w-3.5 h-3.5" />
                <span>検索をクリア</span>
              </button>
            </div>
          )}
        </div>

        {/* やりたいことから探す（早見表：appGuides から自動生成） */}
        {!isSearching && (
          <nav
            aria-label="やりたいことから探す早見表"
            className="glass-panel rounded-3xl p-5 sm:p-6 border border-white/50 dark:border-white/15 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-base font-bold tracking-tight flex items-center gap-2">
                <ManualIcon name="compass" className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>やりたいことから探す（クリックで説明へ移動）</span>
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('manual-basics')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-bold bg-blue-500/10 text-blue-700 dark:text-blue-300 hover:bg-blue-500/20 transition-colors"
                >
                  <ManualIcon name="sparkles" className="w-4 h-4" />
                  <span>まず基本操作を見る</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('manual-faq')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-bold bg-black/5 dark:bg-white/10 hover:bg-blue-500/15 transition-colors"
                >
                  <ManualIcon name="help-circle" className="w-4 h-4" />
                  <span>困ったとき（FAQ）</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {appGuides.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(`manual-${item.id}`)}
                  className="text-left p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-blue-500/10 border border-transparent hover:border-blue-500/20 transition-colors flex items-center justify-between gap-3 group"
                >
                  <span className="text-sm sm:text-base text-body leading-snug">
                    {item.quickNeed}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 dark:text-blue-300 shrink-0">
                    <ManualIcon name={item.icon} className="w-4 h-4" />
                    <span>{item.title}</span>
                    {item.quickBadge && (
                      <span className="hidden sm:inline text-xs px-2 py-0.5 rounded bg-orange-500/15 text-orange-700 dark:text-orange-300">
                        {item.quickBadge}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>

      {/* 検索結果が0件の場合 */}
      {isSearching && totalMatches === 0 ? (
        <div className="glass-panel rounded-3xl p-10 text-center space-y-4 border border-white/50 dark:border-white/15">
          <div className="flex justify-center">
            <ManualIcon name="search-x" className="w-10 h-10 text-muted" />
          </div>
          <p className="text-base font-bold">
            「{searchQuery.trim()}」に一致するマニュアル項目が見つかりませんでした。
          </p>
          <p className="text-base text-muted">
            別のキーワード（例：天気、タイマー、過去問、403）でお試しいただくか、検索をクリアしてください。
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            すべて表示する
          </button>
        </div>
      ) : (
        <>
          {/* セクション1：基本構成と共通操作（ファーストビュー近傍のため通常描画） */}
          {showBasics && (
            <section
              id="manual-basics"
              aria-labelledby="manual-basics-heading"
              className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/50 dark:border-white/15 space-y-6 scroll-mt-6"
            >
              <div>
                <h2 id="manual-basics-heading" className="text-2xl font-black tracking-tight mb-2">
                  1. 画面の見方と基本操作
                </h2>
                <p className="text-base text-body leading-relaxed">
                  パソコンでもスマートフォンでも同じURLから使えます。よく使う方はブラウザの「お気に入り（ブックマーク）」へ登録しておくとすぐ開けます。
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <ManualScreenshot
                  filename="01_home.webp"
                  alt="ポータルホーム画面"
                  caption="ポータルホーム画面（上の天気欄と各アプリのカードが並んでいます）"
                  priority="high"
                />
                <ManualScreenshot
                  filename="02_menu.webp"
                  alt="ヘッダーメニューを開いた状態"
                  caption="右上のメニューボタンを押すと、すべての画面へすぐ移動できます"
                  priority="lazy"
                />
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-base">
                {manualBasicTips.map((tip) => (
                  <li key={tip.title} className="p-4 rounded-2xl bg-black/5 dark:bg-white/5">
                    <strong className="flex items-center gap-2 mb-1.5 text-slate-900 dark:text-white">
                      <ManualIcon name={tip.icon} className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>{tip.title}</span>
                    </strong>
                    <span className="text-body">{tip.description}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* セクション2：各アプリの使い方 */}
          {filteredGuides.length > 0 && (
            <section aria-labelledby="manual-apps-heading" className="space-y-6">
              <h2 id="manual-apps-heading" className="text-2xl font-black tracking-tight pl-2">
                2. 各アプリの使い方
              </h2>
              {filteredGuides.map((section) => (
                <ManualGuideCard key={section.id} section={section} />
              ))}
            </section>
          )}

          {/* セクション3：よくある質問（FAQ） */}
          {(!isSearching || filteredFaqItems.length > 0) && (
            <ManualFaqSection items={filteredFaqItems} />
          )}
        </>
      )}
    </div>
  )
}
