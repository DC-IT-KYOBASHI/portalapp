import { useState, useEffect } from 'react'
import { AppIcon } from './AppIcon'

/**
 * 【共通コンポーネント】 トップへ戻るボタン
 *
 * ページを一定量（300px）スクロールした際に画面右下へ表示し、
 * prefers-reduced-motion に対応したスクロールでトップへ戻します。
 */
export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300)
    }

    toggleVisibility()
    window.addEventListener('scroll', toggleVisibility, { passive: true })
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  if (!isVisible) return null

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-50 p-4 bg-teal-600 hover:bg-teal-500 text-white rounded-full shadow-xl transition-all duration-300 hover:-translate-y-1 group border border-white/20 backdrop-blur-sm"
      aria-label="ページトップへ戻る"
    >
      <AppIcon name="arrow-up" className="w-6 h-6" strokeWidth={2.25} />
    </button>
  )
}
