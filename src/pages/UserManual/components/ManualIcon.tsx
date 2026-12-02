import type { ComponentType } from 'react'
import {
  ChevronRight,
  Compass,
  CornerUpLeft,
  HelpCircle,
  Image,
  Lock,
  Menu,
  ShieldCheck,
  type LucideProps,
} from 'lucide-react'
import { AppIcon, type AppIconName } from '../../../components/AppIcon'

const MANUAL_ONLY_ICON_MAP = {
  compass: Compass,
  'help-circle': HelpCircle,
  'chevron-right': ChevronRight,
  image: Image,
  lock: Lock,
  'shield-check': ShieldCheck,
  menu: Menu,
  'corner-up-left': CornerUpLeft,
} as const satisfies Record<string, ComponentType<LucideProps>>

export type ManualIconName = AppIconName | keyof typeof MANUAL_ONLY_ICON_MAP

interface ManualIconProps {
  name: ManualIconName
  className?: string
  strokeWidth?: number
}

/**
 * UserManual（React.lazy 遅延チャンク）専用のアイコンラッパー。
 * マニュアル画面でしか使わないアイコンを初期バンドルから切り離しつつ、共通 AppIcon も透過的に扱えます。
 */
export function ManualIcon({
  name,
  className = 'w-5 h-5',
  strokeWidth = 1.75,
}: ManualIconProps) {
  if (name in MANUAL_ONLY_ICON_MAP) {
    const Icon = MANUAL_ONLY_ICON_MAP[name as keyof typeof MANUAL_ONLY_ICON_MAP]
    return (
      <Icon
        aria-hidden="true"
        focusable="false"
        strokeWidth={strokeWidth}
        className={`shrink-0 ${className}`.trim()}
      />
    )
  }
  return <AppIcon name={name as AppIconName} className={className} strokeWidth={strokeWidth} />
}
