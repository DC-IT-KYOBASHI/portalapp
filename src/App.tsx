import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import PortalHome from './pages/PortalHome'
import PomodoroTimer from './pages/PomodoroTimer'
import PromptDictionary from './pages/PromptDictionary'
import Certifications from './pages/Certifications'
import Portfolios from './pages/Portfolios'
import FeedbackForm from './pages/FeedbackForm'
import Changelog from './pages/Changelog'
import Weather from './pages/Weather'
import Header from './components/Header'
import ScrollToTopButton from './components/ScrollToTopButton'
import { AppIcon } from './components/AppIcon'

const UserManual = lazy(() => import('./pages/UserManual'))

/**
 * Reactアプリのメインファイル (App.tsx)
 * 
 * [新しいアプリ画面を追加する手順]
 * 1. `src/pages/` フォルダの中に新しいアプリのフォルダ（例: MyNewApp）を作る。
 * 2. その中に `index.tsx` を作り、画面のデザインを書く。
 * 3. この App.tsx の上部で `import MyNewApp from './pages/MyNewApp'` のように読み込む。
 * 4. 下記の `<Routes>` の中に `<Route path="/mynewapp" element={<MyNewApp />} />` を足す。
 * 5. `src/components/Header.tsx` を開いて、メニューに追加する。
 */
function App() {
  return (
    <div className="min-h-screen flex flex-col p-6 max-w-7xl mx-auto relative">
      
      {/* 画面上部の共通ヘッダー（ハンバーガーメニュー含む） */}
      <Header />

      {/* 画面右下のトップへ戻るボタン */}
      <ScrollToTopButton />

      {/* 画面遷移エリア */}
      <main className="flex-1 w-full">
        <Routes>
          <Route path="/" element={<PortalHome />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/pomodoro" element={<PomodoroTimer />} />
          <Route path="/prompts" element={<PromptDictionary />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/portfolios" element={<Portfolios />} />
          <Route
            path="/manual"
            element={
              <Suspense
                fallback={
                  <div
                    role="status"
                    aria-live="polite"
                    className="glass-panel rounded-3xl p-12 flex flex-col items-center justify-center gap-3 opacity-75"
                  >
                    <AppIcon name="manual" className="w-8 h-8 text-cyan-600 dark:text-cyan-400 animate-pulse" />
                    <p className="font-bold text-sm">使い方マニュアルを読み込んでいます...</p>
                  </div>
                }
              >
                <UserManual />
              </Suspense>
            }
          />
          <Route path="/feedback" element={<FeedbackForm />} />
          <Route path="/changelog" element={<Changelog />} />
        </Routes>
      </main>
      
    </div>
  )
}

export default App
