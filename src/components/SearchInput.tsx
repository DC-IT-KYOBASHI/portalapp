interface SearchInputProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  className?: string
  inputClassName?: string
}

/**
 * 【共通コンポーネント】 グラスモーフィズム検索入力欄
 *
 * 虫眼鏡アイコン（🔍）が backdrop-blur 入力欄の背面に隠れないよう z-10 を付与し、
 * スクリーンリーダー用ラベル（sr-only）と type="search" を統一提供します。
 */
export default function SearchInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  className = '',
  inputClassName = 'py-4',
}: SearchInputProps) {
  return (
    <div className={`relative ${className}`.trim()}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <span
        aria-hidden="true"
        className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50 z-10 pointer-events-none"
      >
        🔍
      </span>
      <input
        id={id}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full pl-12 pr-4 ${inputClassName} rounded-2xl glass-panel border border-white/40 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold`}
      />
    </div>
  )
}
