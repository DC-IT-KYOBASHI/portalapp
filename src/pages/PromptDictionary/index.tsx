import { useEffect, useState, useMemo } from 'react'
import { promptCategories, type PromptCategory, initialPrompts } from './data/prompts'
import type { PromptData } from '../../types'
import { useApi } from '../../hooks/useApi'
import PromptModal from './components/PromptModal'
import BackToHomeButton from '../../components/BackToHomeButton'
import SearchInput from '../../components/SearchInput'
import { AppIcon } from '../../components/AppIcon'
import {
  AdminEditLink,
  ApiFallbackBanner,
  EmptyStateCard,
  LoadingStateCard,
} from '../../components/DataPagePrimitives'

export default function PromptDictionary() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<PromptCategory | 'すべて'>('すべて')
  const [selectedPrompt, setSelectedPrompt] = useState<PromptData | null>(null)

  const { data, error, isLoading, execute } = useApi<PromptData[]>(initialPrompts)
  const prompts = data || initialPrompts

  // 初期ロード時にサーバー（またはモック）からデータを取得する
  useEffect(() => {
    execute('?api=true&module=PromptDictionary')
  }, [execute])

  // 検索とカテゴリによる絞り込み
  const filteredPrompts = useMemo(() => {
    return prompts.filter((prompt) => {
      const matchCategory = selectedCategory === 'すべて' || prompt.category === selectedCategory
      const matchSearch =
        prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.goal.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prompt.prompt.toLowerCase().includes(searchQuery.toLowerCase())

      return matchCategory && matchSearch
    })
  }, [searchQuery, selectedCategory, prompts])

  return (
    <div className="w-full animation-fade-in flex flex-col md:flex-row gap-8">
      {/* 左サイドバー: カテゴリナビゲーション */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="glass-panel p-6 rounded-3xl sticky top-6">
          <BackToHomeButton className="mb-4" />
          <h3 className="font-bold mb-4 text-muted text-base flex items-center gap-2">
            <AppIcon name="folder" className="w-4 h-4" />
            <span>カテゴリ</span>
          </h3>
          <nav className="flex flex-col gap-2">
            <button
              onClick={() => setSelectedCategory('すべて')}
              className={`text-left px-4 py-2 rounded-xl transition-colors 
                ${selectedCategory === 'すべて'
                  ? 'bg-blue-500 text-white font-bold'
                  : 'hover:bg-white/20 dark:hover:bg-white/10'
                }`}
            >
              すべて
            </button>
            {promptCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-left px-4 py-2 rounded-xl transition-colors 
                  ${selectedCategory === cat
                    ? 'bg-blue-500 text-white font-bold'
                    : 'hover:bg-white/20 dark:hover:bg-white/10'
                  }`}
              >
                {cat}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* 右メインエリア: 検索と結果一覧 */}
      <section className="flex-1">
        {/* ヘッダーと検索ボックス */}
        <div className="mb-8">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-2">
            <h2 className="text-3xl font-black tracking-tight flex items-center gap-3">
              <AppIcon name="prompts" className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              <span>AIプロンプト逆引き辞典</span>
            </h2>
            <AdminEditLink module="PromptDictionary" label="プロンプトの追加・編集ページへ" />
          </div>
          <p className="text-base text-body mb-6 leading-relaxed">
            やりたい事から、効果的なAIへの指示（プロンプト）を探せます。
          </p>

          <SearchInput
            id="prompt-search"
            label="プロンプトのタイトルや目的で検索"
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="例: 要約、エラーチェック、キャッチコピー..."
          />
        </div>

        {/* 検索結果（カードグリッド） */}
        <div className="mb-4 text-sm font-bold text-muted flex justify-between items-center">
          <span>全 {filteredPrompts.length} 件</span>
          {isLoading && <span className="text-blue-500 animate-pulse">データを読み込み中...</span>}
        </div>

        {error && (
          <ApiFallbackBanner error={error} fallbackSource="ローカルに保持されている初期データ" />
        )}

        {isLoading ? (
          <LoadingStateCard iconColorClass="text-purple-600 dark:text-purple-400" />
        ) : filteredPrompts.length === 0 ? (
          <EmptyStateCard
            icon="search-x"
            title="該当するプロンプトが見つかりませんでした。"
            hint="別のキーワードで検索するか、カテゴリを「すべて」にしてください。"
          />
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filteredPrompts.map((prompt) => (
              <button
                key={prompt.id}
                onClick={() => setSelectedPrompt(prompt)}
                className="text-left glass-panel rounded-3xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group border border-white/40 dark:border-white/10 flex flex-col h-full"
              >
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                    {prompt.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {prompt.title}
                </h3>
                <p className="text-base text-body mb-4 flex-1 line-clamp-2 leading-relaxed">{prompt.goal}</p>
                <div className="text-blue-600 dark:text-blue-400 text-sm font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  詳細を見る →
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* モーダル表示領域 */}
      <PromptModal prompt={selectedPrompt} onClose={() => setSelectedPrompt(null)} />
    </div>
  )
}
