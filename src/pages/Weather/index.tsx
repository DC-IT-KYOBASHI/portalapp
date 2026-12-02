import { useState, useEffect } from 'react'
import { fetchWeatherDataFromJMA } from './services/jmaApi'
import type { WeatherFullData } from './types'
import CurrentWeatherCard from './components/CurrentWeatherCard'
import WarningAlertBanner from './components/WarningAlertBanner'
import WeeklyForecastTable from './components/WeeklyForecastTable'
import BackToHomeButton from '../../components/BackToHomeButton'
import { AppIcon } from '../../components/AppIcon'

export default function Weather() {
  const [data, setData] = useState<WeatherFullData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const loadData = async (force = false) => {
    try {
      if (force) {
        setIsRefreshing(true)
      } else {
        setLoading(true)
      }
      setError(null)
      const res = await fetchWeatherDataFromJMA(force)
      setData(res)
    } catch (err: any) {
      setError(err.message || '天気情報の取得に失敗しました。')
    } finally {
      setLoading(false)
      setIsRefreshing(false)
    }
  }

  useEffect(() => {
    loadData(false)
  }, [])

  // キャッシュ情報（最終取得時刻 & 次回自動更新目安）
  const formattedLastUpdated = data?.lastUpdated
    ? new Date(data.lastUpdated).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
    : ''

  const nextUpdateTime = data?.lastUpdated
    ? new Date(data.lastUpdated + 30 * 60 * 1000).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
    : ''

  return (
    <div className="w-full space-y-6 animation-fade-in">
      {/* ページヘッダー */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <BackToHomeButton />
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-2.5">
            <AppIcon name="weather" className="w-8 h-8 text-sky-600 dark:text-sky-400" />
            <span>大阪市 お天気・気圧・防災情報</span>
          </h1>
        </div>

        {/* 更新ボタン & キャッシュステータス */}
        <div className="flex flex-col items-end gap-1">
          <button
            onClick={() => loadData(true)}
            disabled={loading || isRefreshing}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-1.5 disabled:opacity-50"
          >
            <AppIcon name="refresh" className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? '気象庁から取得中...' : 'データを更新 (30分毎)'}</span>
          </button>
          {formattedLastUpdated && (
            <span className="text-xs text-muted">
              最終取得: {formattedLastUpdated} (次回目安: {nextUpdateTime})
            </span>
          )}
        </div>
      </div>

      {/* ローディング状態 */}
      {loading && !data && (
        <div className="glass-panel p-12 rounded-3xl text-center space-y-4">
          <div className="flex justify-center">
            <AppIcon name="loader" className="w-10 h-10 text-sky-600 dark:text-sky-400 animate-spin" />
          </div>
          <p className="font-bold text-base opacity-80">気象庁より最新の天気・気圧・警報データを取得しています...</p>
        </div>
      )}

      {/* エラー状態 */}
      {error && !data && (
        <div className="glass-panel p-8 rounded-3xl border border-red-500/20 bg-red-500/5 text-center space-y-4">
          <div className="flex justify-center">
            <AppIcon name="alert-triangle" className="w-10 h-10 text-red-600 dark:text-red-400" />
          </div>
          <p className="text-sm text-red-600 dark:text-red-400 font-bold">{error}</p>
          <button
            onClick={() => loadData(true)}
            className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-bold shadow-md hover:bg-red-700 transition-all"
          >
            再試行する
          </button>
        </div>
      )}

      {/* メイン表示コンテンツ */}
      {data && (
        <div className="space-y-6">
          {/* 1. 現在の実況＆今日の天気・気圧 */}
          <CurrentWeatherCard
            current={data.current}
            today={data.today}
            cityName={data.cityName}
          />

          {/* 2. 警報・注意報バナー */}
          <WarningAlertBanner
            warnings={data.warnings}
            headlineText={data.warningHeadlineText}
          />

          {/* 3. 今日・明日の降水確率 ＆ 週間天気予報 */}
          <WeeklyForecastTable
            today={data.today}
            tomorrow={data.tomorrow}
            weekly={data.weekly}
          />

          {/* 4. 大阪府 気象概況（気象台発表） */}
          {data.overviewText && (
            <div className="glass-panel p-5 sm:p-6 rounded-3xl border border-white/50 dark:border-white/15 shadow-md">
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <AppIcon name="file-text" className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                <span>大阪府 気象概況（大阪管区気象台 発表）</span>
              </h3>
              <p className="text-base leading-relaxed text-body whitespace-pre-line bg-black/5 dark:bg-white/5 p-4 rounded-2xl">
                {data.overviewText}
              </p>
            </div>
          )}

          {/* 出典クレジット */}
          <div className="text-center pt-4 text-sm text-muted space-y-1">
            <p>データ出典: <a href="https://www.jma.go.jp/" target="_blank" rel="noopener noreferrer" className="underline hover:text-body">気象庁公式オープンデータ (JMA)</a></p>
            <p>※ サーバー負荷軽減のため、30分間に1回のペースで自動キャッシュ更新を行っています。</p>
          </div>
        </div>
      )}
    </div>
  )
}
