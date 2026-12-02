import { AppIcon } from './AppIcon'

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
 * 虫眼鏡SVGアイコンが backdrop-blur 入力欄の背面に隠れないよう z-10 を付与し、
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
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400 z-10 pointer-events-none flex items-center"
      >
        <AppIcon name="search" className="w-5 h-5" />
      </span>
      <input
        id={id}
        type="search"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full pl-12 pr-4 ${inputClassName} text-base rounded-2xl glass-panel border border-white/50 dark:border-white/15 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium placeholder:text-slate-500 dark:placeholder:text-slate-400`}
      />
    </div>
  )
}
