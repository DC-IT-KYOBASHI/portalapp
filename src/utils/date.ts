/**
 * YYYY-MM-DD 形式の日付文字列を「YYYY年M月D日」形式へ変換します。
 * 想定外の形式の場合は入力文字列をそのまま返します。
 */
export function formatJapaneseDate(dateStr: string): string {
  const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(dateStr.trim())
  if (!match) return dateStr
  return `${match[1]}年${Number(match[2])}月${Number(match[3])}日`
}
