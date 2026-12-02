import { useEffect, useMemo, useState } from 'react'
import { initialPortfolios } from './data/portfolios'
import type { PortfolioData } from '../../types'
import { useApi } from '../../hooks/useApi'
import { API_BASE_URL } from '../../config'
import BackToHomeButton from '../../components/BackToHomeButton'
import SearchInput from '../../components/SearchInput'
import { AppIcon } from '../../components/AppIcon'
import { isSafeHttpUrl } from '../../utils/url'

function resolveThumbnailUrl(thumbnail?: string): string {
  const value = (thumbnail || '').trim()
  if (!value) return ''
  if (/^https?:\/\//i.test(value)) return value
  if (value.startsWith('uploads/portfolios/')) {
    const base = API_BASE_URL.endsWith('/') ? API_BASE_URL : `${API_BASE_URL}/`
    return `${base}${value}`
  }
  return ''
}

export default function Portfolios() {
  const [searchQuery, setSearchQuery] = useState('')

  const { data, error, isLoading, execute } =
    useApi<PortfolioData[]>(initialPortfolios)
  const portfolios = Array.isArray(data) ? data : initialPortfolios

  useEffect(() => {
    execute('?api=true&module=Portfolios')
  }, [execute])

  const filteredPortfolios = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return portfolios
    return portfolios.filter(
      (item) =>
        (item.title || '').toLowerCase().includes(q) ||
        (item.author || '').toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q)
    )
  }, [portfolios, searchQuery])

  return (
    <div className="w-full animation-fade-in pb-12">
      <div className="mb-8">
        <BackToHomeButton className="mb-3" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-2">
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
            <AppIcon name="portfolios" className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            <span>ポートフォリオ一覧</span>
          </h1>
          <a
            href={`${API_BASE_URL}?module=Portfolios`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 px-3 py-2 rounded-lg transition-colors font-bold w-fit border border-blue-500/20"
          >
            <AppIcon name="pencil" className="w-4 h-4" />
            <span>ポートフォリオの追加・編集ページへ</span>
            <span className="text-xs bg-red-500/10 text-red-600 dark:text-red-300 px-2 py-0.5 rounded ml-1 border border-red-500/20">
              内部NW専用
            </span>
          </a>
        </div>

        <p className="text-base text-body mb-6 leading-relaxed">
          事業所で制作したWebアプリ・Webサイトなどのポートフォリオ作品を紹介しています。公開サイトやGitHubリポジトリをぜひご覧ください。
        </p>

        <SearchInput
          id="portfolio-search"
          label="作品タイトル・制作者名・キーワードで検索"
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="タイトル・制作者・キーワードで検索..."
          className="max-w-2xl"
          inputClassName="py-3.5"
        />
      </div>

      <div className="mb-4 text-sm font-bold text-muted flex justify-between items-center">
        <span>全 {filteredPortfolios.length} 件</span>
        {isLoading && (
          <span className="text-blue-500 animate-pulse">
            データを読み込み中...
          </span>
        )}
      </div>

      {error && (
        <div
          role="status"
          className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 flex items-center gap-3 text-sm font-bold"
        >
          <AppIcon name="alert-triangle" className="w-5 h-5" />
          <span>
            サーバーとの通信に失敗したため、アプリ内蔵の標準データを表示しています。（{error}）
          </span>
        </div>
      )}

      {isLoading ? (
        <div className="glass-panel rounded-3xl p-12 flex flex-col items-center justify-center opacity-70">
          <AppIcon name="loader" className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-spin mb-4" />
          <p className="font-bold">データを読み込み中...</p>
        </div>
      ) : filteredPortfolios.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 flex flex-col items-center justify-center opacity-60">
          <AppIcon name="portfolios" className="w-10 h-10 text-muted mb-4" />
          <p className="font-bold">該当するポートフォリオが見つかりませんでした。</p>
          <p className="text-sm mt-2">
            別のキーワードで検索するか、検索欄をクリアしてください。
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPortfolios.map((item) => {
            const thumbUrl = resolveThumbnailUrl(item.thumbnail)
            const safeDemo = isSafeHttpUrl(item.demoUrl) ? item.demoUrl.trim() : ''
            const safeGithub = isSafeHttpUrl(item.githubUrl) ? item.githubUrl.trim() : ''

            return (
              <article
                key={item.id}
                className="glass-panel rounded-3xl overflow-hidden border border-white/40 dark:border-white/10 flex flex-col hover:shadow-xl transition-shadow"
              >
                {thumbUrl ? (
                  <img
                    src={thumbUrl}
                    alt={`${item.title}のサムネイル`}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-video object-cover bg-slate-100 dark:bg-slate-800 border-b border-black/5 dark:border-white/10"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-full aspect-video bg-gradient-to-br from-indigo-500/15 via-sky-500/15 to-teal-500/15 border-b border-black/5 dark:border-white/10 flex items-center justify-center text-indigo-600/60 dark:text-indigo-300/60"
                  >
                    <AppIcon name="monitor" className="w-12 h-12" />
                  </div>
                )}

                <div className="p-6 flex flex-col gap-3 flex-1">
                  <header className="flex flex-col gap-1.5">
                    {item.author && (
                      <span className="inline-flex items-center gap-1 w-fit px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                        <AppIcon name="user" className="w-3.5 h-3.5" />
                        <span>{item.author}</span>
                      </span>
                    )}
                    <h2 className="text-xl font-black tracking-tight leading-snug">
                      {item.title}
                    </h2>
                  </header>

                  {item.description && (
                    <p className="text-base text-body leading-relaxed whitespace-pre-wrap flex-1">
                      {item.description}
                    </p>
                  )}

                  {(safeDemo || safeGithub) && (
                    <footer className="pt-3 mt-auto border-t border-black/10 dark:border-white/10 flex flex-wrap gap-2">
                      {safeDemo && (
                        <a
                          href={safeDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
                        >
                          <AppIcon name="globe" className="w-4 h-4" />
                          <span>公開サイトを見る</span>
                          <span className="sr-only">（{item.title}）</span>
                          <span aria-hidden="true" className="opacity-80">
                            ↗
                          </span>
                        </a>
                      )}
                      {safeGithub && (
                        <a
                          href={safeGithub}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-bold bg-slate-800 text-white hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white transition-colors"
                        >
                          <AppIcon name="github" className="w-4 h-4" />
                          <span>GitHubを見る</span>
                          <span className="sr-only">（{item.title}）</span>
                          <span aria-hidden="true" className="opacity-80">
                            ↗
                          </span>
                        </a>
                      )}
                    </footer>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
