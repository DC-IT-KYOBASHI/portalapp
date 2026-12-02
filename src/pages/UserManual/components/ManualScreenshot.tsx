import { useState } from 'react'
import { resolveManualImageSrc } from '../../../utils/url'
import { AppIcon } from '../../../components/AppIcon'

interface ManualScreenshotProps {
  filename: string
  alt: string
  caption: string
  priority?: 'high' | 'lazy'
  className?: string
}

/**
 * マニュアル用の画面キャプチャ表示コンポーネント。
 * - ファイル名のホワイトリスト検証
 * - LCP 画像のみ fetchPriority="high"（loading="lazy" なし）、画面外画像は loading="lazy" 単独
 * - 画像読み込み失敗時のフォールバック表示
 */
export default function ManualScreenshot({
  filename,
  alt,
  caption,
  priority = 'lazy',
  className = '',
}: ManualScreenshotProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const src = resolveManualImageSrc(filename)
  const hasError = !src || failedSrc === src

  return (
    <figure className={`space-y-2 ${className}`.trim()}>
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="w-full aspect-[16/10] rounded-2xl border border-black/10 dark:border-white/15 bg-slate-100 dark:bg-slate-800/60 flex flex-col items-center justify-center gap-2 p-6 text-center opacity-70"
        >
          <AppIcon name="image" className="w-9 h-9 text-muted" />
          <span className="text-sm font-bold">画面キャプチャを読み込めませんでした</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={1280}
          height={800}
          loading={priority === 'lazy' ? 'lazy' : undefined}
          fetchPriority={priority === 'high' ? 'high' : undefined}
          decoding="async"
          onError={() => setFailedSrc(src)}
          className="w-full h-auto rounded-2xl border border-black/10 dark:border-white/15 shadow-sm bg-white"
        />
      )}
      <figcaption className="text-sm text-muted text-center">{caption}</figcaption>
    </figure>
  )
}
