import type { ComponentType } from 'react'
import {
  AlertCircle,
  AlertTriangle,
  BookMarked,
  BookOpen,
  Bot,
  Briefcase,
  Bug,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudSun,
  CloudSunRain,
  Compass,
  Copy,
  CornerUpLeft,
  Download,
  ExternalLink,
  FileText,
  Folder,
  FolderGit2,
  Gauge,
  Globe,
  GraduationCap,
  HelpCircle,
  History,
  Home,
  Image,
  JapaneseYen,
  Landmark,
  Lightbulb,
  Loader2,
  Lock,
  Megaphone,
  Menu,
  MessageSquarePlus,
  Monitor,
  Moon,
  ReceiptJapaneseYen,
  RefreshCw,
  Search,
  SearchX,
  Settings,
  ShieldCheck,
  Snowflake,
  Sparkles,
  SquarePen,
  Sun,
  Target,
  Timer,
  Umbrella,
  User,
  Waves,
  Wind,
  X,
  type LucideProps,
} from 'lucide-react'

const ICON_MAP = {
  sparkles: Sparkles,
  home: Home,
  weather: CloudSun,
  timer: Timer,
  prompts: Bot,
  certifications: GraduationCap,
  airregi: ReceiptJapaneseYen,
  portfolios: Briefcase,
  manual: BookOpen,
  feedback: MessageSquarePlus,
  changelog: History,
  building: Building2,
  sun: Sun,
  moon: Moon,
  search: Search,
  'search-x': SearchX,
  folder: Folder,
  pencil: SquarePen,
  settings: Settings,
  x: X,
  check: Check,
  copy: Copy,
  target: Target,
  lightbulb: Lightbulb,
  'file-text': FileText,
  calendar: Calendar,
  'alert-triangle': AlertTriangle,
  'alert-circle': AlertCircle,
  'check-circle': CheckCircle2,
  megaphone: Megaphone,
  globe: Globe,
  github: FolderGit2,
  monitor: Monitor,
  yen: JapaneseYen,
  landmark: Landmark,
  'clipboard-list': ClipboardList,
  'book-marked': BookMarked,
  user: User,
  image: Image,
  bug: Bug,
  gauge: Gauge,
  clock: Clock,
  wind: Wind,
  waves: Waves,
  umbrella: Umbrella,
  refresh: RefreshCw,
  loader: Loader2,
  compass: Compass,
  'help-circle': HelpCircle,
  lock: Lock,
  'shield-check': ShieldCheck,
  menu: Menu,
  'corner-up-left': CornerUpLeft,
  'chevron-right': ChevronRight,
  'external-link': ExternalLink,
  download: Download,
} as const satisfies Record<string, ComponentType<LucideProps>>

export type AppIconName = keyof typeof ICON_MAP

interface AppIconProps {
  name: AppIconName
  className?: string
  strokeWidth?: number
}

/**
 * ポータル共通の幾何学SVGアイコン（Lucideベース）
 * 装飾用途のため aria-hidden="true" / focusable="false" / shrink-0 を標準付与します。
 */
export function AppIcon({
  name,
  className = 'w-5 h-5',
  strokeWidth = 1.75,
}: AppIconProps) {
  const Icon = ICON_MAP[name]
  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      strokeWidth={strokeWidth}
      className={`shrink-0 ${className}`.trim()}
    />
  )
}

export type WeatherIconType =
  | 'sun'
  | 'cloud-sun'
  | 'cloud-sun-rain'
  | 'cloud'
  | 'cloud-rain'
  | 'cloud-snow'
  | 'snowflake'

const WEATHER_ICON_MAP: Record<
  WeatherIconType,
  { component: ComponentType<LucideProps>; defaultColor: string }
> = {
  sun: { component: Sun, defaultColor: 'text-amber-500 dark:text-amber-400' },
  'cloud-sun': { component: CloudSun, defaultColor: 'text-sky-600 dark:text-sky-400' },
  'cloud-sun-rain': { component: CloudSunRain, defaultColor: 'text-sky-600 dark:text-sky-400' },
  cloud: { component: Cloud, defaultColor: 'text-slate-500 dark:text-slate-300' },
  'cloud-rain': { component: CloudRain, defaultColor: 'text-blue-600 dark:text-blue-400' },
  'cloud-snow': { component: CloudSnow, defaultColor: 'text-cyan-600 dark:text-cyan-300' },
  snowflake: { component: Snowflake, defaultColor: 'text-cyan-600 dark:text-cyan-300' },
}

interface WeatherIconProps {
  type?: WeatherIconType
  className?: string
  strokeWidth?: number
}

export function WeatherIcon({
  type = 'cloud-sun',
  className = 'w-7 h-7',
  strokeWidth = 1.75,
}: WeatherIconProps) {
  const entry = WEATHER_ICON_MAP[type] ?? WEATHER_ICON_MAP['cloud-sun']
  const Icon = entry.component
  const hasExplicitColor = /\btext-/.test(className)
  const colorClass = hasExplicitColor ? '' : entry.defaultColor

  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      strokeWidth={strokeWidth}
      className={`shrink-0 ${colorClass} ${className}`.trim()}
    />
  )
}
