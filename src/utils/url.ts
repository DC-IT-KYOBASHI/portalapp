const SAFE_MANUAL_IMAGE_RE = /^[a-zA-Z0-9_-]+\.(?:webp|png|jpg|jpeg)$/

/**
 * http:// または https:// で始まる安全な外部URLかを判定します。
 */
export function isSafeHttpUrl(url?: string): url is string {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim())
}

/**
 * アプリ内の安全なルートパス（単一先頭スラッシュ・プロトコル相対 // を除外）かを判定します。
 */
export function isSafeInternalRoute(route?: string): route is string {
  return typeof route === 'string' && /^\/(?!\/)[^\s]*$/.test(route.trim())
}

/**
 * 同一オリジン配下の安全な相対パス（BASE_URL 結合済み）または http(s) URL かを判定します。
 */
export function isSafeExternalOrBaseHref(href?: string): href is string {
  if (typeof href !== 'string') return false
  const trimmed = href.trim()
  if (!trimmed) return false
  if (/^https?:\/\//i.test(trimmed)) return true
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return (
    trimmed.startsWith(normalizedBase) &&
    !trimmed.includes('..') &&
    !trimmed.includes('\\') &&
    !trimmed.startsWith('//')
  )
}

/**
 * public/manual/ 配下の画像パスを安全なファイル名ホワイトリスト検証付きで解決します。
 */
export function resolveManualImageSrc(filename: string): string {
  const trimmed = filename.trim()
  if (!SAFE_MANUAL_IMAGE_RE.test(trimmed)) {
    return ''
  }
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}manual/${trimmed}`
}
