import type { WeeklyForecastItem, DailyForecast } from '../types'
import { getWeatherEmoji } from '../services/jmaApi'
import { AppIcon, WeatherIcon } from '../../../components/AppIcon'

interface Props {
  today: DailyForecast
  tomorrow: DailyForecast | null
  weekly: WeeklyForecastItem[]
}

export default function WeeklyForecastTable({ today, tomorrow, weekly }: Props) {
  const todayIcon = today.weatherIcon ?? getWeatherEmoji(today.weatherCode).icon
  const tomorrowIcon = tomorrow
    ? tomorrow.weatherIcon ?? getWeatherEmoji(tomorrow.weatherCode).icon
    : 'cloud-sun'

  return (
    <div className="space-y-6">
      {/* 今日・明日の時間帯別降水確率 */}
      <div className="glass-panel p-5 rounded-3xl border border-white/50 dark:border-white/15 shadow-md">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <AppIcon name="clock" className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <span>今日・明日の降水確率と詳細</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 今日 */}
          <div className="bg-black/5 dark:bg-white/5 p-4 rounded-2xl">
            <div className="flex justify-between items-center gap-2 mb-2">
              <span className="text-base font-bold">今日 ({today.date})</span>
              <span className="inline-flex items-center gap-1.5 text-base font-bold">
                <WeatherIcon type={todayIcon} className="w-5 h-5" />
                <span>{today.weatherText}</span>
              </span>
            </div>
            
            {today.pops.length > 0 ? (
              <div className="grid grid-cols-4 gap-2 text-center mt-3 pt-3 border-t border-black/5 dark:border-white/10">
                {today.pops.map((slot, idx) => (
                  <div key={idx} className="bg-white/70 dark:bg-black/20 p-2 rounded-xl">
                    <div className="text-xs text-muted font-bold">{slot.timeLabel}</div>
                    <div className="text-base font-extrabold text-blue-600 dark:text-blue-400 mt-0.5">
                      {slot.pop}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-muted mt-2">時間帯別降水確率は発表されていません</div>
            )}
          </div>

          {/* 明日 */}
          {tomorrow && (
            <div className="bg-black/5 dark:bg-white/5 p-4 rounded-2xl">
              <div className="flex justify-between items-center gap-2 mb-1">
                <span className="text-base font-bold">明日 ({tomorrow.date})</span>
                <span className="inline-flex items-center gap-1.5 text-base font-bold">
                  <WeatherIcon type={tomorrowIcon} className="w-5 h-5" />
                  <span>{tomorrow.weatherText}</span>
                </span>
              </div>
              
              {/* 気温表示 */}
              {(tomorrow.tempMax || tomorrow.tempMin) && (
                <div className="text-sm font-bold mb-2">
                  {tomorrow.tempMax && <span className="text-red-600 dark:text-red-400 mr-2">予想最高 {tomorrow.tempMax}℃</span>}
                  {tomorrow.tempMin && <span className="text-blue-600 dark:text-blue-400">予想最低 {tomorrow.tempMin}℃</span>}
                </div>
              )}

              {/* 明日の時間帯別降水確率 */}
              {tomorrow.pops.length > 0 && (
                <div className="grid grid-cols-4 gap-2 text-center my-2 pt-2 border-t border-black/5 dark:border-white/10">
                  {tomorrow.pops.map((slot, idx) => (
                    <div key={idx} className="bg-white/70 dark:bg-black/20 p-2 rounded-xl">
                      <div className="text-xs text-muted font-bold">{slot.timeLabel}</div>
                      <div className="text-sm font-extrabold text-blue-600 dark:text-blue-400 mt-0.5">
                        {slot.pop}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-2 pt-2 border-t border-black/5 dark:border-white/10 text-sm text-body space-y-1">
                {tomorrow.wind && (
                  <div className="flex items-start gap-1.5">
                    <AppIcon name="wind" className="w-4 h-4 mt-0.5 text-sky-600 dark:text-sky-400" />
                    <span>風: {tomorrow.wind}</span>
                  </div>
                )}
                {tomorrow.wave && (
                  <div className="flex items-start gap-1.5">
                    <AppIcon name="waves" className="w-4 h-4 mt-0.5 text-blue-600 dark:text-blue-400" />
                    <span>波: {tomorrow.wave}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 週間天気予報（7日間） */}
      <div className="glass-panel p-5 rounded-3xl border border-white/50 dark:border-white/15 shadow-md">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <AppIcon name="calendar" className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          <span>週間天気予報（大阪府・大阪市）</span>
        </h3>

        {weekly.length === 0 ? (
          <div className="text-center py-6 text-base text-muted">週間予報データを読み込み中...</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {weekly.map((item, idx) => {
              const isSunday = item.dayOfWeek === '日'
              const isSaturday = item.dayOfWeek === '土'
              const itemIcon = item.weatherIcon ?? getWeatherEmoji(item.weatherCode).icon

              return (
                <div
                  key={idx}
                  className="bg-black/5 dark:bg-white/5 p-3 rounded-2xl flex flex-col items-center text-center transition-all hover:bg-black/10 dark:hover:bg-white/10"
                >
                  {/* 日付・曜日 */}
                  <div className="text-sm font-bold mb-1">
                    <span>{item.date}</span>
                    <span
                      className={`ml-1 ${
                        isSunday
                          ? 'text-red-600 dark:text-red-400'
                          : isSaturday
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-muted'
                      }`}
                    >
                      ({item.dayOfWeek})
                    </span>
                  </div>

                  {/* 天気アイコン */}
                  <div className="my-2.5">
                    <WeatherIcon type={itemIcon} className="w-8 h-8" />
                  </div>

                  {/* 天気名 */}
                  <div className="text-sm font-semibold truncate w-full mb-2 text-body" title={item.weatherText}>
                    {item.weatherText}
                  </div>

                  {/* 気温 */}
                  <div className="w-full flex justify-center gap-1.5 text-sm font-bold my-1">
                    <span className="text-red-600 dark:text-red-400">{item.tempMax}</span>
                    <span className="text-muted">/</span>
                    <span className="text-blue-600 dark:text-blue-400">{item.tempMin}</span>
                  </div>

                  {/* 降水確率 */}
                  <div className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-500/10 px-2.5 py-0.5 rounded-full mt-1 border border-blue-500/20">
                    <AppIcon name="umbrella" className="w-3.5 h-3.5" />
                    <span>{item.pop}</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
