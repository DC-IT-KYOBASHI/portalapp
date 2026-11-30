/**
 * http:// または https:// で始まる安全な外部URLかを判定します。
 */
export function isSafeHttpUrl(url?: string): url is string {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim())
}
