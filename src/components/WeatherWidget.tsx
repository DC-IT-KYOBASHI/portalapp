import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchWeatherDataFromJMA, getWeatherEmoji } from '../pages/Weather/services/jmaApi'
import type { WeatherFullData } from '../pages/Weather/types'
import { AppIcon, WeatherIcon } from './AppIcon'

export default function WeatherWidget() {
  const [data, setData] = useState<WeatherFullData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    fetchWeatherDataFromJMA(false)
      .then((res) => {
        if (isMounted) {
          setData(res)
          setLoading(false)
        }
      })
      .catch((err) => {
        console.warn('WeatherWidget fetch warning:', err)
        if (isMounted) setLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [])

  if (loading) {
    return (
      <div className="glass-panel rounded-2xl p-4 flex items-center justify-between border border-white/40 dark:border-white/10 animate-pulse">
        <div className="flex items-center gap-3">
          <AppIcon name="weather" className="w-6 h-6 text-sky-600 dark:text-sky-400" />
          <span className="text-sm text-muted font-bold">大阪市の天気を読み込み中...</span>
        </div>
      </div>
    )
  }

  if (!data) return null

  // 警報・注意報の件数
  const warningCount = data.warnings.length
  const todayIcon = data.today.weatherIcon ?? getWeatherEmoji(data.today.weatherCode).icon

  return (
    <Link
      to="/weather"
      className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border border-sky-500/20 hover:border-sky-500/40 bg-sky-500/5 hover:bg-sky-500/10 transition-all duration-300 shadow-sm hover:shadow-md group"
      title="クリックしてお天気・気圧・警報の詳細を見る"
    >
      {/* 左側：エリアと天気・気温 */}
      <div className="flex items-center gap-3.5">
        <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/15 group-hover:scale-110 transition-transform">
          <WeatherIcon type={todayIcon} className="w-8 h-8" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-sky-700 dark:text-sky-300">
              大阪市
            </span>
            <span className="text-sm font-bold text-body">
              {data.today.weatherText}
            </span>
          </div>
          <div className="flex flex-wrap items-baseline gap-2.5 mt-0.5">
            {data.current?.temperature !== null && data.current?.temperature !== undefined ? (
              <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
                {data.current.temperature}℃
              </span>
            ) : null}
            {(data.today.tempMax || data.today.tempMin) && (
              <span className="text-sm text-body">
                {data.today.tempMax && <span className="text-red-600 dark:text-red-400 font-bold mr-1.5">{data.today.tempMax}℃</span>}
                {data.today.tempMin && <span className="text-blue-600 dark:text-blue-400 font-bold">{data.today.tempMin}℃</span>}
              </span>
            )}
            {data.current?.pressure && (
              <span className="inline-flex items-center gap-1 text-sm text-muted">
                <AppIcon name="gauge" className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>{data.current.pressure}hPa</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 右側：警報ステータス ＆ 詳細リンク */}
      <div className="flex flex-wrap items-center gap-2.5 self-end sm:self-auto">
        {warningCount > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {data.warnings.map((w, idx) => (
              <span
                key={idx}
                className={`text-xs px-2.5 py-1 rounded-lg font-bold inline-flex items-center gap-1 shadow-sm ${
                  w.type === 'special'
                    ? 'bg-purple-600 text-white animate-pulse'
                    : w.type === 'warning'
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-amber-500/20 text-amber-900 dark:text-amber-200 border border-amber-500/30'
                }`}
              >
                <AppIcon name="alert-triangle" className="w-3.5 h-3.5" />
                <span>{w.name}</span>
              </span>
            ))}
          </div>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-full font-bold">
            <AppIcon name="check-circle" className="w-3.5 h-3.5" />
            <span>警報・注意報なし</span>
          </span>
        )}

        <span className="text-sm font-bold text-sky-700 dark:text-sky-300 group-hover:translate-x-0.5 transition-transform flex items-center">
          詳細 →
        </span>
      </div>
    </Link>
  )
}
